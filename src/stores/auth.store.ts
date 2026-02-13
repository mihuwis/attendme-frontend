import { defineStore } from 'pinia'

type Role = 'Teacher' | 'Student'

type TokenResult = {
  token: string
  expires: string
}
const URL_LOG =   'https://attendme-backend.runasp.net/user/login?';

const ROLE_CLAIM = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';
const NAME_CLAIM = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name';



// ===== helpery - potem mozna by to wyrzucic do serwisu odzielnego  =====
// - te helpery zrobiłem za pomoca chata bo mi sie nie udawało dobrze zdekodować tokena 
// i generalnie sie z tym szarpałem 
function base64UrlDecode(input: string): string {
  const base64 = input.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)

  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

function decodeJwtPayload(token: string): Record<string, unknown> {
  const parts = token.split('.')
  if (parts.length !== 3 || !parts[1]) throw new Error('Invalid JWT format')
  const payloadJson = base64UrlDecode(parts[1]);
  return JSON.parse(payloadJson) as Record<string, unknown>
}

function mapRole(raw: unknown): Role | null {
  if (typeof raw !== 'string') return null
  const v = raw.trim().toLowerCase()
  if (v === 'student') return 'Student'
  if (v === 'teacher') return 'Teacher'
  return null
}

function readUserAndRoleFromToken(token: string): { userName: string | null; role: Role | null } {
  const payload = decodeJwtPayload(token)

  const rawName = payload[NAME_CLAIM]
  const userName = typeof rawName === 'string' ? rawName : null

  const rawRole = payload[ROLE_CLAIM]
  const role = mapRole(rawRole)

  return { userName, role }
}

// ===== store tutaj =====

export const useAuthStore = defineStore('auth', {
  state: () => ({
    accessToken: null as string | null,
    role: null as Role | null,
    userName: null as string | null, 
    isLoading: false,
    error: null as string | null
  }),

  getters: {
    isAuthenticated: (s) => !!s.accessToken
  },

  actions: {
      restore() {
      const token = sessionStorage.getItem('accessToken')
      if (!token) return

      this.accessToken = token

      try {
        const { userName, role } = readUserAndRoleFromToken(token)

        this.accessToken = token
        this.userName = userName
        this.role = role
      } catch (e) {
        this.accessToken = null
        this.userName = null
        this.role = null
        sessionStorage.removeItem('accessToken')
        console.error('[AUTH restore] invalid token, cleared', e)
      }
    },


    async login(login:string, password:string ){
        this.isLoading = true;
        this.error = null;

        try {
          const response = await fetch(`${URL_LOG}loginName=${encodeURIComponent(login)}&password=${encodeURIComponent(password)}`, {
            method: 'POST',
            headers: {
                'Accept': 'application/json'
            }
          })
          if (!response.ok){
            throw new Error(`http error status: ${response.status}`)
          }
          const result = (await response.json()) as TokenResult;
          this.accessToken = result.token;
          sessionStorage.setItem('accessToken', this.accessToken);
          const { userName, role } = readUserAndRoleFromToken(this.accessToken)
          this.userName = userName
          this.role = role
          console.log('Logged user:', this.userName, 'Role:', this.role)

        } catch(err){
          this.error = "Pass or Login wrong!"
          console.error("falied: ... ", err)
        } finally {
          this.isLoading = false;
        }
    },
    logout() {
      this.accessToken = null
      this.role = null
      this.userName = null
      this.error = null
      sessionStorage.removeItem('accessToken')
    }
  }
})
