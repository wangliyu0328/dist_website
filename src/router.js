import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './HomePage.vue'
import WhatWeDo from './WhatWeDo.vue'
import ProjectCases from "./ProjectCases.vue"
import EquipmentSolutions from './EquipmentSolutions.vue'
import AboutUs from './AboutUs.vue'
import OurTeam from './OurTeam.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage, meta: { title: 'Expertise in Milk and Dairy processing | Trustbridge equipment' } },
    { path: '/what-we-do', name: 'what-we-do', component: WhatWeDo, meta: { title: 'What We Do | TrustBridge' } },
    { path: '/EquipmentSolutions', name: 'EquipmentSolutions', component: EquipmentSolutions, meta: { title: 'EquipmentSolutions | TrustBridge' } },
    { path: '/ProjectCases', name: 'ProjectCases', component: ProjectCases, meta: { title: 'ProjectCases | TrustBridge' } },
    { path: '/about-us', name: 'about-us', component: AboutUs, meta: { title: 'About Us | TrustBridge' } },
    { path: '/our-team', name: 'our-team', component: OurTeam, meta: { title: 'Our Team | TrustBridge' } },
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