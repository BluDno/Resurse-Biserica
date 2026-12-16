<script setup>
defineProps({
  tabs: { type: Array, required: true }, // [{ key, label }]
  active: { type: String, required: true },
})
defineEmits(['select'])
</script>

<template>
  <div class="flex gap-2 overflow-x-auto" role="tablist">
    <button v-for="tab in tabs" :key="tab.key" role="tab" :aria-selected="tab.key === active"
      class="whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium"
      :class="tab.key === active ? 'bg-brand text-white' : 'bg-white text-gray-700 hover:bg-gray-100'"
      @click="$emit('select', tab.key)">
      {{ tab.label }}
    </button>
  </div>
</template>
