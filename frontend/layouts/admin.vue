<template>
  <div class="flex min-h-screen bg-[#0B0F19] text-white">
    <!-- Admin Sidebar -->
    <aside class="w-64 bg-[#121826]/90 border-r border-gray-900 flex flex-col z-30 transition-all duration-300">
      <div class="h-16 flex items-center px-6 border-b border-gray-900 bg-[#0B0F19]">
        <NuxtLink to="/admin" class="flex items-center space-x-2 text-xl font-bold tracking-wider">
          <span class="text-red-600">CINE</span><span>ADMIN</span>
        </NuxtLink>
      </div>

      <nav class="flex-grow p-4 space-y-2">
        <NuxtLink to="/admin" class="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-xs font-semibold text-gray-400 hover:text-white hover:bg-gray-800/40 transition-colors" active-class="bg-red-600/10 text-red-500 border border-red-500/20">
          <LucideLayoutDashboard class="w-4 h-4" />
          <span>{{ $t('admin.dashboard') }}</span>
        </NuxtLink>

        <NuxtLink to="/admin/movies" class="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-xs font-semibold text-gray-400 hover:text-white hover:bg-gray-800/40 transition-colors" active-class="bg-red-600/10 text-red-500 border border-red-500/20">
          <LucideFilm class="w-4 h-4" />
          <span>Manage Movies</span>
        </NuxtLink>

        <NuxtLink to="/admin/series" class="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-xs font-semibold text-gray-400 hover:text-white hover:bg-gray-800/40 transition-colors" active-class="bg-red-600/10 text-red-500 border border-red-500/20">
          <LucideTv class="w-4 h-4" />
          <span>Manage Series</span>
        </NuxtLink>

        <NuxtLink to="/admin/users" class="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-xs font-semibold text-gray-400 hover:text-white hover:bg-gray-800/40 transition-colors" active-class="bg-red-600/10 text-red-500 border border-red-500/20">
          <LucideUsers class="w-4 h-4" />
          <span>Manage Users</span>
        </NuxtLink>

        <NuxtLink to="/admin/reports" class="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-xs font-semibold text-gray-400 hover:text-white hover:bg-gray-800/40 transition-colors" active-class="bg-red-600/10 text-red-500 border border-red-500/20">
          <LucideAlertTriangle class="w-4 h-4" />
          <span>{{ $t('admin.reports') }}</span>
        </NuxtLink>

        <NuxtLink to="/admin/analytics" class="flex items-center space-x-3 px-4 py-2.5 rounded-lg text-xs font-semibold text-gray-400 hover:text-white hover:bg-gray-800/40 transition-colors" active-class="bg-red-600/10 text-red-500 border border-red-500/20">
          <LucideBarChart class="w-4 h-4" />
          <span>{{ $t('admin.analytics') }}</span>
        </NuxtLink>
      </nav>

      <div class="p-4 border-t border-gray-900 bg-[#0B0F19]">
        <NuxtLink to="/" class="flex items-center space-x-2 justify-center py-2 text-xs font-semibold bg-gray-800 hover:bg-gray-700 transition-colors rounded text-gray-300">
          <LucideExternalLink class="w-4 h-4" />
          <span>View Main Site</span>
        </NuxtLink>
      </div>
    </aside>

    <!-- Main Container -->
    <div class="flex-grow flex flex-col overflow-hidden">
      <!-- Admin Header -->
      <header class="h-16 border-b border-gray-900 bg-[#121826] flex items-center justify-between px-8">
        <div>
          <h1 class="text-sm font-semibold text-gray-400">Admin Management Portal</h1>
        </div>
        
        <div class="flex items-center space-x-4">
          <span class="text-xs px-2 py-0.5 bg-red-600/20 text-red-500 border border-red-500/30 rounded font-bold">Admin Session</span>
          <div class="flex items-center space-x-2">
            <img :src="authStore.currentProfile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80'" class="w-8 h-8 rounded-full object-cover border border-gray-700" />
            <span class="text-xs font-semibold">{{ authStore.user?.name || 'Administrator' }}</span>
          </div>
        </div>
      </header>

      <!-- Panel Body -->
      <main class="flex-grow p-8 overflow-y-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import { 
  LayoutDashboard as LucideLayoutDashboard, 
  Film as LucideFilm, 
  Tv as LucideTv, 
  Users as LucideUsers, 
  AlertTriangle as LucideAlertTriangle, 
  BarChart as LucideBarChart, 
  ExternalLink as LucideExternalLink 
} from 'lucide-vue-next'

const authStore = useAuthStore()
</script>
