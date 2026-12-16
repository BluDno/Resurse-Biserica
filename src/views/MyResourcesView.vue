<script setup>
import { purchasedItems } from '../cart.js'
import { songs } from '../data/songs.js'

function songTitle(id) {
  return songs.find((s) => s.id === id)?.title ?? ''
}
function download() {
  alert('Descărcare simulată')
}
</script>

<template>
  <h1 class="mb-4 text-2xl font-bold text-brand">Resursele mele</h1>
  <p v-if="purchasedItems.length === 0">Nu ai cumpărat nimic încă.</p>
  <ul v-else class="max-w-2xl space-y-2">
    <li v-for="r in purchasedItems" :key="r.id" class="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm">
      <span class="flex-1">
        <span class="block font-medium">{{ r.title }}</span>
        <span class="block text-sm text-gray-600">{{ songTitle(r.songId) }}</span>
      </span>
      <button class="rounded bg-brand px-3 py-1.5 text-sm text-white hover:bg-brand-dark" @click="download">Descarcă</button>
    </li>
  </ul>
</template>
