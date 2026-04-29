<script setup lang="ts">
import { Activity, Zap, Layout, Database, RefreshCw, Network as NetworkIcon, Cpu, BarChart3, Search } from 'lucide-vue-next';

defineProps<{
  selectedCategory: string;
}>();

defineEmits<{
  (e: 'action', method: string, ...args: any[]): void;
}>();
</script>

<template>
  <div class="category-grid">
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- General -->
      <template v-if="selectedCategory === 'general'">
        <div @click="$emit('action', 'getDifficultyAdjustment')" class="group cursor-pointer">
          <div class="p-8 border-2 border-black bg-white neo-shadow hover:-translate-y-1 hover:neo-shadow-lg transition-all h-full">
            <div class="mb-6 p-3 bg-zinc-50 border-2 border-black w-fit group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <Activity class="w-8 h-8" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-2">Difficulty Adjustment</h3>
            <p class="text-zinc-600 text-sm leading-relaxed">Fetch the current difficulty adjustment stats and predictions.</p>
          </div>
        </div>
      </template>

      <!-- Fees -->
      <template v-if="selectedCategory === 'fees'">
        <div @click="$emit('action', 'getRecommendedFees')" class="group cursor-pointer">
          <div class="p-8 border-2 border-black bg-white neo-shadow hover:-translate-y-1 hover:neo-shadow-lg transition-all h-full">
            <div class="mb-6 p-3 bg-zinc-50 border-2 border-black w-fit group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <Zap class="w-8 h-8" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-2">Recommended Fees</h3>
            <p class="text-zinc-600 text-sm leading-relaxed">Get current fee estimates for fastest, half-hour, and hour intervals.</p>
          </div>
        </div>
        <div @click="$emit('action', 'getMempoolBlocksFees')" class="group cursor-pointer">
          <div class="p-8 border-2 border-black bg-white neo-shadow hover:-translate-y-1 hover:neo-shadow-lg transition-all h-full">
            <div class="mb-6 p-3 bg-zinc-50 border-2 border-black w-fit group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <Layout class="w-8 h-8" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-2">Mempool Block Fees</h3>
            <p class="text-zinc-600 text-sm leading-relaxed">Visualizing the fee distribution of the next predicted blocks.</p>
          </div>
        </div>
      </template>

      <!-- Mempool -->
      <template v-if="selectedCategory === 'mempool'">
        <div @click="$emit('action', 'getMempool')" class="group cursor-pointer">
          <div class="p-8 border-2 border-black bg-white neo-shadow hover:-translate-y-1 hover:neo-shadow-lg transition-all h-full">
            <div class="mb-6 p-3 bg-zinc-50 border-2 border-black w-fit group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <Database class="w-8 h-8" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-2">Mempool Backlog</h3>
            <p class="text-zinc-600 text-sm leading-relaxed">Current count and total size of unconfirmed transactions.</p>
          </div>
        </div>
        <div @click="$emit('action', 'getMempoolRecent')" class="group cursor-pointer">
          <div class="p-8 border-2 border-black bg-white neo-shadow hover:-translate-y-1 hover:neo-shadow-lg transition-all h-full">
            <div class="mb-6 p-3 bg-zinc-50 border-2 border-black w-fit group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <RefreshCw class="w-8 h-8" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-2">Recent Transactions</h3>
            <p class="text-zinc-600 text-sm leading-relaxed">View the last 10 unconfirmed transactions entering the mempool.</p>
          </div>
        </div>
      </template>

      <!-- Lightning -->
      <template v-if="selectedCategory === 'lightning'">
        <div @click="$emit('action', 'getLightningNetworkStats')" class="group cursor-pointer">
          <div class="p-8 border-2 border-black bg-white neo-shadow hover:-translate-y-1 hover:neo-shadow-lg transition-all h-full">
            <div class="mb-6 p-3 bg-zinc-50 border-2 border-black w-fit group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <Zap class="w-8 h-8" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-2">Network Statistics</h3>
            <p class="text-zinc-600 text-sm leading-relaxed">Total capacity, node count, and channel count on Lightning.</p>
          </div>
        </div>
        <div @click="$emit('action', 'getLightningTop100Nodes')" class="group cursor-pointer">
          <div class="p-8 border-2 border-black bg-white neo-shadow hover:-translate-y-1 hover:neo-shadow-lg transition-all h-full">
            <div class="mb-6 p-3 bg-zinc-50 border-2 border-black w-fit group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <NetworkIcon class="w-8 h-8" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-2">Top 100 Nodes</h3>
            <p class="text-zinc-600 text-sm leading-relaxed">Nodes ranked by connectivity and network influence.</p>
          </div>
        </div>
      </template>

      <!-- Mining -->
      <template v-if="selectedCategory === 'mining'">
        <div @click="$emit('action', 'getBlockPredictions')" class="group cursor-pointer">
          <div class="p-8 border-2 border-black bg-white neo-shadow hover:-translate-y-1 hover:neo-shadow-lg transition-all h-full">
            <div class="mb-6 p-3 bg-zinc-50 border-2 border-black w-fit group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <Cpu class="w-8 h-8" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-2">Block Predictions</h3>
            <p class="text-zinc-600 text-sm leading-relaxed">Predicted block fees and template comparison.</p>
          </div>
        </div>
        <div @click="$emit('action', 'getHashrate')" class="group cursor-pointer">
          <div class="p-8 border-2 border-black bg-white neo-shadow hover:-translate-y-1 hover:neo-shadow-lg transition-all h-full">
            <div class="mb-6 p-3 bg-zinc-50 border-2 border-black w-fit group-hover:bg-orange-600 group-hover:text-white transition-colors">
              <BarChart3 class="w-8 h-8" />
            </div>
            <h3 class="text-2xl font-black uppercase mb-2">Network Hashrate</h3>
            <p class="text-zinc-600 text-sm leading-relaxed">Estimate of the total computing power securing the network.</p>
          </div>
        </div>
      </template>

      <!-- Fallback -->
      <div v-if="['addresses', 'blocks', 'transactions'].includes(selectedCategory)" class="lg:col-span-2">
        <div class="p-12 border-4 border-black bg-zinc-50 flex flex-col items-center text-center">
          <div class="p-6 bg-white border-4 border-black mb-6">
            <Search class="w-12 h-12" />
          </div>
          <h3 class="text-3xl font-black uppercase mb-4">Search Required</h3>
          <p class="text-zinc-600 max-w-md font-medium">To explore {{ selectedCategory }}, use the global search bar at the top with an appropriate identifier.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.neo-shadow {
  box-shadow: 4px 4px 0px 0px rgba(0,0,0,1);
}
.neo-shadow-lg {
  box-shadow: 8px 8px 0px 0px rgba(0,0,0,1);
}
</style>
