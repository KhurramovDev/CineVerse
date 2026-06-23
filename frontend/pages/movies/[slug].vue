<template>
  <div v-if="movie" class="pb-20">
    <!-- Hero Banner Backsplash -->
    <div class="relative h-[55vh] w-full overflow-hidden flex items-end pb-8">
      <div class="absolute inset-0">
        <img :src="movie.banner" class="w-full h-full object-cover filter brightness-[0.25]" />
        <div class="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-[#0B0F19]/40 to-transparent"></div>
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 flex flex-col md:flex-row md:items-end gap-6 justify-between">
        <div>
          <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-2">{{ movie.title }}</h1>
          <div class="flex flex-wrap gap-4 text-xs font-semibold text-gray-400">
            <span>{{ movie.releaseYear }}</span>
            <span>&bull;</span>
            <span>{{ movie.duration }} min</span>
            <span>&bull;</span>
            <span>{{ movie.country }}</span>
            <span>&bull;</span>
            <span class="border border-gray-700 px-1.5 py-0.5 rounded text-[10px]">{{ movie.ageRating }}</span>
            <span>&bull;</span>
            <span>Directed by <NuxtLink :to="'/director/' + toSlug(movie.director)" class="text-red-500 hover:underline font-bold">{{ movie.director }}</NuxtLink></span>
          </div>
        </div>

        <!-- 3D Score badge -->
        <div class="flex items-center space-x-4">
          <ScoreBadge3D :score="movie.rating" />
        </div>
      </div>
    </div>

    <!-- Main Content Grid -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Left columns: Poster and details -->
      <div class="lg:col-span-2 space-y-8">
        
        <!-- Action Buttons -->
        <div class="flex flex-wrap gap-4 bg-[#121826]/40 p-4 border border-gray-900 rounded-xl items-center">
          <button @click="playTrailer" class="flex items-center space-x-2 bg-red-600 hover:bg-red-700 transition-colors text-white font-bold text-xs px-4 py-2.5 rounded-lg glow-red">
            <LucidePlay class="w-4 h-4 fill-white" />
            <span>{{ $t('home.play') }}</span>
          </button>
          
          <button @click="toggleWatchlist" :class="['flex items-center space-x-2 text-xs px-4 py-2.5 rounded-lg font-bold border transition-colors', inWatchlist ? 'bg-green-600/20 border-green-500/40 text-green-500' : 'bg-gray-800/60 border-gray-800 text-gray-300 hover:border-gray-700']">
            <LucideCheck v-if="inWatchlist" class="w-4 h-4" />
            <LucidePlus v-else class="w-4 h-4" />
            <span>{{ inWatchlist ? $t('detail.watchlistAdded') : $t('detail.addToWatchlist') }}</span>
          </button>

          <button @click="toggleFavorite" :class="['flex items-center space-x-2 text-xs px-4 py-2.5 rounded-lg font-bold border transition-colors', inFavorites ? 'bg-yellow-600/20 border-yellow-500/40 text-yellow-500' : 'bg-gray-800/60 border-gray-800 text-gray-300 hover:border-gray-700']">
            <LucideHeart :class="['w-4 h-4', inFavorites ? 'fill-yellow-500 text-yellow-500' : '']" />
            <span>{{ inFavorites ? $t('detail.favoritesAdded') : $t('detail.addToFavorites') }}</span>
          </button>
        </div>

        <!-- Description -->
        <div class="space-y-3">
          <h2 class="text-xl font-bold border-b border-gray-900 pb-2">Synopsis</h2>
          <p class="text-gray-300 text-sm leading-relaxed">{{ movie.description }}</p>
        </div>

        <!-- Cast -->
        <div class="space-y-4">
          <h2 class="text-xl font-bold border-b border-gray-900 pb-2">{{ $t('detail.cast') }}</h2>
          <div class="flex flex-wrap gap-3">
            <NuxtLink v-for="actor in movie.cast" :key="actor" :to="'/actor/' + toSlug(actor)" class="bg-[#121826] border border-gray-800 hover:border-red-500/50 rounded-lg px-3 py-2 text-xs font-medium text-gray-300 flex items-center space-x-2 transition-colors cursor-pointer">
              <div class="w-5 h-5 bg-gray-700 rounded-full flex items-center justify-center font-bold text-[10px] text-white">
                {{ actor.charAt(0) }}
              </div>
              <span class="hover:text-red-500 transition-colors">{{ actor }}</span>
            </NuxtLink>
          </div>
        </div>

        <!-- Discussion Section (Comments) -->
        <div class="space-y-6 pt-6">
          <h2 class="text-xl font-bold border-b border-gray-900 pb-2">{{ $t('detail.comments') }}</h2>
          
          <!-- Comment Form -->
          <form v-if="authStore.isAuthenticated" @submit.prevent="submitComment" class="space-y-3">
            <textarea v-model="newCommentText" placeholder="Share your thoughts about this movie..." rows="3" class="w-full bg-[#121826] border border-gray-800 rounded-lg p-3 text-xs outline-none focus:border-red-500 text-white placeholder-gray-500 resize-none"></textarea>
            <div class="flex justify-end">
              <button type="submit" class="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-4 py-2 rounded transition-colors">Post Comment</button>
            </div>
          </form>
          <div v-else class="text-center py-6 bg-gray-900/20 border border-gray-900 rounded-lg">
            <p class="text-xs text-gray-500">You must <NuxtLink to="/login" class="text-red-500 underline">login</NuxtLink> to write a comment.</p>
          </div>

          <!-- Comments List -->
          <div class="space-y-4">
            <div v-if="comments.length === 0" class="text-xs text-gray-500 text-center py-6">No comments yet. Start the conversation!</div>
            <div v-for="comment in comments" :key="comment.id" class="bg-[#121826]/40 border border-gray-900 rounded-xl p-4 space-y-3 text-xs">
              <div class="flex items-center space-x-2">
                <img :src="comment.avatar" class="w-6 h-6 rounded-full object-cover" />
                <span class="font-bold text-gray-300">{{ comment.userName }}</span>
                <span class="text-[10px] text-gray-500">{{ formatDate(comment.createdAt) }}</span>
              </div>
              <p class="text-gray-300 leading-relaxed">{{ comment.content }}</p>

              <!-- Nested replies -->
              <div class="pl-6 border-l border-gray-800 space-y-3">
                <div v-for="reply in comment.replies" :key="reply.id" class="space-y-1">
                  <div class="flex items-center space-x-2">
                    <img :src="reply.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80'" class="w-5 h-5 rounded-full object-cover" />
                    <span class="font-bold text-gray-300 text-[11px]">{{ reply.userName }}</span>
                    <span class="text-[9px] text-gray-500">{{ formatDate(reply.createdAt) }}</span>
                  </div>
                  <p class="text-gray-400 text-[11px] leading-relaxed">{{ reply.content }}</p>
                </div>

                <!-- Reply action form -->
                <div v-if="authStore.isAuthenticated" class="pt-2 flex items-center space-x-2">
                  <input v-model="replyTexts[comment.id]" placeholder="Reply to this thread..." class="flex-grow bg-[#0B0F19] border border-gray-800 rounded px-2.5 py-1.5 text-[11px] outline-none focus:border-red-500 text-white" />
                  <button @click="submitReply(comment.id)" class="bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded text-[11px] font-bold">Reply</button>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Right column: Poster and reviews -->
      <div class="space-y-8">
        
        <!-- 3D Poster tilt effect -->
        <ClientOnly>
          <div class="w-full relative rounded-2xl overflow-hidden shadow-2xl transition-all duration-500 border border-gray-800 flex justify-center group" style="perspective: 1000px;">
            <div class="w-full duration-300 ease-out" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave" ref="posterCard" :style="cardTransform">
              <img :src="movie.poster" class="w-full object-cover rounded-2xl" />
            </div>
          </div>
          <template #fallback>
            <div class="w-full rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
              <img :src="movie.poster" class="w-full object-cover" />
            </div>
          </template>
        </ClientOnly>

        <!-- Reviews list & form -->
        <div class="space-y-6 bg-[#121826]/30 border border-gray-900 rounded-2xl p-6">
          <div class="flex justify-between items-center border-b border-gray-800 pb-3">
            <h2 class="font-bold text-sm uppercase tracking-wider text-gray-400">{{ $t('detail.reviews') }}</h2>
            <button v-if="authStore.isAuthenticated" @click="reviewFormOpen = !reviewFormOpen" class="text-xs text-red-500 hover:underline">Write Review</button>
          </div>

          <!-- Review writing form -->
          <div v-if="reviewFormOpen && authStore.isAuthenticated" class="space-y-3 p-3 bg-gray-900/40 rounded-lg border border-gray-800/50">
            <input v-model="newReviewTitle" placeholder="Review Title" class="w-full bg-[#121826] border border-gray-800 rounded px-2.5 py-1.5 text-xs text-white outline-none focus:border-red-500" />
            
            <div class="flex items-center space-x-2">
              <span class="text-xs text-gray-400">Score rating (1-10):</span>
              <input type="number" v-model="newReviewScore" min="1" max="10" class="w-16 bg-[#121826] border border-gray-800 rounded px-2 py-1 text-xs text-white outline-none focus:border-red-500" />
            </div>

            <textarea v-model="newReviewText" placeholder="Write full review text here..." rows="4" class="w-full bg-[#121826] border border-gray-800 rounded p-2.5 text-xs text-white outline-none focus:border-red-500 resize-none"></textarea>
            
            <button @click="submitReview" class="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2 rounded transition-colors">Submit Review</button>
          </div>

          <!-- Reviews iteration -->
          <div class="space-y-4 max-h-[400px] overflow-y-auto pr-1">
            <div v-if="reviews.length === 0" class="text-xs text-gray-500 text-center py-4">No reviews yet.</div>
            <div v-for="rev in reviews" :key="rev.id" class="border-b border-gray-800/40 pb-4 space-y-2 last:border-0 last:pb-0">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold text-gray-300">{{ rev.userName }}</span>
                <span class="text-yellow-500 font-bold">★ {{ rev.rating }}/10</span>
              </div>
              <h4 class="font-semibold text-xs text-white">{{ rev.title }}</h4>
              <p class="text-gray-400 text-[11px] leading-relaxed line-clamp-3">{{ rev.content }}</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  </div>
  
  <div v-else class="min-h-[80vh] flex items-center justify-center">
    <div class="animate-spin rounded-full h-8 w-8 border-2 border-red-600 border-t-transparent"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'nuxt/app'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'
