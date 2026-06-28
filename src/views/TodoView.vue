<script setup lang="ts">
import TodoForm from '@/components/Todo/TodoForm.vue';
import TodoList from '@/components/Todo/TodoList.vue';
import { useTodoStore } from '@/stores/todo';

const todoStore = useTodoStore();
</script>

<template>
  <div class="view-layout todo-page">
    <h2>Workspace Tasks</h2>
    <TodoForm />
    <TodoList />

    <div class="meta-footer" v-if="todoStore.todos.length > 0">
      <span>Total: <strong>{{ todoStore.totalTodos }}</strong></span>
      <span>Pending: <strong>{{ todoStore.pendingTodos.length }}</strong></span>
      <span>Completed: <strong>{{ todoStore.completedTodos.length }}</strong></span>
    </div>
  </div>
</template>

<style scoped>
.todo-page { max-width: 550px; margin: 0 auto; }
.meta-footer {
  display: flex;
  justify-content: space-between;
  margin-top: var(--space-lg);
  padding-top: var(--space-md);
  border-top: 1px solid var(--color-border);
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}
</style>
