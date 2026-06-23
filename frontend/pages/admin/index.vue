<template>
  <div class="space-y-8 pb-10">
    <!-- Stat grid cards -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div v-for="stat in stats" :key="stat.title" class="glass-card rounded-xl p-6 border border-gray-900 flex items-center space-x-4">
        <div :class="['w-12 h-12 rounded-lg flex items-center justify-center text-white', stat.bg]">
          <component :is="stat.icon" class="w-6 h-6" />
        </div>
        <div>
          <p class="text-xs text-gray-400 font-semibold">{{ stat.title }}</p>
          <h3 class="text-2xl font-extrabold mt-1">{{ stat.value }}</h3>
        </div>
      </div>
    </div>

    <!-- Charts & Analytics Rows -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <!-- Views Analytics (Bar Chart SVG) -->
      <div class="lg:col-span-2 bg-[#121826]/60 border border-gray-900 rounded-xl p-6 space-y-4">
        <h3 class="font-bold text-sm text-gray-300 border-b border-gray-800 pb-2">Views Trend (Daily Activity)</h3>
        
        <!-- Animated Custom SVG Bar Chart -->
        <div class="relative h-64 flex items-end justify-between px-4 pt-8">
          <div v-for="(val, idx) in activityChart" :key="idx" class="w-8 flex flex-col items-center group cursor-pointer">
            <span class="text-[9px] text-gray-500 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">{{ val }}</span>
            <div 
              class="w-full bg-red-600 rounded-t hover:bg-red-500 transition-all duration-1000 origin-bottom" 
              :style="{ height: `${val / 6}px` }"
            ></div>
            <span class="text-[9px] text-gray-400 mt-2">Day {{ idx + 1 }}</span>
          </div>
        </div>
      </div>

      <!-- Categories Share (Doughnut Chart) -->
      <div class="bg-[#121826]/60 border border-gray-900 rounded-xl p-6 space-y-4">
        <h3 class="font-bold text-sm text-gray-300 border-b border-gray-800 pb-2">Catalog Categories Share</h3>
        
        <!-- Premium SVG Doughnut Chart -->
        <div class="flex flex-col items-center justify-center h-64 space-y-6">
          <div class="relative w-40 h-40">
            <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <!-- Background circle -->
              <circle class="text-gray-800" stroke-width="3.5" stroke="currentColor" fill="none" r="16" cx="18" cy="18" />
              <!-- Sci-Fi slice (50%) -->
              <circle class="text-red-600 animate-stroke" stroke-width="3.5" stroke-dasharray="50 100" stroke-dashoffset="0" stroke="currentColor" fill="none" r="16" cx="18" cy="18" />
              <!-- Drama slice (30%) -->
              <circle class="text-blue-500 animate-stroke" stroke-width="3.5" stroke-dasharray="30 100" stroke-dashoffset="-50" stroke="currentColor" fill="none" r="16" cx="18" cy="18" />
              <!-- Crime slice (20%) -->
              <circle class="text-yellow-500 animate-stroke" stroke-width="3.5" stroke-dasharray="20 100" stroke-dashoffset="-80" stroke="currentColor" fill="none" r="16" cx="18" cy="18" />
            </svg>
            <div class="absolute inset-0 flex items-center justify-center flex-col">
              <span class="text-xl font-extrabold">2.4k</span>
              <span class="text-[9px] text-gray-500 font-bold uppercase mt-0.5">Videos</span>
            </div>
          </div>
          <div class="flex justify-center gap-4 text-[10px]">
            <span class="flex items-center space-x-1"><span class="w-2.5 h-2.5 bg-red-600 rounded-full"></span><span>Sci-Fi</span></span>
            <span class="flex items-center space-x-1"><span class="w-2.5 h-2.5 bg-blue-500 rounded-full"></span><span>Drama</span></span>
            <span class="flex items-center space-x-1"><span class="w-2.5 h-2.5 bg-yellow-500 rounded-full"></span><span>Crime</span></span>
          </div>
        </div>
      </div>

    </div>

    <!-- Recent Audit Logs -->
    <div class="bg-[#121826]/60 border border-gray-900 rounded-xl p-6 space-y-4">
      <h3 class="font-bold text-sm text-gray-300 border-b border-gray-800 pb-2">System Audit Logs (Append-Only)</h3>
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-gray-800 text-gray-400 font-semibold uppercase">
              <th class="py-3">Log ID</th>
              <th class="py-3">Actor Email</th>
              <th class="py-3">Action</th>
              <th class="py-3">Target</th>
              <th class="py-3">Date</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-950 text-gray-300">
            <tr v-for="log in auditLogs" :key="log.id" class="hover:bg-gray-900/10 transition-colors">
              <td class="py-3 font-mono text-[10px] text-gray-500">{{ log.id }}</td>
              <td class="py-3">{{ log.email }}</td>
              <td class="py-3 font-bold text-gray-200">{{ log.action }}</td>
              <td class="py-3">{{ log.target }}</td>
              <td class="py-3 text-gray-500">{{ log.date }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { 
  Users as LucideUsers, 
  Film as LucideFilm, 
  Tv as LucideTv, 
  AlertTriangle as LucideAlertTriangle 
} from 'lucide-vue-next'

definePageMeta({
  layout: 'admin'
})

const stats = [
  { title: "Total Users", value: "4,295", icon: LucideUsers, bg: "bg-red-600/10 text-red-500 border border-red-500/20" },
  { title: "Total Movies", value: "1,204", icon: LucideFilm, bg: "bg-blue-600/10 text-blue-500 border border-blue-500/20" },
  { title: "Total Series", value: "248", icon: LucideTv, bg: "bg-yellow-600/10 text-yellow-500 border border-yellow-500/20" },
  { title: "Unresolved Reports", value: "14", icon: LucideAlertTriangle, bg: "bg-red-600/20 text-red-500 border border-red-500/40 glow-red" }
]

const activityChart = [420, 510, 380, 620, 890, 710, 950]

const auditLogs = [
  { id: "LOG-48d9f", email: "admin@cineverse.com", action: "PUBLISH_MOVIE", target: "Dune: Part Two", date: "2026-06-23 06:12:00" },
  { id: "LOG-39f82", email: "moderator@cineverse.com", action: "RESOLVE_REPORT", target: "Review comment ref: 4891", date: "2026-06-23 05:42:00" },
  { id: "LOG-29d91", email: "admin@cineverse.com", action: "CREATE_SERIES", target: "Breaking Bad", date: "2026-06-22 14:22:00" }
]
</script>

<style scoped>
@keyframes strokeAnim {
  from { stroke-dasharray: 0 100; }
}

.animate-stroke {
  animation: strokeAnim 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
</style>
