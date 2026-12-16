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
  <div class="mx-auto w-full max-w-sm px-6 pt-24">
    <h1 class="mb-10 text-center text-5xl font-extrabold tracking-tight text-accent">Conectare</h1>
    <form novalidate class="space-y-5" @submit.prevent="submit">
      <div>
        <label for="email" class="mb-1 block text-lg">E-mail</label>
        <input id="email" v-model="email" type="email" autocomplete="username"
          class="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-accent focus:outline-none" />
      </div>
      <div>
        <label for="password" class="mb-1 block text-lg">Parolă</label>
        <input id="password" v-model="password" type="password" autocomplete="current-password"
          class="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-accent focus:outline-none" />
      </div>
      <p v-if="error" role="alert" class="text-sm text-red-600">{{ error }}</p>
      <button type="submit"
        class="w-full rounded-xl bg-accent px-4 py-3 text-lg font-semibold text-white transition hover:brightness-110">
        Intră
      </button>
    </form>
    <p class="mt-8 text-center text-xs text-gray-500">Cont demo: client@bbso.ro / client123</p>
  </div>
</template>
