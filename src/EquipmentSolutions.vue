<script setup>
import CtaBand from './components/CtaBand.vue'

const networkCards = [
  { icon: 'dairy', tone: 'paper', title: 'Dairy Processing', sub: 'Mix plants, UHT' },
  { icon: 'filling', tone: 'sky', title: 'Filling & Packaging', sub: 'Glass bottle, PET' },
  { icon: 'automation', tone: 'sky', title: 'Automation', sub: 'KUKA robotic palletizing' },
  { icon: 'turnkey', tone: 'paper', title: 'Turnkey Delivery', sub: 'FAT, Site commissioning' },
]
</script>

<template>
  <main id="consultancy">
    <section class="page-hero">
      <video
        class="page-hero-video"
        autoplay
        muted
        loop
        playsinline
        poster="/assets/hero-poster.png"
        src="/assets/equipment_video.mp4"
        aria-hidden="true"
      ></video>
      <div class="page-hero-overlay" aria-hidden="true"></div>
      <div class="container page-hero-inner">
        <h1 v-reveal>Equipment Solutions</h1>
      </div>
    </section>
    <div class="split-frist">
      <section class="split">
      <div class="split-text sky" v-reveal>
        <h2>We bridge the gap between your project requirements and China's top-tier manufacturing capabilities</h2>
        <p>
          TrustBridge provides comprehensive equipment sourcing and integration across the Dairy, Juice, and Beverage industries. 
          We offer full turnkey solutions, from initial specification drawing and supplier bidding to final equipment selection. 
          Our team qualifies and audits every bid to ensure complete compliance with your operational requirements and technical standards.
        </p>
      </div>
      <div class="split-media media-112" role="img" aria-label="Stainless steel process tanks in a dairy processing facility"></div>
    </section>
    </div>
    <div class="split-band">
    <section class="split">
      <div class="split-media media-11907" role="img" aria-label="Bottled products on a packaging line"></div>
      <div class="split-text white" v-reveal>
        <h2>From standalone machinery to complete processing lines</h2>
        <p>
          Whether you need specific Dairy Processing Equipment, advanced Juice & Beverage Processing Equipment, or precise Filling & Packaging Equipment, we ensure you get the right machinery for your specific needs.
        </p>
        <p>
          Further, we provide ongoing commercial and technical management to integrate these machines into Complete Production Lines, right through to start-up and product commissioning.
        </p>
        <p>
          Finally, we coordinate performance tests, signing off on the contract, and ensuring all employee training and work instructions are fully delivered. Each of these equipment solutions is available either individually or as a complete turnkey package.
        </p>
        <div>
          <a class="btn" href="https://www.cmntechnologyltd.co.uk/contact-us/">Contact us</a>
        </div>
      </div>
    </section>
    </div>
    <div class="split-band">
      <section class="split">
        <div class="split-text sky"  v-reveal>
         
            <h2>A network of experienced and trusted manufacturers</h2>
            <div class="network-grid">
              <article v-for="(c, i) in networkCards" :key="c.title" class="network-card" :class="c.tone" v-reveal>
                <span class="card-index" aria-hidden="true">0{{ i + 1 }}</span>
                <div class="card-icon">
                <svg v-if="c.icon === 'dairy'" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M14 12c0-3.5 4.5-6 10-6s10 2.5 10 6" />
                  <path d="M14 12v20a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4V12" />
                  <path d="M14 22h20" />
                  <path d="M24 6v10M19 19l5-3 5 3" />
                  <path d="M18 36v6M30 36v6" />
                  <path d="M34 16h6v10h-6" />
                </svg>
                <svg v-else-if="c.icon === 'filling'" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M17 6h6v6l3 5v25H14V17l3-5V6z" />
                  <path d="M17 10h6M14 26h12" />
                  <path d="M30 24l3-4h6l3 4v18H30V24z" />
                  <path d="M36 24v18M30 28h12" />
                </svg>
                <svg v-else-if="c.icon === 'automation'" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M8 42h24M16 42v-6h10v6" />
                  <circle cx="21" cy="31" r="3" />
                  <path d="M19 29l-5-9" />
                  <circle cx="13" cy="17" r="3" />
                  <path d="M16 16l12-5" />
                  <circle cx="30" cy="10" r="2.5" />
                  <path d="M32 8l7-2M32 12l7 2" />
                  <path d="M36 24a13 13 0 0 1-5 9" />
                </svg>
                <svg v-else viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="16" cy="16" r="8" />
                  <circle cx="16" cy="16" r="2.5" />
                  <path d="M22 22l16 16" />
                  <path d="M30 30l3-3M34 34l3-3" />
                  <path d="M8 36l4 4 8-8" />
                </svg>
                </div>
                <h3>{{ c.title }}</h3>
                <p>{{ c.sub }}</p>
              </article>
            </div>
        </div>
        <div class="network-photo" v-reveal role="img" aria-label="KUKA robotic palletizing arm on a packaging line"></div>
      </section>
    </div>

    <CtaBand />
  </main>
