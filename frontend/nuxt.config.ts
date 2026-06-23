// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-06-23',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxtjs/i18n',
    '@tresjs/nuxt'
  ],

  // CSS configuration
  css: [
    '@/assets/css/main.css'
  ],

  // Tailwinds configuration
  tailwindcss: {
    exposeConfig: true,
    viewer: false
  },

  // i18n Internationalization configuration
  i18n: {
    locales: [
      { code: 'en', iso: 'en-US', name: 'English', file: 'en.json' },
      { code: 'uz', iso: 'uz-UZ', name: 'Oʻzbekcha', file: 'uz.json' },
      { code: 'ru', iso: 'ru-RU', name: 'Русский', file: 'ru.json' }
    ],
    lazy: true,
    langDir: 'locales/',
    defaultLocale: 'en',
    strategy: 'no_prefix', // Cookie/Pinia-based locale selection
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  },

  // TresJS 3D configuration
  tres: {
    glsl: true
  },

  // SSR / CSR Hybrid rendering rules
  routeRules: {
    // SSR pages (default)
    '/': { ssr: true },
    '/movies/**': { ssr: true },
    '/series/**': { ssr: true },
    '/actor/**': { ssr: true },
    '/director/**': { ssr: true },
    
    // Client-side only pages (auth, admin, profiles, search)
    '/login': { ssr: false },
    '/register': { ssr: false },
    '/search': { ssr: false },
    '/profile/**': { ssr: false },
    '/admin/**': { ssr: false }
  },

  // Default SEO meta tags
  app: {
    head: {
      title: 'CineVerse Pro — Streaming Platform',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Explore movies, series, and reviews on CineVerse Pro. Parallax 3D experiences, trailer streaming, and interactive reviews.' },
        { name: 'theme-color', content: '#0B0F19' },
        { name: 'og:site_name', content: 'CineVerse Pro' },
        { name: 'og:type', content: 'video.movie' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@400;600;700;800&display=swap' }
      ]
    }
  }
})
