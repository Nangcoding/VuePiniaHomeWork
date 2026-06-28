<script setup lang="ts">
import { ref } from 'vue';
import { useTodoStore } from '@/stores/todo';

const todoStore = useTodoStore();
const taskInput = ref('');

const onSubmit = () => {
  if (!taskInput.value.trim()) return;
  todoStore.addTodo(taskInput.value);
  taskInput.value = '';
};
</script>

<template>
  <form @submit.prevent="onSubmit" class="todo-form">
    <input v-model="taskInput" type="text" placeholder="Add a new task..." />
    <button type="submit">Add</button>
  </form>
</template>

<style scoped>
.todo-form {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
}
.todo-form input { flex: 1; }
</style>