// Nuxt compiler macros — declared here so the VS Code ts-plugin
// does not report "cannot find name" errors when the .nuxt type
// generation has not run yet (e.g. first clone, clean workspace).

declare global {
  // Page metadata macro (layout, middleware, auth, custom fields)
  const definePageMeta: (meta: {
    layout?: string | false
    middleware?: string | string[]
    auth?: boolean
    [key: string]: unknown
  }) => void

  // Nuxt app composables commonly used in <script setup>
  const useRoute: typeof import('vue-router')['useRoute']
  const useRouter: typeof import('vue-router')['useRouter']
  const useRuntimeConfig: () => Record<string, unknown>
  const useSeoMeta: (meta: Record<string, string>) => void
  const useHead: (head: Record<string, unknown>) => void

  // Data-fetching composables
  const useFetch: typeof import('#app')['useFetch']
  const useAsyncData: typeof import('#app')['useAsyncData']
  const $fetch: typeof import('ofetch')['$fetch']

  // Nuxt built-in composables
  const useNuxtApp: typeof import('#app')['useNuxtApp']
  const navigateTo: typeof import('#app')['navigateTo']
  const defineNuxtComponent: typeof import('#app')['defineNuxtComponent']
}

export {}
