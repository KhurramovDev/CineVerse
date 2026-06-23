<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
    <!-- Header -->
    <div class="border-b border-gray-900 pb-6">
      <span class="text-xs px-2.5 py-1 bg-green-600/20 text-green-500 border border-green-500/30 rounded-full font-bold uppercase tracking-wider">
        Fresh Additions
      </span>
      <h1 class="text-3xl font-extrabold tracking-tight mt-2">New Releases</h1>
      <p class="text-xs text-gray-400 mt-1">Check out the latest movies and TV series added to CineVerse Pro.</p>
    </div>

    <!-- Latest Additions -->
    <div class="space-y-6">
      <div class="flex items-center space-x-2">
        <LucideCalendar class="w-5 h-5 text-green-500" />
        <h2 class="text-xl font-bold tracking-tight">Newly Released Movies</h2>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <div v-for="movie in latestMovies" :key="movie.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800/60 hover:border-green-500/50 transition-all hover:-translate-y-1 shadow-lg">
          <NuxtLink :to="`/movies/${movie.slug}`">
            <div class="relative pt-[145%]">
              <img :src="movie.poster" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <!-- New Badge -->
              <div class="absolute top-2 left-2 px-1.5 py-0.5 bg-green-600 text-white rounded text-[9px] font-bold uppercase tracking-wider shadow-lg">
                New
              </div>
              <div class="absolute top-2 right-2 px-1.5 py-0.5 bg-black/75 rounded text-[10px] font-bold text-yellow-500">★ {{ movie.rating }}</div>
            </div>
            <div class="p-4">
              <h4 class="font-bold text-sm truncate text-white group-hover:text-green-500 transition-colors">{{ movie.title }}</h4>
              <p class="text-gray-400 text-[10px] mt-1">{{ movie.releaseYear }} &bull; {{ movie.genres.join(', ') }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSeoMeta } from 'nuxt/app'
import { Calendar as LucideCalendar } from 'lucide-vue-next'

const latestMovies = ref<any[]>([])

useSeoMeta({
  title: 'New Releases — CineVerse Pro',
  description: 'Discover the latest movies and shows recently added to CineVerse Pro.'
})

onMounted(async () => {
  const res = await $fetch<any>('/api/movies/latest')
  if (res.success) {
    latestMovies.value = res.data
  }
})
</script>
