<script setup>
defineProps({
  youtubeId: { type: String, required: true },
  title: { type: String, default: 'Player YouTube' },
})
</script>

<template>
  <div class="aspect-video w-full overflow-hidden rounded-lg bg-black">
    <iframe :src="`https://www.youtube-nocookie.com/embed/${youtubeId}`" :title="title"
      class="h-full w-full" allowfullscreen loading="lazy"></iframe>
  </div>
</template>
