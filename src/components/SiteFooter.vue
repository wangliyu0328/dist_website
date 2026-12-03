<script setup>
import { RouterLink } from 'vue-router'

const explore = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/our-team' },
  { label: 'Contact Us', href: 'https://www.cmntechnologyltd.co.uk/contact-us/' },
]
const services = [
  { label: 'Equipment Sourcing', to: '/what-we-do' },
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
          <a class="phone" href="tel:+8613281263159">
            <svg viewBox="0 0 512 512" aria-hidden="true">
              <path
                d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"
              />
            </svg>
            <span>Call +86 13281263159</span>
          </a>
          <div class="contact-row">
            <a href="https://www.linkedin.com/in/shasha-pu-510698106" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
              <svg viewBox="0 0 448 512" aria-hidden="true">
                <path
                  d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"
                />
              </svg>
              <span>WhatsApp</span>
            </a>
            <a href="mailto:Pss156234210@gmail.com" aria-label="Send an email">
              <svg viewBox="0 0 512 512" aria-hidden="true">
                <path
                  d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"
                />
              </svg>
              <span>Email</span>
            </a>
          </div>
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
        <p class="copyright">© 2026 TrustBridge Equipment. All rights reserved.</p>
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
  font-size: 20px;
  line-height: 1.8;
  padding: 5px;
  color:  #dcdada;
}

.phone,
.contact-row a {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.phone svg,
.contact-row svg {
  width: 22px;
  height: 22px;
  fill: var(--blue);
}

.phone span,
.contact-row span {
  font-size: 24px;
  color: var(--mint);
  transition: color 0.3s ease;
}

.phone:hover span,
.contact-row a:hover span {
  color: var(--blue);
}

.contact-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 32px;
}

.footer-col h3 {
  color: var(--blue);
  font-size: 25px;
  font-family: 'Roboto';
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

.copyright {
  font-size: 14px;
  color: var(--white);
  text-align: center;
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