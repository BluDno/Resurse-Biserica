<script setup>
defineProps({
  resource: { type: Object, required: true },
  checked: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
})
defineEmits(['toggle'])
</script>

<template>
  <label class="flex items-center gap-3 rounded-lg bg-white p-3 shadow-sm" :class="disabled ? 'opacity-60' : 'cursor-pointer'">
    <input type="checkbox" class="h-5 w-5 accent-brand" :checked="checked" :disabled="disabled" @change="$emit('toggle')" />
    <span class="flex-1">
      <span class="block font-medium">{{ resource.title }}</span>
      <span v-if="resource.type === 'course'" class="block text-sm text-gray-600">
        {{ resource.instrument }} · prof. {{ resource.teacher }}
      </span>
      <span v-if="disabled" class="block text-xs text-gray-500">Cumpărat</span>
    </span>
    <span class="font-bold">{{ resource.price }} lei</span>
  </label>
</template>