</template>

<style scoped>
.page-hero {
  position: relative;
  overflow: hidden;
  min-height: 300px;
  display: flex;
  align-items: center;
  background: var(--dark);
}

.page-hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.page-hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(32, 32, 43, 0.7);
}

.page-hero-inner {
  position: relative;
  width: 80%;
  padding-top: 60px;
  padding-bottom: 60px;
  text-align: center;
}

.page-hero-inner h1 {
  font-size: 48.83px;
  line-height: 1.2;
  font-weight: 600;
  font-family: 'Roboto';
  color: var(--white);
}

.split-frist{
  background: var(--white);
  padding-top: 60px;
  padding-bottom: 60px;
}
.split-band {
  background: var(--paper);
  padding-top: 60px;
  padding-bottom: 60px;
}

.split {
  display: flex;
  align-items: stretch;
  width: 1400px;
  max-width: 100%;
  margin: 0 auto;
  padding-left: 30px;
  padding-right: 30px;
  min-height: 500px;
}

.split-text {
  width: 50%;
  padding: 60px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.split-text.sky {
  background: var(--sky);
}

.split-text.white {
  background: var(--white);
}

h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  margin-bottom: 16px;
  color: var(--dark);
}

.split-text p {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--text);
}

.split-text .btn {
  align-self: flex-start;
  margin-top: 10px;
}

.split-media {
  width: 50%;
  min-height: 300px;
  background-position: center center;
  background-repeat: no-repeat;
  background-size: cover;
}

.media-112 {
  background-image: url('/assets/112.jpg');
}

.media-11907 {
  background-image: url('/assets/11907.jpg');
}

.reasons {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.reasons li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 22px;
  line-height: 1.8;
  font-weight: 600;
  color: var(--dark);
}

.reasons li strong {
  font-weight: 700;
}

.check {
  flex: none;
  width: 24px;
  height: 24px;
  fill: var(--blue);
  margin-top: 3px;
}

.network {
  position: relative;
  background: var(--ink);
  padding: 90px 0;
}

.network::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('/assets/up-image-section-05.jpg') center / cover no-repeat;
  opacity: 0.18;
  mix-blend-mode: color-dodge;
  pointer-events: none;
}

.network-layout {
  position: relative;
  display: flex;
  gap: 50px;
  align-items: stretch;
}

