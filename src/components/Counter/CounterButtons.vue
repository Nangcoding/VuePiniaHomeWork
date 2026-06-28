<script setup lang="ts">
import { useCounterStore } from '@/stores/counter';

const counterStore = useCounterStore();
</script>

<template>
  <div class="counter-actions">
    <button @click="counterStore.decrement" class="btn-decrease">-</button>
    <button @click="counterStore.reset" class="btn-reset">Reset</button>
    <button @click="counterStore.increment" class="btn-increase">+</button>
  </div>
</template>

<style scoped>
.counter-actions {
  display: flex;
  justify-content: center;
  gap: var(--space-md);
}
.btn-decrease { background-color: var(--color-text-secondary); color: var(--color-text); }
.btn-reset { background-color: var(--color-warning); }
.btn-increase { background-color: var(--color-primary); }
</style>