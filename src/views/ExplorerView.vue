<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { 
  Layout, 
  Wallet, 
  Box, 
  Cpu, 
  Activity, 
  Database, 
  RefreshCw, 
  Zap 
} from 'lucide-vue-next';
import { MempoolClient } from '../MempoolClient';
import CategorySidebar from '../components/explorer/CategorySidebar.vue';
import CategoryGrid from '../components/explorer/CategoryGrid.vue';
import ResultDisplay from '../components/explorer/ResultDisplay.vue';

const route = useRoute();
const router = useRouter();

const loading = ref(false);
const error = ref<string | null>(null);
const result = ref<any>(null);

const selectedCategory = ref((route.params.category as string) || 'general');

const categories = [
  { id: 'general', name: 'General', icon: Layout },
  { id: 'addresses', name: 'Addresses', icon: Wallet },
  { id: 'blocks', name: 'Blocks', icon: Box },
  { id: 'mining', name: 'Mining', icon: Cpu },
  { id: 'fees', name: 'Fees', icon: Activity },
  { id: 'mempool', name: 'Mempool', icon: Database },
  { id: 'transactions', name: 'Transactions', icon: RefreshCw },
  { id: 'lightning', name: 'Lightning', icon: Zap },
];

const handleAction = async (method: keyof typeof MempoolClient, ...args: any[]) => {
  loading.value = true;
  error.value = null;
  result.value = null;
  try {
    const res = await (MempoolClient[method] as Function)(...args);
    result.value = res.data;
  } catch (err: any) {
    error.value = err.response?.data || err.message;
  } finally {
    loading.value = false;
  }
};

const handleCategorySelect = (id: string) => {
  selectedCategory.value = id;
  router.push({ name: 'explorer', params: { category: id } });
  result.value = null;
};

// Check for query search (q)
onMounted(() => {
  if (route.query.q) {
    const q = route.query.q as string;
    if (q.length >= 26 && q.length <= 62) {
      handleAction('getAddress', q);
    } else if (q.length <= 8 && /^\d+$/.test(q)) {
      handleAction('getBlockHeight', q);
    }
  }
});

watch(() => route.params.category, (newCat) => {
  if (newCat) selectedCategory.value = newCat as string;
});
</script>

<template>
  <div class="max-w-7xl mx-auto w-full px-6 py-12 flex flex-col md:flex-row gap-12">
    <CategorySidebar 
      :categories="categories" 
      :selected-category="selectedCategory" 
      @select="handleCategorySelect"
    />

    <section class="flex-grow">
      <ResultDisplay 
        v-if="result || loading || error"
        :result="result"
        :loading="loading"
        :error="error"
        @clear="result = null"
      />

      <CategoryGrid 
        v-else
        :selected-category="selectedCategory"
        @action="handleAction"
      />
    </section>
  </div>
</template>
