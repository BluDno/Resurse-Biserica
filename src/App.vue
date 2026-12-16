<script setup>
import { useRouter } from 'vue-router'
import { currentUser, logout } from './auth.js'

const router = useRouter()

function signOut() {
  logout()
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <header class="flex items-center justify-between gap-2 bg-brand px-4 py-3 text-white">
      <RouterLink to="/" class="text-lg font-semibold">Resurse BBSO</RouterLink>
      <div v-if="currentUser" class="flex items-center gap-3 text-sm">
        <span class="max-w-40 truncate sm:max-w-none">{{ currentUser.email }}</span>
        <button class="rounded border border-white/60 px-3 py-1 hover:bg-brand-dark" @click="signOut">
          Ieșire
        </button>
      </div>
    </header>
    <main class="mx-auto max-w-5xl p-4">
      <RouterView />
    </main>
  </div>
</template>
