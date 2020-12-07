import { RouteRecordRaw } from 'vue-router'
import viewsMap from '@/views/views.map';

//component: () => import(/* webpackChunkName: "about" */ '@/views/start/About.vue')


const routeMap: Array<RouteRecordRaw> = [
  // PUBLIC
  {
    path: '/login',
    name: 'Login',
    component: viewsMap.Login,
  },

  // PRIVATE
  {
    path: '/',
    name: 'Dashboard',
    component: viewsMap.Dashboard,
  },
  {
    path: '/products',
    name: 'Products',
    component: viewsMap.Products,
  },
  {
    path: '/products/:id',
    name: 'Product',
    component: viewsMap.Product,
  },
  {
    path: '/minha-carteira',
    name: 'Wallet',
    component: viewsMap.Wallet,
  },
  {
    path: '/minha-carteira/investmento/:id',
    name: 'Investment',
    component: viewsMap.Investment,
  }
]

export default routeMap