<script setup lang="ts">
import { defineAsyncComponent } from 'vue'
import { Mail } from 'lucide-vue-next'
import { links } from '../content/site'
import { services } from '../services'
import { lang, t } from '../preferences'

const Waline = defineAsyncComponent(async () => {
  await import('@waline/client/waline.css')
  return (await import('@waline/client/component')).Waline
})
</script>

<template>
  <div class="guestbook">
    <Waline v-if="services.waline" :key="lang" :serverURL="services.waline" path="/guestbook"
      :lang="t('zh-CN', 'en')" dark=".dark" :search="false" :emoji="[]" />
    <div v-else class="postbox">
      <span aria-hidden="true">( ´ ▽ ` )ﾉ</span>
      <p>{{ t('留言板还没开张，先给我写封信吧。', 'The guestbook isn’t open yet. Say hello by email.') }}</p>
      <a :href="links.mail.href" class="primary"><Mail :size="19" />{{ links.mail.value }}</a>
    </div>
  </div>
</template>
