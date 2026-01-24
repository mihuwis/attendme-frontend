import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'


export function requireAuth(to: RouteLocationNormalized, _from: RouteLocationNormalized, next: NavigationGuardNext) {
  const auth = useAuthStore()
  if (!auth.isAuthenticated) return next({ path: '/login' })
  return next()
}

export function requireRole(role: 'Teacher' | 'Student') {
  return (to: RouteLocationNormalized, _from: RouteLocationNormalized, next: NavigationGuardNext) => {
    const auth = useAuthStore()
    if (!auth.isAuthenticated) return next({ path: '/login' })
    if (auth.role !== role) return next({ path: '/' })
    return next()
  }
}