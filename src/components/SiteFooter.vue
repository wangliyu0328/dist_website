<script setup>
import { RouterLink } from 'vue-router'

const explore = [
  { label: 'Home', to: '/' },
  { label: 'About Us', href: 'https://www.cmntechnologyltd.co.uk/about-us/' },
  { label: 'Contact Us', href: 'https://www.cmntechnologyltd.co.uk/contact-us/' },
]
const services = [
  { label: 'Equipment Sourcing', to: '/consultancy' },
  { label: 'Supplier Evaluation', href: 'https://www.cmntechnologyltd.co.uk/project-management/' },
  { label: 'Technical Due Diligence', href: 'https://www.cmntechnologyltd.co.uk/company-acquisitions-and-disposals/' },
  { label: 'Project Delivery', href: 'https://www.cmntechnologyltd.co.uk/equipment-supply/' },
]
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-about">
          <RouterLink to="/" aria-label="CMN Technology home">
            <img src="/assets/03_logo.png" alt="CMN Technology Ltd" width="335" height="189" />
          </RouterLink>
          <p>
            Independent sourcing and project oversight for food and beverage producers worldwide. Consultancy, equipment supply, and delivery assurance — from RFQ to SAT.
          </p>
          <a class="phone" href="tel:07788233608">
            <svg viewBox="0 0 512 512" aria-hidden="true">
              <path
                d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"
              />
            </svg>
            <span>Call +86 13281263159</span>
          </a>
        </div>
        <nav class="footer-col" aria-label="Explore">
          <h3>Explore</h3>
          <ul>
            <li v-for="link in explore" :key="link.label">
              <RouterLink v-if="link.to" :to="link.to">
                <svg viewBox="0 0 192 512" aria-hidden="true">
                  <path
                    d="M0 384.662V127.338c0-17.818 21.543-26.741 34.142-14.142l128.662 128.662c7.81 7.81 7.81 20.474 0 28.284L34.142 398.804C21.543 411.404 0 402.48 0 384.662z"
                  />
                </svg>
                {{ link.label }}
              </RouterLink>
              <a v-else :href="link.href">
                <svg viewBox="0 0 192 512" aria-hidden="true">
                  <path
                    d="M0 384.662V127.338c0-17.818 21.543-26.741 34.142-14.142l128.662 128.662c7.81 7.81 7.81 20.474 0 28.284L34.142 398.804C21.543 411.404 0 402.48 0 384.662z"
                  />
                </svg>
                {{ link.label }}
              </a>
            </li>
          </ul>
        </nav>
        <nav class="footer-col" aria-label="Services">
          <h3>Services</h3>
          <ul>
            <li v-for="link in services" :key="link.label">
              <RouterLink v-if="link.to" :to="link.to">
                <svg viewBox="0 0 192 512" aria-hidden="true">
                  <path
                    d="M0 384.662V127.338c0-17.818 21.543-26.741 34.142-14.142l128.662 128.662c7.81 7.81 7.81 20.474 0 28.284L34.142 398.804C21.543 411.404 0 402.48 0 384.662z"
                  />
                </svg>
                {{ link.label }}
              </RouterLink>
              <a v-else :href="link.href">
                <svg viewBox="0 0 192 512" aria-hidden="true">
                  <path
                    d="M0 384.662V127.338c0-17.818 21.543-26.741 34.142-14.142l128.662 128.662c7.81 7.81 7.81 20.474 0 28.284L34.142 398.804C21.543 411.404 0 402.48 0 384.662z"
                  />
                </svg>
                {{ link.label }}
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div class="footer-bottom">
        <a class="credit" href="https://www.pumpkinwebdesign.com/" target="_blank" rel="noopener">
          Designed By Pumpkin Web Design
        </a>
        <ul class="legal">
          <li><a href="https://www.cmntechnologyltd.co.uk/privacy-notice/">Privacy Policy</a></li>
          <li><a href="https://www.cmntechnologyltd.co.uk/terms-conditions/">Terms &amp; Conditions</a></li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--black);
  padding: 80px 0 30px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 40px;
}

.footer-about {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.footer-about img {
  width: 140px;
  height: 140px;
}

.footer-about p {
  font-size: 17px;
  line-height: 1.8;
  color: var(--line);
}

.phone {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.phone svg {
  width: 22px;
  height: 22px;
  fill: var(--blue);
}

.phone span {
  font-size: 24px;
  color: var(--mint);
  transition: color 0.3s ease;
}

.phone:hover span {
  color: var(--blue);
}

.footer-col h3 {
  color: var(--blue);
  font-size: 28px;
  margin-bottom: 20px;
}

.footer-col ul {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-col a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  color: var(--paper);
  transition: color 0.3s ease;
}

.footer-col a:hover {
  color: var(--blue);
}

.footer-col svg {
  width: 8px;
  height: 14px;
  fill: var(--blue);
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 60px;
  padding-top: 25px;
  border-top: 1px solid var(--dark);
}

.credit {
  font-size: 17px;
  color: var(--blue);
}

.credit:hover {
  color: var(--paper);
}

.legal {
  display: flex;
  gap: 24px;
}

.legal a {
  font-size: 14px;
  color: var(--paper);
}

.legal a:hover {
  color: var(--blue);
}

@media (max-width: 1024px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
  .footer-about {
    grid-column: 1 / -1;
  }
}

@media (max-width: 767px) {
  .site-footer {
    padding: 50px 0 25px;
  }
  .footer-grid {
    grid-template-columns: 1fr;
  }
  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>