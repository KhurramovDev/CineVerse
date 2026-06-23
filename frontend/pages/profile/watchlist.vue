<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
    <!-- Header -->
    <div class="border-b border-gray-900 pb-6 flex items-center justify-between">
      <div>
        <h1 class="text-3xl font-extrabold tracking-tight">My Watchlist</h1>
        <p class="text-xs text-gray-400 mt-1">Titles you've saved to watch later.</p>
      </div>
      <div v-if="authStore.currentProfile" class="flex items-center space-x-2 bg-gray-900/60 border border-gray-800 rounded-lg px-3 py-1.5 text-xs text-gray-300">
        <img :src="authStore.currentProfile.avatar" class="w-5 h-5 rounded-full object-cover" />
        <span>{{ authStore.currentProfile.name }}</span>
      </div>
    </div>

    <!-- Items Grid -->
    <div v-if="items.length > 0" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      <div v-for="item in items" :key="item.id" class="group bg-[#121826] rounded-xl overflow-hidden border border-gray-800/60 hover:border-red-500/50 transition-all hover:-translate-y-1 shadow-lg relative">
        <NuxtLink :to="item.isSeries ? `/series/${item.slug}` : `/movies/${item.slug}`">
          <div class="relative pt-[145%]">
            <img :src="item.poster" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
            <div v-if="!item.isSeries" class="absolute top-2 right-2 px-1.5 py-0.5 bg-black/75 rounded text-[10px] font-bold text-yellow-500">★ {{ item.rating }}</div>
          </div>
          <div class="p-4 pr-10">
            <h4 class="font-bold text-sm truncate text-white group-hover:text-red-500 transition-colors">{{ item.title }}</h4>
            <p class="text-gray-400 text-[10px] mt-1">{{ item.isSeries ? 'TV Series' : 'Movie' }} &bull; {{ item.genres[0] }}</p>
          </div>
        </NuxtLink>
        
        <!-- Quick remove button -->
        <button @click="removeItem(item.id)" class="absolute bottom-4 right-4 w-6 h-6 rounded-full bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white transition-colors flex items-center justify-center border border-red-500/30">
          <LucideTrash class="w-3.5 h-3.5" />
        </button>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-20 bg-[#121826]/20 border border-gray-900 rounded-2xl">
      <LucideFilm class="w-12 h-12 text-gray-600 mx-auto mb-4" />
      <h3 class="font-bold text-lg text-gray-300">Your Watchlist is Empty</h3>
      <p class="text-xs text-gray-500 mt-1">Start exploring and add movies or TV series to keep track of them here.</p>
      <div class="mt-6">
        <NuxtLink to="/movies" class="bg-red-600 hover:bg-red-700 transition-colors text-white text-xs font-bold px-6 py-2.5 rounded-lg">
          Browse Movies
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'nuxt/app'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { useSeoMeta } from 'nuxt/app'
import { Film as LucideFilm, Trash as LucideTrash } from 'lucide-vue-next'
import { mockMovies, mockSeries } from '@/composables/data'

const router = useRouter()
const authStore = useAuthStore()
const uiStore = useUiStore()

const items = ref<any[]>([])

useSeoMeta({
  title: 'My Watchlist — CineVerse Pro',
  description: 'Manage the list of movies and shows you want to watch on CineVerse Pro.'
})

const loadWatchlist = () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }

  // Load from local storage or mock standard ones if empty
  const profileId = authStore.currentProfile?.id || 'default'
  const key = `cv_watchlist_${profileId}`
  
  if (import.meta.client) {
    const stored = localStorage.getItem(key)
    if (stored) {
      const ids = JSON.parse(stored) as string[]
      items.value = [
        ...mockMovies.filter(m => ids.includes(m.id)).map(m => ({ ...m, isSeries: false })),
        ...mockSeries.filter(s => ids.includes(s.id)).map(s => ({ ...s, isSeries: true }))
      ]
    } else {
      // Fallback: mock first few movies for dynamic content demonstration
      items.value = mockMovies.slice(1, 3).map(m => ({ ...m, isSeries: false }))
      localStorage.setItem(key, JSON.stringify(items.value.map(i => i.id)))
    }
  }
}

const removeItem = (id: string) => {
  const profileId = authStore.currentProfile?.id || 'default'
  const key = `cv_watchlist_${profileId}`
  
  items.value = items.value.filter(item => item.id !== id)
  
  if (import.meta.client) {
    localStorage.setItem(key, JSON.stringify(items.value.map(i => i.id)))
  }

  uiStore.addNotification({
    title: 'Removed from Watchlist',
    message: 'Watchlist updated successfully.'
  })
}

onMounted(() => {
  loadWatchlist()
})
</script>
