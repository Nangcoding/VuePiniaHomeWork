<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
import { useThemeStore } from '@/stores/theme';

const themeStore = useThemeStore();
</script>

<template>
  <header class="header-layout">
    <nav class="nav-links">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/cart">Cart</RouterLink>
      <RouterLink to="/counter">Counter</RouterLink>
      <RouterLink to="/theme">Theme</RouterLink>
      <RouterLink to="/todo">Todos</RouterLink>
      <RouterLink to="/user">Profile</RouterLink>
    </nav>

    <button @click="themeStore.toggleTheme">
      {{ themeStore.isDarkMode ? '☀ Light' : '🌙 Dark' }} Mode
    </button>
  </header>

  <main class="view-layout">
    <RouterView />
  </main>
</template>

<style>
.header-layout {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md);
  background: var(--color-surface);
  border-bottom: 1px solid var(--color-border);
}

.nav-links {
  display: flex;
  gap: var(--space-sm);
  padding: 0;
  background: transparent;
  border: none;
}

@media (max-width: 768px) {
  .header-layout { flex-direction: column; gap: var(--space-sm); }
}
</style>