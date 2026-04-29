<script setup lang="ts">
import { useRouter } from 'vue-router';
import AppHero from '../components/explorer/AppHero.vue';
import { Activity, Zap, Box, Database } from 'lucide-vue-next';

const router = useRouter();

const handleSearch = (value: string) => {
  if (!value) return;
  const val = value.trim();
  
  if (val.length === 64) {
    router.push({ name: 'transaction', params: { txid: val } });
  } else {
    // For other types, go to explorer with a search query or handle in explorer view
    router.push({ name: 'explorer', query: { q: val } });
  }
};

const quickLinks = [
  { name: 'Mempool', icon: Database, category: 'mempool' },
  { name: 'Mining', icon: Activity, category: 'mining' },
  { name: 'Lightning', icon: Zap, category: 'lightning' },
  { name: 'Blocks', icon: Box, category: 'blocks' },
];
</script>

<template>
  <div class="home-view">
    <AppHero @search="handleSearch" />
    
    <div class="max-w-7xl mx-auto px-6 py-20">
      <h2 class="text-3xl font-black uppercase mb-12 border-b-8 border-black pb-4 inline-block">Quick Access</h2>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <router-link 
          v-for="link in quickLinks" 
          :key="link.category"
          :to="{ name: 'explorer', params: { category: link.category } }"
          class="p-8 border-4 border-black bg-white neo-shadow hover:-translate-y-2 hover:neo-shadow-lg transition-all group"
        >
          <div class="mb-6 p-4 bg-zinc-50 border-4 border-black w-fit group-hover:bg-orange-600 group-hover:text-white transition-colors">
            <component :is="link.icon" class="w-10 h-10" />
          </div>
          <h3 class="text-2xl font-black uppercase mb-2">{{ link.name }}</h3>
          <p class="text-zinc-500 font-bold text-sm">Explore real-time data for {{ link.name }}.</p>
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.neo-shadow {
  box-shadow: 8px 8px 0px 0px rgba(0,0,0,1);
}
.neo-shadow-lg {
  box-shadow: 16px 16px 0px 0px rgba(0,0,0,1);
}
</style>
