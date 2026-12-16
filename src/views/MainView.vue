<script setup>
import HoverCard from '../components/HoverCard.vue'
import { imageFor } from '../assets.js'
import { intro, ea25 } from '../data/home.js'
import { courses } from '../data/courses.js'
</script>

<template>
  <div class="relative flex-1 pb-40 pt-8">
    <div class="relative mx-auto w-full max-w-6xl px-6">
    <p class="mx-auto mb-10 max-w-3xl text-center text-lg text-gray-700">{{ intro }}</p>

    <h2 class="mb-4 text-3xl font-bold">EA25</h2>
    <div class="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
      <HoverCard v-for="card in ea25" :key="card.id" :image="imageFor(card.image)" />
    </div>

    <h2 class="mb-4 text-3xl font-bold text-white drop-shadow-md">Vrei să înveți un instrument online? Uite câteva recomandări:</h2>
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-3">
      <HoverCard v-for="course in courses" :key="course.id" :title="course.title" :image="imageFor(`${course.photo}-Horizontal`)"
        :to="`/cursuri/${course.id}`" />
    </div>
    </div>
  </div>
</template>
