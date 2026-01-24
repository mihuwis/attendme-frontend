import AuthLayout from '@/app/layouts/AuthLayout.vue'
import LoginView from '@/views/public/LoginView.vue'
import DeviceRegisterView from '@/views/public/DeviceRegisterView.vue'

export const publicRoutes = [
    {
        path: '/',
        redirect: '/home'
    },
    {
        path: '/login',
        component: AuthLayout,
        children: [{ path: '', component: LoginView }]
    },
    {
        path: '/device/register',
        component: AuthLayout,
        children: [{ path: '', component: DeviceRegisterView }]
    }
]