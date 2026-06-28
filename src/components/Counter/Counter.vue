<script setup lang="ts">
import { useCounterStore } from '@/stores/counter';

const counterStore = useCounterStore();
</script>

<template>
  <div class="counter-display">
    <div class="count-value">{{ counterStore.count }}</div>
    <div class="count-double">Double Value: {{ counterStore.doubleCount }}</div>
  </div>
</template>

<style scoped>
.counter-display {
  text-align: center;
  margin: var(--space-md) 0;
}
.count-value {
  font-size: var(--font-size-4xl);
  font-weight: 800;
  color: var(--color-primary);
}
.count-double {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}
</style>