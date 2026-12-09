<script setup>
import CtaBand from './components/CtaBand.vue'

const services = [
  {
    title: 'Equipment Sourcing',
    icon: '/assets/mentoring_16904628.png',
    tone: 'paper',
    text: "Confidential, expert, and impartial sourcing advice, leveraging our team's 40+ years of industry experience.",
  },
  {
    title: 'Supplier Evaluation',
    icon: '/assets/project-management_3286685.png',
    tone: 'sky',
    text: "Independent assessment of bidders' technical and commercial proposals—from start-ups to multinational groups.",
  },
  {
    title: 'Technical Due Diligence',
    icon: '/assets/agreement_9167124.png',
    tone: 'sky',
    text: 'Confidential advice on acquisitions, providing an independent view of the opportunity.',
  },
  {
    title: 'Project Delivery',
    icon: '/assets/machine_2719036.png',
    tone: 'paper',
    text: 'From FAT to site commissioning: specialist oversight of installation, start-up, and handover, ensuring cost-efficiency.',
  },
]

const reasons = [
  'Food & Beverage Process Expertise',
  'China Supply Chain Access',
  'Supplier & Interface Coordination',
  'Transparent, Auditable Communication',
  'End-to-End Procurement Support'
]

const commitments = [
  {
    title: 'Rigorous Factory Audits',
    icon: '/assets/project-management_3286685.png',
    text: 'We verify manufacturing capability, quality systems, and workshop conditions on the ground before you commit.',
  },
  {
    title: 'Legal Compliance Checks',
    icon: '/assets/agreement_9167124.png',
    text: 'We review supplier credentials, certifications, and contract terms so every deal stands on solid legal footing.',
  },
  {
    title: 'On-Site Factory Acceptance Tests',
    icon: '/assets/machine_2719036.png',
    text: 'We witness FAT at the factory floor, confirming equipment performance against your specifications before shipment.',
  },
]
</script>

<template>
  <main id="home">
    <section class="hero">
      <video
        class="hero-video"
        autoplay
        muted
        loop
        playsinline
        poster="/assets/home01.png"
        src="/assets/website_video.mp4"
        aria-hidden="true"
      ></video>
      <div class="hero-overlay" aria-hidden="true"></div>
      <div class="container">
        <div class="hero-content" v-reveal>
          <h2>Your Trusted Bridge to China's Top-Tier Dairy & Beverage Equipment</h2>
          <p>
            TrustBridge is an independent sourcing and project solutions partner specializing in food and beverage processing equipment in China.
            We connect international buyers with suitable Chinese manufacturers, helping them source reliable machinery, evaluate technical solutions, and coordinate equipment procurement for dairy and beverage processing projects.
          </p>
          <div>
            <a class="btn" href="https://www.trustbridgeequipment.com/contact-us/">Contact Us</a>
          </div>
        </div>
      </div>
    </section>

    <section class="services" id="services">
      <div class="container services-layout">
        <div class="services-main">
          <h2 v-reveal>TrustBridge</h2>
          <div class="services-grid">
            <article
              v-for="service in services"
              :key="service.title"
              class="service-card"
              :class="service.tone"
              v-reveal
            >
              <img :src="service.icon" :alt="service.title" width="60" height="60" />
              <h3>{{ service.title }}</h3>
              <p>{{ service.text }}</p>
            </article>
          </div>
        </div>
        <div class="services-photo" v-reveal role="img" aria-label="Dairy processing plant"></div>
      </div>
    </section>

    <section class="welcome">
      <div class="container welcome-layout">
        <div class="welcome-intro" v-reveal>
          <h2>Welcome to TrustBridge</h2>
          <div>
            <a class="btn" href="https://www.cmntechnologyltd.co.uk/about-us/">Learn more</a>
          </div>
        </div>
        <div class="welcome-text" v-reveal>
          <p class="tagline">Your Trusted Sourcing Partner</p>
          <p class="body">
            TrustBridge provides <strong>end-to-end</strong> project coordination, technical clarification, 
            and supply chain management for dairy and beverage processing projects. 
            We act as your single point of contact, protecting your commercial interests from factory audits to final delivery.
          </p>
        </div>
      </div>
    </section>

    <section class="trust">
      <div class="container trust-layout">
        <div class="trust-photo" v-reveal role="img" aria-label="Milk processing equipment"></div>
        <div class="trust-content" v-reveal>
          <h2>Reasons to trust us...</h2>
          <p class="lead">
            With practical experience in international trade and dairy processing projects in the Middle East, 
            we understand the importance of technical expertise, transparent communication, and reliable project coordination.
            Our mission is to make sourcing from China more efficient, transparent, and dependable.
          </p>
          <ul class="reasons">
            <li v-for="reason in reasons" :key="reason">
              <svg class="check" viewBox="0 0 512 512" aria-hidden="true">
                <path
                  d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
                />
              </svg>
              <span>{{ reason }}</span>
            </li>
          </ul>
          
          <div>
            <a class="btn" href="https://www.trustbridgeequipment.com/contact-us/">Contact Us</a>
          </div>
        </div>
      </div>
    </section>

    <section class="plan">
      <div class="container plan-layout">
        <div class="plan-card" v-reveal>
          <h2>Ready to Optimize Your Next Project?</h2>
          <p>
            TrustBridge Team combines decades of hands-on experience in the dairy and beverage industry with a vetted network of top-tier Chinese manufacturers. 
            Let us help you secure the right equipment and minimize investment risks.
          </p>
          <div>
            <a class="btn" href="https://www.trustbridgeequipment.com/contact-us/">Contact Us</a>
          </div>
        </div>
        <div class="plan-photo" v-reveal>
          
        </div>
      </div>
    </section>

    <section class="commitment" id="commitment">
      <div class="container">
        <div class="commitment-head" v-reveal>
          <span class="badge">100% Free</span>
          <h2> Our Value-Added Services</h2>
          <p class="lead">
            As your independent sourcing partner, 
            we provide these services 100% free to minimize your investment risk and guarantee project success. 
            Our commission comes solely from the manufacturer.
          </p>
        </div>
        <div class="commitment-grid">
          <article
            v-for="item in commitments"
            :key="item.title"
            class="commitment-card"
            v-reveal
          >
            <img :src="item.icon" :alt="item.title" width="60" height="60" />
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
            <span class="included">
              <svg class="check" viewBox="0 0 512 512" aria-hidden="true">
                <path
                  d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
                />
              </svg>
              Included at no cost
            </span>
          </article>
        </div>
      </div>
    </section>
    <CtaBand />
  </main>
