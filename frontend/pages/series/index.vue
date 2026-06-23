<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
    <div class="border-b border-gray-900 pb-6">
      <h1 class="text-3xl font-extrabold tracking-tight">Browse {{ $t('nav.series') }}</h1>
      <p class="text-xs text-gray-400 mt-1">Watch complete seasons, episodes, and trailers of trending TV shows.</p>
    </div>

    <!-- Series Grid -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      <div v-for="show in series" :key="show.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all hover:-translate-y-1 shadow-lg">
        <NuxtLink :to="`/series/${show.slug}`">
          <div class="relative pt-[56.25%]">
            <img :src="show.banner" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex flex-col justify-end p-4">
              <span class="text-[10px] px-1.5 py-0.5 bg-red-600 rounded text-white font-bold w-max mb-1.5 uppercase">Series</span>
              <h4 class="font-bold text-sm text-white truncate">{{ show.title }}</h4>
            </div>
          </div>
          <div class="p-4 flex items-center justify-between text-xs text-gray-400">
            <span>{{ show.seasons.length }} Season(s)</span>
            <span class="text-red-500 font-bold hover:underline">Watch &rarr;</span>
          </div>
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { mockSeries } from '@/composables/data'

const series = ref<any[]>([])

onMounted(() => {
  series.value = mockSeries
})
</script>
