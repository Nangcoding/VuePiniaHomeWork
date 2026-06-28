<script setup lang="ts">
import type { Product } from '@/types/Product';
import ProductItem from './ProductItem.vue';

// Mock catalog list data
const sampleProducts: Product[] = [
  { id: 1, name: 'Vite Premium Course', price: 49 },
  { id: 2, name: 'Vue 3 Enterprise Architecture Ebook', price: 29 },
  { id: 3, name: 'Pinia Mastering Class Sticker Pack', price: 9 }
];
</script>

<template>
  <div class="catalog">
    <h3>Store Catalog</h3>
    <ProductItem v-for="prod in sampleProducts" :key="prod.id" :product="prod" />
  </div>
</template>