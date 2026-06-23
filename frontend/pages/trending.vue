<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
    <!-- Header -->
    <div class="border-b border-gray-900 pb-6">
      <TrendingTitle3D title="Trending Now" badge="Hot & Popular" />
      <p class="text-xs text-gray-400 mt-2">The most watched movies and TV series on CineVerse Pro this week.</p>
    </div>

    <!-- Trending Movies -->
    <div class="space-y-6">
      <div class="flex items-center space-x-2">
        <LucideFlame class="w-5 h-5 text-red-500" />
        <h2 class="text-xl font-bold tracking-tight">Trending Movies</h2>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <div v-for="(movie, idx) in trendingMovies" :key="movie.id" class="group relative bg-[#121826] rounded-xl overflow-hidden border border-gray-800/60 hover:border-red-500/50 transition-all hover:-translate-y-1 shadow-lg">
          <NuxtLink :to="`/movies/${movie.slug}`">
            <div class="relative pt-[145%]">
              <img :src="movie.poster" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <!-- Rank badge -->
              <div class="absolute top-2 left-2 w-7 h-7 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-xs shadow-lg">
                #{{ idx + 1 }}
              </div>
              <div class="absolute top-2 right-2 px-1.5 py-0.5 bg-black/75 rounded text-[10px] font-bold text-yellow-500">★ {{ movie.rating }}</div>
            </div>
            <div class="p-4">
              <h4 class="font-bold text-sm truncate text-white group-hover:text-red-500 transition-colors">{{ movie.title }}</h4>
              <p class="text-gray-400 text-[10px] mt-1">{{ movie.releaseYear }} &bull; {{ movie.genres.join(', ') }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Trending TV Shows -->
    <div class="space-y-6">
      <div class="flex items-center space-x-2">
        <LucideTv class="w-5 h-5 text-red-500" />
        <h2 class="text-xl font-bold tracking-tight">Trending TV Shows</h2>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="(series, idx) in trendingSeries" :key="series.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800 hover:border-red-500/50 transition-all hover:-translate-y-1 shadow-lg flex flex-col sm:flex-row">
          <div class="sm:w-1/3 relative pt-[56.25%] sm:pt-0 min-h-[140px]">
            <img :src="series.poster" class="absolute inset-0 w-full h-full object-cover" />
            <div class="absolute top-2 left-2 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-xs shadow-lg">
              #{{ idx + 1 }}
            </div>
          </div>
          <div class="p-4 flex-grow flex flex-col justify-between">
            <div>
              <h4 class="font-bold text-sm text-white group-hover:text-red-500 transition-colors">{{ series.title }}</h4>
              <p class="text-gray-400 text-[10px] mt-1">{{ series.seasons.length }} Seasons &bull; {{ series.genres.join(', ') }}</p>
              <p class="text-gray-500 text-xs mt-2 line-clamp-2">{{ series.description }}</p>
            </div>
            <NuxtLink :to="`/series/${series.slug}`" class="text-xs text-red-400 font-semibold hover:underline mt-4 inline-block">
              Explore Episodes &rarr;
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSeoMeta } from 'nuxt/app'
import TrendingTitle3D from '@/components/3d/TrendingTitle3D.vue'
import { Flame as LucideFlame, Tv as LucideTv } from 'lucide-vue-next'

const trendingMovies = ref<any[]>([])
const trendingSeries = ref<any[]>([])

useSeoMeta({
  title: 'Trending Movies & Shows — CineVerse Pro',
  description: 'See the most popular movies and TV series trending right now on CineVerse Pro.'
})

onMounted(async () => {
  // Fetch from mock API
  const movieRes = await $fetch<any>('/api/movies/trending')
  if (movieRes.success) {
    trendingMovies.value = movieRes.data
  }
  
  const seriesRes = await $fetch<any>('/api/series')
  if (seriesRes.success) {
    // Treat the first few series as trending for mock purpose
    trendingSeries.value = seriesRes.data.slice(0, 3)
  }
})
</script>
