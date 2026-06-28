<script setup lang="ts">
import { useCartStore } from '@/stores/cart';
import type { Product } from '@/types/Product';

defineProps<{ product: Product }>();
const cartStore = useCartStore();
</script>

<template>
  <div class="product-item">
    <div>
      <h4>{{ product.name }}</h4>
      <p>${{ product.price }}</p>
    </div>
    <button @click="cartStore.addToCart(product)">Add to Cart</button>
  </div>
</template>

<style scoped>
.product-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin-bottom: var(--space-xs);
}
.product-item h4 { margin: 0 0 var(--space-xs) 0; }
.product-item p { margin: 0; color: var(--color-text-secondary); }
</style>