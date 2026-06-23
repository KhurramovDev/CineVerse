<template>
  <div class="flex flex-col min-h-screen">
    <!-- Glassmorphism Navbar -->
    <header class="glass-navbar sticky top-0 z-40 w-full transition-all duration-300">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center space-x-2 text-2xl font-bold tracking-wider text-white">
          <span class="text-red-600">CINE</span><span>VERSE</span>
          <span class="text-xs px-1.5 py-0.5 bg-red-600 rounded text-white font-semibold">PRO</span>
        </NuxtLink>

        <!-- Navigation Links -->
        <nav class="hidden md:flex items-center space-x-6">
          <NuxtLink to="/" class="hover:text-red-500 transition-colors font-medium text-sm">{{ $t('nav.home') }}</NuxtLink>
          <NuxtLink to="/movies" class="hover:text-red-500 transition-colors font-medium text-sm">{{ $t('nav.movies') }}</NuxtLink>
          <NuxtLink to="/series" class="hover:text-red-500 transition-colors font-medium text-sm">{{ $t('nav.series') }}</NuxtLink>
          <NuxtLink to="/search" class="hover:text-red-500 transition-colors font-medium text-sm">{{ $t('nav.search') }}</NuxtLink>
          <NuxtLink v-if="authStore.isAdmin" to="/admin" class="text-red-400 hover:text-red-500 transition-colors font-semibold text-sm">{{ $t('nav.admin') }}</NuxtLink>
        </nav>

        <!-- Actions -->
        <div class="flex items-center space-x-4">
          <!-- Language Selector -->
          <div class="relative">
            <select v-model="currentLocale" @change="changeLocale" class="bg-[#121826] border border-gray-700 text-white rounded px-2 py-1 text-xs outline-none focus:border-red-500 cursor-pointer">
              <option value="en">EN</option>
              <option value="uz">UZ</option>
              <option value="ru">RU</option>
            </select>
          </div>

          <!-- Notification Bell -->
          <div v-if="authStore.isAuthenticated" class="relative cursor-pointer" @click="toggleNotifs">
            <LucideBell class="w-5 h-5 hover:text-red-500 transition-colors" />
            <span v-if="unreadCount > 0" class="absolute -top-1 -right-1 w-4 h-4 bg-red-600 text-[10px] flex items-center justify-center rounded-full text-white font-bold">{{ unreadCount }}</span>
            
            <!-- Notif Dropdown -->
            <div v-if="notifsOpen" class="absolute right-0 mt-2 w-80 glass-card rounded-lg p-4 shadow-2xl z-50 animate-fade-in border border-gray-800">
              <div class="flex justify-between items-center mb-2 pb-2 border-b border-gray-800">
                <span class="font-bold text-sm">Notifications</span>
                <button @click="markRead" class="text-xs text-red-400 hover:underline">Mark all read</button>
              </div>
              <div class="max-h-60 overflow-y-auto space-y-2">
                <div v-if="uiStore.notifications.length === 0" class="text-xs text-gray-400 text-center py-4">No notifications</div>
                <div v-for="notif in uiStore.notifications" :key="notif.id" :class="['p-2 rounded text-xs', notif.isRead ? 'bg-transparent' : 'bg-gray-800/40 border-l-2 border-red-600']">
                  <p class="font-bold text-gray-200">{{ notif.title }}</p>
                  <p class="text-gray-400 mt-0.5">{{ notif.message }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Profile / Auth Toggle -->
          <div v-if="authStore.isAuthenticated" class="relative group">
            <button class="flex items-center space-x-2 focus:outline-none">
              <img :src="authStore.currentProfile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80'" class="w-8 h-8 rounded-full border border-gray-700 object-cover" />
              <span class="hidden sm:inline text-xs font-semibold">{{ authStore.currentProfile?.name }}</span>
            </button>
            
            <!-- Dropdown Menu -->
            <div class="absolute right-0 mt-2 w-48 bg-[#121826]/95 border border-gray-800 rounded-md shadow-lg py-1 z-50 hidden group-hover:block hover:block">
              <div class="px-4 py-2 border-b border-gray-800">
                <p class="text-xs text-gray-400">Signed in as</p>
                <p class="text-xs font-bold truncate">{{ authStore.user?.email }}</p>
              </div>
              <NuxtLink to="/profile" class="block px-4 py-2 text-xs hover:bg-gray-800/50 transition-colors">Manage Profiles</NuxtLink>
              <NuxtLink to="/profile/watchlist" class="block px-4 py-2 text-xs hover:bg-gray-800/50 transition-colors">{{ $t('nav.watchlist') }}</NuxtLink>
              <NuxtLink to="/profile/favorites" class="block px-4 py-2 text-xs hover:bg-gray-800/50 transition-colors">{{ $t('nav.favorites') }}</NuxtLink>
              <NuxtLink to="/profile/settings" class="block px-4 py-2 text-xs hover:bg-gray-800/50 transition-colors">Settings</NuxtLink>
              <button @click="authStore.logout" class="block w-full text-left px-4 py-2 text-xs text-red-400 hover:bg-gray-800/50 transition-colors border-t border-gray-800">{{ $t('nav.logout') }}</button>
            </div>
          </div>
          <NuxtLink v-else to="/login" class="bg-red-600 hover:bg-red-700 transition-colors text-white font-semibold text-xs px-4 py-2 rounded">
            {{ $t('nav.login') }}
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main Content Area -->
    <main class="flex-grow">
      <slot />
    </main>

    <!-- Trailer Overlay (YouTube Player wrapper) -->
    <Teleport to="body">
      <div v-if="uiStore.activeTrailerUrl" class="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
        <div class="w-full max-w-4xl bg-black rounded-lg overflow-hidden border border-gray-800 relative">
          <!-- Trailer Header -->
          <div class="flex justify-between items-center p-4 border-b border-gray-800 bg-[#0B0F19]">
            <h3 class="font-bold truncate text-gray-200 text-sm">{{ uiStore.activeTrailerTitle || 'Play Trailer' }}</h3>
            <button @click="uiStore.closeTrailer" class="text-gray-400 hover:text-white transition-colors">
              <LucideX class="w-6 h-6" />
            </button>
          </div>
          <!-- Video Iframe wrapper -->
          <div class="relative pt-[56.25%]">
            <iframe :src="youtubeEmbedUrl" class="absolute inset-0 w-full h-full" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- Footer -->
    <footer class="bg-[#0B0F19] border-t border-gray-900 py-8 text-center text-xs text-gray-500">
      <div class="max-w-7xl mx-auto px-4 space-y-4">
        <div class="flex justify-center space-x-6 text-gray-400 font-medium">
          <NuxtLink to="/tos" class="hover:text-white transition-colors">Terms of Service</NuxtLink>
          <NuxtLink to="/privacy" class="hover:text-white transition-colors">Privacy Policy</NuxtLink>
          <NuxtLink to="/takedown" class="hover:text-white transition-colors">Content Takedown</NuxtLink>
        </div>
        <p>&copy; {{ new Date().getFullYear() }} CineVerse Pro. Metadata sourced from licensed API. Trailer streaming powered by YouTube embed API. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { useI18n } from 'vue-i18n'
import { Bell as LucideBell, X as LucideX } from 'lucide-vue-next'

const authStore = useAuthStore()
const uiStore = useUiStore()
const { locale } = useI18n()

const currentLocale = ref(locale.value)
const notifsOpen = ref(false)

const unreadCount = computed(() => uiStore.notifications.filter(n => !n.isRead).length)

const youtubeEmbedUrl = computed(() => {
  if (!uiStore.activeTrailerUrl) return ''
  // Standardize links (either watch?v=ID or short link or just ID)
  let videoId = uiStore.activeTrailerUrl
  if (uiStore.activeTrailerUrl.includes('v=')) {
    videoId = uiStore.activeTrailerUrl.split('v=')[1].split('&')[0]
  } else if (uiStore.activeTrailerUrl.includes('youtu.be/')) {
    videoId = uiStore.activeTrailerUrl.split('youtu.be/')[1].split('?')[0]
  } else if (uiStore.activeTrailerUrl.includes('embed/')) {
    videoId = uiStore.activeTrailerUrl.split('embed/')[1].split('?')[0]
  }
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
})

const changeLocale = () => {
  locale.value = currentLocale.value
  uiStore.setLocale(currentLocale.value)
}

const toggleNotifs = () => {
  notifsOpen.value = !notifsOpen.value
}

const markRead = () => {
  uiStore.markAllAsRead()
}

onMounted(() => {
  authStore.initializeAuth()
  
  // Set default translations placeholder values
  if (authStore.isAuthenticated && uiStore.notifications.length === 0) {
    uiStore.addNotification({
      title: 'Welcome to CineVerse Pro!',
      message: 'Explore 3D details and manage your watching history.'
    })
  }
})
</script>

<style scoped>
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-fade-in {
  animation: fadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>
