import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './HomePage.vue'
import WhatWeDo from './WhatWeDo.vue'
import ProjectCases from "./ProjectCases.vue"
import EquipmentSolutions from './EquipmentSolutions.vue'
import OurTeam from './OurTeam.vue'
import WhyTrustBridge from './WhyTrustBridge.vue'
import ContactUs from './ContactUs.vue'
import NotFound from './NotFound.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage, meta: { title: 'Expertise in Milk and Dairy processing | Trustbridge equipment' } },
    { path: '/what-we-do', name: 'what-we-do', component: WhatWeDo, meta: { title: 'What We Do | TrustBridge' } },
    { path: '/EquipmentSolutions', name: 'EquipmentSolutions', component: EquipmentSolutions, meta: { title: 'EquipmentSolutions | TrustBridge' } },
    { path: '/ProjectCases', name: 'ProjectCases', component: ProjectCases, meta: { title: 'ProjectCases | TrustBridge' } },
    { path: '/our-team', name: 'our-team', component: OurTeam, meta: { title: 'Our Team | TrustBridge' } },
    { path: '/why-trustbridge', name: 'why-trustbridge', component: WhyTrustBridge, meta: { title: 'Why TrustBridge | TrustBridge' } },
    { path: '/contact-us', name: 'contact-us', component: ContactUs, meta: { title: 'contact-us | TrustBridge' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound, meta: { title: 'Page Not Found | TrustBridge Equipment' } },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash }
    return { top: 0 }
  },
})

let robotsMeta = null

router.afterEach((to) => {
  if (to.meta.title) document.title = to.meta.title

  if (to.name === 'not-found') {
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta')
      robotsMeta.name = 'robots'
      document.head.appendChild(robotsMeta)
    }
    robotsMeta.content = 'noindex, follow'
  } else if (robotsMeta) {
    robotsMeta.remove()
    robotsMeta = null
  }
})

export default router