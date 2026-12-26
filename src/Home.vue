<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight, Mail, Star } from 'lucide-vue-next'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faBilibili, faGithub, faQq } from '@fortawesome/free-brands-svg-icons'
import { blog, card } from './config'
import { t, lang, motion } from './preferences'

const socials = computed(() => [
  { key: 'github', title: 'GitHub', icon: faGithub },
  { key: 'bilibili', title: t('哔哩哔哩', 'Bilibili'), icon: faBilibili },
  { key: 'qq', title: 'QQ', icon: faQq },
  { key: 'mail', title: t('发邮件', 'Email'), icon: null }
].map(item => ({ ...item, link: card.links.find(link => link.key === item.key)! })))
const moods = ['( •̀ ω •́ )✧', '(˶ᵔ ᵕ ᵔ˶)', '٩(ˊᗜˋ*)و', '(｡•̀ᴗ-)✧', 'Z z z . . .']
const mood = ref(0)
const tilt = ref({ x: 0, y: 0 })
function move(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || !motion.value) return
  tilt.value = { x: event.clientX / innerWidth - 0.5, y: event.clientY / innerHeight - 0.5 }
}
const offset = computed(() => ({
  '--dx': (motion.value ? tilt.value.x * 16 : 0) + 'px',
  '--dy': (motion.value ? tilt.value.y * 16 : 0) + 'px'
}))
</script>

<template>
  <div class="identity" :style="offset" @pointermove="move" @pointerleave="tilt = { x: 0, y: 0 }">
    <div class="portrait">
      <div class="print">
        <img :src="card.avatar" :alt="card.alias" width="640" height="640" fetchpriority="high">
        <div class="caption">
          <span class="signature">{{ t(card.alias, card.name) }}</span>
          <i aria-hidden="true"></i>
        </div>
      </div>
      <div class="tape" aria-hidden="true"></div>
      <button class="mood" :aria-label="t('换个表情', 'Change expression')" :title="t('换个表情', 'Change expression')" @click="mood = (mood + 1) % moods.length">
        <span :key="mood">{{ moods[mood] }}</span>
      </button>
      <div class="sticker" aria-hidden="true">
        <Star fill="#ffda36" :stroke-width="1.4" />
        <i></i>
      </div>
      <i class="spark" aria-hidden="true"></i>
    </div>
    <div class="intro">
      <div class="greeting">{{ card.hello[lang] }}<i aria-hidden="true"></i></div>
      <h1 id="name">{{ t(card.name, card.alias) }}<span>.</span></h1>
      <p class="bio">{{ t('一个喜欢折腾的 ', 'A curious ') }}<strong>Python</strong>{{ t(' 初学者。', ' beginner.') }}<br>
        {{ card.signature[lang] }}
      </p>
      <div class="links">
        <a class="primary" :href="blog.href" target="_blank" rel="noopener noreferrer">{{ t('我的博客', 'My blog') }}<ArrowUpRight :size="20" /></a>
        <a class="social" v-for="{ key, title, icon, link } in socials" :key="key" :href="link.href"
          :target="link.external ? '_blank' : undefined" rel="noopener noreferrer" :aria-label="title" :data-tip="title">
          <FontAwesomeIcon v-if="icon" :icon="icon" /><Mail v-else :size="25" />
        </a>
      </div>
    </div>
  </div>
</template>
