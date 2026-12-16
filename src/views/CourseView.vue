<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import PageShell from '../components/PageShell.vue'
import LevelSection from '../components/LevelSection.vue'
import { courses, levels } from '../data/courses.js'

const route = useRoute()
const course = computed(() => courses.find((c) => c.id === route.params.id))
</script>

<template>
  <PageShell v-if="course" :title="course.pageTitle ?? course.title" :side="course.teacher">
    <LevelSection v-for="level in levels" :key="level.id" :title="level.title" :songs="level.songs" />
  </PageShell>
  <div v-else class="mx-auto max-w-6xl px-6 text-center">
    <p class="mb-4 text-lg">Cursul nu există.</p>
    <RouterLink to="/cursuri" class="text-accent underline">Înapoi la cursuri</RouterLink>
  </div>
</template>
