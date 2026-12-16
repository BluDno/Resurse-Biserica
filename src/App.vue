<script setup>
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <header class="bg-brand px-4 py-3 text-white">
      <RouterLink to="/" class="text-lg font-semibold">Resurse BBSO</RouterLink>
    </header>
    <main class="mx-auto max-w-5xl p-4">
      <RouterView />
    </main>
  </div>
</template>
