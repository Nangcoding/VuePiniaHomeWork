import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Product } from '@/types/Product';

// Define structure for items inside the cart
export interface CartItem {
  product: Product;
  quantity: number;
}

export const useCartStore = defineStore('cart', () => {
  // State
  const items = ref<CartItem[]>([]);

  // Getters
  const totalItems = computed(() => 
    items.value.reduce((total, item) => total + item.quantity, 0)
  );

  const totalPrice = computed(() => 
    items.value.reduce((total, item) => total + (item.product.price * item.quantity), 0)
  );

  // Actions
  function addToCart(product: Product) {
    const existingItem = items.value.find(item => item.product.id === product.id);
    
    if (existingItem) {
      existingItem.quantity++;
    } else {
      items.value.push({ product, quantity: 1 });
    }
  }

  function removeFromCart(productId: number) {
    items.value = items.value.filter(item => item.product.id !== productId);
  }

  function clearCart() {
    items.value = [];
  }

  return {
    items,
    totalItems,
    totalPrice,
    addToCart,
    removeFromCart,
    clearCart
  };
});