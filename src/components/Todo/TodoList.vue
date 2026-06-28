<script setup lang="ts">
import { useTodoStore } from '@/stores/todo';
import TodoItem from './TodoItem.vue';

const todoStore = useTodoStore();
</script>

<template>
  <div class="todo-list-wrapper">
    <div v-if="todoStore.todos.length === 0" class="empty">No tasks added yet.</div>
    <ul v-else class="todo-list">
      <TodoItem v-for="item in todoStore.todos" :key="item.id" :todo="item" />
    </ul>
  </div>
</template>

<style scoped>
.todo-list { list-style: none; padding: 0; margin: 0; }
.empty { text-align: center; color: #718096; padding: 1rem 0; }
</style>