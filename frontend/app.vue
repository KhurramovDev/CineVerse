<template>
  <div class="bg-[#0B0F19] text-white min-h-screen font-sans selection:bg-red-500 selection:text-white">
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
// Global setup if needed
</script>

<style>
/* Smooth scroll and global scrollbar styles */
html {
  scroll-behavior: smooth;
}

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #0B0F19;
}

::-webkit-scrollbar-thumb {
  background: #1A2233;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #E50914;
}
</style>