</template>

<style scoped>
/* ===== Hero ===== */
.hero {
  position: relative;
  overflow: hidden;
  background: var(--line);
}

.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: url('/assets/up-img-bg-v2-min.png') center center / cover no-repeat;
}

.hero .container {
  position: relative;
}

.hero-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
  min-height: 650px;
  width: 46%;
}

.hero-content h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  margin-bottom: 16px;
  line-height: 1.2;
  color: #1A2B4C;
}

.hero-content p {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: #1A2B4C;
}

@media (max-width: 1024px) {
  /* 窄屏：白底排版，视频改为下方圆角卡片，避免遮罩切断文字 */
  .hero {
    display: flex;
    flex-direction: column;
    background: var(--white);
  }
  .hero-overlay {
    display: none;
  }
  .hero .container {
    order: 1;
  }
  .hero-video {
    order: 2;
    position: static;
    width: auto;
    height: auto;
    aspect-ratio: 16 / 9;
    margin: 0 30px 60px;
    border-radius: 15px;
    object-fit: cover;
  }
  .hero-content {
    width: 100%;
    min-height: 0;
    padding: 60px 0 40px;
  }
}

@media (max-width: 767px) {
  .hero-content h2 {
    font-size: clamp(1.875rem, 5.5vw, 2.4375rem);
  }
  .hero-content p {
    font-size: clamp(1.0625rem, 3.2vw, 1.375rem);
  }
  .hero-video {
    margin: 0 20px 40px;
    border-radius: 12px;
  }
}

/* ===== Services ===== */
.services {
  position: relative;
  background: var(--black);
  padding: 100px 0;
}

.services::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('/assets/up-image-section-05.jpg') center / cover no-repeat;
  opacity: 0.18;
  mix-blend-mode: color-dodge;
  pointer-events: none;
}

.services-layout {
  position: relative;
  display: flex;
  gap: 60px;
  align-items: stretch;
}

.services-main {
  flex: 1.5;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.services-main h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  margin-bottom: 16px;
  color: var(--white);
}

.services-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.service-card {
  padding: 40px;
  min-height: 346px;
}

.service-card.paper {
  background: var(--paper);
}

.service-card.sky {
  background: var(--sky);
}

.service-card img {
  width: 60px;
  height: 60px;
  margin-bottom: 20px;
}

.service-card h3 {
  font-family: var(--font-body);
  font-size: 24px;
  color: #1A2B4C;
  margin-bottom: 10px;
}

.service-card p {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--text);
}

.services-photo {
  flex: 1;
  border-radius: 15px;
  background: url('/assets/robot.png') right / cover no-repeat;
  min-height: 400px;
}

@media (max-width: 1400px) {
  .service-card {
    padding: 30px;
  }
}

/* 与全站其他区块一致，1024px 以下才堆叠；更宽的视口保持左卡片右竖图 */
@media (max-width: 1024px) {
  .services-layout {
    flex-direction: column;
  }
  /* 竖图放进全宽横幅会被裁成细长条，改用固定宽高比并按主角区域裁切 */
  .services-photo {
    flex: none;
    width: 100%;
    min-height: 240px;
    aspect-ratio: 16 / 9;
    background-position: 50% 30%;
  }
}

@media (max-width: 767px) {
  .services {
    padding: 30px 0;
  }
  .services-grid {
    grid-template-columns: 1fr;
  }
  .service-card {
    min-height: 0;
  }
}

/* ===== Welcome ===== */
.welcome {
  background: var(--white);
  padding: 90px 0;
}

