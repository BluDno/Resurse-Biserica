<script setup>
import logo from '../assets/logo.jpeg'

const links = [
  { to: '/cantece', label: 'Cântece' },
  { to: '/partituri', label: 'Partituri' },
  { to: '/tracks', label: 'Tracks' },
  { to: '/cursuri', label: 'Cursuri' },
]
</script>

<template>
  <div class="sticky top-3 z-50 px-4 pt-3">
    <header
      class="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl border border-gray-200 bg-white/80 py-2 pl-4 pr-3 backdrop-blur-md">
      <RouterLink to="/" aria-label="BBSO, pagina principală">
        <img :src="logo" alt="BBSO" class="h-14 w-auto mix-blend-multiply" />
      </RouterLink>
      <nav class="flex flex-wrap items-center gap-1 text-base font-medium">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to"
          class="rounded-lg px-4 py-2 text-gray-600 transition hover:text-gray-900"
          active-class="bg-accent/10! font-semibold text-accent!">
          {{ link.label }}
        </RouterLink>
      </nav>
      <RouterLink to="/cont" aria-label="Cont"
        class="flex items-center gap-2 rounded-lg border border-gray-300 py-1.5 pl-2 pr-4 text-sm font-medium text-gray-700 transition hover:border-accent hover:text-accent"
        active-class="border-accent! text-accent!">
        <span class="flex size-8 items-center justify-center rounded-full bg-gray-100">
          <svg viewBox="0 0 24 24" class="size-5" fill="currentColor" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
          </svg>
        </span>
        Cont
      </RouterLink>
    </header>
  </div>
</template>
