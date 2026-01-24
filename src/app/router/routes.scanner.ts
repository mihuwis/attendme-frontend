import ScannerLayout from '@/app/layouts/ScannerLayout.vue'
import ScannerView from '@/views/scanner/ScannerView.vue'
import { requireAuth } from './guards'

export const scannerRoutes = [
  {
    path: '/scanner',
    component: ScannerLayout,
    beforeEnter: requireAuth,
    children: [{ path: '', component: ScannerView }]
  },
  {
    path: '/home',
    component: ScannerLayout,
    beforeEnter: requireAuth,
    children: [
      {
        path: '',
        component: () => import('@/views/common/HomeView.vue')
      }
    ]
  }
]
