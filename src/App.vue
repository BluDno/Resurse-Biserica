<script setup>
import { useRouter } from 'vue-router'
import { currentUser, logout } from './auth.js'
import { cartIds } from './cart.js'

const router = useRouter()

function signOut() {
  logout()
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <header class="bg-brand px-4 py-3 text-white">
      <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <RouterLink to="/" class="text-lg font-semibold">Resurse BBSO</RouterLink>
        <div v-if="currentUser" class="flex items-center gap-3 text-sm">
          <span class="max-w-40 truncate sm:max-w-none">{{ currentUser.email }}</span>
          <button class="rounded border border-white/60 px-3 py-1 hover:bg-brand-dark" @click="signOut">Ieșire</button>
        </div>
        <nav v-if="currentUser" class="flex w-full flex-wrap gap-4 text-sm sm:w-auto sm:order-last sm:basis-full">
          <RouterLink to="/" class="hover:underline">Catalog</RouterLink>
          <RouterLink to="/songs" class="hover:underline">Cântece</RouterLink>
          <RouterLink to="/cart" class="hover:underline">Coș ({{ cartIds.length }})</RouterLink>
          <RouterLink to="/my-resources" class="hover:underline">Resursele mele</RouterLink>
        </nav>
      </div>
    </header>
    <main class="mx-auto max-w-5xl p-4">
      <RouterView />
    </main>
  </div>
</template>
