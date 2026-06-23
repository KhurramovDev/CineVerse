<template>
  <div class="hero-banner-3d-wrapper relative w-full h-[65vh] overflow-hidden flex items-center justify-center bg-[#0B0F19]">
    <!-- Ambient 3D Background Canvas -->
    <ClientOnly>
      <div class="absolute inset-0 z-0 opacity-40">
        <TresCanvas alpha class="w-full h-full">
          <TresPerspectiveCamera :position="[0, 0, 5]" />
          <TresDirectionalLight :position="[2, 2, 2]" :intensity="1.5" />
          <TresAmbientLight :intensity="0.5" />

          <!-- Dynamic floating rings/particles -->
          <TresGroup :rotation="groupRotation">
            <TresMesh v-for="(pos, idx) in spherePositions" :key="idx" :position="pos">
              <TresSphereGeometry :args="[0.15, 16, 16]" />
              <TresMeshStandardMaterial 
                :color="themeColor" 
                :roughness="0.1" 
                :metalness="0.8" 
              />
            </TresMesh>
          </TresGroup>
        </TresCanvas>
      </div>
      <template #fallback>
        <div class="absolute inset-0 bg-gradient-to-tr from-red-900/10 via-transparent to-blue-900/10 animate-pulse"></div>
      </template>
    </ClientOnly>

    <!-- Content overlay with CSS parallax card -->
    <div 
      class="max-w-5xl mx-auto px-4 w-full z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
      @mousemove="handleMouseMove" 
      @mouseleave="handleMouseLeave"
    >
      <div class="space-y-4">
        <span class="text-xs px-2.5 py-1 bg-red-600/20 text-red-500 border border-red-500/30 rounded-full font-bold uppercase tracking-wider">
          Featured
        </span>
        <h1 class="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
          {{ title }}
        </h1>
        <p class="text-gray-300 text-sm sm:text-base leading-relaxed line-clamp-3">
          {{ description }}
        </p>
        <div class="flex items-center space-x-4 pt-2">
          <button @click="$emit('play')" class="flex items-center space-x-2 bg-red-600 hover:bg-red-700 transition-all text-white font-bold text-xs px-6 py-3 rounded-lg shadow-lg shadow-red-600/30">
            <LucidePlay class="w-4 h-4 fill-white" />
            <span>Play Trailer</span>
          </button>
          <NuxtLink :to="`/movies/${slug}`" class="flex items-center space-x-2 bg-gray-800/80 hover:bg-gray-700/80 transition-all text-white font-bold text-xs px-6 py-3 rounded-lg border border-gray-700">
            <span>More Info</span>
          </NuxtLink>
        </div>
      </div>

      <!-- Interactive 3D Poster card -->
      <div class="hidden md:flex justify-center" style="perspective: 1000px;">
        <div 
          class="w-72 h-[420px] rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 ease-out border border-gray-800"
          :style="cardStyle"
        >
          <img :src="poster" class="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { Play as LucidePlay } from 'lucide-vue-next'

const props = withDefaults(defineProps<{
  title: string
  description: string
  poster: string
  slug: string
  themeColor?: string
}>(), {
  themeColor: '#E50914'
})

defineEmits(['play'])

// 3D Canvas properties
const groupRotation = ref<[number, number, number]>([0, 0, 0])
const spherePositions = ref<[number, number, number][]>([])

// Generate random sphere positions on client
onMounted(() => {
  spherePositions.value = Array.from({ length: 15 }, () => [
    (Math.random() - 0.5) * 6,
    (Math.random() - 0.5) * 4,
    (Math.random() - 0.5) * 4
  ])
})

// Animate 3D group
let rafId: number
let lastTime = 0
function animate(time: number) {
  const delta = Math.min((time - lastTime) / 1000, 0.1)
  lastTime = time
  groupRotation.value = [
    groupRotation.value[0] + delta * 0.1,
    groupRotation.value[1] + delta * 0.15,
    0
  ]
  rafId = requestAnimationFrame(animate)
}

onMounted(() => {
  rafId = requestAnimationFrame((t) => {
    lastTime = t
    rafId = requestAnimationFrame(animate)
  })
})

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId)
})

// Mouse Interaction
const tiltX = ref(0)
const tiltY = ref(0)

const handleMouseMove = (e: MouseEvent) => {
  const rect = e.currentTarget ? (e.currentTarget as HTMLElement).getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 }
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2
  
  tiltX.value = (y / (rect.height / 2)) * -15 // max 15 deg
  tiltY.value = (x / (rect.width / 2)) * 15
}

const handleMouseLeave = () => {
  tiltX.value = 0
  tiltY.value = 0
}

const cardStyle = computed(() => {
  return {
    transform: `rotateX(${tiltX.value}deg) rotateY(${tiltY.value}deg) scale3d(1.03, 1.03, 1.03)`,
    boxShadow: `0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 40px ${props.themeColor}33`
  }
})
</script>
