<script setup>
import { useRouter } from 'vue-router'
import { currentUser, logout } from '../auth.js'

const router = useRouter()
const buttons = ['Resursele mele', 'Modalități de plată', 'Asistență']

function signOut() {
  logout()
  router.push('/login')
}
</script>

<template>
  <div class="mx-auto w-full max-w-3xl px-6 pb-12 pt-12">
    <div class="mb-10 flex items-center gap-8">
      <span class="flex size-32 shrink-0 items-center justify-center rounded-full border-4 border-accent text-accent">
        <svg viewBox="0 0 24 24" class="size-16" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
        </svg>
      </span>
      <div>
        <h1 class="text-4xl font-bold">{{ currentUser.name }}</h1>
        <p class="mt-1 text-lg text-gray-600">{{ currentUser.email }}</p>
      </div>
    </div>
    <ul class="space-y-4 rounded-3xl border-2 border-accent p-6">
      <li v-for="label in buttons" :key="label">
        <button type="button"
          class="w-full rounded-xl border-2 border-accent px-4 py-4 text-xl font-semibold text-accent transition hover:bg-accent hover:text-white">
          {{ label }}
        </button>
      </li>
    </ul>
    <button type="button" class="mt-8 rounded-xl border border-gray-400 px-6 py-2 text-gray-700 transition hover:bg-gray-100"
      @click="signOut">
      Log Out
    </button>
  </div>
</template>
