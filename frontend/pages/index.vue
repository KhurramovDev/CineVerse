<template>
  <div class="space-y-16 pb-20">
    <!-- Hero featured section -->
    <HeroBanner3D
      v-if="featuredMovie"
      :title="featuredMovie.title"
      :description="featuredMovie.description"
      :poster="featuredMovie.poster"
      :slug="featuredMovie.slug"
      theme-color="#E50914"
      @play="playTrailer(featuredMovie)"
    />

    <!-- Continue Watching Section -->
    <section v-if="authStore.isAuthenticated" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl sm:text-2xl font-bold tracking-tight">{{ $t('home.continueWatching') }}</h2>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
        <div v-for="movie in mockMovies.slice(2, 4)" :key="'cw-' + movie.id" class="group relative bg-[#121826] rounded-lg overflow-hidden border border-gray-800/50 hover:border-red-500/50 transition-colors">
          <div class="relative pt-[140%]">
            <img :src="movie.poster" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <!-- Play hover overlay -->
            <div class="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <button @click="playTrailer(movie)" class="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white glow-red">
                <LucidePlay class="w-5 h-5 fill-white ml-0.5" />
              </button>
            </div>
          </div>
          <!-- Progress bar -->
          <div class="h-1.5 w-full bg-gray-800 relative">
            <div class="h-full bg-red-600" style="width: 65%;"></div>
          </div>
          <div class="p-3 text-xs">
            <h4 class="font-bold truncate text-gray-200">{{ movie.title }}</h4>
            <p class="text-gray-500 mt-0.5">34 minutes left</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Trending Movies -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl sm:text-2xl font-bold tracking-tight">{{ $t('home.popular') }}</h2>
        <NuxtLink to="/movies" class="text-xs text-red-500 hover:underline">See All</NuxtLink>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        <div v-for="movie in mockMovies" :key="movie.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all hover:-translate-y-1 shadow-lg">
          <NuxtLink :to="`/movies/${movie.slug}`">
            <div class="relative pt-[145%]">
              <img :src="movie.poster" class="absolute inset-0 w-full h-full object-cover" />
              <div class="absolute top-2 right-2 px-1.5 py-0.5 bg-black/75 rounded text-[10px] font-bold text-yellow-500">★ {{ movie.rating }}</div>
            </div>
            <div class="p-4">
              <h4 class="font-bold text-xs sm:text-sm truncate text-white group-hover:text-red-500 transition-colors">{{ movie.title }}</h4>
              <p class="text-gray-400 text-[10px] mt-1">{{ movie.releaseYear }} &bull; {{ movie.genres[0] }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Trending TV Shows -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl sm:text-2xl font-bold tracking-tight">{{ $t('home.popularSeries') }}</h2>
        <NuxtLink to="/series" class="text-xs text-red-500 hover:underline">See All</NuxtLink>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-6">
        <div v-for="series in mockSeries" :key="series.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all hover:-translate-y-1 shadow-lg">
          <NuxtLink :to="`/series/${series.slug}`">
            <div class="relative pt-[56.25%]">
              <img :src="series.banner" class="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div class="p-4">
              <h4 class="font-bold text-sm truncate text-white group-hover:text-red-500 transition-colors">{{ series.title }}</h4>
              <p class="text-gray-400 text-xs mt-1">{{ series.seasons.length }} Seasons &bull; {{ series.genres.join(', ') }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Latest Reviews Row -->
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="text-xl sm:text-2xl font-bold tracking-tight mb-6">{{ $t('home.latestReviews') }}</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div v-for="rev in mockReviews" :key="rev.id" class="glass-card rounded-xl p-6 border border-gray-800">
          <div class="flex items-center space-x-3 mb-4">
            <img :src="rev.avatar" class="w-10 h-10 rounded-full object-cover" />
            <div>
              <h4 class="font-semibold text-sm">{{ rev.userName }}</h4>
              <span class="text-xs text-gray-400">Reviewed Dune: Part Two</span>
            </div>
            <div class="ml-auto bg-red-600/20 text-red-500 text-xs px-2 py-0.5 rounded font-bold border border-red-500/30">★ {{ rev.rating }}/10</div>
          </div>
          <h3 class="font-bold text-base mb-2 text-white">{{ rev.title }}</h3>
          <p class="text-gray-400 text-xs leading-relaxed line-clamp-3">{{ rev.content }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { Play as LucidePlay, Info as LucideInfo } from 'lucide-vue-next'
import HeroBanner3D from '@/components/3d/HeroBanner3D.vue'
import { mockMovies, mockSeries, mockReviews } from '@/composables/data'

const authStore = useAuthStore()
const uiStore = useUiStore()

const featuredMovie = computed(() => mockMovies[0] || null)

const playTrailer = (movie: any) => {
  uiStore.openTrailer(movie.youtubeUrl || movie.trailerUrl, movie.title)
}
</script>
