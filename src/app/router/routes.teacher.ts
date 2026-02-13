import AppLayout from '@/app/layouts/AppLayout.vue'
import TeacherDashboardView from '@/views/teacher/TeacherDashboardView.vue'
import TeacherSessionDetailsView from '@/views/teacher/TeacherSessionDetailsView.vue'
import TeacherAttendanceView from '@/views/teacher/TeacherAttendanceView.vue'
import { requireRole } from './guards'


export const teacherRoutes = [
  {
    path: '/teacher',
    component: AppLayout,
    beforeEnter: requireRole('Teacher'),
    redirect: '/teacher/dashboard',

    children: [
      { path: 'dashboard', component: TeacherDashboardView },
      { path: 'sessions/:sessionId', component: TeacherSessionDetailsView },
      { path: 'sessions/:sessionId/attendance', component: TeacherAttendanceView }
    ]
  }
]