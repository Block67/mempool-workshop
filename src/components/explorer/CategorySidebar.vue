<script setup lang="ts">
import type { Component } from 'vue';

interface Category {
  id: string;
  name: string;
  icon: Component;
}

defineProps<{
  categories: Category[];
  selectedCategory: string;
}>();

defineEmits<{
  (e: 'select', id: string): void;
}>();
</script>

<template>
  <aside class="w-full md:w-64 flex-shrink-0">
    <div class="sticky top-28 space-y-4">
      <h2 class="text-xs font-black uppercase tracking-[0.2em] text-zinc-400 mb-6">API Categories</h2>
      <div class="flex flex-col gap-2">
        <button 
          v-for="cat in categories" 
          :key="cat.id"
          @click="$emit('select', cat.id)"
          :class="[
            'flex items-center gap-3 px-4 py-3 border-2 border-black font-bold text-sm transition-all text-left',
            selectedCategory === cat.id ? 'bg-black text-white neo-shadow-orange' : 'bg-white hover:bg-zinc-50'
          ]"
        >
          <component :is="cat.icon" class="w-5 h-5" />
          {{ cat.name }}
        </button>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.neo-shadow-orange {
  box-shadow: 4px 4px 0px 0px #ea580c;
}
</style>
