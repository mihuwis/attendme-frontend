<script setup lang="ts">
  import { ref } from 'vue';
  const loginName = ref('');
  const password = ref('');
  const showPassword = false;
</script>

<template>
  <div>
    <h2>Logowanie</h2>
    <form>
      <label for="login">Login:</label><br>
      <input v-model="loginName" id="login" name="login" required/><br>
      <label for="password">Password:</label><br>
      <input v-model="password" :type="showPassword ? 'text': 'password'" id="password" name="password" required/><br>
      <input type="submit" value="Sign in"/>
    </form>
  </div>
</template>
