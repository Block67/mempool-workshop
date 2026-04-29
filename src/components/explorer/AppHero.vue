<script setup lang="ts">
import { ref } from 'vue';
import { Search, Database } from 'lucide-vue-next';

const searchInput = ref('');

defineEmits<{
  (e: 'search', value: string): void;
}>();
</script>

<template>
  <header class="w-full bg-white border-b-2 border-black py-12 md:py-20 relative overflow-hidden">
    <div class="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
      <Database class="w-96 h-96" />
    </div>
    
    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <h1 class="text-5xl md:text-8xl font-bold tracking-tighter uppercase mb-4 leading-none">
        Mempool <br/> <span class="text-orange-600">Workshop</span> API
      </h1>
      <p class="max-w-2xl text-lg md:text-xl text-zinc-600 font-medium mb-10">
        Educational interface for BitDev students. Explore the power of the Mempool.space API through real-time data visualization and interactive transaction graphs.
      </p>

      <!-- Search Bar -->
      <div class="relative max-w-3xl">
        <div class="absolute inset-0 bg-black translate-x-2 translate-y-2"></div>
        <div class="relative flex border-4 border-black bg-white">
          <div class="flex-grow flex items-center px-4">
            <Search class="w-6 h-6 text-zinc-400 mr-3" />
            <input 
              v-model="searchInput"
              @keyup.enter="$emit('search', searchInput)"
              type="text" 
              placeholder="Search address, txid, block hash, or height..." 
              class="w-full py-4 text-lg font-bold bg-transparent outline-none placeholder:text-zinc-300"
            />
          </div>
          <button 
            @click="$emit('search', searchInput)"
            class="bg-orange-600 text-white px-8 font-black uppercase tracking-widest border-l-4 border-black hover:bg-orange-500 transition-colors"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  </header>
</template>
