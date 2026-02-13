import AppLayout from '@/app/layouts/AppLayout.vue'
import StudentDashboardView from '@/views/student/StudentDashboardView.vue'
import StudentAttendanceStatsView from '@/views/student/StudentAttendanceStatsView.vue'
import StudentTicketView from '@/views/student/StudentTicketView.vue'
import { requireRole } from './guards'

export const studentRoutes = [
  {
    path: '/student',
    component: AppLayout,
    beforeEnter: requireRole('Student'),
    redirect: '/student/dashboard',
    children: [
      { path: 'dashboard', component: StudentDashboardView },
      { path: 'attendance', component: StudentAttendanceStatsView },
      { path: 'ticket', component: StudentTicketView }
    ]
  }
]
