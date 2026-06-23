<template>
  <div class="space-y-8 pb-10">
    <div class="flex justify-between items-center border-b border-gray-900 pb-4">
      <div>
        <h1 class="text-2xl font-bold">Reports Queue</h1>
        <p class="text-xs text-gray-400 mt-0.5">Moderate flagged reviews, comments, and reported spam text.</p>
      </div>
    </div>

    <!-- Reports Listing Table -->
    <div class="bg-[#121826]/60 border border-gray-900 rounded-xl p-6">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs border-collapse">
          <thead>
            <tr class="border-b border-gray-800 text-gray-400 font-semibold uppercase">
              <th class="py-3">Report ID</th>
              <th class="py-3">Target Content</th>
              <th class="py-3">Reporter</th>
              <th class="py-3">Reason</th>
              <th class="py-3">Status</th>
              <th class="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-950 text-gray-300">
            <tr v-for="rep in mockReportsList" :key="rep.id" class="hover:bg-gray-900/10 transition-colors">
              <td class="py-3 font-mono text-[10px] text-gray-500">{{ rep.id }}</td>
              <td class="py-3 max-w-xs">
                <p class="font-bold text-white truncate">{{ rep.type }}: {{ rep.targetTitle }}</p>
                <p class="text-gray-400 line-clamp-2 mt-0.5">{{ rep.content }}</p>
              </td>
              <td class="py-3">{{ rep.reporter }}</td>
              <td class="py-3">
                <span class="px-2 py-0.5 rounded bg-yellow-900/20 text-yellow-500 border border-yellow-500/20 font-bold uppercase text-[9px]">{{ rep.reason }}</span>
              </td>
              <td class="py-3">
                <span :class="['px-2 py-0.5 rounded font-bold uppercase text-[9px] border', rep.status === 'PENDING' ? 'bg-red-900/20 text-red-500 border-red-500/20' : 'bg-green-900/20 text-green-500 border-green-500/20']">
                  {{ rep.status }}
                </span>
              </td>
              <td class="py-3 text-right space-x-2">
                <template v-if="rep.status === 'PENDING'">
                  <button @click="resolveReport(rep, 'DISMISS')" class="text-gray-400 hover:text-white font-semibold transition-colors">Dismiss</button>
                  <button @click="resolveReport(rep, 'DELETE')" class="text-red-500 hover:text-red-400 font-semibold transition-colors">Delete Content</button>
                </template>
                <span v-else class="text-gray-600 font-medium">Resolved</span>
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

const mockReportsList = ref([
  { id: "REP-9481", type: "Comment", targetTitle: "Dune: Part Two discussion", content: "This movie sucks, don't watch it, waste of time and money!!!", reporter: "user32@example.com", reason: "Spam / Harassment", status: "PENDING" },
  { id: "REP-3891", type: "Review", targetTitle: "Interstellar review", content: "Great movie but you can download it for free on torrent link http://scam-site.com/movie", reporter: "watchman@cineverse.com", reason: "Malicious Link", status: "PENDING" },
  { id: "REP-2981", type: "Comment", targetTitle: "Oppenheimer thread", content: "Please stay on topic and respect others.", reporter: "moderator@cineverse.com", reason: "Inappropriate language", status: "RESOLVED" }
])

const resolveReport = (rep: any, action: 'DISMISS' | 'DELETE') => {
  rep.status = 'RESOLVED'
}
</script>
