<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const authStore = useAuthStore()
const router = useRouter()

// proste dane do UI
const isLoading = ref(false)
const error = ref<string | null>(null)

// tutaj trzymamy wynik z endpointu (na start "any", żeby nie walczyć z typami)
const sessions = ref<any[]>([])

// ENDPOINT ze swaggera (studentowe sesje/grupy)
const SESSIONS_URL = 'https://attendme-backend.runasp.net/course/student/group/sessions/get'

function go(path: string) {
  router.push(path)
}

async function loadSessions() {
  if (!authStore.accessToken) {
    error.value = 'Brak tokena - zaloguj się ponownie.'
    return
  }

  isLoading.value = true
  error.value = null

  try {
    const response = await fetch(SESSIONS_URL, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${authStore.accessToken}`
      }
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()

    // Nie wiemy jeszcze jak backend zwraca strukturę, więc:
    // - jeśli to tablica → użyjemy jej
    // - jeśli to obiekt → wrzucimy jako 1 element do podglądu
    sessions.value = Array.isArray(data) ? data : [data]
  } catch (e) {
    console.error('loadSessions failed', e)
    error.value = 'Nie udało się pobrać sesji.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  
  loadSessions()
})
</script>

<template>
  <div>
    <h2>Student: Dashboard</h2>

    <p class="muted">
      Zalogowany: <b>{{ authStore.userName ?? '—' }}</b>
      | Rola: <b>{{ authStore.role ?? '—' }}</b>
    </p>

    <div style="display:flex; gap:8px; margin: 12px 0;">
      <button type="button" @click="go('/student/attendance')">Obecności</button>
      <button type="button" @click="go('/student/ticket')">Mój ticket</button>
      <button type="button" @click="loadSessions" :disabled="isLoading">Odśwież sesje</button>
    </div>

    <h3>Moje sesje / grupy</h3>

    <p v-if="isLoading">Ładowanie...</p>
    <p v-else-if="error" class="muted">{{ error }}</p>

    <ul v-else>
      <li v-for="(s, i) in sessions" :key="i">
        <!-- Na razie debug/preview: pokaż JSON, dopóki nie znamy pól -->
        <pre style="white-space: pre-wrap; margin: 0;">{{ s }}</pre>
      </li>
    </ul>

    <p v-if="!isLoading && !error && sessions.length === 0" class="muted">
      Brak sesji do wyświetlenia.
    </p>
  </div>
</template>
