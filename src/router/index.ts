import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes.map'


const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const token = window.localStorage.getItem('lyze-token') || null

  console.log(token)

  if (token && to.path === '/login') {
    next('/')
    return
  }

  if (!token && to.path !== '/login') {
    next('/login')
    return
  }

  next()
})

export default router
