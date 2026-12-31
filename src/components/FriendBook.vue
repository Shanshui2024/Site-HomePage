<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-vue-next'
import { loadFriendGroups } from '../friendGroups'
import { lang, motion, t } from '../preferences'

const columns = 2
const perPage = 3 * columns
const number = (n: number) => String(n).padStart(2, '0')
const groups = loadFriendGroups()
const pages = groups.flatMap(group => {
  // Keep the last page of a group from ending up with a single entry.
  const count = Math.ceil(group.items.length / perPage)
  const boundary = (i: number) => Math.ceil(i * group.items.length / count)
  return Array.from({ length: count }, (_, i) => ({
    group,
    items: group.items.slice(boundary(i), boundary(i + 1))
  }))
})
const rows = Math.ceil(Math.max(0, ...pages.map(p => p.items.length)) / columns)
const failed = ref(new Set<string>())
const list = ref<HTMLElement>()
const page = ref(0)
const pointed = ref<string>()

function syncPage() {
  pointed.value = undefined
  const el = list.value
  if (el?.clientHeight) page.value = Math.max(0, Math.min(pages.length - 1, Math.round(el.scrollTop / el.clientHeight)))
}

function goTo(target: number) {
  const el = list.value
  if (!el || !pages[target]) return
  if (el.contains(document.activeElement)) {
    el.children[target].querySelector('a')?.focus({ preventScroll: true })
  }
  el.scrollTo({ top: target * el.clientHeight, behavior: motion.value ? 'smooth' : 'instant' })
}

// Let the list track the finger, then settle fast flicks on a single page.
let swipePage: number | undefined
function finishSwipe() {
  const el = list.value
  if (!el || swipePage === undefined) return
  const delta = el.scrollTop - swipePage * el.clientHeight
  if (Math.abs(delta) < 1) return
  const target = swipePage + (Math.abs(delta) < 40 ? 0 : Math.sign(delta))
  requestAnimationFrame(() => goTo(target))
}

// A trackpad can keep sending small deltas long after a single flick.
let lastWheel = -Infinity
let distance = 0
let turned = false
function wheel(event: WheelEvent) {
  if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
  event.preventDefault()
  if (event.timeStamp - lastWheel > 160 || distance * event.deltaY < 0) {
    distance = 0
    turned = false
  }
  lastWheel = event.timeStamp
  distance += event.deltaY
  if (turned || (!event.deltaMode && Math.abs(distance) < 16)) return
  turned = true
  goTo(page.value + Math.sign(distance))
}

function keydown(event: KeyboardEvent) {
  pointed.value = undefined
  if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
  const up = event.key === 'ArrowUp' || event.key === 'PageUp'
  if (!up && event.key !== 'ArrowDown' && event.key !== 'PageDown') return
  event.preventDefault()
  goTo(page.value + (up ? -1 : 1))
}

let dialog: HTMLDialogElement | null
onMounted(() => {
  dialog = list.value?.closest('dialog') ?? null
  dialog?.addEventListener('keydown', keydown)
})
onUnmounted(() => dialog?.removeEventListener('keydown', keydown))
</script>

<template>
  <nav v-if="groups.length > 1" class="friend-groups" :aria-label="t('友链分组', 'Link groups')">
    <button v-for="group in groups" :key="group.en"
      :aria-current="pages[page].group === group ? 'true' : undefined"
      @click="goTo(pages.findIndex(p => p.group === group))">
      {{ group[lang] }}<span>{{ number(group.items.length) }}</span>
    </button>
  </nav>
  <div v-if="pages.length" class="friends" ref="list" :style="{ '--rows': rows }"
    @scroll.passive="syncPage" @wheel="wheel"
    @touchstart.passive="swipePage = $event.touches.length === 1 ? page : undefined"
    @touchend.passive="finishSwipe">
    <div v-for="({ group, items }, i) in pages" :key="i" class="friend-page" role="group" :aria-label="group[lang]">
      <a v-for="(friend, j) in items" :key="friend.url" class="friend" :style="{ '--index': j }"
        :class="{ pointed: pointed === friend.url }"
        @pointermove="pointed = $event.pointerType === 'mouse' ? friend.url : undefined"
        @pointerleave="pointed = undefined"
        :href="friend.url" target="_blank" rel="noopener noreferrer" draggable="false">
        <span class="friend-avatar" aria-hidden="true">
          <img v-if="friend.avatar && !failed.has(friend.url)" :src="friend.avatar" alt="" draggable="false"
            @error="failed.add(friend.url)">
          <template v-else>{{ friend.name[0] }}</template>
        </span>
        <span class="friend-copy">
          <strong>{{ friend.name }}</strong>
          <span>{{ friend.host }}</span>
        </span>
        <ArrowUpRight aria-hidden="true" />
      </a>
    </div>
  </div>
  <p v-else>{{ t('暂时还没有友链。', 'No links yet.') }}</p>
  <div v-if="pages.length > 1" class="paging">
    <span role="status" aria-atomic="true"><b>{{ number(page + 1) }}</b> / {{ number(pages.length) }}</span>
    <button class="icon" :aria-disabled="page === 0" :aria-label="t('上一页', 'Previous page')"
      :title="t('上一页', 'Previous page')" @click="goTo(page - 1)"><ArrowUp :size="19" /></button>
    <button class="icon" :aria-disabled="page === pages.length - 1" :aria-label="t('下一页', 'Next page')"
      :title="t('下一页', 'Next page')" @click="goTo(page + 1)"><ArrowDown :size="19" /></button>
  </div>
</template>

<style src="../styles/friends.css"></style>
