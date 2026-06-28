<script setup lang="ts">
import ThemeSwitcher from '@/components/Theme/ThemeSwitcher.vue';
</script>

<template>
  <div class="view-layout theme-page">
    <h2>Appearance Settings</h2>
    <p>Manage your systemic presentation layer and toggle darkness classes globally.</p>
    <ThemeSwitcher />
  </div>
</template>

<style scoped>
.theme-page { max-width: 500px; margin: 0 auto; }
.theme-page p { margin-bottom: var(--space-lg); color: var(--color-text-secondary); }
</style>