.welcome-layout {
  display: flex;
  gap: 60px;
  align-items: flex-start;
}

.welcome-intro {
  width: 45%;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.welcome-intro h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #1A2B4C;
}

.welcome-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tagline {
  font-family: var(--font-display);
  font-size: 35px;
  line-height: 1.3;
  color: #1A2B4C;
}

.body {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: #1A2B4C;
}

.body strong {
  font-weight: 700;
}

@media (max-width: 1024px) {
  .welcome-layout {
    flex-direction: column;
    gap: 40px;
  }
  .welcome-intro {
    width: 100%;
  }
}

@media (max-width: 767px) {
  .welcome {
    padding: 50px 0;
  }
  .tagline {
    font-size: 22px;
  }
  .body {
    font-size: 17px;
  }
}

/* ===== Trust ===== */
.trust {
  position: relative;
  background: var(--black);
  padding: 100px 0;
}

.trust::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('/assets/up-image-section-05.jpg') center / cover no-repeat;
  opacity: 0.18;
  mix-blend-mode: color-dodge;
  pointer-events: none;
}

.trust-layout {
  position: relative;
  display: flex;
  gap: 60px;
  align-items: stretch;
}

.trust-photo {
  width: 45%;
  border-radius: 15px;
  background: url('/assets/factory.png') center / cover no-repeat;
  min-height: 400px;
}

.trust-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.trust-content h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  margin-bottom: 16px;
  color: var(--white);
}

.trust .lead {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--white);
}

.trust .lead strong {
  font-weight: 700;
}

.reasons {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.reasons li {
  display: flex;
  align-items: flex-start;
  gap: 0.75em;
  font-size: clamp(1.0625rem, 0.94rem + 0.5vw, 1.375rem);
  line-height: 1.8;
  color: var(--white);
}

.reasons .check {
  flex: none;
  width: 1.1em;
  /* 高度等于一行行高，SVG 默认居中缩放，使图标与首行文字垂直居中 */
  height: 1.8em;
  fill: var(--blue);
}

@media (max-width: 1024px) {
  .trust-layout {
    flex-direction: column-reverse;
  }
  .trust-photo {
    width: 100%;
    min-height: 300px;
  }
}

@media (max-width: 767px) {
  .trust {
    padding: 50px 0;
  }
  .trust .lead {
    font-size: 22px;
  }
}

/* ===== Plan ===== */
.plan {
  background: var(--white);
  padding: 90px 0;
}

.plan-layout {
  display: flex;
  gap: 60px;
  align-items: stretch;
}

.plan-card {
  flex: 1;
  background: var(--sky);
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 25px;
}

.plan-card h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #1A2B4C;
}

.plan-card p {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: #1A2B4C;
}

.plan-photo {
  flex: 1;
  min-height: 400px;
  background: url('/assets/lee-photo.png') center / cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.plan-photo img {
  height: 360px;
  width: auto;
  max-width: 100%;
  object-fit: cover;
  box-shadow: 0 10px 30px rgba(8, 8, 8, 0.35);
}

@media (max-width: 1024px) {
  .plan-layout {
    flex-direction: column-reverse;
  }
  .plan-card {
    padding: 30px;
  }
}

@media (max-width: 767px) {
  .plan {
    padding: 50px 0;
  }
  .plan-card p {
    font-size: 22px;
  }
  .plan-photo {
    min-height: 300px;
  }
  .plan-photo img {
    height: 260px;
  }
}

/* ===== Commitment ===== */
.commitment {
  background: var(--paper);
  padding: 90px 0;
}

.commitment-head {
  max-width: 1000px;
  margin: 0 auto 50px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.badge {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--white);
  background: var(--blue);
  padding: 6px 18px;
  border-radius: 30px;
}

.commitment-head h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  /* color: var(--dark); */
  color: #1A2B4C;
}

.commitment .lead {
  font-size: 22px;
  line-height: 1.8;
  padding: 4px;
  color: #1A2B4C;
  text-align: left;
}

.commitment-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.commitment-card {
  background: var(--white);
  border-top: 4px solid var(--blue);
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 6px 24px rgba(8, 8, 8, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.commitment-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 14px 34px rgba(41, 152, 219, 0.18);
}

.commitment-card img {
  width: 60px;
  height: 60px;
  margin-bottom: 8px;
}

.commitment-card h3 {
  font-family: var(--font-body);
  font-size: 24px;
  font-weight: 700;
  color: #1A2B4C;
}

.commitment-card p {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--text);
  flex: 1;
}

.included {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 700;
  color: var(--blue-deep);
}

.included .check {
  flex: none;
  width: 20px;
  height: 20px;
  fill: var(--blue);
}

@media (max-width: 1024px) {
  .commitment-grid {
    grid-template-columns: 1fr;
  }
  .commitment-card {
    padding: 30px;
  }
}

@media (max-width: 767px) {
  .commitment {
    padding: 50px 0;
  }
  .commitment-head h2 {
    font-size: 30px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .commitment-card {
    transition: none;
  }
  .commitment-card:hover {
    transform: none;
  }
}
</style>