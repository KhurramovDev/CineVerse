<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
    <!-- Search Banner -->
    <div class="max-w-2xl mx-auto text-center space-y-4">
      <h1 class="text-3xl sm:text-4xl font-extrabold tracking-tight">{{ $t('nav.search') }}</h1>
      <p class="text-xs text-gray-400">Discover hundreds of trailers, reviews, and TV show seasons instantly.</p>
      
      <!-- Input Field -->
      <div class="relative w-full shadow-2xl rounded-2xl overflow-hidden border border-gray-800 focus-within:border-red-500 transition-colors">
        <input 
          v-model="searchQuery" 
          @input="handleInput" 
          :placeholder="$t('search.placeholder')"
          class="w-full bg-[#121826]/90 text-white placeholder-gray-500 pl-12 pr-4 py-4 outline-none text-sm"
        />
        <LucideSearch class="w-5 h-5 text-gray-500 absolute left-4 top-[17px]" />
      </div>
    </div>

    <!-- Category Tabs -->
    <div class="flex justify-center space-x-2 border-b border-gray-900 pb-4">
      <button 
        v-for="tab in ['All', 'Movies', 'Series']" 
        :key="tab" 
        @click="activeTab = tab"
        :class="['px-4 py-2 rounded-lg text-xs font-bold transition-all border', activeTab === tab ? 'bg-red-600 border-red-500 text-white shadow-lg shadow-red-600/20' : 'bg-transparent border-transparent text-gray-400 hover:text-white']"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Search Results Grid -->
    <div v-if="hasResults" class="space-y-12">
      
      <!-- Movies results -->
      <div v-if="(activeTab === 'All' || activeTab === 'Movies') && results.movies.length > 0" class="space-y-4">
        <h2 class="text-lg font-bold border-l-4 border-red-600 pl-3">Movies</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          <div v-for="movie in results.movies" :key="movie.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all hover:-translate-y-1 shadow-lg">
            <NuxtLink :to="`/movies/${movie.slug}`">
              <div class="relative pt-[145%]">
                <img :src="movie.poster" class="absolute inset-0 w-full h-full object-cover" />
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

      <!-- TV Shows results -->
      <div v-if="(activeTab === 'All' || activeTab === 'Series') && results.series.length > 0" class="space-y-4">
        <h2 class="text-lg font-bold border-l-4 border-red-600 pl-3">TV Series</h2>
        <div class="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-6">
          <div v-for="show in results.series" :key="show.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all hover:-translate-y-1 shadow-lg">
            <NuxtLink :to="`/series/${show.slug}`">
              <div class="relative pt-[56.25%]">
                <img :src="show.banner" class="absolute inset-0 w-full h-full object-cover" />
              </div>
              <div class="p-4">
                <h4 class="font-bold text-sm truncate text-white group-hover:text-red-500 transition-colors">{{ show.title }}</h4>
                <p class="text-gray-400 text-xs mt-1">{{ show.seasons.length }} Seasons &bull; {{ show.genres.join(', ') }}</p>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>

    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-20 bg-[#121826]/10 border border-gray-900 rounded-2xl max-w-lg mx-auto">
      <LucideSearch class="w-12 h-12 text-gray-700 mx-auto mb-4" />
      <h3 class="font-bold text-gray-400">Search for Anything</h3>
      <p class="text-xs text-gray-600 mt-1">Start typing your queries above to search in CineVerse.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search as LucideSearch } from 'lucide-vue-next'

const searchQuery = ref('')
const activeTab = ref('All')
const results = ref({
  movies: [] as any[],
  series: [] as any[]
})

const hasResults = computed(() => results.value.movies.length > 0 || results.value.series.length > 0)

// Debounced Input search trigger
let timeout: any = null
const handleInput = () => {
  if (timeout) clearTimeout(timeout)
  timeout = setTimeout(async () => {
    const res = await $fetch<any>(`/api/search?q=${searchQuery.value}`)
    if (res.success) {
      results.value = res.data
    }
  }, 350) // 350ms debounce
}
</script>
