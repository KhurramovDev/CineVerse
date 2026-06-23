<template>
  <div class="trending-title-3d flex items-center space-x-6 py-4">
    <!-- Inline 3D Animation Widget -->
    <ClientOnly>
      <div class="w-16 h-16 relative flex-shrink-0">
        <TresCanvas alpha class="w-full h-full absolute inset-0">
          <TresPerspectiveCamera :position="[0, 0, 2]" />
          <TresDirectionalLight :position="[1, 1, 1]" :intensity="2" />
          <TresAmbientLight :intensity="0.5" />

          <!-- Spinning 3D Star/Octahedron -->
          <TresMesh :rotation="rotation">
            <TresOctahedronGeometry :args="[0.5]" />
            <TresMeshStandardMaterial 
              color="#E50914" 
              :roughness="0.2" 
              :metalness="0.8" 
            />
          </TresMesh>
        </TresCanvas>
      </div>
    </ClientOnly>

    <!-- Main Title Content -->
    <div class="space-y-1">
      <span class="text-[10px] font-extrabold uppercase tracking-widest text-red-500 bg-red-600/10 px-2.5 py-0.5 rounded border border-red-500/20">
        {{ badge }}
      </span>
      <h2 class="text-xl sm:text-2xl font-black tracking-tight text-white">{{ title }}</h2>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineProps<{
  title: string
  badge: string
}>()

const rotation = ref<[number, number, number]>([0, 0, 0])

let rafId: number
let lastTime = 0
function animate(time: number) {
  const delta = Math.min((time - lastTime) / 1000, 0.1)
  lastTime = time
  rotation.value = [
    rotation.value[0] + delta * 0.8,
    rotation.value[1] + delta * 0.4,
    rotation.value[2] + delta * 0.2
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
</script>
