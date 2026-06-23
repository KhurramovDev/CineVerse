<template>
  <div class="max-w-4xl mx-auto px-4 py-10 space-y-10">
    <!-- Header -->
    <div class="border-b border-gray-900 pb-6">
      <h1 class="text-3xl font-extrabold tracking-tight">Profile Settings</h1>
      <p class="text-xs text-gray-400 mt-1">Configure preferences, age rating restrictions and profile preferences.</p>
    </div>

    <!-- Active Profile Info -->
    <div v-if="authStore.currentProfile" class="glass-card rounded-2xl p-6 border border-gray-800 flex items-center space-x-6">
      <div class="relative w-20 h-20 rounded-xl overflow-hidden border-2 border-red-600">
        <img :src="authStore.currentProfile.avatar" class="w-full h-full object-cover" />
      </div>
      <div class="space-y-1">
        <h3 class="text-lg font-bold text-white">{{ authStore.currentProfile.name }}</h3>
        <p class="text-xs text-gray-400">Sub-profile ID: {{ authStore.currentProfile.id }}</p>
        <span v-if="authStore.currentProfile.isKids" class="inline-block bg-blue-600/25 border border-blue-500/30 text-blue-500 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">Kids Account</span>
        <span v-else class="inline-block bg-green-600/25 border border-green-500/30 text-green-500 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">Full Access</span>
      </div>
    </div>

    <!-- Settings Form -->
    <div class="space-y-6">
      <!-- Playback Settings -->
      <div class="bg-[#121826]/40 border border-gray-900 rounded-2xl p-6 space-y-4">
        <h3 class="font-bold text-sm uppercase tracking-wider text-gray-400 flex items-center space-x-2">
          <LucidePlay class="w-4 h-4 text-red-500" />
          <span>Playback Preferences</span>
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
          <div>
            <label class="block text-gray-400 font-bold mb-1">Streaming Video Quality</label>
            <select v-model="streamingQuality" class="w-full bg-[#0B0F19] border border-gray-800 rounded px-3 py-2 outline-none focus:border-red-500">
              <option value="auto">Auto (Recommended)</option>
              <option value="4k">Ultra HD (4K)</option>
              <option value="1080p">Full HD (1080p)</option>
              <option value="720p">Standard Definition (720p)</option>
            </select>
          </div>
          <div>
            <label class="block text-gray-400 font-bold mb-1">Audio Output</label>
            <select v-model="audioOutput" class="w-full bg-[#0B0F19] border border-gray-800 rounded px-3 py-2 outline-none focus:border-red-500">
              <option value="stereo">Stereo 2.0</option>
              <option value="surround">Dolby Digital 5.1</option>
              <option value="atmos">Dolby Atmos</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Content Restrictions -->
      <div class="bg-[#121826]/40 border border-gray-900 rounded-2xl p-6 space-y-4">
        <h3 class="font-bold text-sm uppercase tracking-wider text-gray-400 flex items-center space-x-2">
          <LucideShield class="w-4 h-4 text-red-500" />
          <span>Content & Privacy</span>
        </h3>
        <div class="space-y-4 text-xs">
          <div class="flex items-center justify-between">
            <div>
              <p class="font-bold text-gray-200">Autoplay next episode</p>
              <p class="text-gray-500">Automatically play the next episode when the current one ends.</p>
            </div>
            <input type="checkbox" v-model="autoplayNext" class="rounded border-gray-800 bg-[#0B0F19] text-red-600 focus:ring-0 cursor-pointer w-4 h-4" />
          </div>
          <hr class="border-gray-900" />
          <div class="flex items-center justify-between">
            <div>
              <p class="font-bold text-gray-200">Autoplay trailers & previews</p>
              <p class="text-gray-500">Play animated banners and videos automatically while browsing.</p>
            </div>
            <input type="checkbox" v-model="autoplayPreviews" class="rounded border-gray-800 bg-[#0B0F19] text-red-600 focus:ring-0 cursor-pointer w-4 h-4" />
          </div>
        </div>
      </div>

      <!-- Action buttons -->
      <div class="flex justify-end space-x-3 text-xs">
        <button @click="resetPreferences" class="px-5 py-2.5 border border-gray-800 rounded-lg hover:bg-gray-800 transition-colors">Reset</button>
        <button @click="savePreferences" class="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors">Save Settings</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'nuxt/app'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { useSeoMeta } from 'nuxt/app'
import { Play as LucidePlay, Shield as LucideShield } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()
const uiStore = useUiStore()

if (!authStore.isAuthenticated) {
  router.push('/login')
}

useSeoMeta({
  title: 'Profile Settings — CineVerse Pro',
  description: 'Manage playback settings and sub-profile preferences on CineVerse Pro.'
})

// Local states for settings settings
const streamingQuality = ref('auto')
const audioOutput = ref('stereo')
const autoplayNext = ref(true)
const autoplayPreviews = ref(false)

const savePreferences = () => {
  uiStore.addNotification({
    title: 'Settings Saved',
    message: 'Profile preferences updated successfully.'
  })
}

const resetPreferences = () => {
  streamingQuality.value = 'auto'
  audioOutput.value = 'stereo'
  autoplayNext.value = true
  autoplayPreviews.value = false
  uiStore.addNotification({
    title: 'Preferences Reset',
    message: 'All playback values set back to default.'
  })
}
</script>
