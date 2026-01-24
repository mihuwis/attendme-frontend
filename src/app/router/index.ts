import { createRouter, createWebHistory } from 'vue-router'
import { publicRoutes } from './routes.public'
import { teacherRoutes } from './routes.teacher'
import { studentRoutes } from './routes.student'
import { scannerRoutes } from './routes.scanner'


const router = createRouter({
    history: createWebHistory(),
    routes: [
    ...publicRoutes,
    ...teacherRoutes,
    ...studentRoutes,
    ...scannerRoutes,
    { path: '/:pathMatch(.*)*', redirect: '/login' }
    ]
})

export default router