<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { card } from './config'
import { loadFriendGroups } from './friends'
import { lang, t } from './preferences'
import { X } from 'lucide-vue-next'

const emit = defineEmits<{ close: [] }>()
const friendGroups = loadFriendGroups()

type Entry =
  | { kind: 'command'; text: string }
  | { kind: 'profile' }
  | { kind: 'about' }
  | { kind: 'stack' }
  | { kind: 'links' }
  | { kind: 'friends' }
  | { kind: 'help' }
  | { kind: 'error'; text: string }

const COMMANDS = [
  'cat ~/profile',
  'cat ~/about',
  'cat ~/stack',
  'cat ~/links',
  'cat ~/friends',
  'help',
  'clear',
  'exit'
]

const initialEntries = (): Entry[] => [
  { kind: 'command', text: 'cat ~/profile' },
  { kind: 'profile' },
  { kind: 'command', text: 'cat ~/about' },
  { kind: 'about' },
  { kind: 'command', text: 'cat ~/stack' },
  { kind: 'stack' },
  { kind: 'command', text: 'cat ~/links' },
  { kind: 'links' }
]

const entries = ref<Entry[]>(initialEntries())
const input = ref('')
const history = ref<string[]>([])
const historyIndex = ref(-1)
const inputEl = ref<HTMLInputElement | null>(null)
const bottomEl = ref<HTMLElement | null>(null)

const commonPrefix = computed(() => {
  const q = input.value.trim().toLowerCase()
  if (!q) return ''
  const matches = COMMANDS.filter(c => c.startsWith(q))
  if (!matches.length) return ''
  let prefix = matches[0]
  for (const cmd of matches) {
    while (!cmd.startsWith(prefix)) prefix = prefix.slice(0, -1)
  }
  return prefix
})

const ghost = computed(() => {
  const q = input.value.trim()
  const prefix = commonPrefix.value
  if (!q || !prefix.toLowerCase().startsWith(q.toLowerCase())) return ''
  return prefix.slice(q.length)
})

const acceptGhost = () => {
  const prefix = commonPrefix.value
  if (prefix.length > input.value.trim().length) input.value = prefix
}

const run = () => {
  const cmd = input.value.trim().toLowerCase()
  if (!cmd) return
  history.value.push(cmd)
  historyIndex.value = -1
  input.value = ''

  if (cmd === 'exit') return emit('close')
  if (cmd === 'clear') {
    entries.value = []
    return
  }

  const output: Entry[] = [{ kind: 'command', text: cmd }]
  switch (cmd) {
    case 'cat ~/profile':
      output.push({ kind: 'profile' })
      break
    case 'cat ~/about':
      output.push({ kind: 'about' })
      break
    case 'cat ~/stack':
      output.push({ kind: 'stack' })
      break
    case 'cat ~/links':
      output.push({ kind: 'links' })
      break
    case 'cat ~/friends':
      output.push({ kind: 'friends' })
      break
    case 'help':
      output.push({ kind: 'help' })
      break
    default:
      output.push({ kind: 'error', text: `-zsh: command not found: ${cmd}` })
  }
  entries.value.push(...output)
  nextTick(() => bottomEl.value?.scrollIntoView({ block: 'nearest' }))
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.isComposing) return
  if ((event.key === 'Tab' && ghost.value && !event.shiftKey) || (event.ctrlKey && event.key.toLowerCase() === 'e')) {
    event.preventDefault()
    acceptGhost()
  } else if (event.key === 'ArrowRight' && ghost.value && inputEl.value?.selectionStart === input.value.length) {
    event.preventDefault()
    acceptGhost()
  } else if (event.key === 'Enter') {
    event.preventDefault()
    run()
  } else if (event.key === 'Escape') {
    input.value = ''
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (!history.value.length) return
    if (historyIndex.value < history.value.length - 1) historyIndex.value++
    input.value = history.value[history.value.length - 1 - historyIndex.value]
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (historyIndex.value <= -1) return
    historyIndex.value--
    input.value = historyIndex.value === -1 ? '' : history.value[history.value.length - 1 - historyIndex.value]
  }
}

