<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { MempoolClient } from '../MempoolClient';
import TransactionGraph from '../components/TransactionGraph.vue';
import { RefreshCw, Shield, ArrowLeft } from 'lucide-vue-next';

const props = defineProps<{
  txid: string;
}>();

const loading = ref(false);
const error = ref<string | null>(null);
const transaction = ref<any>(null);

const fetchTransaction = async () => {
  loading.value = true;
  error.value = null;
  try {
    const res = await MempoolClient.getTransaction(props.txid);
    transaction.value = res.data;
  } catch (err: any) {
    error.value = err.response?.data || err.message;
  } finally {
    loading.value = false;
  }
};

onMounted(fetchTransaction);
watch(() => props.txid, fetchTransaction);
</script>

<template>
  <div class="max-w-7xl mx-auto px-6 py-12">
    <div class="mb-8 flex items-center justify-between">
      <router-link to="/" class="flex items-center gap-2 font-black uppercase text-sm hover:text-orange-600 transition-colors">
        <ArrowLeft class="w-4 h-4" />
        Back to Dashboard
      </router-link>
      <div v-if="transaction" class="text-right">
        <span class="text-[10px] font-black uppercase text-zinc-400 block">Transaction ID</span>
        <span class="font-mono text-xs font-bold break-all">{{ txid }}</span>
      </div>
    </div>

    <div v-if="loading" class="flex flex-col items-center justify-center py-40 border-4 border-black bg-white neo-shadow-lg">
      <RefreshCw class="w-12 h-12 animate-spin mb-4" />
      <span class="font-black uppercase tracking-widest text-xl">Loading Transaction Graph...</span>
    </div>

    <div v-else-if="error" class="p-8 border-4 border-black bg-red-50 text-red-600 neo-shadow-lg">
      <div class="flex items-center gap-3 mb-4">
        <Shield class="w-8 h-8" />
        <h3 class="text-2xl font-black uppercase">Transaction Not Found</h3>
      </div>
      <p class="font-bold mb-4">Could not retrieve transaction {{ txid }}. It might be too old or invalid.</p>
      <pre class="bg-black text-red-400 p-4 font-mono text-sm overflow-x-auto border-2 border-black">{{ error }}</pre>
    </div>

    <div v-else-if="transaction" class="space-y-8">
      <TransactionGraph :transaction="transaction" />
      
      <!-- Quick Details Below Graph -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="p-4 border-2 border-black bg-white neo-shadow-sm">
          <span class="text-[10px] font-black uppercase text-zinc-400 block mb-1">Status</span>
          <span :class="['font-black uppercase', transaction.status.confirmed ? 'text-green-600' : 'text-orange-600']">
            {{ transaction.status.confirmed ? 'Confirmed' : 'In Mempool' }}
          </span>
        </div>
        <div class="p-4 border-2 border-black bg-white neo-shadow-sm">
          <span class="text-[10px] font-black uppercase text-zinc-400 block mb-1">Fee</span>
          <span class="font-black">{{ transaction.fee }} <span class="text-[10px]">sats</span></span>
        </div>
        <div class="p-4 border-2 border-black bg-white neo-shadow-sm">
          <span class="text-[10px] font-black uppercase text-zinc-400 block mb-1">Size</span>
          <span class="font-black">{{ transaction.size }} <span class="text-[10px]">bytes</span></span>
        </div>
        <div class="p-4 border-2 border-black bg-white neo-shadow-sm">
          <span class="text-[10px] font-black uppercase text-zinc-400 block mb-1">Weight</span>
          <span class="font-black">{{ transaction.weight }} <span class="text-[10px]">wu</span></span>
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
</style>