.network-main {
  flex: 1.5;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.network-main h2 {
  color: var(--white);
  margin-bottom: 0;
}

.network-grid {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-auto-rows: 1fr;
  gap: 20px;
}

.network-card {
  position: relative;
  overflow: hidden;
  padding: 24px 22px;
  min-height: 190px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-radius: 16px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.network-card::before {
  content: '';
  position: absolute;
  top: -46px;
  right: -46px;
  width: 130px;
  height: 130px;
  border-radius: 50%;
  pointer-events: none;
  transition: transform 0.4s ease;
}

.network-card::after {
  content: '';
  position: absolute;
  left: 22px;
  bottom: 0;
  height: 3px;
  width: 34px;
  border-radius: 3px 3px 0 0;
  transition: width 0.35s ease;
}

.network-card:hover {
  transform: translateY(-6px);
}

.network-card:hover::before {
  transform: scale(1.35);
}

.network-card:hover::after {
  width: calc(100% - 44px);
}

.network-card.paper {
  background: linear-gradient(160deg, #ffffff 30%, #eaf6ff 100%);
  border: 1px solid rgba(41, 152, 219, 0.22);
  box-shadow: 0 6px 18px rgba(27, 124, 184, 0.1);
}

.network-card.paper::before {
  background: radial-gradient(circle, rgba(41, 152, 219, 0.16), transparent 70%);
}

.network-card.paper::after {
  background: linear-gradient(90deg, var(--blue), var(--blue-deep));
}

.network-card.paper:hover {
  box-shadow: 0 18px 38px rgba(27, 124, 184, 0.24);
}

.network-card.sky {
  background: linear-gradient(150deg, var(--blue) 0%, var(--blue-deep) 55%, #135a86 100%);
  border: 1px solid rgba(255, 255, 255, 0.22);
  box-shadow: 0 8px 22px rgba(19, 90, 134, 0.32);
}

.network-card.sky::before {
  background: radial-gradient(circle, rgba(255, 255, 255, 0.22), transparent 70%);
}

.network-card.sky::after {
  background: linear-gradient(90deg, #ffffff, var(--sky));
}

.network-card.sky:hover {
  box-shadow: 0 18px 42px rgba(19, 90, 134, 0.45);
}

.card-index {
  position: absolute;
  top: 14px;
  right: 18px;
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  line-height: 1;
  pointer-events: none;
}

.network-card.paper .card-index {
  color: rgba(27, 124, 184, 0.22);
}

.network-card.sky .card-index {
  color: rgba(255, 255, 255, 0.32);
}

.card-icon {
  width: 54px;
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  margin-bottom: 8px;
  transition: transform 0.3s ease;
}

.network-card:hover .card-icon {
  transform: scale(1.08) rotate(-4deg);
}

.network-card.paper .card-icon {
  background: linear-gradient(150deg, var(--sky), #ffffff);
  border: 1px solid rgba(41, 152, 219, 0.3);
  box-shadow: 0 4px 10px rgba(41, 152, 219, 0.16);
}

.network-card.sky .card-icon {
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.38);
  backdrop-filter: blur(4px);
}

.network-card svg {
  width: 34px;
  height: 34px;
  fill: none;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke 0.3s ease;
}

.network-card.paper svg {
  stroke: var(--blue-deep);
}

.network-card.paper:hover svg {
  stroke: var(--blue);
}

.network-card.sky svg {
  stroke: var(--white);
}

.network-card h3 {
  font-family: var(--font-body);
  font-size: 24px;
  font-weight: 600;
  line-height: 1.35;
  margin: 0;
}

.network-card p {
  font-size: 22px;
  line-height: 1.6;
  margin: 0;
  padding: 0;
}

.network-card.paper h3 {
  color: var(--dark);
}

.network-card.paper p {
  color: #5c6b78;
}

.network-card.sky h3 {
  color: var(--white);
}

.network-card.sky p {
  color: rgba(255, 255, 255, 0.82);
}

.network-photo {
  flex: 1;
  min-width: 0;
  border-radius: 15px;
  background: url('/assets/112.jpg') center / cover no-repeat;
  min-height: 400px;
}

@media (max-width: 1400px) {
  .network-layout {
    flex-direction: column;
  }
  .network-photo {
    min-height: 320px;
  }
}

@media (max-width: 1024px) {
  .split-text {
    padding: 40px;
  }
  .network {
    padding: 60px 0;
  }
}

@media (max-width: 767px) {
  .split {
    flex-direction: column;
    min-height: 0;
    padding-left: 0;
    padding-right: 0;
  }
  .split-text,
  .split-media {
    width: 100%;
  }
  .split-text {
    padding: 30px;
  }
  .split-media {
    min-height: 260px;
  }
  .network {
    padding: 40px 0;
  }
  .network-grid {
    gap: 12px;
  }
  .network-card {
    padding: 18px 16px;
    min-height: 160px;
    border-radius: 13px;
  }
  .card-icon {
    width: 44px;
    height: 44px;
    border-radius: 11px;
  }
  .network-card svg {
    width: 28px;
    height: 28px;
  }
  .card-index {
    font-size: 20px;
    top: 12px;
    right: 14px;
  }
  .network-card::after {
    left: 16px;
  }
  .network-card:hover::after {
    width: calc(100% - 32px);
  }
  .network-card h3 {
    font-size: 22px;
  }
  .network-card p {
    font-size: 22px;
  }
  .network-photo {
    min-height: 260px;
  }
}

@media (max-width: 560px) {
  .network-grid {
    grid-template-columns: 1fr;
  }
  .network-card {
    min-height: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .network-card,
  .network-card::before,
  .network-card::after,
  .card-icon,
  .network-card svg {
    transition: none;
  }
  .network-card:hover {
    transform: none;
  }
  .network-card:hover .card-icon {
    transform: none;
  }
}
</style>