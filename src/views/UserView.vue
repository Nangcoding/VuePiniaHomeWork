<script setup lang="ts">
import UserForm from '@/components/User/UserForm.vue';
import UserInfo from '@/components/User/UserInfo.vue';
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();
</script>

<template>
  <div class="view-layout user-page">
    <div class="info-card">
      <UserInfo />
    </div>
    <div class="form-card">
      <UserForm />
    </div>
  </div>
</template>

<style scoped>
.user-page { max-width: 600px; margin: 0 auto; display: flex; flex-direction: column; gap: var(--space-lg); }
.info-card {
  border: 1px solid var(--color-border);
  padding: var(--space-xl);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
}
.form-card {
  border: 1px solid var(--color-border);
  padding: var(--space-xl);
  border-radius: var(--radius-xl);
  background: var(--color-surface);
}
</style>
