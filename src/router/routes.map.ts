import { RouteRecordRaw } from 'vue-router'
import viewsMap from '@/views/views.map';

//component: () => import(/* webpackChunkName: "about" */ '@/views/start/About.vue')


const routeMap: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Home',
    component: viewsMap.HomeStart,
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: viewsMap.Dashboard,
  },
  {
    path: '/financiero',
    name: 'Financial',
    component: viewsMap.Financial,
  },
  {
    path: '/profile',
    name: 'Profile',
    component: viewsMap.Profile,
  },
  {
    path: '/recomendações',
    name: 'Suggestions',
    component: viewsMap.Suggestions,
  },
  {
    path: '/fundos',
    name: 'Funds',
    component: viewsMap.Funds,
  },
  {
    path: '/info-fundo',
    name: 'Fund',
    component: viewsMap.Fund,
  },
  {
    path: '/minha-carteira',
    name: 'Wallet',
    component: viewsMap.Wallet,
  },
  {
    path: '/conta-corrente',
    name: 'Account',
    component: viewsMap.Account,
  }
]

export default routeMap