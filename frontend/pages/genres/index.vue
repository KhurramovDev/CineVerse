<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
    <!-- Header -->
    <div class="border-b border-gray-900 pb-6">
      <h1 class="text-3xl font-extrabold tracking-tight">Explore by Genre</h1>
      <p class="text-xs text-gray-400 mt-1">Browse catalog by your favorite genre themes and settings.</p>
    </div>

    <!-- Genres Grid -->
    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
      <NuxtLink 
        v-for="genre in genresWithCounts" 
        :key="genre.name" 
        :to="`/genres/${genre.slug}`"
        class="group relative h-36 rounded-2xl overflow-hidden p-6 flex flex-col justify-end border border-gray-800/80 hover:border-red-500/50 transition-all shadow-xl"
      >
        <!-- Background Gradient -->
        <div :class="['absolute inset-0 bg-gradient-to-br opacity-40 group-hover:opacity-60 transition-opacity', genre.gradient]"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/40 to-transparent"></div>

        <div class="z-10 space-y-1">
          <h3 class="font-bold text-base text-white group-hover:text-red-500 transition-colors">{{ genre.name }}</h3>
          <p class="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">{{ genre.count }} Titles</p>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useSeoMeta } from 'nuxt/app'
import { mockMovies, mockSeries } from '@/composables/data'

useSeoMeta({
  title: 'Movie & Series Genres — CineVerse Pro',
  description: 'Browse movies and TV shows sorted by genres like Sci-Fi, Action, Drama, and Comedy on CineVerse Pro.'
})

// Unique genres and counts
const genresWithCounts = computed(() => {
  const allGenresMap: Record<string, number> = {}
  
  // Count movies
  mockMovies.forEach(m => {
    m.genres.forEach(g => {
      allGenresMap[g] = (allGenresMap[g] || 0) + 1
    })
  })

  // Count series
  mockSeries.forEach(s => {
    s.genres.forEach(g => {
      allGenresMap[g] = (allGenresMap[g] || 0) + 1
    })
  })

  // Map to list with styling gradients
  const gradients = [
    'from-blue-600 to-purple-600',
    'from-red-600 to-orange-600',
    'from-green-600 to-teal-600',
    'from-yellow-600 to-amber-600',
    'from-indigo-600 to-purple-600',
    'from-pink-600 to-rose-600',
    'from-emerald-600 to-cyan-600',
  ]

  return Object.keys(allGenresMap).map((name, index) => ({
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    count: allGenresMap[name],
    gradient: gradients[index % gradients.length]
  }))
})
</script>
