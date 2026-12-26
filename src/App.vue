<script setup lang="ts">
import { computed, defineAsyncComponent, nextTick, onMounted, onUnmounted, ref, watchEffect } from 'vue'
import { Languages, Moon, Sun, Monitor, Leaf, X, TerminalSquare, Check, Clock3, ArrowUpRight, Link2, MessageSquareText } from 'lucide-vue-next'
import { card } from './config'
import { lang, t, theme, effects, dark } from './preferences'
import Home from './Home.vue'

const Terminal = defineAsyncComponent(() => import('./Terminal.vue'))
const Guestbook = defineAsyncComponent(() => import('./Guestbook.vue'))
const themeOpen = ref(false)
type Panel = 'terminal' | 'friends' | 'guestbook'
const panel = ref<Panel | null>(null)
const shell = ref<HTMLDialogElement>()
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
}
const title = computed(() => panel.value === 'friends' ? t('友链', 'Friends') : t('留言板', 'Guestbook'))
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
          <button @click="open('friends')"><Link2 :size="18" />{{ t('友链', 'Friends') }}</button>
          <button @click="open('guestbook')"><MessageSquareText :size="17" />{{ t('留言板', 'Guestbook') }}</button>
        </div>
        <time class="clock" :datetime="now.toISOString()" :title="t('本站已运行 ', 'Site age: ') + dayCount + t(' 天', ' days')">
          <Clock3 :size="15" />{{ clock }}<span>{{ date }}</span>
        </time>
        <button class="icon" :title="t('终端', 'Terminal')" :aria-label="t('终端', 'Terminal')" @click="open('terminal')"><TerminalSquare :size="16" /></button>
      </footer>
    </main>
    <footer class="credits">
      <span>© {{ now.getFullYear() }} {{ card.alias }}</span>
      <a :href="card.icpUrl" target="_blank" rel="noopener noreferrer">{{ card.icp }}</a>
      <small>{{ t(card.aiLabel, 'Made with AI while I learn frontend development.') }}</small>
    </footer>
    <dialog ref="shell" :aria-label="panel === 'terminal' ? 'Terminal' : title" @click.self="shell?.close()" @close="panel = null">
      <Terminal v-if="panel === 'terminal'" @close="shell?.close()" />
      <div v-else-if="panel" class="panel">
        <header>
          <h2>{{ title }}</h2>
          <button class="icon" :aria-label="t('关闭', 'Close')" @click="shell?.close()"><X :size="22" /></button>
        </header>
        <div v-if="panel === 'friends'" class="friends">
          <a v-for="item in card.friends" :key="item.url" :href="item.url" target="_blank" rel="noopener noreferrer">
            {{ item.name }}<ArrowUpRight :size="18" />
          </a>
        </div>
        <Guestbook v-else />
      </div>
    </dialog>
  </div>
</template>
