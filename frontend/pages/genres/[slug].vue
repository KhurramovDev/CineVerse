<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
    <!-- Header -->
    <div class="border-b border-gray-900 pb-6">
      <NuxtLink to="/genres" class="text-xs text-red-500 hover:underline flex items-center space-x-1 mb-2">
        <span>&larr;</span> <span>All Genres</span>
      </NuxtLink>
      <h1 class="text-3xl font-extrabold tracking-tight capitalize">{{ genreName }}</h1>
      <p class="text-xs text-gray-400 mt-1">Explore top titles belonging to the {{ genreName }} genre.</p>
    </div>

    <!-- Movies section -->
    <div class="space-y-6">
      <h2 class="text-xl font-bold tracking-tight text-white flex items-center space-x-2">
        <LucideFilm class="w-5 h-5 text-red-500" />
        <span>Movies</span>
      </h2>
      <div v-if="genreMovies.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <div v-for="movie in genreMovies" :key="movie.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800/60 hover:border-red-500/50 transition-all hover:-translate-y-1 shadow-lg">
          <NuxtLink :to="`/movies/${movie.slug}`">
            <div class="relative pt-[145%]">
              <img :src="movie.poster" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div class="absolute top-2 right-2 px-1.5 py-0.5 bg-black/75 rounded text-[10px] font-bold text-yellow-500">★ {{ movie.rating }}</div>
            </div>
            <div class="p-4">
              <h4 class="font-bold text-sm truncate text-white group-hover:text-red-500 transition-colors">{{ movie.title }}</h4>
              <p class="text-gray-400 text-[10px] mt-1">{{ movie.releaseYear }} &bull; {{ movie.genres.join(', ') }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
      <div v-else class="text-center py-10 bg-[#121826]/20 border border-gray-900 rounded-xl">
        <p class="text-xs text-gray-500">No movies found in this genre.</p>
      </div>
    </div>

    <!-- Series section -->
    <div class="space-y-6">
      <h2 class="text-xl font-bold tracking-tight text-white flex items-center space-x-2">
        <LucideTv class="w-5 h-5 text-red-500" />
        <span>TV Shows</span>
      </h2>
      <div v-if="genreSeries.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <div v-for="series in genreSeries" :key="series.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800/60 hover:border-red-500/50 transition-all hover:-translate-y-1 shadow-lg">
          <NuxtLink :to="`/series/${series.slug}`">
            <div class="relative pt-[145%]">
              <img :src="series.poster" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            </div>
            <div class="p-4">
              <h4 class="font-bold text-sm truncate text-white group-hover:text-red-500 transition-colors">{{ series.title }}</h4>
              <p class="text-gray-400 text-[10px] mt-1">{{ series.seasons.length }} Seasons &bull; {{ series.genres.join(', ') }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
      <div v-else class="text-center py-10 bg-[#121826]/20 border border-gray-900 rounded-xl">
        <p class="text-xs text-gray-500">No TV shows found in this genre.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useSeoMeta } from 'nuxt/app'
import { Film as LucideFilm, Tv as LucideTv } from 'lucide-vue-next'
import { mockMovies, mockSeries } from '@/composables/data'

const route = useRoute()
const slug = (route.params.slug as string).toLowerCase()

// Match slug to proper casing
const genreName = computed(() => {
  const allGenres = new Set<string>()
  mockMovies.forEach(m => m.genres.forEach(g => allGenres.add(g)))
  mockSeries.forEach(s => s.genres.forEach(g => allGenres.add(g)))
  
  const found = Array.from(allGenres).find(g => g.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug)
  return found || slug
})

const genreMovies = computed(() => {
  return mockMovies.filter(m => m.genres.some(g => g.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug))
})

const genreSeries = computed(() => {
  return mockSeries.filter(s => s.genres.some(g => g.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug))
})

useSeoMeta({
  title: computed(() => `${genreName.value} Movies & Shows — CineVerse Pro`),
  description: computed(() => `Browse the best ${genreName.value} movies and series on CineVerse Pro.`)
})
</script>
