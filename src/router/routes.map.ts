import { RouteRecordRaw } from 'vue-router'
import viewsMap from '@/views/views.map';

//component: () => import(/* webpackChunkName: "about" */ '@/views/start/About.vue')


const routeMap: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Dashboard',
    component: viewsMap.Dashboard,
  },
  {
    path: '/products/',
    name: 'Products',
    component: viewsMap.Product,
  },
  {
    path: '/products/:id',
    name: 'Product',
    component: viewsMap.Products,
  },
  {
    path: '/minha-carteira',
    name: 'Wallet',
    component: viewsMap.Wallet,
  },
  {
    path: '/minha-carteira/investment/:id',
    name: 'Investment',
    component: viewsMap.Investment,
  }
]

export default routeMap