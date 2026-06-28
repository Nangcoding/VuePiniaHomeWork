import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUserStore = defineStore('user', () => {
  const name = ref('');
  const age = ref(0);
  const email = ref('');

  function updateName(newName: string) {
    name.value = newName;
  }

  function updateAge(newAge: number) {
    age.value = newAge;
  }

  function updateEmail(newEmail: string) {
    email.value = newEmail;
  }

  return { name, age, email, updateName, updateAge, updateEmail };
});
