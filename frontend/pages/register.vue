<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 glass-card border border-gray-800/80 p-8 rounded-2xl shadow-2xl">
      
      <!-- Header -->
      <div class="text-center">
        <h2 class="text-3xl font-extrabold text-white tracking-tight">Create Account</h2>
        <p class="mt-2 text-xs text-gray-400">Join CineVerse Pro and explore trailer streams and reviews.</p>
      </div>

      <!-- Error Message -->
      <div v-if="error" class="bg-red-900/20 border border-red-500/30 text-red-500 text-xs p-3 rounded-lg text-center font-bold">
        {{ error }}
      </div>

      <!-- Form -->
      <form class="space-y-6" @submit.prevent="handleSubmit">
        <div class="space-y-4">
          <div>
            <label for="name" class="block text-xs font-bold text-gray-400 mb-1">Your Name</label>
            <input 
              v-model="name" 
              id="name" 
              type="text" 
              required 
              placeholder="e.g. John Doe"
              class="w-full bg-[#121826] border border-gray-800 focus:border-red-500 rounded-lg px-3.5 py-2.5 text-xs text-white outline-none"
            />
          </div>

          <div>
            <label for="email" class="block text-xs font-bold text-gray-400 mb-1">Email Address</label>
            <input 
              v-model="email" 
              id="email" 
              type="email" 
              required 
              placeholder="e.g. john@example.com"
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
          <span v-else>Register & Sign In</span>
        </button>
      </form>

      <div class="text-center pt-2">
        <p class="text-xs text-gray-500">Already have an account? <NuxtLink to="/login" class="text-red-500 hover:underline">Sign In</NuxtLink></p>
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

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const handleSubmit = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const res = await $fetch<any>('/api/auth/register', {
      method: 'POST',
      body: {
        name: name.value,
        email: email.value,
        password: password.value
      }
    })

    if (res.success && res.data) {
      authStore.setUser(res.data.user, res.data.token)
      router.push('/')
    } else {
      error.value = res.message || 'Registration failed'
    }
  } catch (err: any) {
    error.value = 'Network error: could not contact auth service.'
  } finally {
    loading.value = false
  }
}
</script>
