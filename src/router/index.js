import { createRouter, createWebHashHistory } from 'vue-router'

// 用 Hash 路由（# 开头）：纯静态托管最省事，不用服务器做任何 rewrite
const routes = [
  { path: '/', name: 'home', component: () => import('../views/Home.vue') },
  { path: '/collect', name: 'collect', component: () => import('../views/Collect.vue') },
  { path: '/mapshop', name: 'mapshop', component: () => import('../views/MapShop.vue') },
  { path: '/register', name: 'register', component: () => import('../views/Register.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
