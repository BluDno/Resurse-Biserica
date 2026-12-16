<script setup>
import { computed } from 'vue'
import PageShell from '../components/PageShell.vue'
import SortPanel from '../components/SortPanel.vue'
import HoverCard from '../components/HoverCard.vue'
import { songs, sortOptions, sheetOptions } from '../data/songs.js'
import { pdfFor } from '../assets.js'

// One view for Cântece, Tracks and Partituri (see the route props).
const props = defineProps({
  title: { type: String, required: true },
  mode: { type: String, default: 'songs' },
})

const themes = { songs: 'blue', tracks: 'violet', sheets: 'amber' }
const prefix = computed(() => (props.mode === 'songs' ? 'songs' : props.mode))
const colors = computed(() => [1, 2, 3, 4].map((n) => `var(--${prefix.value}-${n})`))
const extra = computed(() => (props.mode === 'sheets' ? sheetOptions : props.mode === 'songs' ? ['Orchestră'] : []))
const cards = computed(() =>
  songs.map((song, index) => ({
    id: song.id,
    title: song.title,
    color: colors.value[index % 4],
    // Only Partituri cards open a PDF; a song without a PDF is not clickable yet.
    href: props.mode === 'sheets' ? pdfFor(song.title) : null,
  })),
)
</script>

<template>
  <PageShell :title="title" :theme="themes[mode]">
    <div class="flex gap-8">
      <SortPanel :options="sortOptions" :extra="extra" />
      <div class="grid flex-1 grid-cols-2 gap-5 lg:grid-cols-4">
        <HoverCard v-for="card in cards" :key="card.id" :title="card.title" :color="card.color" :href="card.href" />
      </div>
    </div>
  </PageShell>
</template>
