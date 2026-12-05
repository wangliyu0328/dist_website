<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'

const showDesigner = ref(false)

function onDesignerEsc(e) {
  if (e.key === 'Escape') closeDesigner()
}
function openDesigner() {
  showDesigner.value = true
  document.body.style.overflow = 'hidden'
  document.addEventListener('keydown', onDesignerEsc)
}
function closeDesigner() {
  showDesigner.value = false
  document.body.style.overflow = ''
  document.removeEventListener('keydown', onDesignerEsc)
}
onBeforeUnmount(() => {
  document.body.style.overflow = ''
  document.removeEventListener('keydown', onDesignerEsc)
})

const explore = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/our-team' },
  { label: 'Contact Us', href: 'https://www.trustbridgeequipment.com/contact-us/' },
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
        <a class="phone" href="tel:+8613281263159">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M92.1 254.6c0 24.9 7 49.2 20.2 70.1l3.1 5-13.3 48.6 49.9-13.1 4.8 2.9c20.2 12 43.4 18.4 67.1 18.4l.1 0c72.6 0 133.3-59.1 133.3-131.8 0-35.2-15.2-68.3-40.1-93.2-25-25-58-38.7-93.2-38.7-72.7 0-131.8 59.1-131.9 131.8zM274.8 330c-12.6 1.9-22.4 .9-47.5-9.9-36.8-15.9-61.8-51.5-66.9-58.7-.4-.6-.7-.9-.8-1.1-2-2.6-16.2-21.5-16.2-41 0-18.4 9-27.9 13.2-32.3 .3-.3 .5-.5 .7-.8 3.6-4 7.9-5 10.6-5 2.6 0 5.3 0 7.6 .1l.8 0c2.3 0 5.2 0 8.1 6.8 1.2 2.9 3 7.3 4.9 11.8 3.3 8 6.7 16.3 7.3 17.6 1 2 1.7 4.3 .3 6.9-3.4 6.8-6.9 10.4-9.3 13-3.1 3.2-4.5 4.7-2.3 8.6 15.3 26.3 30.6 35.4 53.9 47.1 4 2 6.3 1.7 8.6-1 2.3-2.6 9.9-11.6 12.5-15.5 2.6-4 5.3-3.3 8.9-2s23.1 10.9 27.1 12.9c.8 .4 1.5 .7 2.1 1 2.8 1.4 4.7 2.3 5.5 3.6 .9 1.9 .9 9.9-2.4 19.1-3.3 9.3-19.1 17.7-26.7 18.8zM448 96c0-35.3-28.7-64-64-64L64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320zM148.1 393.9L64 416 86.5 333.8c-13.9-24-21.2-51.3-21.2-79.3 .1-87.4 71.2-158.5 158.6-158.5 42.4 0 82.2 16.5 112.2 46.5 29.9 30 47.9 69.8 47.9 112.2 0 87.4-72.7 158.5-160.1 158.5-26.6 0-52.7-6.7-75.8-19.3z"/></svg>
          <span> +86 13281263159</span>
        </a>
        <a class="footer-linkedin" href="https://www.linkedin.com/in/shasha-pu-510698106" target="_blank" rel="noopener" aria-label="Follow us on LinkedIn">
          <svg viewBox="0 0 34 34" aria-hidden="true">
            <rect x="1.75" y="1.75" width="30.5" height="30.5" rx="6" fill="none" stroke="currentColor" stroke-width="2.5" />
            <g fill="currentColor">
              <circle cx="9.5" cy="10" r="2.3" />
              <rect x="7.3" y="14" width="4.4" height="12.5" />
              <path
                d="M15.3 14h4.3v2.1a5.6 5.6 0 0 1 4.5-2.3c3.5 0 5.6 2.3 5.6 6.2v6.5h-4.3v-6c0-1.8-1-2.9-2.5-2.9-1.8 0-3.3 1.3-3.3 3.4v5.5h-4.3z"
              />
            </g>
          </svg>
          <span>Follow us on LinkedIn</span>
        </a>
      </div>
      <div class="footer-bottom">
        <button class="credit" type="button" @click="openDesigner">
          Designed By liyu Wang Web Design
        </button>
        <p class="copyright">© 2026 TrustBridge Equipment. All rights reserved.</p>
        <ul class="legal">
          <li><a href="https://www.cmntechnologyltd.co.uk/privacy-notice/">Privacy Policy</a></li>
          <li><a href="https://www.cmntechnologyltd.co.uk/terms-conditions/">Terms &amp; Conditions</a></li>
        </ul>
      </div>
    </div>
    <Teleport to="body">
      <Transition name="designer-pop">
        <div v-if="showDesigner" class="designer-overlay" @click.self="closeDesigner">
          <div class="designer-card" role="dialog" aria-modal="true" aria-label="Contact the web designer">
            <button class="designer-close" type="button" aria-label="Close" @click="closeDesigner">
              <svg viewBox="0 0 352 512" aria-hidden="true">
                <path
                  d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.19 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.19 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"
                />
              </svg>
            </button>
            <p class="designer-kicker">Web Design</p>
            <h3 class="designer-name">Liyu Wang</h3>
            <p class="designer-sub">Designed &amp; built this website. Reach out any time:</p>
            <div class="designer-links">
              <a href="tel:+8613143409252">
                <svg viewBox="0 0 512 512" aria-hidden="true">
                  <path
                    d="M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"
                  />
                </svg>
                <span>+86 13143409252</span>
              </a>
              <a href="mailto:wangliyu202303@gmail.com">
                <svg viewBox="0 0 512 512" aria-hidden="true">
                  <path
                    d="M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"
                  />
                </svg>
                <span>wangliyu202303@gmail.com</span>
              </a>
              <a href="https://www.linkedin.com/in/丽瑜-王-749b2327b" target="_blank" rel="noopener">
                <svg class="designer-linkedin" viewBox="0 0 34 34" aria-hidden="true">
                  <path
                    d="M34 2.5v29a2.5 2.5 0 0 1-2.5 2.5h-29A2.5 2.5 0 0 1 0 31.5v-29A2.5 2.5 0 0 1 2.5 0h29A2.5 2.5 0 0 1 34 2.5M10 13H5v16h5zm.45-5.5a2.88 2.88 0 0 0-2.86-2.9H7.5a2.9 2.9 0 0 0 0 5.8 2.88 2.88 0 0 0 2.95-2.81zM29 19.28c0-4.81-3.06-6.68-6.1-6.68a5.7 5.7 0 0 0-5.06 2.58h-.14V13H13v16h5v-8.51a3.32 3.32 0 0 1 3-3.58h.19c1.59 0 2.77 1 2.77 3.52V29h5z"
                  />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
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
  gap: 24px 40px;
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
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color:  #dcdada;
}

