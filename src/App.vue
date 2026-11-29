<script setup>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import WelcomeSection from './components/WelcomeSection.vue'
import TrustSection from './components/TrustSection.vue'
import PlanSection from './components/PlanSection.vue'
import CtaBand from './components/CtaBand.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <SiteHeader />
  <main id="home">
    <HeroSection />
    <ServicesSection />
    <WelcomeSection />
    <TrustSection />
    <PlanSection />
    <CtaBand />
  </main>
  <SiteFooter />
</template>