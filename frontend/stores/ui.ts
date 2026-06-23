import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', {
  state: () => ({
    searchOpen: false,
    activeTrailerUrl: null as string | null,
    activeTrailerTitle: '' as string,
    sidebarOpen: false,
    locale: 'en',
    notifications: [] as Array<{ id: string; title: string; message: string; isRead: boolean; createdAt: string }>
  }),

  actions: {
    toggleSearch() {
      this.searchOpen = !this.searchOpen
    },
    openTrailer(url: string, title: string = '') {
      this.activeTrailerUrl = url
      this.activeTrailerTitle = title
    },
    closeTrailer() {
      this.activeTrailerUrl = null
      this.activeTrailerTitle = ''
    },
    setLocale(lang: string) {
      this.locale = lang
    },
    addNotification(notif: { title: string; message: string }) {
      this.notifications.unshift({
        id: Math.random().toString(36).substr(2, 9),
        title: notif.title,
        message: notif.message,
        isRead: false,
        createdAt: new Date().toISOString()
      })
    },
    markAllAsRead() {
      this.notifications.forEach(n => n.isRead = true)
    }
  }
})
