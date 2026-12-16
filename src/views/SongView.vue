<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import YouTubePlayer from '../components/YouTubePlayer.vue'
import ResourceRow from '../components/ResourceRow.vue'
import { songs } from '../data/songs.js'
import { resources, typeLabels } from '../data/resources.js'
import { isInCart, isPurchased, toggleCart } from '../cart.js'

const route = useRoute()
const song = computed(() => songs.find((s) => s.id === Number(route.params.id)))
const groups = computed(() =>
  Object.entries(typeLabels)
    .map(([type, label]) => ({
      type,
      label,
      items: resources.filter((r) => r.songId === song.value?.id && r.type === type),
    }))
    .filter((g) => g.items.length > 0),
)
</script>

<template>
  <div v-if="song">
    <h1 class="mb-4 text-2xl font-bold text-brand">{{ song.title }}</h1>
    <div class="max-w-2xl">
      <YouTubePlayer :youtube-id="song.youtubeId" :title="song.title" />
    </div>
    <section v-for="g in groups" :key="g.type" class="mt-6 max-w-2xl">
      <h2 class="mb-2 text-lg font-semibold">{{ g.label }}</h2>
      <div class="space-y-2">
        <ResourceRow v-for="r in g.items" :key="r.id" :resource="r"
          :checked="isInCart(r.id) || isPurchased(r.id)" :disabled="isPurchased(r.id)" @toggle="toggleCart(r.id)" />
      </div>
    </section>
  </div>
  <div v-else>
    <p>Cântecul nu există.</p>
    <RouterLink to="/songs" class="text-brand hover:underline">Înapoi la cântece</RouterLink>
  </div>
</template>
