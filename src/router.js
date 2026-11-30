import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './HomePage.vue'
import WhatWeDo from './WhatWeDo.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage, meta: { title: 'Expertise in Milk and Dairy processing | Trustbridge equipment' } },
    { path: '/what-we-do', name: 'what-we-do', component: WhatWeDo, meta: { title: 'What We Do | TrustBridge' } },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title
})

export default router