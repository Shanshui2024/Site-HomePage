<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { card } from './config'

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
  'clear'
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
const dismissed = ref(false)
const history = ref<string[]>([])
const historyIndex = ref(-1)
const inputEl = ref<HTMLInputElement | null>(null)
const bottomEl = ref<HTMLElement | null>(null)

const query = computed(() => input.value.trim().toLowerCase())
const suggestions = computed(() => query.value ? COMMANDS.filter(c => c.startsWith(query.value)) : [])
const showSuggestions = computed(() => !dismissed.value && suggestions.value.length > 0)

const complete = () => {
  const list = suggestions.value
  if (!list.length) return
  if (list.length === 1) {
    input.value = list[0]
    return
  }
  let prefix = list[0]
  for (const cmd of list) {
    while (!cmd.startsWith(prefix)) prefix = prefix.slice(0, -1)
  }
  if (prefix.length > input.value.trim().length) input.value = prefix
}

const run = () => {
  const cmd = input.value.trim()
  if (!cmd) {
    dismissed.value = false
    return
  }
  history.value.push(cmd)
  historyIndex.value = -1
  input.value = ''
  dismissed.value = false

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

const pick = (cmd: string) => {
  input.value = cmd
  dismissed.value = false
  inputEl.value?.focus()
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Tab') {
    event.preventDefault()
    complete()
  } else if (event.key === 'Enter') {
    event.preventDefault()
    run()
  } else if (event.key === 'Escape') {
    dismissed.value = true
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    if (!history.value.length) return
    if (historyIndex.value < history.value.length - 1) historyIndex.value++
    input.value = history.value[history.value.length - 1 - historyIndex.value]
    dismissed.value = false
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    if (historyIndex.value <= -1) return
    historyIndex.value--
    input.value = historyIndex.value === -1 ? '' : history.value[history.value.length - 1 - historyIndex.value]
    dismissed.value = false
  }
}

onMounted(() => {
  if (window.matchMedia('(pointer: fine)').matches) inputEl.value?.focus()
})
</script>

<template>
  <div class="wrap">
    <section class="terminal" aria-label="个人信息名片">
      <div class="terminal__bar">
        <span>{{ card.host }}: {{ card.path }}</span>
        <span>{{ card.shell }} · UTF-8</span>
      </div>

      <div class="terminal__body">
        <p class="comment"># {{ card.greeting }}</p>

        <div
          v-for="(entry, index) in entries"
          :key="index"
          class="entry"
          :style="{ animationDelay: index < 8 ? index * 45 + 'ms' : '0ms' }"
        >
          <p v-if="entry.kind === 'command'" class="cmd">
            <span class="prompt">$</span>{{ entry.text }}
          </p>

          <div v-else-if="entry.kind === 'profile'" class="out kv">
            <template v-for="[key, value] in card.profile" :key="key">
              <span class="kv__key">{{ key }}</span>
              <span class="kv__val">{{ value }}</span>
            </template>
          </div>

          <div v-else-if="entry.kind === 'about'" class="out">
            <p v-for="line in card.about" :key="line" class="about-line">{{ line }}</p>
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
            <a
              v-for="item in card.friends"
              :key="item.url"
              class="link link--friend"
              :href="item.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="link__key">{{ item.name }}</span>
              <span class="link__arrow" aria-hidden="true">-&gt;</span>
              <span class="link__value">{{ item.url.replace(/^https?:\/\//, '') }}</span>
            </a>
          </div>

          <div v-else-if="entry.kind === 'help'" class="out stack">
            <span v-for="cmd in COMMANDS" :key="cmd">{{ cmd }}</span>
          </div>

          <p v-else-if="entry.kind === 'error'" class="out error">{{ entry.text }}</p>
        </div>

        <div class="input-line">
          <span class="prompt" aria-hidden="true">$</span>
          <input
            ref="inputEl"
            v-model="input"
            class="input"
            type="text"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            placeholder="输入命令，Tab 补全"
            aria-label="输入终端命令，按 Tab 补全，按回车执行"
            aria-autocomplete="list"
            :aria-expanded="showSuggestions"
            @keydown="onKeydown"
            @input="dismissed = false"
          >
        </div>

        <div v-if="showSuggestions" class="suggest" role="listbox" aria-label="命令补全提示">
          <button
            v-for="cmd in suggestions"
            :key="cmd"
            class="suggest__item"
            type="button"
            role="option"
            :aria-selected="cmd === input.trim()"
            @click="pick(cmd)"
          >
            <span class="suggest__matched">{{ cmd.slice(0, query.length) }}</span>{{ cmd.slice(query.length) }}
          </button>
          <span class="suggest__hint">TAB 补全 · ENTER 执行</span>
        </div>
        <div ref="bottomEl"></div>
      </div>
    </section>

    <footer class="footer">
      <span class="footer__ai">{{ card.aiLabel }}</span>
      <a :href="card.icpUrl" target="_blank" rel="noopener noreferrer">{{ card.icp }}</a>
    </footer>
  </div>
</template>
