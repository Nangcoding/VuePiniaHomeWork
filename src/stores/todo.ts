import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Todo } from '@/types/Todo';

export const useTodoStore = defineStore('todo', () => {
  const todos = ref<Todo[]>([]);

  const completedTodos = computed(() => todos.value.filter(t => t.completed));
  const pendingTodos = computed(() => todos.value.filter(t => !t.completed));
  const totalTodos = computed(() => todos.value.length);

  function addTodo(title: string) {
    todos.value.push({
      id: Date.now(),
      title,
      completed: false
    });
  }

  function toggleTodo(id: number) {
    const todo = todos.value.find(t => t.id === id);
    if (todo) todo.completed = !todo.completed;
  }

  function deleteTodo(id: number) {
    todos.value = todos.value.filter(t => t.id !== id);
  }

  return { todos, completedTodos, pendingTodos, totalTodos, addTodo, toggleTodo, deleteTodo };
});
