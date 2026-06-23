<template>
  <div class="score-badge-wrapper relative w-28 h-28 flex items-center justify-center">
    <!-- Centered Score Text -->
    <div class="absolute z-10 flex flex-col items-center justify-center">
      <span class="text-2xl font-extrabold tracking-tight text-white leading-none">{{ score }}</span>
      <span class="text-[9px] text-gray-400 font-bold uppercase mt-0.5">Rating</span>
    </div>

    <!-- TresJS Canvas inside ClientOnly wrapper -->
    <ClientOnly>
      <TresCanvas alpha class="w-full h-full absolute inset-0 pointer-events-none">
        <TresPerspectiveCamera :position="[0, 0, 2.5]" />
        <TresDirectionalLight :position="[2, 2, 2]" :intensity="1.5" />
        <TresAmbientLight :intensity="0.6" />

        <TresMesh :rotation="rotation">
          <TresTorusGeometry :args="[0.75, 0.08, 16, 64]" />
          <TresMeshStandardMaterial
            :color="badgeColor"
            :roughness="0.1"
            :metalness="0.9"
          />
        </TresMesh>
      </TresCanvas>

      <template #fallback>
        <!-- Pure CSS fallback: animated ring -->
        <div
          class="absolute inset-0 rounded-full border-4 border-dashed animate-spin"
          :style="{ borderColor: badgeColor + '66', animationDuration: '12s' }"
        />
      </template>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps<{ score: number }>()

const badgeColor = computed(() => {
  if (props.score >= 8.5) return '#F59E0B'
  if (props.score >= 7.5) return '#3B82F6'
  return '#E50914'
})

const rotation = ref<[number, number, number]>([0.5, 0.5, 0])

let rafId: number
let lastTime = 0

function animate(time: number) {
  const delta = Math.min((time - lastTime) / 1000, 0.1) // seconds, capped
  lastTime = time
  rotation.value = [
    rotation.value[0] + delta * 0.4,
    rotation.value[1] + delta * 0.2,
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
</script>
