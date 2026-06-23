import { defineStore } from 'pinia'

export interface Profile {
  id: string
  name: string
  avatar: string
  isKids: boolean
  maxAgeRating: string
}

export interface User {
  id: string
  name: string
  email: string
  role: 'USER' | 'MODERATOR' | 'ADMIN' | 'SUPER_ADMIN'
  profiles: Profile[]
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    token: null as string | null,
    currentProfile: null as Profile | null,
    loading: false
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => state.user?.role === 'ADMIN' || state.user?.role === 'SUPER_ADMIN',
    isModerator: (state) => state.user?.role === 'MODERATOR' || state.user?.role === 'ADMIN' || state.user?.role === 'SUPER_ADMIN'
  },

  actions: {
    setUser(user: User | null, token: string | null) {
      this.user = user
      this.token = token
      if (user && user.profiles.length > 0) {
        // Set default profile if none is active
        this.currentProfile = user.profiles[0]
      } else {
        this.currentProfile = null
      }
      
      // Save state to localStorage for persistence
      if (import.meta.client) {
        if (token) {
          localStorage.setItem('cv_token', token)
          localStorage.setItem('cv_user', JSON.stringify(user))
        } else {
          localStorage.removeItem('cv_token')
          localStorage.removeItem('cv_user')
          localStorage.removeItem('cv_profile')
        }
      }
    },

    selectProfile(profile: Profile) {
      this.currentProfile = profile
      if (import.meta.client) {
        localStorage.setItem('cv_profile', JSON.stringify(profile))
      }
    },

    initializeAuth() {
      if (import.meta.client) {
        const token = localStorage.getItem('cv_token')
        const userStr = localStorage.getItem('cv_user')
        const profileStr = localStorage.getItem('cv_profile')

        if (token && userStr) {
          this.token = token
          this.user = JSON.parse(userStr)
          if (profileStr) {
            this.currentProfile = JSON.parse(profileStr)
          } else if (this.user && this.user.profiles.length > 0) {
            this.currentProfile = this.user.profiles[0]
          }
        }
      }
    },

    logout() {
      this.setUser(null, null)
    }
  }
})
