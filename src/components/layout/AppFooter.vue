<script setup lang="ts">
// Footer component
</script>

<template>
  <footer class="border-t-2 border-black bg-white py-12 mt-auto">
    <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
      <div class="flex flex-col md:flex-row items-center gap-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">
        <span class="text-zinc-900">BitDev Workshop <span class="text-zinc-400">by</span> <a href="https://github.com/Block67" target="_blank" class="text-orange-600 hover:underline">Block67</a></span>
        <span class="hidden md:inline">•</span>
        <span>Powered by <span class="underline decoration-2 decoration-orange-600 text-zinc-900 cursor-pointer">Mempool.space</span></span>
      </div>
      <div class="flex items-center gap-8">
        <a href="#" class="text-sm font-bold uppercase tracking-wide hover:text-orange-600 hover:underline decoration-2 underline-offset-4 transition-all">Github</a>
        <a href="#" class="text-sm font-bold uppercase tracking-wide hover:text-orange-600 hover:underline decoration-2 underline-offset-4 transition-all">API Docs</a>
        <a href="#" class="text-sm font-bold uppercase tracking-wide hover:text-orange-600 hover:underline decoration-2 underline-offset-4 transition-all">Twitter</a>
      </div>
    </div>
  </footer>
</template>
