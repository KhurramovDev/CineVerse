<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-900 pb-6">
      <div>
        <h1 class="text-3xl font-extrabold tracking-tight">Browse {{ $t('nav.movies') }}</h1>
        <p class="text-xs text-gray-400 mt-1">Explore our cinematic universe and find your next favorite story.</p>
      </div>

      <!-- Quick Genre Filters -->
      <div class="flex flex-wrap gap-2">
        <button 
          v-for="genre in availableGenres" 
          :key="genre" 
          @click="toggleGenre(genre)"
          :class="['px-3 py-1.5 rounded-full text-xs font-semibold border transition-all', activeGenre === genre ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/30' : 'bg-gray-800/40 border-gray-800 text-gray-300 hover:border-gray-700']"
        >
          {{ genre }}
        </button>
      </div>
    </div>

    <!-- Active filters bar -->
    <div class="flex flex-wrap gap-4 items-center bg-[#121826]/40 border border-gray-900 rounded-xl p-4 text-xs">
      <div class="flex items-center space-x-2">
        <span class="text-gray-400 font-medium">Release Year:</span>
        <select v-model="filterYear" class="bg-[#121826] border border-gray-800 text-white rounded px-2 py-1 outline-none cursor-pointer">
          <option value="">All Years</option>
          <option v-for="year in years" :key="year" :value="year">{{ year }}</option>
        </select>
      </div>

      <div class="flex items-center space-x-2">
        <span class="text-gray-400 font-medium">Min Rating:</span>
        <select v-model="filterRating" class="bg-[#121826] border border-gray-800 text-white rounded px-2 py-1 outline-none cursor-pointer">
          <option value="0">Any Score</option>
          <option value="8">8.0+ Stars</option>
          <option value="8.5">8.5+ Stars</option>
        </select>
      </div>
    </div>

    <!-- Movie Grid -->
    <div v-if="filteredMovies.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      <div v-for="movie in filteredMovies" :key="movie.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800/60 hover:border-gray-700/60 transition-all hover:-translate-y-1 shadow-lg">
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

    <!-- Empty State -->
    <div v-else class="text-center py-20 bg-[#121826]/20 border border-gray-900 rounded-2xl">
      <LucideFilm class="w-12 h-12 text-gray-600 mx-auto mb-4" />
      <h3 class="font-bold text-lg text-gray-300">No Movies Found</h3>
      <p class="text-xs text-gray-500 mt-1">Try expanding your search filter tags.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Film as LucideFilm } from 'lucide-vue-next'
import { mockMovies } from '@/composables/data'

const activeGenre = ref('All')
const filterYear = ref('')
const filterRating = ref('0')

const availableGenres = ['All', 'Sci-Fi', 'Adventure', 'Drama', 'Biography', 'Action', 'Animation']
const years = [2024, 2023, 2018, 2014, 2008]

const toggleGenre = (genre: string) => {
  activeGenre.value = genre
}

const filteredMovies = computed(() => {
  return mockMovies.filter(movie => {
    // Genre match
    const genreMatch = activeGenre.value === 'All' || movie.genres.includes(activeGenre.value)
    
    // Year match
    const yearMatch = !filterYear.value || movie.releaseYear === parseInt(filterYear.value)
    
    // Rating match
    const ratingMatch = movie.rating >= parseFloat(filterRating.value)
    
    return genreMatch && yearMatch && ratingMatch
  })
})
</script>
