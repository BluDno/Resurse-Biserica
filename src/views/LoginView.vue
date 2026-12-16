<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '../auth.js'

const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')

function submit() {
  if (!email.value.trim() || !password.value) {
    error.value = 'Completează e-mailul și parola.'
    return
  }
  if (!login(email.value.trim(), password.value)) {
    error.value = 'E-mail sau parolă greșită.'
    return
  }
  error.value = ''
  router.push('/')
}
</script>

<template>
  <div class="mx-auto mt-8 w-full max-w-sm">
    <h1 class="mb-6 text-2xl font-bold text-brand">Autentificare</h1>
    <form novalidate class="space-y-4" @submit.prevent="submit">
      <div>
        <label for="email" class="mb-1 block text-sm font-medium">E-mail</label>
        <input id="email" v-model="email" type="email" autocomplete="username"
          class="w-full rounded border border-gray-300 bg-white px-3 py-2 focus:border-brand focus:outline-none" />
      </div>
      <div>
        <label for="password" class="mb-1 block text-sm font-medium">Parolă</label>
        <input id="password" v-model="password" type="password" autocomplete="current-password"
          class="w-full rounded border border-gray-300 bg-white px-3 py-2 focus:border-brand focus:outline-none" />
      </div>
      <p v-if="error" role="alert" class="text-sm text-red-600">{{ error }}</p>
      <button type="submit"
        class="w-full rounded bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark">
        Intră
      </button>
    </form>
    <p class="mt-6 text-xs text-gray-500">Cont demo: client@bbso.ro / client123 · admin@bbso.ro / admin123</p>
  </div>
</template>
