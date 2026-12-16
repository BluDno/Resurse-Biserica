<script setup>
import SongCard from '../components/SongCard.vue'
import { songs } from '../data/songs.js'
import { resources } from '../data/resources.js'

function countFor(songId) {
  return resources.filter((r) => r.songId === songId).length
}
</script>

<template>
  <h1 class="mb-4 text-2xl font-bold text-brand">Cântece</h1>
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <SongCard v-for="s in songs" :key="s.id" :song="s" :resource-count="countFor(s.id)" />
  </div>
</template>
