<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const authStore = useAuthStore()
const router = useRouter()

function onLogout() {
  authStore.logout()
  router.replace('/login')
}
</script>

<template>
  <main class="layout app">
    <header class="header">
      <nav class="nav">
        <router-link to="/home">Home</router-link>
        <router-link to="/teacher/dashboard">Wykładowca</router-link>
        <router-link to="/student/dashboard">Student</router-link>
        <router-link to="/scanner">Skaner</router-link>
        <router-link to="/profile">Profil</router-link>

        <button type="button" @click="onLogout">Logout</button>
      </nav>
    </header>

    <section class="content">
      <router-view />
    </section>
  </main>
</template>
