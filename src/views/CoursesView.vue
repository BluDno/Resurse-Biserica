<script setup>
import PageShell from '../components/PageShell.vue'
import HoverCard from '../components/HoverCard.vue'
import { courses } from '../data/courses.js'
import { imageFor } from '../assets.js'
</script>

<template>
  <PageShell title="Cursuri online">
    <div class="grid grid-cols-1 gap-6 sm:grid-cols-3">
      <HoverCard v-for="course in courses" :key="course.id" :title="course.title" :image="imageFor(`${course.photo}-Vertical`)"
        :to="`/cursuri/${course.id}`" tall />
    </div>
  </PageShell>
</template>
