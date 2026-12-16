<script setup>
import { useRouter } from 'vue-router'
import { cartItems, total, toggleCart, buyAll } from '../cart.js'
import { songs } from '../data/songs.js'

const router = useRouter()

function songTitle(id) {
  return songs.find((s) => s.id === id)?.title ?? ''
}
function buy() {
  buyAll()
  router.push('/my-resources')
}
</script>

<template>
  <h1 class="mb-4 text-2xl font-bold text-brand">Coș</h1>
  <p v-if="cartItems.length === 0">Coșul este gol.</p>
  <div v-else class="max-w-2xl">
    <ul class="space-y-2">
      <li v-for="r in cartItems" :key="r.id" class="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm">
        <span class="flex-1">
          <span class="block font-medium">{{ r.title }}</span>
          <span class="block text-sm text-gray-600">{{ songTitle(r.songId) }}</span>
        </span>
        <span class="font-bold">{{ r.price }} lei</span>
        <button class="rounded border border-gray-300 px-2 py-1 text-sm hover:bg-gray-100" aria-label="Scoate din coș"
          @click="toggleCart(r.id)">✕</button>
      </li>
    </ul>
    <p class="mt-4 text-xl font-bold">Total: {{ total }} lei</p>
    <button class="mt-3 w-full rounded bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark sm:w-auto"
      @click="buy">Cumpără</button>
    <p class="mt-2 text-xs text-gray-500">Plată simulată.</p>
  </div>
</template>
