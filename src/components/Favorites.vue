<script setup lang="ts">
import { ref } from 'vue'
import { ArrowUpRight, Clapperboard, Gamepad2 } from 'lucide-vue-next'
import { favorites, localize } from '../content/favorites'
import { lang, t } from '../preferences'

defineProps<{ kind: keyof typeof favorites }>()
const failed = ref(new Set<string>())
</script>

<template>
  <ul v-if="favorites[kind].length" class="favorites" :class="kind">
    <li v-for="(item, index) in favorites[kind]" :key="index" :style="{ '--index': Math.min(index, 5) }">
      <component :is="item.url ? 'a' : 'article'" class="favorite"
        :href="item.url" :target="item.url && '_blank'" :rel="item.url && 'noopener noreferrer'">
        <img v-if="item.cover && !failed.has(item.cover)" class="favorite-cover"
          :src="item.cover" alt="" loading="lazy" @error="failed.add(item.cover)">
        <div class="favorite-copy">
          <h3>{{ localize(item.title, lang) }}<ArrowUpRight v-if="item.url" :size="17" aria-hidden="true" /></h3>
          <p v-if="item.note">{{ localize(item.note, lang) }}</p>
        </div>
      </component>
    </li>
  </ul>
  <div v-else class="favorites-empty" :class="kind">
    <div class="favorite-mark" aria-hidden="true">
      <Gamepad2 v-if="kind === 'games'" :size="84" :stroke-width="1.6" />
      <Clapperboard v-else :size="72" :stroke-width="1.6" />
    </div>
    <p>{{ kind === 'games' ? t('游戏清单整理中', 'Game list in progress') : t('追番清单整理中', 'Anime list in progress') }}</p>
  </div>
</template>

<style src="../styles/favorites.css"></style>
