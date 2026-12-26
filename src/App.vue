<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onMounted, onUnmounted, ref, watchEffect } from 'vue'
import { Languages, Moon, Sun, Monitor, Leaf, X, TerminalSquare, Check, Clock3, Link2, MessageSquareText, FolderCode, ArrowUpRight, Gamepad2, Clapperboard } from 'lucide-vue-next'
import { card, github } from './config'
import { lang, t, theme, effects, dark } from './preferences'
import Home from './Home.vue'
import ProjectGallery from './ProjectGallery.vue'
import Favorites from './Favorites.vue'
import FriendBook from './FriendBook.vue'
import Guestbook from './Guestbook.vue'

const Terminal = defineAsyncComponent(() => import('./Terminal.vue'))
const themeOpen = ref(false)
const sections = {
  projects: { zh: '项目', en: 'Projects', icon: FolderCode },
  friends: { zh: '友链', en: 'Friends', icon: Link2 },
  games: { zh: '游戏', en: 'Games', icon: Gamepad2 },
  anime: { zh: '番剧', en: 'Anime', icon: Clapperboard },
  guestbook: { zh: '留言板', en: 'Guestbook', icon: MessageSquareText }
}
type Panel = 'terminal' | keyof typeof sections
const panel = ref<Panel | null>(null)
const favorites = computed(() => panel.value === 'games' || panel.value === 'anime')
const section = computed(() => panel.value && panel.value !== 'terminal' ? sections[panel.value] : null)
const shell = ref<HTMLDialogElement>()
const closing = ref(false)
const header = ref<HTMLElement>()
const now = ref(new Date())
const dayCount = computed(() => Math.max(0, Math.floor((now.value.getTime() - Date.parse(card.since)) / 86400000)))
const date = computed(() => new Intl.DateTimeFormat(t('zh-CN', 'en-GB'), {
  month: 'short', day: 'numeric', weekday: 'short'
}).format(now.value))
const clock = computed(() => now.value.toTimeString().slice(0, 8))
const choices = [
  { id: 'auto', icon: Monitor, zh: '跟随系统', en: 'System' },
  { id: 'light', icon: Sun, zh: '浅色', en: 'Light' },
  { id: 'dark', icon: Moon, zh: '深色', en: 'Dark' }
] as const

function outside(event: Event) {
  if (!header.value?.contains(event.target as Node)) themeOpen.value = false
}
function keys(event: KeyboardEvent) {
  if (event.key === 'Escape') themeOpen.value = false
  if (event.code === 'Backquote' && !event.ctrlKey && !event.metaKey && !event.altKey &&
      !(event.target as HTMLElement).closest('input, textarea, [contenteditable], dialog')) {
    event.preventDefault()
    open('terminal')
  }
}
const timer = window.setInterval(() => { now.value = new Date() }, 1000)
onMounted(() => {
  document.addEventListener('pointerdown', outside)
  document.addEventListener('focusin', outside)
  document.addEventListener('keydown', keys)
})
onUnmounted(() => {
  clearInterval(timer)
  document.removeEventListener('pointerdown', outside)
  document.removeEventListener('focusin', outside)
  document.removeEventListener('keydown', keys)
})
async function open(view: Panel) {
  themeOpen.value = false
  panel.value = view
  await nextTick()
  shell.value?.showModal()
  shell.value?.scrollTo(0, 0)
}
async function closePanel() {
  const dialog = shell.value
  if (!dialog?.open || closing.value) return
  closing.value = true
  await nextTick()
  // Keep the dialog modal until its exit finishes, including when motion is disabled mid-animation.
  await Promise.allSettled(dialog.getAnimations().map(animation => animation.finished))
  dialog.close()
  panel.value = null
  closing.value = false
}
watchEffect(() => { document.title = `${card.siteName} · ${card.alias} / ${card.name}` })
</script>

<template>
  <div class="site">
    <main class="card" aria-labelledby="name">
      <header ref="header" class="card-head">
        <div class="brand"><span class="pixel" aria-hidden="true"></span>{{ card.siteName }}</div>
        <div class="tools">
          <button class="icon" :aria-label="t('Switch to English', '切换到中文')" :title="t('Switch to English', '切换到中文')" @click="lang = lang === 'zh' ? 'en' : 'zh'; themeOpen = false"><Languages /></button>
          <button class="icon" :aria-label="t('外观', 'Theme')" :title="t('外观', 'Theme')" :aria-expanded="themeOpen" @click="themeOpen = !themeOpen">
            <Moon v-if="dark" /><Sun v-else />
          </button>
          <button class="icon power" :aria-label="t('省电模式', 'Low power mode')" :title="t('省电模式', 'Low power mode')" :aria-pressed="effects === 'lite'"
            @click="effects = effects === 'lite' ? 'full' : 'lite'; themeOpen = false"><Leaf /></button>
          <div v-if="themeOpen" class="popup">
            <button v-for="choice in choices" :key="choice.id" :aria-pressed="theme === choice.id" @click="theme = choice.id; themeOpen = false">
              <component :is="choice.icon" :size="17" />{{ choice[lang] }}<Check v-if="theme === choice.id" :size="16" />
            </button>
          </div>
        </div>
      </header>
      <Home />
      <footer class="card-foot">
        <div class="extras">
          <button v-for="(item, view) in sections" :key="view" aria-haspopup="dialog" @click="open(view)">
            <component :is="item.icon" :size="18" />{{ item[lang] }}
          </button>
        </div>
        <time class="clock" :datetime="now.toISOString()" :title="t('本站已运行 ', 'Site age: ') + dayCount + t(' 天', ' days')">
          <Clock3 :size="15" />{{ clock }}<span>{{ date }}</span>
        </time>
        <button class="icon" :title="t('终端', 'Terminal')" :aria-label="t('终端', 'Terminal')" @click="open('terminal')"><TerminalSquare :size="16" /></button>
      </footer>
    </main>
    <footer class="credits">
      <span>© {{ now.getFullYear() }} {{ card.alias }}-{{ card.name }}</span>
      <a :href="card.icpUrl" target="_blank" rel="noopener noreferrer">{{ card.icp }}</a>
      <small>{{ t(card.aiLabel, 'Made with AI while I learn frontend development.') }}</small>
    </footer>
    <dialog ref="shell" :class="{ closing }" :aria-label="section?.[lang] ?? 'Terminal'"
      @click.self="closePanel" @cancel.prevent="closePanel">
      <Terminal v-if="panel === 'terminal'" @close="closePanel" />
      <div v-else-if="section" class="panel" :class="{ 'friend-panel': panel === 'friends', 'project-panel': panel === 'projects', 'favorites-panel': favorites }">
        <header>
          <h2>{{ section[lang] }}</h2>
          <span v-if="(panel === 'friends' || favorites) && lang === 'zh'" class="hand" aria-hidden="true">{{ section.en }}</span>
          <a v-if="panel === 'projects'" class="all-repos" :href="`${github.href}?tab=repositories`" target="_blank" rel="noopener noreferrer">
            {{ t('全部仓库', 'All repos') }}<ArrowUpRight :size="16" />
          </a>
          <button class="icon" :aria-label="t('关闭', 'Close')" @click="closePanel"><X :size="22" /></button>
        </header>
        <ProjectGallery v-if="panel === 'projects'" />
        <FriendBook v-else-if="panel === 'friends'" />
        <Favorites v-else-if="panel === 'games' || panel === 'anime'" :kind="panel" />
        <Guestbook v-else />
      </div>
    </dialog>
  </div>
</template>
