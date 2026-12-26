import { computed, ref, watchEffect } from 'vue'

function preference<T extends string>(key: string, choices: readonly T[]) {
  const storageKey = 'shanshui.' + key
  const current = ref<T>(choices[0])
  try {
    const stored = localStorage.getItem(storageKey)
    current.value = choices.find(value => value === stored) ?? choices[0]
  } catch { /* Storage may be blocked in private browsing. */ }
  watchEffect(() => {
    try { localStorage.setItem(storageKey, current.value) } catch { /* Session only */ }
  })
  return current
}

function media(query: string) {
  const result = matchMedia(query)
  const matches = ref(result.matches)
  result.addEventListener('change', event => { matches.value = event.matches })
  return matches
}

export const lang = preference('language', ['zh', 'en'])
export const theme = preference('theme', ['auto', 'light', 'dark'])
export const effects = preference('effects', ['full', 'lite'])
export const t = (chinese: string, english: string) => lang.value === 'zh' ? chinese : english
const darkMode = media('(prefers-color-scheme: dark)')
const reduced = media('(prefers-reduced-motion: reduce)')
export const dark = computed(() => theme.value === 'auto' ? darkMode.value : theme.value === 'dark')
export const motion = computed(() => !reduced.value && effects.value === 'full')

watchEffect(() => {
  const root = document.documentElement
  root.lang = t('zh-CN', 'en')
  root.classList.toggle('dark', dark.value)
  root.classList.toggle('quiet', !motion.value)
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark.value ? '#101116' : '#f8fbff')
})
