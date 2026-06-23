<template>
  <div class="space-y-8 pb-10">
    <!-- Header -->
    <div class="border-b border-gray-900 pb-4">
      <h1 class="text-2xl font-bold">Views & Performance Analytics</h1>
      <p class="text-xs text-gray-400 mt-0.5">Real-time statistics of streaming traffic, content popularity and user activity.</p>
    </div>

    <!-- Top cards metrics -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="glass-card rounded-xl p-6 border border-gray-900 flex flex-col justify-between">
        <span class="text-xs text-gray-400 font-semibold uppercase tracking-wider">Total Stream Minutes</span>
        <div class="flex items-baseline space-x-2 mt-2">
          <h3 class="text-3xl font-extrabold text-white">1,829,480</h3>
          <span class="text-xs text-green-500 font-bold">▲ 14.2%</span>
        </div>
        <p class="text-[10px] text-gray-500 mt-2">Aggregated across all movies & TV series this month.</p>
      </div>

      <div class="glass-card rounded-xl p-6 border border-gray-900 flex flex-col justify-between">
        <span class="text-xs text-gray-400 font-semibold uppercase tracking-wider">Active Stream Sessions</span>
        <div class="flex items-baseline space-x-2 mt-2">
          <h3 class="text-3xl font-extrabold text-white">412</h3>
          <span class="text-xs text-green-500 font-bold">▲ 8.1%</span>
        </div>
        <p class="text-[10px] text-gray-500 mt-2">Users currently playing media in their web browser.</p>
      </div>

      <div class="glass-card rounded-xl p-6 border border-gray-900 flex flex-col justify-between">
        <span class="text-xs text-gray-400 font-semibold uppercase tracking-wider">New Registrations</span>
        <div class="flex items-baseline space-x-2 mt-2">
          <h3 class="text-3xl font-extrabold text-white">89</h3>
          <span class="text-xs text-red-500 font-bold">▼ 2.4%</span>
        </div>
        <p class="text-[10px] text-gray-500 mt-2">Daily registration rate compared to last week.</p>
      </div>
    </div>

    <!-- Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <!-- Traffic breakdown -->
      <div class="bg-[#121826]/60 border border-gray-900 rounded-xl p-6 space-y-4">
        <h3 class="font-bold text-sm text-gray-300 border-b border-gray-800 pb-2">Hourly Traffic Load (Mbits/sec)</h3>
        
        <div class="relative h-64 flex items-end justify-between px-4 pt-8">
          <div v-for="(val, idx) in loadChart" :key="idx" class="w-6 flex flex-col items-center group cursor-pointer">
            <span class="text-[8px] text-gray-500 mb-2 opacity-0 group-hover:opacity-100 transition-opacity">{{ val }} Mbps</span>
            <div 
              class="w-full bg-blue-600 rounded-t hover:bg-blue-500 transition-all duration-1000 origin-bottom" 
              :style="{ height: `${val / 4}px` }"
            ></div>
            <span class="text-[8px] text-gray-400 mt-2">{{ idx * 2 }}h</span>
          </div>
        </div>
      </div>

      <!-- Device breakdown -->
      <div class="bg-[#121826]/60 border border-gray-900 rounded-xl p-6 space-y-4">
        <h3 class="font-bold text-sm text-gray-300 border-b border-gray-800 pb-2">Active Streaming Devices</h3>
        
        <div class="space-y-4 pt-4">
          <div v-for="device in deviceStats" :key="device.name" class="space-y-1 text-xs">
            <div class="flex justify-between font-bold text-gray-300">
              <span>{{ device.name }}</span>
              <span>{{ device.percentage }}%</span>
            </div>
            <div class="h-2 w-full bg-gray-950 rounded-full overflow-hidden">
              <div :class="['h-full rounded-full', device.color]" :style="{ width: `${device.percentage}%` }"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({
  layout: 'admin'
})

const loadChart = [120, 240, 310, 180, 420, 580, 710, 890, 940, 780, 620, 480]

const deviceStats = [
  { name: "Desktop Web Browser", percentage: 55, color: "bg-red-600" },
  { name: "Smart TV / Console Apps", percentage: 30, color: "bg-blue-500" },
  { name: "Mobile App (iOS / Android)", percentage: 15, color: "bg-yellow-500" }
]
</script>
