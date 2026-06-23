<template>
  <div class="space-y-8 pb-10">
    <div class="flex justify-between items-center border-b border-gray-900 pb-4">
      <div>
        <h1 class="text-2xl font-bold">Manage Users</h1>
        <p class="text-xs text-gray-400 mt-0.5">Moderate customer account actions, roles, and status limits.</p>
      </div>
    </div>

    <!-- Users Listing Table -->
    <div class="bg-[#121826]/60 border border-gray-900 rounded-xl p-6">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-gray-800 text-gray-400 font-semibold uppercase">
              <th class="py-3">Name</th>
              <th class="py-3">Email</th>
              <th class="py-3">Role</th>
              <th class="py-3">Sub-Profiles Count</th>
              <th class="py-3">Status</th>
              <th class="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-950 text-gray-300">
            <tr v-for="user in mockUsersList" :key="user.id" class="hover:bg-gray-900/10 transition-colors">
              <td class="py-3 font-bold text-white">{{ user.name }}</td>
              <td class="py-3">{{ user.email }}</td>
              <td class="py-3">
                <span class="px-2 py-0.5 rounded bg-blue-900/20 text-blue-400 border border-blue-500/20 font-bold uppercase text-[9px]">{{ user.role }}</span>
              </td>
              <td class="py-3">{{ user.profilesCount }} profiles</td>
              <td class="py-3">
                <span :class="['px-2 py-0.5 rounded font-bold uppercase text-[9px] border', user.status === 'ACTIVE' ? 'bg-green-900/20 text-green-500 border-green-500/20' : 'bg-red-900/20 text-red-500 border-red-500/20']">
                  {{ user.status }}
                </span>
              </td>
              <td class="py-3 text-right space-x-2">
                <button 
                  v-if="user.role !== 'SUPER_ADMIN'" 
                  @click="toggleUserStatus(user)"
                  :class="['font-semibold transition-colors', user.status === 'ACTIVE' ? 'text-red-500 hover:text-red-400' : 'text-green-500 hover:text-green-400']"
                >
                  {{ user.status === 'ACTIVE' ? 'Ban' : 'Activate' }}
                </button>
                <span v-else class="text-gray-600 font-medium">None</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

definePageMeta({
  layout: 'admin'
})

const mockUsersList = ref([
  { id: "u1", name: "Alisher", email: "alisher@cineverse.com", role: "SUPER_ADMIN", profilesCount: 3, status: "ACTIVE" },
  { id: "u2", name: "Sardor", email: "sardor@cineverse.com", role: "ADMIN", profilesCount: 2, status: "ACTIVE" },
  { id: "u3", name: "Elena", email: "elena@example.com", role: "USER", profilesCount: 1, status: "ACTIVE" },
  { id: "u4", name: "David", email: "david@example.com", role: "USER", profilesCount: 2, status: "ACTIVE" },
  { id: "u5", name: "BadActor", email: "spam@example.com", role: "USER", profilesCount: 1, status: "BANNED" }
])

const toggleUserStatus = (user: any) => {
  user.status = user.status === 'ACTIVE' ? 'BANNED' : 'ACTIVE'
}
</script>
