<script setup lang="ts">
import { footerLinks, footerNote } from '../content/footer'
import { card } from '../content/site'
import { lang } from '../preferences'

defineProps<{ year: number }>()
</script>

<template>
  <footer class="credits">
    <span>© {{ year }} {{ card.alias }}-{{ card.name }}</span>
    <div v-if="footerLinks.length" class="footer-links">
      <a v-for="link in footerLinks" :key="link.href" :href="link.href"
        target="_blank" rel="noopener noreferrer">{{ link.label }}</a>
    </div>
    <small v-if="footerNote[lang]">{{ footerNote[lang] }}</small>
  </footer>
</template>

<style scoped src="../styles/footer.css"></style>
