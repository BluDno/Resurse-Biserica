<script setup>
defineProps({
  inCart: { type: Boolean, default: false },
  purchased: { type: Boolean, default: false },
})
defineEmits(['toggle'])
</script>

<template>
  <button v-if="purchased" disabled class="rounded bg-gray-200 px-3 py-1.5 text-sm text-gray-500">Cumpărat</button>
  <button v-else-if="inCart" class="rounded border border-brand px-3 py-1.5 text-sm text-brand hover:bg-gray-50"
    @click="$emit('toggle')">Scoate din coș</button>
  <button v-else class="rounded bg-brand px-3 py-1.5 text-sm text-white hover:bg-brand-dark"
    @click="$emit('toggle')">Adaugă în coș</button>
</template>
