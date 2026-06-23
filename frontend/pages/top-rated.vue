<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
    <!-- Header -->
    <div class="border-b border-gray-900 pb-6">
      <span class="text-xs px-2.5 py-1 bg-yellow-600/20 text-yellow-500 border border-yellow-500/30 rounded-full font-bold uppercase tracking-wider">
        Top Masterpieces
      </span>
      <h1 class="text-3xl font-extrabold tracking-tight mt-2">Top Rated</h1>
      <p class="text-xs text-gray-400 mt-1">Acclaimed films and television series with the highest community ratings.</p>
    </div>

    <!-- Top Movies -->
    <div class="space-y-6">
      <div class="flex items-center space-x-2">
        <LucideAward class="w-5 h-5 text-yellow-500" />
        <h2 class="text-xl font-bold tracking-tight">Top Rated Movies</h2>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <div v-for="movie in topMovies" :key="movie.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800/60 hover:border-yellow-500/50 transition-all hover:-translate-y-1 shadow-lg">
          <NuxtLink :to="`/movies/${movie.slug}`">
            <div class="relative pt-[145%]">
              <img :src="movie.poster" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <!-- Score badge overlay -->
              <div class="absolute top-2 right-2 px-2 py-1 bg-yellow-500 text-black rounded font-black text-xs shadow-lg">
                ★ {{ movie.rating.toFixed(1) }}
              </div>
            </div>
            <div class="p-4">
              <h4 class="font-bold text-sm truncate text-white group-hover:text-yellow-500 transition-colors">{{ movie.title }}</h4>
              <p class="text-gray-400 text-[10px] mt-1">{{ movie.releaseYear }} &bull; {{ movie.genres.join(', ') }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Top Series -->
    <div class="space-y-6">
      <div class="flex items-center space-x-2">
        <LucideAward class="w-5 h-5 text-yellow-500" />
        <h2 class="text-xl font-bold tracking-tight">Top Rated TV Shows</h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div v-for="series in topSeries" :key="series.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800 hover:border-yellow-500/50 transition-all shadow-lg flex p-4 space-x-4">
          <div class="w-24 h-36 flex-shrink-0 relative rounded-lg overflow-hidden">
            <img :src="series.poster" class="w-full h-full object-cover" />
          </div>
          <div class="flex-grow flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-start">
                <h4 class="font-bold text-base text-white group-hover:text-yellow-500 transition-colors">{{ series.title }}</h4>
                <span class="bg-yellow-500/25 border border-yellow-500/30 text-yellow-500 text-xs px-2 py-0.5 rounded font-bold">★ 9.2</span>
              </div>
              <p class="text-gray-400 text-xs mt-1">{{ series.seasons.length }} Seasons &bull; {{ series.genres.join(', ') }}</p>
              <p class="text-gray-500 text-xs mt-2 line-clamp-2">{{ series.description }}</p>
            </div>
            <NuxtLink :to="`/series/${series.slug}`" class="text-xs text-yellow-500 font-semibold hover:underline inline-block">
              View Seasons &rarr;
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
import { Award as LucideAward } from 'lucide-vue-next'

const topMovies = ref<any[]>([])
const topSeries = ref<any[]>([])

useSeoMeta({
  title: 'Top Rated Movies & Shows — CineVerse Pro',
  description: 'Explore the highest rated movies and TV series according to CineVerse Pro community reviews.'
})

onMounted(async () => {
  const movieRes = await $fetch<any>('/api/movies/top-rated')
  if (movieRes.success) {
    topMovies.value = movieRes.data
  }

  const seriesRes = await $fetch<any>('/api/series')
  if (seriesRes.success) {
    // For mock purposes, mock top-rated series list
    topSeries.value = seriesRes.data
  }
})
</script>
