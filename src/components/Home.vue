<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowUpRight, Mail, Star } from 'lucide-vue-next'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faBilibili, faGithub, faQq } from '@fortawesome/free-brands-svg-icons'
import { card, links, seo } from '../content/site'
import { t, lang, motion } from '../preferences'

const intro = computed(() => card.intro[lang.value])
const socials = computed(() => [
  { link: links.github, title: 'GitHub', icon: faGithub },
  { link: links.bilibili, title: t('哔哩哔哩', 'Bilibili'), icon: faBilibili },
  { link: links.qq, title: 'QQ', icon: faQq },
  { link: links.mail, title: t('发邮件', 'Email'), icon: null }
])
const { moods } = card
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
        <img :src="card.avatar" :alt="seo.avatarAlt" width="640" height="640" fetchpriority="high" decoding="async">
        <div class="caption">
          <span class="signature">{{ t(card.alias, card.name) }}</span>
          <i aria-hidden="true"></i>
        </div>
      </div>
      <div class="tape" aria-hidden="true"></div>
      <button v-if="moods.length" class="mood" :aria-label="t('换个表情', 'Change expression')" :title="t('换个表情', 'Change expression')" @click="mood = (mood + 1) % moods.length">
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
      <p class="bio">{{ intro.before }}<strong>{{ intro.highlight }}</strong>{{ intro.after }}<br>
        {{ card.signature[lang] }}
      </p>
      <div class="links">
        <a class="primary" :href="links.blog.href" target="_blank" rel="noopener noreferrer">{{ t('我的博客', 'My blog') }}<ArrowUpRight :size="20" /></a>
        <a class="social" v-for="{ title, icon, link } in socials" :key="link.href" :href="link.href"
          :target="link.external ? '_blank' : undefined" rel="noopener noreferrer" :aria-label="title" :data-tip="title">
          <FontAwesomeIcon v-if="icon" :icon="icon" /><Mail v-else :size="25" />
        </a>
      </div>
    </div>
  </div>
</template>