import { useFetch, useSeoMeta, useHead } from 'nuxt/app'
import ScoreBadge3D from '@/components/3d/ScoreBadge3D.vue'
import { Play as LucidePlay, Heart as LucideHeart, Plus as LucidePlus, Check as LucideCheck } from 'lucide-vue-next'

const route = useRoute()
const authStore = useAuthStore()
const uiStore = useUiStore()

const toSlug = (str: string) => str ? str.toLowerCase().replace(/[^a-z0-9]+/g, '-') : ''

const slug = route.params.slug as string
const movie = ref<any>(null)
const comments = ref<any[]>([])
const reviews = ref<any[]>([])

const inWatchlist = ref(false)
const inFavorites = ref(false)

// Forms
const newCommentText = ref('')
const replyTexts = ref<Record<string, string>>({})
const reviewFormOpen = ref(false)
const newReviewTitle = ref('')
const newReviewScore = ref(8)
const newReviewText = ref('')

const cardTransform = ref('transform: rotateX(0deg) rotateY(0deg)')

const handleMouseMove = (e: any) => {
  const el = e.currentTarget as any
  const rect = el.getBoundingClientRect()
  const x = e.clientX - rect.left - rect.width / 2
  const y = e.clientY - rect.top - rect.height / 2
  
  const tiltX = (y / (rect.height / 2)) * -10
  const tiltY = (x / (rect.width / 2)) * 10

  cardTransform.value = `transform: rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`
}

