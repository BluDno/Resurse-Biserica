<script setup>
import { computed } from 'vue'

// White top with a big glowing title; the dark panel hides the lower ~third of it (title pops up on hover)
// and fills the page down to the bottom of the window.
const props = defineProps({
  title: { type: String, required: true },
  side: { type: String, default: '' },
  theme: { type: String, default: 'blue' },
})

const themes = { blue: '#1f6feb', amber: '#d97a1f', violet: '#7c5cd6' }
const pageStyle = computed(() => ({ '--page': themes[props.theme] ?? themes.blue }))
</script>

<template>
  <div class="flex flex-1 flex-col [--t:5rem] md:[--t:9rem]" :style="pageStyle">
    <div class="relative mx-auto w-full max-w-6xl px-6 pt-4">
      <h1
        class="relative cursor-default select-none pt-2 text-(--page) [-webkit-text-stroke:4px_white] [paint-order:stroke_fill] text-center text-(length:--t) leading-none font-extrabold tracking-tight drop-shadow-[0_0_16px_color-mix(in_srgb,var(--page)_35%,transparent)] transition duration-300 ease-out hover:-translate-y-2 hover:scale-[1.03] hover:drop-shadow-[0_0_28px_color-mix(in_srgb,var(--page)_55%,transparent)]">
        {{ title }}
      </h1>
      <p v-if="side"
        class="absolute right-6 top-2 rounded-xl border border-gray-200 bg-white/70 px-4 py-2 text-xl font-semibold text-(--page) backdrop-blur-md">
        {{ side }}
      </p>
    </div>
    <section
      class="relative -mt-[calc(var(--t)*0.3)] flex-1 rounded-t-[2.5rem] bg-linear-to-b from-[color-mix(in_srgb,var(--page)_14%,#27292c)] to-panel-dark text-white">
      <div class="relative mx-auto w-full max-w-6xl px-6 pb-16 pt-14">
        <slot />
      </div>
    </section>
  </div>
</template>
