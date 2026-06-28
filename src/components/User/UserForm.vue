<script setup lang="ts">
import { ref } from 'vue';
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();
const nameInput = ref('');
const ageInput = ref<number | ''>('');
const emailInput = ref('');

const updateUser = () => {
  if (!nameInput.value.trim()) return;
  if (!ageInput.value) return;
  if (!emailInput.value.trim()) return;

  userStore.updateName(nameInput.value);
  userStore.updateAge(Number(ageInput.value));
  userStore.updateEmail(emailInput.value);
};
</script>

<template>
  <form @submit.prevent="updateUser" class="user-form">
    <h3>Update Profile</h3>
    <input v-model="nameInput" type="text" placeholder="Name" required />
    <input v-model="ageInput" type="number" placeholder="Age" required min="0" />
    <input v-model="emailInput" type="email" placeholder="Email" required />
    <button type="submit">Update</button>
  </form>
</template>

<style scoped>
.user-form { display: flex; flex-direction: column; gap: var(--space-md); }
</style>
