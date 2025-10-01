import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/',
    name: 'dashboard',
    component: () => import('../views/Dashboard.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  auth.loadFromStorage()
  const isAuth = auth.isAuthenticated
  if (to.name !== 'login' && !isAuth) {
    return { name: 'login' }
  }
  if (to.name === 'login' && isAuth) {
    return { name: 'dashboard' }
  }
  return true
})

export default router


