<script setup>
import HoverCard from './HoverCard.vue'
import { imageFor, slugify } from '../assets.js'

defineProps({
  title: { type: String, required: true },
  songs: { type: Array, required: true },
})
</script>

<template>
  <section class="mb-8 last:mb-0">
    <h2 class="mb-4 text-2xl font-semibold">{{ title }}</h2>
    <div class="grid grid-cols-1 gap-5 sm:grid-cols-3">
      <HoverCard v-for="song in songs" :key="song" :title="song" :image="imageFor(slugify(song))"
        color="var(--card-2)" />
    </div>
  </section>
</template>
