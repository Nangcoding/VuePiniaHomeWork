<script setup lang="ts">
import Counter from '@/components/Counter/Counter.vue';
import CounterButtons from '@/components/Counter/CounterButtons.vue';
</script>

<template>
  <div class="view-layout counter-page">
    <h2>Counter Engine</h2>
    <div class="card-shell">
      <Counter />
      <CounterButtons />
    </div>
  </div>
</template>

<style scoped>
.counter-page { max-width: 400px; margin: 0 auto; }
.card-shell {
  border: 1px solid var(--color-border);
  padding: var(--space-xl);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
}
</style>