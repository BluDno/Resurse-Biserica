<script setup>
import { ref, computed } from 'vue'
import TabBar from '../components/TabBar.vue'
import ResourceCard from '../components/ResourceCard.vue'
import { resources, typeLabels } from '../data/resources.js'
import { songs } from '../data/songs.js'
import { isInCart, isPurchased, toggleCart } from '../cart.js'

const tabs = Object.entries(typeLabels).map(([key, label]) => ({ key, label }))
const activeType = ref('sheet')
const visible = computed(() => resources.filter((r) => r.type === activeType.value))

function songTitle(id) {
  return songs.find((s) => s.id === id)?.title ?? ''
}
</script>

<template>
  <h1 class="mb-4 text-2xl font-bold text-brand">Catalog</h1>
  <TabBar :tabs="tabs" :active="activeType" @select="activeType = $event" />
  <div class="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <ResourceCard v-for="r in visible" :key="r.id" :resource="r" :song-title="songTitle(r.songId)"
      :in-cart="isInCart(r.id)" :purchased="isPurchased(r.id)" @toggle="toggleCart(r.id)" />
  </div>
</template>
