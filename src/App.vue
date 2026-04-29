<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { MempoolClient, setNetwork, type Network, type RecommendedFees, type DifficultyAdjustment } from './MempoolClient';

// Layout Components
import AppNavbar from './components/layout/AppNavbar.vue';
import AppFooter from './components/layout/AppFooter.vue';

// State for Navbar (remains global)
const currentNetwork = ref<Network>('mainnet');
const stats = ref<{
  difficulty: DifficultyAdjustment | null;
  fees: RecommendedFees | null;
  tip: number | null;
}>({
  difficulty: null,
  fees: null,
  tip: null,
});

const fetchGlobalStats = async () => {
  try {
    const [diff, fees, tip] = await Promise.all([
      MempoolClient.getDifficultyAdjustment(),
      MempoolClient.getRecommendedFees(),
      MempoolClient.getBlockTipHeight(),
    ]);
    stats.value.difficulty = diff.data;
    stats.value.fees = fees.data;
    stats.value.tip = tip.data;
  } catch (err: any) {
    console.error('Error fetching global stats', err);
    stats.value.difficulty = null;
    stats.value.fees = null;
    stats.value.tip = null;
  }
};

const handleNetworkChange = (network: Network) => {
  currentNetwork.value = network;
  setNetwork(network);
  fetchGlobalStats();
};

onMounted(fetchGlobalStats);
</script>

<template>
  <div class="min-h-screen flex flex-col font-mono selection:bg-orange-600 selection:text-white bg-zinc-50 text-black">
    <AppNavbar 
      :current-network="currentNetwork" 
      :stats="stats" 
      @network-change="handleNetworkChange"
    />

    <main class="flex-grow">
      <!-- Transition wrapper for smooth page changes -->
      <router-view />
    </main>

    <AppFooter />
  </div>
</template>

<style>
/* Global resets and standard neo-brutalist styles */
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700;800&display=swap');

:root {
  font-family: 'JetBrains Mono', monospace;
}

body {
  margin: 0;
  padding: 0;
}

.neo-shadow {
  box-shadow: 4px 4px 0px 0px rgba(0,0,0,1);
}

.neo-shadow-lg {
  box-shadow: 8px 8px 0px 0px rgba(0,0,0,1);
}

.active-neo:active {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0px 0px rgba(0,0,0,1);
}

/* Page transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
