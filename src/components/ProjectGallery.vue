<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faGithub, faPython } from '@fortawesome/free-brands-svg-icons'
import { ArrowDown, ArrowUp, ArrowUpRight, CornerDownRight, Terminal, ZoomIn } from 'lucide-vue-next'
import { links } from '../content/site'
import { lang, t } from '../preferences'
import { projects } from '../content/projects'

const gallery = ref<HTMLElement>()
const current = ref(0)
const backwards = ref(false)
const number = (index: number) => String(index + 1).padStart(2, '0')
const repoUrl = (repo: string) => repo.includes('/') ? `https://github.com/${repo}` : `${links.github.href}/${repo}`
const greeting = computed(() => t('你好，我是 AxTBot！', 'Hi, I’m AxTBot!'))
const installs = ['鸿合视频展台', '鸿合i学驱动', '希沃白板5', '希沃白板插件', 'WPS Office']
let dialog: HTMLDialogElement | null

function select(index: number) {
  if (current.value === index || !projects[index]) return
  backwards.value = index < current.value
  current.value = index
  if (document.activeElement?.closest('.project')) {
    gallery.value?.querySelectorAll<HTMLButtonElement>('.project-index button')[index]?.focus({ preventScroll: true })
  }
}

function keydown(event: KeyboardEvent) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const step = ['ArrowDown', 'ArrowRight', 'PageDown'].includes(event.key) ? 1
    : ['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key) ? -1 : 0
  if (!step) return
  event.preventDefault()
  select(current.value + step)
}

// Keep a single trackpad flick from stepping through the whole gallery.
let lastWheel = -Infinity
let distance = 0
let turned = false
function wheel(event: WheelEvent) {
  if (event.ctrlKey || !dialog || dialog.scrollHeight > dialog.clientHeight) return
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
  if (!delta) return
  event.preventDefault()
  if (event.timeStamp - lastWheel > 160 || distance * delta < 0) {
    distance = 0
    turned = false
  }
  lastWheel = event.timeStamp
  distance += delta
  if (turned || (!event.deltaMode && Math.abs(distance) < 24)) return
  turned = true
  select(current.value + Math.sign(distance))
}

let start: Touch | undefined
function swipe(event: TouchEvent) {
  if (!start || !dialog) return
  const dx = start.clientX - event.changedTouches[0].clientX
  const dy = start.clientY - event.changedTouches[0].clientY
  start = undefined
  const vertical = Math.abs(dy) > Math.abs(dx)
  if (vertical && dialog.scrollHeight > dialog.clientHeight) return
  const delta = vertical ? dy : dx
  if (Math.abs(delta) > 44) select(current.value + Math.sign(delta))
}

onMounted(() => {
  if (projects.length < 2) return
  dialog = gallery.value?.closest('dialog') ?? null
  dialog?.addEventListener('keydown', keydown)
})
onUnmounted(() => dialog?.removeEventListener('keydown', keydown))
</script>

<template>
  <div v-if="projects.length" ref="gallery" class="projects" :class="{ backwards }" @wheel="wheel">
    <div class="project-stage" aria-live="polite"
      @touchstart.passive="start = $event.touches.length === 1 ? $event.touches[0] : undefined"
      @touchcancel="start = undefined" @touchend.passive="swipe">
      <article v-for="(project, i) in projects" :key="project.repo" class="project"
        :class="{ active: current === i }" :inert="current !== i" :aria-hidden="current !== i">
        <div class="project-info">
          <h3>{{ project.name }}</h3>
          <p class="project-lead">{{ project.lead[lang] }}</p>
          <p class="project-summary">{{ project.summary[lang] }}</p>
          <ul class="project-stack">
            <li v-for="tech in project.stack" :key="tech">{{ tech }}</li>
          </ul>
          <div class="project-actions">
            <a v-if="project.demo" class="project-demo" :href="project.demo" target="_blank" rel="noopener noreferrer">
              {{ t('在线演示', 'Live demo') }}<ArrowUpRight :size="16" />
            </a>
            <a v-if="project.docs" class="project-docs" :href="project.docs" target="_blank" rel="noopener noreferrer">
              {{ t('文档', 'Docs') }}<ArrowUpRight :size="16" />
            </a>
            <a class="project-source" :href="repoUrl(project.repo)" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon :icon="faGithub" />{{ t('源码', 'Source') }}
            </a>
          </div>
        </div>
        <figure class="project-preview">
          <template v-if="typeof project.preview === 'object'">
            <a class="project-image" :href="project.preview.image" target="_blank" rel="noopener noreferrer"
              :aria-label="t('查看原图', 'View full image') + ': ' + project.preview.caption[lang]"
              :title="t('查看原图', 'View full image')">
              <img :src="project.preview.image" :alt="project.preview.caption[lang]" draggable="false">
              <ZoomIn :size="18" />
            </a>
            <figcaption>{{ project.preview.caption[lang] }}</figcaption>
          </template>
          <template v-else-if="project.preview === 'plugin'">
            <div class="plugin-example">
              <div><FontAwesomeIcon :icon="faPython" />hello_plugin/__init__.py</div>
              <pre><code><span>@on_command</span>(<em>"hello"</em>)
<b>async def</b> <span>handle_hello</span>(e):
    <b>await</b> e.reply(<em>"{{ greeting }}"</em>)</code></pre>
              <div><span>/hello</span><CornerDownRight :size="15" />{{ greeting }}</div>
            </div>
            <figcaption>{{ t('AxTBot · 插件示例', 'AxTBot · Example plugin') }}</figcaption>
          </template>
          <template v-else>
            <div class="install-output" lang="zh-CN">
              <div><Terminal :size="16" />python main.py</div>
              <p v-for="(app, index) in installs" :key="app" :style="{ '--line-index': index }"><span>[INFO]</span> &gt;&gt;&gt; 正在安装{{ app }}......</p>
            </div>
            <figcaption>{{ t('Auto-Update · 安装日志节选', 'Auto-Update · Install log excerpt') }}</figcaption>
          </template>
        </figure>
      </article>
    </div>
    <nav v-if="projects.length > 1" class="project-nav" :aria-label="t('切换项目', 'Browse projects')">
      <div class="project-index">
        <button v-for="(project, i) in projects" :key="project.repo" :aria-current="current === i ? 'true' : undefined"
          :title="project.name" :aria-label="project.name" @click="select(i)">
          <span>{{ number(i) }}</span><b>{{ project.short ?? project.name }}</b>
        </button>
      </div>
      <button class="icon" :aria-label="t('上一个项目', 'Previous project')" :title="t('上一个项目', 'Previous project')"
        :aria-disabled="current === 0" @click="select(current - 1)"><ArrowUp :size="19" /></button>
      <button class="icon" :aria-label="t('下一个项目', 'Next project')" :title="t('下一个项目', 'Next project')"
        :aria-disabled="current === projects.length - 1" @click="select(current + 1)"><ArrowDown :size="19" /></button>
    </nav>
  </div>
  <p v-else>{{ t('暂时没有项目。', 'No projects yet.') }}</p>
</template>

<style src="../styles/projects.css"></style>