const handleMouseLeave = () => {
  cardTransform.value = 'transform: rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
}

const fetchMovieData = async () => {
  // Fetch details
  const res = await $fetch<any>(`/api/movies/${slug}`)
  if (res.success && res.data) {
    movie.value = res.data
    
    // Set dynamic SEO tags
    useSeoMeta({
      title: `${movie.value.title} — Stream Trailer on CineVerse Pro`,
      ogTitle: movie.value.title,
      description: movie.value.description,
      ogDescription: movie.value.description,
      ogImage: movie.value.poster,
      twitterCard: 'summary_large_image'
    })

    // Inject JSON-LD Schema
    useHead({
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Movie',
            'name': movie.value.title,
            'description': movie.value.description,
            'image': movie.value.poster,
            'datePublished': movie.value.releaseYear,
            'director': {
              '@type': 'Person',
              'name': movie.value.director
            },
            'actor': movie.value.cast.map((name: string) => ({
              '@type': 'Person',
              'name': name
            }))
          })
        }
      ]
    })

    // Fetch comments
    const comRes = await $fetch<any>(`/api/comments/movie/${movie.value.id}`)
    if (comRes.success) comments.value = comRes.data

    // Fetch reviews
    const revRes = await $fetch<any>(`/api/reviews/movie/${movie.value.id}`)
    if (revRes.success) reviews.value = revRes.data
  }
}

