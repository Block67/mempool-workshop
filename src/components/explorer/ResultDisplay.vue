<script setup lang="ts">
import { ref } from 'vue';
import { ArrowRight, RefreshCw, Shield } from 'lucide-vue-next';
import TransactionGraph from '../TransactionGraph.vue';

const props = defineProps<{
  result: any;
  loading: boolean;
  error: string | null;
}>();

defineEmits<{
  (e: 'clear'): void;
}>();

const viewMode = ref<'json' | 'visual' | 'graph'>('visual');

const isTransaction = (data: any) => {
  return data && data.vin && data.vout && data.txid;
};
</script>

<template>
  <div class="result-display">
    <div v-if="loading" class="flex flex-col items-center justify-center py-20 border-4 border-black bg-white neo-shadow-lg">
      <RefreshCw class="w-12 h-12 animate-spin mb-4" />
      <span class="font-black uppercase tracking-widest">Fetching on-chain data...</span>
    </div>

    <div v-else-if="error" class="p-8 border-4 border-black bg-red-50 text-red-600 neo-shadow-lg">
      <div class="flex items-center gap-3 mb-4">
        <Shield class="w-8 h-8" />
        <h3 class="text-2xl font-black uppercase">API Error</h3>
      </div>
      <pre class="bg-black text-red-400 p-4 font-mono text-sm overflow-x-auto border-2 border-black">{{ error }}</pre>
    </div>

    <div v-else-if="result" class="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div class="flex items-center justify-between">
        <h3 class="text-3xl font-black uppercase tracking-tight">API Result</h3>
        <div class="flex gap-2">
          <div class="flex border-2 border-black divide-x-2 divide-black">
            <button 
              v-if="isTransaction(result)"
              @click="viewMode = 'graph'"
              :class="['px-3 py-1 text-[10px] font-black uppercase tracking-tighter transition-colors', viewMode === 'graph' ? 'bg-black text-white' : 'bg-white hover:bg-zinc-100']"
            >
              Graph
            </button>
            <button 
              @click="viewMode = 'visual'"
              :class="['px-3 py-1 text-[10px] font-black uppercase tracking-tighter transition-colors', viewMode === 'visual' ? 'bg-black text-white' : 'bg-white hover:bg-zinc-100']"
            >
              Visual
            </button>
            <button 
              @click="viewMode = 'json'"
              :class="['px-3 py-1 text-[10px] font-black uppercase tracking-tighter transition-colors', viewMode === 'json' ? 'bg-black text-white' : 'bg-white hover:bg-zinc-100']"
            >
              JSON
            </button>
          </div>
          <button @click="$emit('clear')" class="text-xs font-bold uppercase underline hover:text-orange-600">Clear</button>
        </div>
      </div>

      <!-- Graph View -->
      <div v-if="viewMode === 'graph' && isTransaction(result)">
        <TransactionGraph :transaction="result" />
      </div>

      <!-- JSON View -->
      <div v-else-if="viewMode === 'json'" class="border-4 border-black bg-zinc-950 p-6 neo-shadow-lg">
        <pre class="text-green-400 font-mono text-sm overflow-x-auto leading-relaxed">{{ JSON.stringify(result, null, 2) }}</pre>
      </div>

      <!-- Visual View -->
      <div v-else class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <template v-for="(value, key) in result" :key="key">
            <div v-if="typeof value !== 'object'" class="p-4 border-2 border-black bg-white neo-shadow-sm transition-colors">
              <span class="block text-[10px] font-black uppercase text-zinc-400 mb-1">{{ key }}</span>
              <span class="text-lg font-bold break-all">{{ value }}</span>
            </div>
          </template>
        </div>
        
        <div v-for="(value, key) in result" :key="'nested-' + key">
          <div v-if="typeof value === 'object' && value !== null" class="space-y-4">
            <h4 class="text-sm font-black uppercase tracking-widest text-orange-600 flex items-center gap-2">
              <ArrowRight class="w-4 h-4" />
              {{ key }}
            </h4>
            <div v-if="Array.isArray(value)" class="grid grid-cols-1 gap-2">
              <div v-for="(item, idx) in value.slice(0, 10)" :key="idx" class="p-3 border-2 border-black bg-zinc-50 text-xs font-mono">
                {{ item }}
              </div>
              <div v-if="value.length > 10" class="text-xs text-zinc-400 italic">... and {{ value.length - 10 }} more items</div>
            </div>
            <div v-else class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div v-for="(v, k) in value" :key="k" class="p-4 border-2 border-zinc-200 bg-white transition-colors">
                <span class="block text-[10px] font-black uppercase text-zinc-400 mb-1">{{ k }}</span>
                <span class="text-sm font-bold break-all">{{ v }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.neo-shadow-lg {
  box-shadow: 8px 8px 0px 0px rgba(0,0,0,1);
}
.neo-shadow-sm {
  box-shadow: 4px 4px 0px 0px rgba(0,0,0,1);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideInUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.animate-in {
  animation: fadeIn 0.5s ease-out forwards;
}

.slide-in-from-bottom-4 {
  animation: slideInUp 0.5s ease-out forwards;
}
</style>
