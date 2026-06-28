<script setup lang="ts">
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();
</script>

<template>
  <div class="profile-info">
    <h3>User Details</h3>
    <div class="info-rows">
      <div><span class="label">Name:</span> <span>{{ userStore.name || '—' }}</span></div>
      <div><span class="label">Age:</span> <span>{{ userStore.age || '—' }}</span></div>
      <div><span class="label">Email:</span> <span>{{ userStore.email || '—' }}</span></div>
    </div>
    <button @click="userStore.updateName(''); userStore.updateAge(0); userStore.updateEmail('')" class="btn-logout">Clear</button>
  </div>
</template>

<style scoped>
.profile-info { display: flex; flex-direction: column; gap: var(--space-sm); }
.info-rows { display: flex; flex-direction: column; gap: var(--space-xs); }
.label { font-weight: 600; }
.btn-logout { background-color: var(--color-danger); margin-top: var(--space-md); }
</style>
