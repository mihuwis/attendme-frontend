import { defineStore } from 'pinia'

export const useDeviceAuthStore = defineStore('deviceAuth', {
  state: () => ({
    deviceToken: null as string | null,
    isLoading: false,
    error: null as string | null
  }),
  getters: {
    hasDeviceToken: (s) => !!s.deviceToken
  }
})
