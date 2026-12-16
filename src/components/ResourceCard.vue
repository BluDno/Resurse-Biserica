<script setup>
import CartButton from './CartButton.vue'

defineProps({
  resource: { type: Object, required: true },
  songTitle: { type: String, required: true },
  inCart: { type: Boolean, default: false },
  purchased: { type: Boolean, default: false },
})
defineEmits(['toggle'])
</script>

<template>
  <article class="flex flex-col gap-2 rounded-lg bg-white p-4 shadow-sm">
    <h3 class="font-semibold">{{ resource.title }}</h3>
    <RouterLink :to="`/songs/${resource.songId}`" class="text-sm text-brand hover:underline">{{ songTitle }}</RouterLink>
    <p v-if="resource.type === 'course'" class="text-sm text-gray-600">
      {{ resource.instrument }} · prof. {{ resource.teacher }}
    </p>
    <div class="mt-auto flex items-center justify-between pt-2">
      <span class="font-bold">{{ resource.price }} lei</span>
      <CartButton :in-cart="inCart" :purchased="purchased" @toggle="$emit('toggle')" />
    </div>
  </article>
</template>
