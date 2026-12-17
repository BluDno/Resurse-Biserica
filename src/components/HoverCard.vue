<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import { audioBlocked } from '../preview.js'

// One card for the whole app: photo (if any) or solid color, big white title.
// On hover the card tilts toward the mouse and lifts; the title floats above it in 3D.
const props = defineProps({
  title: { type: String, default: '' },
  image: { type: String, default: null },
  color: { type: String, default: 'var(--card-1)' },
  to: { type: String, default: null },
  href: { type: String, default: null },
  tall: { type: Boolean, default: false },
  preview: { type: String, default: null }, // mp3 url, played once while hovering
})

const tag = computed(() => (props.to ? 'RouterLink' : props.href ? 'a' : 'div'))
const linkProps = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) return { href: props.href, target: '_blank', rel: 'noopener' }
  return {}
})
const background = computed(() => ({
  backgroundImage: props.image ? `url(${props.image})` : props.color,
}))
const clickable = computed(() => Boolean(props.to || props.href))

const tilt = ref({ x: 0, y: 0 })
const hovering = ref(false)
const cardStyle = computed(() => ({
  ...background.value,
  transform: hovering.value
    ? `translateY(-8px) rotateX(${tilt.value.x}deg) rotateY(${tilt.value.y}deg)`
    : 'none',
}))

function onMove(event) {
  const box = event.currentTarget.getBoundingClientRect()
  const px = (event.clientX - box.left) / box.width - 0.5
  const py = (event.clientY - box.top) / box.height - 0.5
  tilt.value = { x: -py * 10, y: px * 10 }
}
const FADE_MS = 600
let audio = null
let fadeTimer = null

function stopFade() {
  clearInterval(fadeTimer)
  fadeTimer = null
}
function startPreview() {
  if (!props.preview) return
  stopFade()
  if (!audio) audio = new Audio(props.preview) // no loop: it stops when the clip ends
  audio.volume = 1
  audio.currentTime = 0
  // The browser may refuse until the visitor has clicked somewhere on the page; ignore that.
  audio.play().then(
    () => { audioBlocked.value = false },
    (error) => { if (error.name === 'NotAllowedError') audioBlocked.value = true },
  )
}
function fadeOutPreview() {
  if (!audio || audio.paused) return
  stopFade()
  const step = audio.volume / (FADE_MS / 30)
  fadeTimer = setInterval(() => {
    if (audio.volume - step <= 0) {
      stopFade()
      audio.pause()
      audio.volume = 1
    } else {
      audio.volume -= step
    }
  }, 30)
}
onBeforeUnmount(() => {
  stopFade()
  audio?.pause()
})

function onEnter() {
  hovering.value = true
  startPreview()
}
function onLeave() {
  hovering.value = false
  tilt.value = { x: 0, y: 0 }
  fadeOutPreview()
}
</script>

<template>
  <div class="[perspective:900px]">
    <component :is="tag" v-bind="linkProps"
      class="group relative flex items-center justify-center overflow-hidden rounded-2xl bg-cover bg-center p-4 text-center shadow-md transition duration-200 ease-out [transform-style:preserve-3d] hover:shadow-2xl"
      :class="[
        tall ? 'aspect-3/4' : 'aspect-video',
        clickable ? 'cursor-pointer' : 'cursor-default',
        image ? 'border-4 border-white outline outline-1 outline-gray-300' : 'border border-white/20',
      ]"
      :style="cardStyle" @mouseenter="onEnter" @mousemove="onMove" @mouseleave="onLeave">
      <span v-if="!image" class="absolute inset-0 bg-linear-to-br from-white/10 via-transparent to-black/15"></span>
      <span v-if="image && title" class="absolute inset-0 bg-black/35 transition duration-300 group-hover:bg-black/15"></span>
      <span v-if="title"
        class="relative text-2xl font-bold leading-tight text-white drop-shadow-md transition duration-300 ease-out group-hover:scale-110 group-hover:drop-shadow-2xl group-hover:[transform:translateZ(60px)]"
        :class="tall ? 'text-3xl' : ''">
        {{ title }}
      </span>
    </component>
  </div>
</template>
