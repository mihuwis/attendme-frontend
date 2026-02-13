<script setup lang="ts">
  import { ref } from 'vue';
  import { useAuthStore } from '@/stores/auth.store.ts';
  import { useRouter } from 'vue-router'


  const authStore = useAuthStore();
  const loginName = ref('');
  const password = ref('');
  const showPassword = ref(false);
  const router = useRouter()


  async function onSubmit(){
    await authStore.login(loginName.value, password.value);
    if (authStore.role === 'Student') {
    router.replace('/student')
  }

  if (authStore.role === 'Teacher') {
    router.replace('/teacher')
  }
  }
</script>

<template>
  <div>
    <h2>Logowanie</h2>
    <form @submit.prevent="onSubmit">
      <label for="login">Login:</label><br>
      <input v-model="loginName" id="login" name="login" required/><br>
      <label for="password">Password:</label><br>
      <input v-model="password" :type="showPassword ? 'text': 'password'" id="password" name="password" required/><br>
      <button >sign In</button>
    </form>
  </div>
</template>
