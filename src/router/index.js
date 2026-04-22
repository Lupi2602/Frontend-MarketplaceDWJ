import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import ProductIndex from '../views/products/Index.vue'
import ProductDetail from '../views/products/Detail.vue'
import About from '@/views/About.vue'
import Payment from '@/views/checkout/Payment.vue'

import { useAuthStore } from '@/stores/auth'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/products',
    name: 'ProductIndex',
    component: ProductIndex
  },
  {
    path: '/products/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    props: true
  },
  {
    path: '/cart',
    name: 'CartIndex',
    component: () => import('../views/cart/Index.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/payment/:id',
    name: 'Payment',
    component: Payment,
    meta: { requiresAuth: true }
  },

  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/auth/Login.vue'),
    meta: { guest: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/auth/Register.vue'),
    meta: { guest: true }
  },

  {
    path: '/account',
    component: () => import('../views/auth/account/Index.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'AccountProfile',
        component: () => import('../views/auth/account/Profile.vue')
      },
      {
        path: 'orders',
        name: 'AccountOrders',
        component: () => import('../views/auth/account/Orders.vue')
      },
      {
        path: 'orders/:id',
        name: 'AccountOrderDetail',
        component: () => import('../views/auth/account/OrderDetail.vue'),
        props: true
      }
    ]
  },

  {
    path: '/about',
    name: 'About',
    component: About
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('@/views/Contact.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  if (!authStore.isAuthenticated) {
    await authStore.checkAuth()
  }

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next({ name: 'Login', query: { redirect: to.fullPath } })
  }

  if (to.meta.guest && authStore.isAuthenticated) {
    return next({ name: 'Home' })
  }

  next()
})

export default router
