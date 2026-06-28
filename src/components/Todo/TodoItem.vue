<script setup lang="ts">
import { useTodoStore } from '@/stores/todo';
import type { Todo } from '@/types/Todo';

defineProps<{
  todo: Todo
}>();

const todoStore = useTodoStore();
</script>

<template>
  <li class="todo-item" :class="{ completed: todo.completed }">
    <label class="todo-label">
      <input type="checkbox" :checked="todo.completed" @change="todoStore.toggleTodo(todo.id)" />
      <span class="todo-text">{{ todo.title }}</span>
    </label>
    <button @click="todoStore.deleteTodo(todo.id)" class="btn-delete">×</button>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-sm);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  margin-bottom: var(--space-xs);
}
.todo-label { display: flex; align-items: center; gap: var(--space-sm); cursor: pointer; }
.completed .todo-text { text-decoration: line-through; opacity: 0.6; }
.btn-delete { background: var(--color-danger); padding: 2px 8px; border-radius: var(--radius-sm); }
</style>we