.phone {
  grid-column: 1;
  grid-row: 2;
  align-self: center;
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.phone svg {
  width: 65px;
  height: 65px;
  fill: #25D366;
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

.footer-linkedin {
  grid-column: 3;
  grid-row: 2;
  align-self: center;
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.footer-linkedin svg {
  width: 55px;
  height: 55px;
  flex-shrink: 0;
  color: #0a66c2;
}

.footer-linkedin span {
  font-size: 24px;
  color: var(--white);
  transition: color 0.3s ease;
}

.footer-linkedin:hover span {
  color: var(--blue);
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
  background: none;
  border: 0;
  padding: 0;
  font-family: inherit;
  cursor: pointer;
  transition: color 0.3s ease;
}

.credit:hover {
  color: var(--paper);
}

.designer-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.72);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.designer-card {
  position: relative;
  width: min(400px, 100%);
  padding: 34px 30px 30px;
  border-radius: 18px;
  background: linear-gradient(160deg, #262633 0%, var(--dark) 55%, #16161f 100%);
  border: 1px solid rgba(41, 152, 219, 0.4);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.6),
    0 0 40px rgba(41, 152, 219, 0.18);
}

.designer-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.25s ease, border-color 0.25s ease;
}

.designer-close svg {
  width: 13px;
  height: 13px;
  fill: var(--paper);
  transition: fill 0.25s ease;
}

.designer-close:hover {
  background: rgba(41, 152, 219, 0.25);
  border-color: var(--blue);
}

.designer-close:hover svg {
  fill: var(--white);
}

.designer-kicker {
  font-size: 13px;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: var(--blue);
  margin-bottom: 6px;
}

.designer-name {
  font-size: 28px;
  color: var(--white);
  margin-bottom: 8px;
}

.designer-sub {
  font-size: 15px;
  line-height: 1.6;
  color: #b9b9c4;
  margin-bottom: 22px;
}

.designer-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.designer-links a {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 13px 16px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  transition: border-color 0.25s ease, background 0.25s ease, transform 0.25s ease;
}

.designer-links a:hover {
  border-color: var(--blue);
  background: rgba(41, 152, 219, 0.12);
  transform: translateX(4px);
}

.designer-links svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  fill: var(--blue);
}

.designer-links .designer-linkedin {
  fill: #0a66c2;
}

.designer-links span {
  font-size: 16px;
  color: var(--mint);
  word-break: break-all;
}

.designer-pop-enter-active,
.designer-pop-leave-active {
  transition: opacity 0.25s ease;
}

.designer-pop-enter-active .designer-card,
.designer-pop-leave-active .designer-card {
  transition: transform 0.25s ease, opacity 0.25s ease;
}

.designer-pop-enter-from,
.designer-pop-leave-to {
  opacity: 0;
}

.designer-pop-enter-from .designer-card,
.designer-pop-leave-to .designer-card {
  transform: translateY(18px) scale(0.96);
  opacity: 0;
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
  .phone {
    grid-row: 3;
  }
  .footer-linkedin {
    grid-column: 2;
    grid-row: 3;
  }
}

@media (max-width: 767px) {
  .site-footer {
    padding: 50px 0 25px;
  }
  .footer-grid {
    grid-template-columns: 1fr;
  }
  .phone,
  .footer-linkedin {
    grid-column: 1;
    grid-row: auto;
  }
  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>