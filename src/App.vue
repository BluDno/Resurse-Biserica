<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import { imageFor } from './assets.js'

const route = useRoute()
const background = imageFor('main-bg')
// Same photo behind every page except Login and Cont. Pages cover it; it shows where the page is empty.
const showBackground = computed(() => !route.meta.bare && !route.meta.plain)
</script>

<template>
  <div class="relative flex min-h-screen flex-col bg-white text-gray-900">
    <!-- photo turned upside down: white at the top, dark at the bottom -->
    <div v-if="showBackground" class="pointer-events-none absolute inset-0 rotate-180 bg-cover bg-center"
      :style="{ backgroundImage: `url(${background})` }"></div>
    <AppHeader v-if="!route.meta.bare" />
    <main class="relative flex flex-1 flex-col">
      <RouterView />
    </main>
  </div>
</template>