onMounted(() => {
  if (window.matchMedia('(pointer: fine)').matches) inputEl.value?.focus()
})
</script>

<template>
  <div class="wrap">
    <section class="terminal" :aria-label="t('个人信息名片', 'Profile')">
      <div class="terminal__bar">
        <span>{{ card.host }}: {{ card.path }}</span>
        <button class="icon" :aria-label="t('关闭', 'Close')" @click="emit('close')"><X :size="18" /></button>
      </div>

      <div class="terminal__body">
        <p class="comment"># {{ t(card.greeting, 'Shanshui Notes · A little code, a little life.') }}</p>

        <div
          v-for="(entry, index) in entries"
          :key="index"
          class="entry"
          :style="{ animationDelay: index < 8 ? index * 45 + 'ms' : '0ms' }"
        >
          <p v-if="entry.kind === 'command'" class="cmd">
            <span class="prompt">$</span>{{ entry.text }}
          </p>

          <div v-else-if="entry.kind === 'profile'" class="out profile-row">
            <img class="avatar" :src="card.avatar" :alt="`${card.profile[0][1]} 的头像`" width="56" height="56">
            <div class="kv">
              <template v-for="[key, value] in lang === 'zh' ? card.profile : card.profileEn" :key="key">
                <span class="kv__key">{{ key }}</span>
                <span class="kv__val">{{ value }}</span>
              </template>
            </div>
          </div>

          <div v-else-if="entry.kind === 'about'" class="out">
            <p v-for="line in lang === 'zh' ? card.about : card.aboutEn" :key="line" class="about-line">{{ line }}</p>
          </div>

          <div v-else-if="entry.kind === 'stack'" class="out stack">
            <span v-for="item in card.stack" :key="item">{{ item }}</span>
          </div>

          <div v-else-if="entry.kind === 'links'" class="out links">
            <a
              v-for="item in card.links"
              :key="item.key"
              class="link"
              :href="item.href"
              :target="item.external ? '_blank' : undefined"
              :rel="item.external ? 'noopener noreferrer' : undefined"
            >
              <span class="link__key">{{ item.key }}</span>
              <span class="link__arrow" aria-hidden="true">-&gt;</span>
              <span class="link__value">{{ item.value }}</span>
            </a>
          </div>

          <div v-else-if="entry.kind === 'friends'" class="out links">
            <template v-for="group in friendGroups" :key="group.en">
              <span class="comment"># {{ group[lang] }}</span>
              <a v-for="item in group.items" :key="item.url" class="link link--friend"
                :href="item.url" target="_blank" rel="noopener noreferrer">
                <span class="link__key">{{ item.name }}</span>
                <span class="link__arrow" aria-hidden="true">-&gt;</span>
                <span class="link__value">{{ item.url.replace(/^https?:\/\//, '') }}</span>
              </a>
            </template>
          </div>

          <div v-else-if="entry.kind === 'help'" class="out stack">
            <span v-for="cmd in COMMANDS" :key="cmd">{{ cmd }}</span>
          </div>

          <p v-else-if="entry.kind === 'error'" class="out error">{{ entry.text }}</p>
        </div>

        <div class="input-line">
          <span class="prompt" aria-hidden="true">$</span>
          <span class="input-field">
            <span class="input-mirror" aria-hidden="true">{{ input }}<span class="ghost">{{ ghost }}</span></span>
            <input
              ref="inputEl"
              v-model="input"
              class="input"
              type="text"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
              :aria-label="t('输入终端命令，Tab 补全，回车执行', 'Terminal command, Tab to complete, Enter to run')"
              @keydown="onKeydown"
            >
          </span>
        </div>
        <div ref="bottomEl"></div>
      </div>
    </section>

  </div>
</template>

<style scoped src="./terminal.css"></style>
