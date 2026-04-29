<script setup lang="ts">
import { Shield, BookOpen } from 'lucide-vue-next';
import type { Network, RecommendedFees } from '../../MempoolClient';

defineProps<{
  currentNetwork: Network;
  stats: {
    tip: number | null;
    fees: RecommendedFees | null;
  };
}>();

defineEmits<{
  (e: 'networkChange', network: Network): void;
}>();
</script>

<template>
  <nav class="w-full border-b-2 border-black bg-white sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <router-link to="/" class="flex items-center gap-2 group cursor-pointer hover:opacity-80 transition-opacity">
        <div class="bg-orange-600 text-white p-1">
          <Shield class="w-6 h-6" />
        </div>
        <span class="text-xl font-bold tracking-tight uppercase">BITDEV <span class="text-zinc-400">×</span> MEMPOOL</span>
      </router-link>

      <div class="flex items-center gap-4">
        <div class="hidden md:flex gap-6 mr-6">
          <div v-if="stats.tip" class="flex flex-col items-end">
            <span class="text-[10px] font-bold uppercase text-zinc-500">Block Height</span>
            <span class="text-sm font-bold">{{ stats.tip }}</span>
          </div>
          <div v-if="stats.fees" class="flex flex-col items-end">
            <span class="text-[10px] font-bold uppercase text-zinc-500">Fastest Fee</span>
            <span class="text-sm font-bold text-orange-600">{{ stats.fees.fastestFee }} sat/vB</span>
          </div>
        </div>
        
        <div class="hidden md:flex border-2 border-black divide-x-2 divide-black mr-2">
          <button 
            @click="$emit('networkChange', 'mainnet')"
            :class="['px-3 py-1 text-[10px] font-black uppercase tracking-tighter transition-colors', currentNetwork === 'mainnet' ? 'bg-orange-600 text-white' : 'bg-white hover:bg-zinc-100']"
          >
            Mainnet
          </button>
          <button 
            @click="$emit('networkChange', 'signet')"
            :class="['px-3 py-1 text-[10px] font-black uppercase tracking-tighter transition-colors', currentNetwork === 'signet' ? 'bg-orange-600 text-white' : 'bg-white hover:bg-zinc-100']"
          >
            Signet
          </button>
        </div>
        
        <a href="https://mempool.space/fr/testnet/docs/api/rest" target="_blank" class="hidden md:flex items-center gap-2 px-5 py-2 border-2 border-black bg-white text-sm font-semibold hover:bg-zinc-100 transition-colors neo-shadow active-neo">
          <BookOpen class="w-4 h-4" />
          Docs
        </a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.neo-shadow {
  box-shadow: 4px 4px 0px 0px rgba(0,0,0,1);
}
.active-neo:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0px 0px rgba(0,0,0,1);
}
</style>