const playTrailer = () => {
  if (movie.value) {
    uiStore.openTrailer(movie.value.youtubeUrl || movie.value.trailerUrl, movie.value.title)
  }
}

const toggleWatchlist = () => {
  inWatchlist.value = !inWatchlist.value
  uiStore.addNotification({
    title: inWatchlist.value ? 'Added to Watchlist' : 'Removed from Watchlist',
    message: `${movie.value.title} watch state updated successfully.`
  })
}

const toggleFavorite = () => {
  inFavorites.value = !inFavorites.value
  uiStore.addNotification({
    title: inFavorites.value ? 'Added to Favorites' : 'Removed from Favorites',
    message: `${movie.value.title} added to your favorite movies list.`
  })
}

const submitComment = async () => {
  if (!newCommentText.value.trim()) return
  const postRes = await $fetch<any>(`/api/comments/movie/${movie.value.id}`, {
    method: 'POST',
    body: {
      userName: authStore.currentProfile?.name || authStore.user?.name || 'User',
      avatar: authStore.currentProfile?.avatar || '',
      content: newCommentText.value
    }
  })
  if (postRes.success) {
    comments.value.push(postRes.data)
    newCommentText.value = ''
  }
}

const submitReply = async (commentId: string) => {
  const text = replyTexts.value[commentId]
  if (!text || !text.trim()) return
  
  const targetComment = comments.value.find(c => c.id === commentId)
  if (targetComment) {
    targetComment.replies.push({
      id: Math.random().toString(36).substr(2, 9),
      userName: authStore.currentProfile?.name || authStore.user?.name || 'User',
      avatar: authStore.currentProfile?.avatar || '',
      content: text,
      createdAt: new Date().toISOString()
    })
    replyTexts.value[commentId] = ''
  }
}

const submitReview = async () => {
  if (!newReviewTitle.value.trim() || !newReviewText.value.trim()) return
  
  const postRes = await $fetch<any>(`/api/reviews/movie/${movie.value.id}`, {
    method: 'POST',
    body: {
      userName: authStore.currentProfile?.name || authStore.user?.name || 'User',
      avatar: authStore.currentProfile?.avatar || '',
      rating: newReviewScore.value,
      title: newReviewTitle.value,
      content: newReviewText.value
    }
  })
  if (postRes.success) {
    reviews.value.unshift(postRes.data)
    newReviewTitle.value = ''
    newReviewText.value = ''
    reviewFormOpen.value = false
  }
}

const formatDate = (isoString: string) => {
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

onMounted(() => {
  fetchMovieData()
})
</script>
