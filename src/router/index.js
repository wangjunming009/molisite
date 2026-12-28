import { createRouter, createWebHashHistory } from 'vue-router'

// 用 Hash 路由（# 开头）：纯静态托管最省事，不用服务器做任何 rewrite
const routes = [
  { path: '/', name: 'home', component: () => import('../views/Home.vue') },
  { path: '/collect', name: 'collect', component: () => import('../views/Collect.vue') },
  { path: '/mapshop', name: 'mapshop', component: () => import('../views/MapShop.vue') },
  { path: '/register', name: 'register', component: () => import('../views/Register.vue') },
  // 新增的 6 个资料页
  { path: '/quest', name: 'quest', component: () => import('../views/Quest.vue') },
  { path: '/pet', name: 'pet', component: () => import('../views/Pet.vue') },
  { path: '/equip', name: 'equip', component: () => import('../views/Equip.vue') },
  { path: '/skill', name: 'skill', component: () => import('../views/Skill.vue') },
  { path: '/gathering', name: 'gathering', component: () => import('../views/Gathering.vue') },
  { path: '/crafting', name: 'crafting', component: () => import('../views/Crafting.vue') },
  { path: '/about', name: 'about', component: () => import('../views/About.vue') },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
