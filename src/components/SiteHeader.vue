<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const open = ref(false)
const links = [
  { label: 'Home', to: '/' },
  { label: 'What We Do', to: '/what-we-do' },
  { label: 'Equipment Solutions', to: '/EquipmentSolutions' },
  { label: 'Project Cases', to: '/ProjectCases' },
  { label: 'Our Team', to: '/our-team' },
  { label: 'Why TrustBridge', to: '/why-trustbridge' },
]
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <RouterLink to="/" class="logo" aria-label="Trustbridge Equipment home">
        <img src="/assets/01_logo.png" alt="Trustbridge Equipment" width="290" height="140" />
      </RouterLink>
      <div class="header-right">
        <nav class="main-nav" aria-label="Main navigation">
          <ul>
            <li v-for="link in links" :key="link.label">
              <RouterLink v-if="link.to" :to="link.to">{{ link.label }}</RouterLink>
              <a v-else :href="link.href">{{ link.label }}</a>
            </li>
          </ul>
        </nav>
        <a class="btn header-cta" href="/contact-us/">Contact Us</a>
        <button
          class="burger"
          :class="{ open }"
          :aria-expanded="open"
          aria-label="Menu Toggle"
          @click="open = !open"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
    <transition name="dropdown">
      <nav v-if="open" class="mobile-nav" aria-label="Mobile navigation">
        <ul>
          <li v-for="link in links" :key="link.label">
            <RouterLink v-if="link.to" :to="link.to" @click="open = false">{{ link.label }}</RouterLink>
            <a v-else :href="link.href" @click="open = false">{{ link.label }}</a>
          </li>
          <li>
            <a href="https://www.trustbridgeequipment.com/contact-us/" @click="open = false">Contact Us</a>
          </li>
        </ul>
      </nav>
    </transition>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  background: var(--white);
  border-bottom: 1px solid var(--line);
  z-index: 50;
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 15px;
  padding-bottom: 15px;
}

.logo img {
  width: 140px;
  height: 140px;
  /* PNG 透明边距上下不对称（图形内容偏上约 1.28%），下移补偿使可见图形与菜单文字垂直居中 */
  transform: translateY(1.28%);
}

.header-right {
  display: flex;
  align-items: center;
  flex: 1;
  gap: 10px;
}

.main-nav ul {
  display: flex;
  flex-wrap: wrap;
}

.main-nav a {
  display: block;
  padding: 13px 8px;
  font-family: 'Roboto', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: var(--dark);
}

.main-nav a:hover {
  color: var(--blue);
  text-decoration: underline;
  text-decoration-color: var(--blue);
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
  transition: color 0.3s ease;
}

.main-nav a.router-link-exact-active {
  color: var(--blue);
}

.burger {
  display: none;
  margin-left: auto;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 44px;
  height: 44px;
  padding: 10px;
  background: none;
  border: none;
  cursor: pointer;
}

.burger span {
  display: block;
  height: 3px;
  width: 100%;
  background: var(--blue);
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.burger.open span:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.burger.open span:nth-child(2) {
  opacity: 0;
}

.burger.open span:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

.mobile-nav {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--white);
  box-shadow: 0 12px 24px rgba(32, 32, 43, 0.12);
}

.mobile-nav a {
  display: block;
  padding: 14px 30px;
  font-family: 'Roboto', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: var(--dark);
}

.mobile-nav a:hover {
  color: var(--blue);
  text-decoration: underline;
  text-decoration-color: #224273;
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
}

.mobile-nav a.router-link-exact-active {
  color: var(--blue);
  text-decoration: underline;
  text-decoration-color: #224273;
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
}

.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 1400px) {
  .main-nav a {
    padding: 13px 6px;
    font-size: 22px;
  }
}

@media (max-width: 1024px) {
  .main-nav,
  .header-cta {
    display: none;
  }
  .burger {
    display: flex;
  }
  .logo img {
    width: 90px;
    height: 90px;
  }
}
</style>