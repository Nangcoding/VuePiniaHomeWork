<script setup lang="ts">
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();
</script>

<template>
  <div class="shopping-cart">
    <h3>Shopping Cart Overview</h3>
    <div v-if="cartStore.items.length === 0" class="empty">Your cart is empty.</div>
    <div v-else>
      <div v-for="item in cartStore.items" :key="item.product.id" class="cart-line">
        <span>{{ item.product.name }} (x{{ item.quantity }})</span>
        <span>${{ item.product.price * item.quantity }}</span>
        <button @click="cartStore.removeFromCart(item.product.id)">Remove</button>
      </div>
      <div class="cart-totals">
        <p>Items: {{ cartStore.totalItems }}</p>
        <p>Total: <strong>${{ cartStore.totalPrice }}</strong></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.shopping-cart { display: flex; flex-direction: column; gap: var(--space-sm); }
.cart-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-xs);
  padding: var(--space-xs);
}
.cart-totals {
  margin-top: var(--space-md);
  border-top: 1px dashed var(--color-border);
  padding-top: var(--space-sm);
}
</style>