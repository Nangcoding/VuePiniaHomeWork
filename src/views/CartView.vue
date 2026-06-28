<script setup lang="ts">
import ProductList from '@/components/Cart/ProductList.vue';
import ShoppingCart from '@/components/Cart/ShoppingCart.vue';
</script>

<template>
  <div class="view-layout cart-grid">
    <div class="main-content">
      <h2>Store Front</h2>
      <ProductList />
    </div>

    <aside class="sidebar">
      <ShoppingCart />
    </aside>
  </div>
</template>

<style scoped>
.cart-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--space-xl);
}
@media (max-width: 768px) {
  .cart-grid { grid-template-columns: 1fr; }
}
</style>
