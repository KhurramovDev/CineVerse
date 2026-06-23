<template>
  <div v-if="series" class="pb-20">
    <!-- Cover banner -->
    <div class="relative h-[45vh] w-full overflow-hidden flex items-end pb-8">
      <div class="absolute inset-0">
        <img :src="series.banner" class="w-full h-full object-cover filter brightness-[0.25]" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent"></div>
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <span class="text-[10px] px-2 py-0.5 bg-red-600/20 text-red-500 border border-red-500/30 rounded font-bold uppercase tracking-wider">Series</span>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mt-2 mb-1">{{ series.title }}</h1>
        <p class="text-xs text-gray-400 font-semibold">{{ series.genres.join(', ') }}</p>
      </div>
    </div>

    <!-- Details Grid -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 space-y-8">
        
        <!-- Synopsis -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold border-b border-gray-900 pb-2">Synopsis</h2>
          <p class="text-gray-300 text-sm leading-relaxed">{{ series.description }}</p>
        </div>

        <!-- Interactive Seasons switcher -->
        <div v-if="series.seasons.length > 0" class="space-y-6">
          <div class="flex items-center justify-between border-b border-gray-900 pb-2">
            <h2 class="text-xl font-bold">Episodes</h2>
            
            <!-- Seasons Dropdown -->
            <select v-model="selectedSeasonIndex" class="bg-[#121826] border border-gray-800 text-white rounded px-3 py-1.5 text-xs outline-none cursor-pointer focus:border-red-500">
              <option v-for="(season, index) in series.seasons" :key="season.seasonNumber" :value="index">
                {{ season.title }}
              </option>
            </select>
          </div>

          <!-- Episodes list -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div v-for="ep in activeSeason.episodes" :key="ep.episodeNumber" class="group bg-[#121826]/40 border border-gray-900 hover:border-gray-800 rounded-xl p-4 flex items-center justify-between transition-colors">
              <div class="space-y-1">
                <span class="text-[10px] text-red-500 font-semibold">Episode {{ ep.episodeNumber }}</span>
                <h4 class="font-bold text-xs sm:text-sm text-gray-200 group-hover:text-white transition-colors truncate max-w-[200px]">{{ ep.title }}</h4>
                <p class="text-[10px] text-gray-500">{{ ep.duration }} minutes</p>
              </div>

              <!-- Play Episode trigger -->
              <button @click="playEpisode(ep)" class="w-10 h-10 bg-gray-800 group-hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-all transform group-hover:scale-105 shadow-lg group-hover:shadow-red-600/30">
                <LucidePlay class="w-4 h-4 fill-white ml-0.5" />
              </button>
            </div>
          </div>
        </div>

      </div>

      <!-- Right Panel: Side Poster -->
      <div>
        <div class="w-full rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
          <img :src="series.poster" class="w-full object-cover" />
        </div>
      </div>
    </div>
  </div>

  <div v-else class="min-h-[80vh] flex items-center justify-center">
    <div class="animate-spin rounded-full h-8 w-8 border-2 border-red-600 border-t-transparent"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useSeoMeta, useHead } from 'nuxt/app'
import { useUiStore } from '@/stores/ui'
import { Play as LucidePlay } from 'lucide-vue-next'

const route = useRoute()
const uiStore = useUiStore()

const slug = route.params.slug as string
const series = ref<any>(null)
const selectedSeasonIndex = ref(0)

const activeSeason = computed(() => {
  if (!series.value || !series.value.seasons) return null
  return series.value.seasons[selectedSeasonIndex.value]
})

const fetchSeriesData = async () => {
  const res = await $fetch<any>(`/api/series/${slug}`)
  if (res.success && res.data) {
    series.value = res.data

    // Dynamic SEO Metadata
    useSeoMeta({
      title: `${series.value.title} — CineVerse Pro`,
      ogTitle: series.value.title,
      description: series.value.description,
      ogDescription: series.value.description,
      ogImage: series.value.poster,
      twitterCard: 'summary_large_image'
    })

    // Dynamic JSON-LD TVSeries Schema
    useHead({
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TVSeries',
            'name': series.value.title,
            'description': series.value.description,
            'image': series.value.poster,
            'numberOfSeasons': series.value.seasons.length,
            'genre': series.value.genres
          })
        }
      ]
    })
  }
}

const playEpisode = (ep: any) => {
  uiStore.openTrailer(ep.youtubeUrl, `${series.value.title} — ${activeSeason.value.title} Ep.${ep.episodeNumber}: ${ep.title}`)
}

onMounted(() => {
  fetchSeriesData()
})
</script>
