<template>
  <div class="max-w-4xl mx-auto px-4 py-16 space-y-12">
    <!-- Title banner -->
    <div class="text-center space-y-2">
      <h1 class="text-3xl font-extrabold tracking-tight">Who's Watching?</h1>
      <p class="text-xs text-gray-400">Select a profile or add a new one to personalize your CineVerse experience.</p>
    </div>

    <!-- Profiles Selection Grid -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 justify-center max-w-2xl mx-auto">
      <div 
        v-for="profile in authStore.user?.profiles" 
        :key="profile.id" 
        @click="selectProfile(profile)"
        class="group text-center cursor-pointer space-y-3"
      >
        <div :class="['w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-xl overflow-hidden border-2 transition-all relative', authStore.currentProfile?.id === profile.id ? 'border-red-600 scale-105 shadow-lg shadow-red-600/30' : 'border-transparent group-hover:border-gray-600']">
          <img :src="profile.avatar" class="w-full h-full object-cover" />
          <div v-if="profile.isKids" class="absolute bottom-1 right-1 bg-blue-600 text-[8px] font-bold px-1 py-0.5 rounded text-white uppercase">Kids</div>
        </div>
        <p :class="['text-xs font-bold transition-colors', authStore.currentProfile?.id === profile.id ? 'text-red-500' : 'text-gray-400 group-hover:text-white']">
          {{ profile.name }}
        </p>
      </div>

      <!-- Add profile card -->
      <div 
        @click="addProfileFormOpen = !addProfileFormOpen"
        class="group text-center cursor-pointer space-y-3"
      >
        <div class="w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-xl border-2 border-dashed border-gray-800 hover:border-gray-600 flex items-center justify-center transition-all bg-gray-900/10 hover:bg-gray-900/30">
          <LucidePlus class="w-8 h-8 text-gray-500 group-hover:text-gray-300 transition-colors" />
        </div>
        <p class="text-xs font-bold text-gray-500 group-hover:text-gray-300 transition-colors">
          Add Profile
        </p>
      </div>
    </div>

    <!-- Add Profile Dialog -->
    <div v-if="addProfileFormOpen" class="max-w-md mx-auto bg-[#121826]/80 border border-gray-800 rounded-xl p-6 shadow-2xl animate-fade-in space-y-4">
      <h3 class="font-bold text-sm text-gray-200">Create New Sub-profile</h3>
      
      <div class="space-y-3">
        <div>
          <label class="block text-[10px] font-bold text-gray-400 mb-1">Profile Name</label>
          <input 
            v-model="newProfileName" 
            placeholder="e.g. Guest Guest"
            class="w-full bg-[#0B0F19] border border-gray-800 focus:border-red-500 rounded px-3 py-2 text-xs text-white outline-none"
          />
        </div>

        <div class="flex items-center space-x-2">
          <input type="checkbox" v-model="newProfileIsKids" id="is-kids" class="rounded border-gray-800 bg-[#0B0F19] text-red-600 focus:ring-0" />
          <label for="is-kids" class="text-xs text-gray-400 font-medium cursor-pointer">Is this a Kids profile? (Restrict PG13/R content)</label>
        </div>
      </div>

      <div class="flex justify-end space-x-2 text-xs">
        <button @click="addProfileFormOpen = false" class="px-4 py-2 border border-gray-800 rounded hover:bg-gray-800 transition-colors">Cancel</button>
        <button @click="createProfile" class="px-4 py-2 bg-red-600 hover:bg-red-700 font-bold rounded transition-colors text-white">Create Profile</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'nuxt/app'
import { useAuthStore, type Profile } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { Plus as LucidePlus } from 'lucide-vue-next'

const router = useRouter()
const authStore = useAuthStore()
const uiStore = useUiStore()

const addProfileFormOpen = ref(false)
const newProfileName = ref('')
const newProfileIsKids = ref(false)

const selectProfile = (profile: Profile) => {
  authStore.selectProfile(profile)
  uiStore.addNotification({
    title: 'Profile Switched',
    message: `Viewing content as ${profile.name}`
  })
  router.push('/')
}

const createProfile = () => {
  if (!newProfileName.value.trim() || !authStore.user) return

  const newProfile: Profile = {
    id: 'p-' + Math.random().toString(36).substr(2, 9),
    name: newProfileName.value,
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80',
    isKids: newProfileIsKids.value,
    maxAgeRating: newProfileIsKids.value ? 'G' : 'NC17'
  }

  authStore.user.profiles.push(newProfile)
  authStore.selectProfile(newProfile)
  
  newProfileName.value = ''
  newProfileIsKids.value = false
  addProfileFormOpen.value = false
  
  uiStore.addNotification({
    title: 'New Profile Created',
    message: `Profile '${newProfile.name}' is now active.`
  })
}

onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
  }
})
</script>
