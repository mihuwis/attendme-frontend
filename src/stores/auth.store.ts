import { defineStore } from 'pinia'

type Role = 'Teacher' | 'Student'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: null as string | null,
    role: null as Role | null,
    isLoading: false,
    error: null as string | null
  }),
  getters: {
    isAuthenticated: (s) => !!s.accessToken
  },
  actions: {
    // nic tu nie mam - jak bedize api do dopisze
    logout() {
      this.accessToken = null
      this.role = null
    }
  }
})
