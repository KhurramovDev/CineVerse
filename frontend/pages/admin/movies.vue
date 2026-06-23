<template>
  <div class="space-y-8 pb-10">
    <div class="flex justify-between items-center border-b border-gray-900 pb-4">
      <div>
        <h1 class="text-2xl font-bold">Manage Movies</h1>
        <p class="text-xs text-gray-400 mt-0.5">Publish, edit, or archive movies in the catalog database.</p>
      </div>

      <!-- Add Movie Trigger -->
      <button @click="formOpen = !formOpen" class="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2.5 rounded transition-colors flex items-center space-x-2">
        <LucidePlus class="w-4 h-4" />
        <span>{{ $t('admin.addMovie') }}</span>
      </button>
    </div>

    <!-- Add Movie Modal -->
    <div v-if="formOpen" class="bg-[#121826]/90 border border-gray-800 rounded-xl p-6 shadow-2xl animate-fade-in max-w-2xl mx-auto space-y-4">
      <h3 class="font-bold text-sm text-gray-200">Insert Catalog Movie</h3>
      
      <form @submit.prevent="submitMovie" class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div class="space-y-1">
          <label class="font-semibold text-gray-400">Movie Title</label>
          <input v-model="form.title" required class="w-full bg-[#0B0F19] border border-gray-800 focus:border-red-500 rounded p-2 text-white outline-none" />
        </div>

        <div class="space-y-1">
          <label class="font-semibold text-gray-400">Director</label>
          <input v-model="form.director" required class="w-full bg-[#0B0F19] border border-gray-800 focus:border-red-500 rounded p-2 text-white outline-none" />
        </div>

        <div class="space-y-1">
          <label class="font-semibold text-gray-400">YouTube Trailer URL</label>
          <input v-model="form.youtubeUrl" required class="w-full bg-[#0B0F19] border border-gray-800 focus:border-red-500 rounded p-2 text-white outline-none" />
        </div>

        <div class="space-y-1">
          <label class="font-semibold text-gray-400">Release Year</label>
          <input type="number" v-model="form.releaseYear" required class="w-full bg-[#0B0F19] border border-gray-800 focus:border-red-500 rounded p-2 text-white outline-none" />
        </div>

        <div class="space-y-1">
          <label class="font-semibold text-gray-400">Duration (Minutes)</label>
          <input type="number" v-model="form.duration" required class="w-full bg-[#0B0F19] border border-gray-800 focus:border-red-500 rounded p-2 text-white outline-none" />
        </div>

        <div class="space-y-1">
          <label class="font-semibold text-gray-400">Rating (1-10)</label>
          <input type="number" step="0.1" v-model="form.rating" required class="w-full bg-[#0B0F19] border border-gray-800 focus:border-red-500 rounded p-2 text-white outline-none" />
        </div>

        <div class="space-y-1">
          <label class="font-semibold text-gray-400">Poster Image URL</label>
          <input v-model="form.poster" required class="w-full bg-[#0B0F19] border border-gray-800 focus:border-red-500 rounded p-2 text-white outline-none" />
        </div>

        <div class="space-y-1">
          <label class="font-semibold text-gray-400">Cover Banner URL</label>
          <input v-model="form.banner" required class="w-full bg-[#0B0F19] border border-gray-800 focus:border-red-500 rounded p-2 text-white outline-none" />
        </div>

        <div class="md:col-span-2 space-y-1">
          <label class="font-semibold text-gray-400">Synopsis / Description</label>
          <textarea v-model="form.description" rows="3" required class="w-full bg-[#0B0F19] border border-gray-800 focus:border-red-500 rounded p-2 text-white outline-none resize-none"></textarea>
        </div>

        <div class="md:col-span-2 flex justify-end space-x-2 pt-2">
          <button type="button" @click="formOpen = false" class="px-4 py-2 border border-gray-800 rounded hover:bg-gray-800 transition-colors">Cancel</button>
          <button type="submit" class="px-4 py-2 bg-red-600 hover:bg-red-700 font-bold rounded transition-colors text-white">Save Movie</button>
        </div>
      </form>
    </div>

    <!-- Movies Listing Table -->
    <div class="bg-[#121826]/60 border border-gray-900 rounded-xl p-6">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-gray-800 text-gray-400 font-semibold uppercase">
              <th class="py-3">Poster</th>
              <th class="py-3">Title</th>
              <th class="py-3">Director</th>
              <th class="py-3">Release Year</th>
              <th class="py-3">Rating</th>
              <th class="py-3">Status</th>
              <th class="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-950 text-gray-300">
            <tr v-for="movie in movies" :key="movie.id" class="hover:bg-gray-900/10 transition-colors">
              <td class="py-3">
                <img :src="movie.poster" class="w-10 h-14 rounded object-cover" />
              </td>
              <td class="py-3 font-bold text-white">{{ movie.title }}</td>
              <td class="py-3">{{ movie.director }}</td>
              <td class="py-3">{{ movie.releaseYear }}</td>
              <td class="py-3 text-yellow-500 font-bold">★ {{ movie.rating }}</td>
              <td class="py-3">
                <span class="px-2 py-0.5 rounded bg-green-900/20 text-green-500 border border-green-500/20 font-bold uppercase text-[9px]">{{ movie.status }}</span>
              </td>
              <td class="py-3 text-right">
                <button @click="deleteMovie(movie.id)" class="text-red-500 hover:text-red-400 font-semibold transition-colors">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Plus as LucidePlus } from 'lucide-vue-next'
import { mockMovies } from '@/composables/data'

definePageMeta({
  layout: 'admin'
})

const movies = ref<any[]>([])
const formOpen = ref(false)

const form = ref({
  title: '',
  director: '',
  youtubeUrl: '',
  releaseYear: 2024,
  duration: 120,
  rating: 8.0,
  poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80',
  banner: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80',
  description: ''
})

const fetchMovies = () => {
  movies.value = mockMovies
}

const submitMovie = async () => {
  const res = await $fetch<any>('/api/movies', {
    method: 'POST',
    body: form.value
  })
  if (res.success) {
    // Reset form
    form.value = {
      title: '',
      director: '',
      youtubeUrl: '',
      releaseYear: 2024,
      duration: 120,
      rating: 8.0,
      poster: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=500&q=80',
      banner: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&w=1200&q=80',
      description: ''
    }
    formOpen.value = false
    fetchMovies()
  }
}

const deleteMovie = (id: string) => {
  const index = mockMovies.findIndex(m => m.id === id)
  if (index !== -1) {
    mockMovies.splice(index, 1)
    fetchMovies()
  }
}

onMounted(() => {
  fetchMovies()
})
</script>
