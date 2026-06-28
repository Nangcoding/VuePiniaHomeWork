import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useThemeStore = defineStore('theme', () => {
  const isDarkMode = ref(false);

  function toggleTheme() {
    isDarkMode.value = !isDarkMode.value;
    // Sync with HTML body or standard global classes
    document.body.classList.toggle('dark-theme', isDarkMode.value);
  }

  return { isDarkMode, toggleTheme };
});