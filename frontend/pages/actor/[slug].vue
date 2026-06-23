<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
    <!-- Header -->
    <div class="flex flex-col md:flex-row gap-8 items-center border-b border-gray-900 pb-8">
      <div class="w-32 h-32 bg-gray-800 rounded-full flex items-center justify-center text-5xl font-black text-white shadow-xl border border-gray-700">
        {{ actorInitials }}
      </div>
      <div class="space-y-3 text-center md:text-left">
        <span class="text-xs px-2.5 py-1 bg-red-600/20 text-red-500 border border-red-500/30 rounded-full font-bold uppercase tracking-wider">
          Actor
        </span>
        <h1 class="text-4xl font-extrabold tracking-tight text-white mt-1">{{ actorName }}</h1>
        <p class="text-xs text-gray-400">View filmography and featured roles on CineVerse Pro.</p>
      </div>
    </div>

    <!-- Filmography Grid -->
    <div class="space-y-6">
      <h2 class="text-xl font-bold tracking-tight text-white flex items-center space-x-2">
        <LucideFilm class="w-5 h-5 text-red-500" />
        <span>Featured Roles (Filmography)</span>
      </h2>
      <div v-if="actorMovies.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        <div v-for="movie in actorMovies" :key="movie.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800/60 hover:border-red-500/50 transition-all hover:-translate-y-1 shadow-lg">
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
      <div v-else class="text-center py-20 bg-[#121826]/20 border border-gray-900 rounded-2xl">
        <p class="text-xs text-gray-500">No movies found in our catalog for this actor.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useSeoMeta } from 'nuxt/app'
import { Film as LucideFilm } from 'lucide-vue-next'
import { mockMovies } from '@/composables/data'

const route = useRoute()
const slug = (route.params.slug as string).toLowerCase()

const toSlug = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, '-')

const actorName = computed(() => {
  let found = ''
  mockMovies.forEach(m => {
    const act = m.cast.find(c => toSlug(c) === slug)
    if (act) found = act
  })
  return found || slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
})

const actorInitials = computed(() => {
  const parts = actorName.value.split(' ')
  if (parts.length >= 2) return parts[0].charAt(0) + parts[1].charAt(0)
  return actorName.value.charAt(0)
})

const actorMovies = computed(() => {
  return mockMovies.filter(m => m.cast.some(c => toSlug(c) === slug))
})

useSeoMeta({
  title: computed(() => `${actorName.value} — Actor Profile | CineVerse Pro`),
  description: computed(() => `Explore the movies and roles of actor ${actorName.value} on CineVerse Pro.`)
})
</script>
