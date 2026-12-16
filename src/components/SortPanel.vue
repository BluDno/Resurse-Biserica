<script setup>
import { ref } from 'vue'

// Formal options for now: they highlight, they emit "select", nothing else happens.
defineProps({
  options: { type: Array, required: true },
  extra: { type: Array, default: () => [] },
})
const emit = defineEmits(['select'])
const active = ref('A-Z')

function pick(option) {
  active.value = option
  emit('select', option)
}
</script>

<template>
  <aside class="h-fit w-44 shrink-0 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-md">
    <h2 class="mb-3 text-lg font-semibold">Sortare</h2>
    <ul class="space-y-1">
      <li v-for="option in [...options, ...extra]" :key="option">
        <button type="button" class="w-full rounded-lg px-3 py-1.5 text-left text-sm transition hover:bg-white/10"
          :class="active === option ? 'bg-white/15 font-semibold' : 'text-white/70'" @click="pick(option)">
          {{ option }}
        </button>
      </li>
    </ul>
  </aside>
</template>
