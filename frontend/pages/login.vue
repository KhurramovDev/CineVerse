<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 glass-card border border-gray-800/80 p-8 rounded-2xl shadow-2xl">
      
      <!-- Header -->
      <div class="text-center">
        <h2 class="text-3xl font-extrabold text-white tracking-tight">Sign in to CineVerse Pro</h2>
        <p class="mt-2 text-xs text-gray-400">Welcome back! Please enter your details below.</p>
      </div>

      <!-- Error Message -->
      <div v-if="error" class="bg-red-900/20 border border-red-500/30 text-red-500 text-xs p-3 rounded-lg text-center font-bold">
        {{ error }}
      </div>

      <!-- Form -->
      <form class="space-y-6" @submit.prevent="handleSubmit">
        <div class="space-y-4">
          <div>
            <label for="email-address" class="block text-xs font-bold text-gray-400 mb-1">Email Address</label>
            <input 
              v-model="email" 
              id="email-address" 
              type="email" 
              required 
              placeholder="e.g. user@cineverse.com"
              class="w-full bg-[#121826] border border-gray-800 focus:border-red-500 rounded-lg px-3.5 py-2.5 text-xs text-white outline-none"
            />
          </div>

          <div>
            <label for="password" class="block text-xs font-bold text-gray-400 mb-1">Password</label>
            <input 
              v-model="password" 
              id="password" 
              type="password" 
              required 
              placeholder="••••••••"
              class="w-full bg-[#121826] border border-gray-800 focus:border-red-500 rounded-lg px-3.5 py-2.5 text-xs text-white outline-none"
            />
          </div>
        </div>

        <button 
          type="submit" 
          :disabled="loading"
          class="w-full flex justify-center py-3 px-4 rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-800 text-white text-xs font-bold transition-all shadow-lg shadow-red-600/30"
        >
          <span v-if="loading" class="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
          <span v-else>Sign In</span>
        </button>
      </form>

      <!-- Testing Helper Credentials -->
      <div class="border-t border-gray-900 pt-6 space-y-2">
        <p class="text-[10px] font-bold text-gray-500 text-center uppercase tracking-wider">Demo Credentials</p>
        <div class="grid grid-cols-2 gap-2 text-[10px] text-gray-400">
          <div @click="fillAdmin" class="bg-gray-800/40 hover:bg-gray-800 border border-gray-850 p-2 rounded cursor-pointer transition-colors text-center">
            <p class="font-bold text-red-400">Admin Account</p>
            <p>admin@cineverse.com</p>
          </div>
          <div @click="fillUser" class="bg-gray-800/40 hover:bg-gray-800 border border-gray-850 p-2 rounded cursor-pointer transition-colors text-center">
            <p class="font-bold text-blue-400">User Account</p>
            <p>user@cineverse.com</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'nuxt/app'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const fillAdmin = () => {
  email.value = 'admin@cineverse.com'
  password.value = 'password'
}

const fillUser = () => {
  email.value = 'user@cineverse.com'
  password.value = 'password'
}

const handleSubmit = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const res = await $fetch<any>('/api/auth/login', {
      method: 'POST',
      body: {
        email: email.value,
        password: password.value
      }
    })

    if (res.success && res.data) {
      authStore.setUser(res.data.user, res.data.token)
      router.push('/')
    } else {
      error.value = res.message || 'Login failed'
    }
  } catch (err: any) {
    error.value = 'Network error: could not contact auth service.'
  } finally {
    loading.value = false
  }
}
</script>
