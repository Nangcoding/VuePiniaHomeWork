<script setup lang="ts">
import { useThemeStore } from '@/stores/theme';

const themeStore = useThemeStore();
</script>

<template>
  <div class="theme-control">
    <span>Active Mode: {{ themeStore.isDarkMode ? 'Dark 🌙' : 'Light ☀️' }}</span>
    <button @click="themeStore.toggleTheme">Toggle Theme</button>
  </div>
</template>

<style scoped>
.theme-control {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border: 1px solid var(--border-color);
  border-radius: 8px;
}
</style>