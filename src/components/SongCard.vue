<script setup>
defineProps({
  song: { type: Object, required: true },
  resourceCount: { type: Number, default: 0 },
})
</script>

<template>
  <RouterLink :to="`/songs/${song.id}`" class="block rounded-lg bg-white p-4 shadow-sm hover:shadow">
    <h3 class="font-semibold">{{ song.title }}</h3>
    <p class="mt-1 text-sm text-gray-600">{{ resourceCount }} resurse</p>
    <span v-if="song.original" class="mt-2 inline-block rounded bg-brand/10 px-2 py-0.5 text-xs text-brand">
      Original BBSO
    </span>
  </RouterLink>
</template>
