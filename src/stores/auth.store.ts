import { defineStore } from 'pinia'

type Role = 'Teacher' | 'Student'

const URL_LOG =   'https://attendme-backend.runasp.net/user/login?';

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
    async login(login:string, password:string ){
        this.isLoading = true;
        this.error = null;
        try {
          const response = await fetch(`${URL_LOG}loginName=${login}&password=${password}`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json'
            }
          })
          if (!response.ok){
            throw new Error(`http error status: ${response.status}`)
          }
          const result = await response.json();
          this.accessToken = result.token;
          console.log(this.accessToken)
        } catch(err){
          console.error("falied: ... ", err)
        } finally {
          this.isLoading = false;
        }
    },
    logout() {
      this.accessToken = null
      this.role = null
    }
  }
})
