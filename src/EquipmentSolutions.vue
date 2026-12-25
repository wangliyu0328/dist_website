<script setup>
import CtaBand from './components/CtaBand.vue'

const networkCards = [
  { icon: 'code', title: 'Dairy & Beverage​Processing', sub: 'batch mixing, dissolving, dosing, blending & CIP' },
  { icon: 'layers', title: 'Heat Treatment& CIP', sub: 'UHT, pasteurization, CIP stations, RO systems' },
  { icon: 'consulting', title: 'Filling & Packaging', sub: 'Aseptic & fresh: Tetra Pak, Gable Top, cans, PET/PE & glass' },
  { icon: 'team', title: 'End-of-Line Auto', sub: 'KUKA palletizing, material handling & conveying' },
  { icon: 'app', title: 'Sanitary Parts', sub: 'Valves, pumps, SS piping & fittings' },
  { icon: 'support', title: 'Turnkey & Utilities', sub: 'FAT, commissioning, retrofit & NDA support' },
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
        poster="/assets/whatwedo.png"
        src="/assets/equipment_video.mp4"
        aria-hidden="true"
      ></video>
      <div class="page-hero-overlay" aria-hidden="true"></div>
      <div class="container page-hero-inner">
        <h1 v-reveal>Equipment Solutions</h1>
      </div>
    </section>
    <div class="split-band">
      <section class="split network-split">
        <div class="split-text sky network-panel" v-reveal>
            <h2>A network of experienced and trusted manufacturers</h2>
            <div class="network-grid">
              <article v-for="c in networkCards" :key="c.title" class="network-card" v-reveal>
                <div class="card-icon">
                <svg v-if="c.icon === 'code'" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M9 8h30a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3z" />
                  <path d="M6 16h36" />
                  <circle cx="11" cy="12" r="0.6" />
                  <circle cx="16" cy="12" r="0.6" />
                  <circle cx="21" cy="12" r="0.6" />
                  <path d="M33 12h5" />
                  <path d="M17 23l-5 5 5 5" />
                  <path d="M31 23l5 5-5 5" />
                  <path d="M26.5 21l-5 14" />
                </svg>
                <svg v-else-if="c.icon === 'layers'" viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="24" cy="10" r="4" />
                  <circle cx="24" cy="10" r="1.3" />
                  <path d="M24 4.2v1.8M24 14v1.8M18.2 10H20M28 10h1.8" />
                  <path d="M19.8 5.8l1.3 1.3M28.2 5.8l-1.3 1.3M19.8 14.2l1.3-1.3M28.2 14.2l-1.3-1.3" />
                  <path d="M24 19l16 7-16 7-16-7 16-7z" />
                  <path d="M8 32l16 7 16-7" />
                  <path d="M8 38l16 7 16-7" />
                </svg>
                <svg v-else-if="c.icon === 'consulting'" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M18 6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-4l-3 3v-3h-1a2 2 0 0 1-2-2V6z" />
                  <path d="M24 16v7" />
                  <path d="M10 23v-3h28v3" />
                  <circle cx="10" cy="27" r="3.2" />
                  <path d="M4 40v-1.5a6 6 0 0 1 12 0V40" />
                  <circle cx="38" cy="27" r="3.2" />
                  <path d="M32 40v-1.5a6 6 0 0 1 12 0V40" />
                  <circle cx="24" cy="26.5" r="3.5" />
                  <path d="M18 42v-2a6 6 0 0 1 12 0v2" />
                </svg>
                <svg v-else-if="c.icon === 'team'" viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="12" cy="15" r="4" />
                  <path d="M4 34v-1a8 8 0 0 1 8-8" />
                  <circle cx="36" cy="15" r="4" />
                  <path d="M44 34v-1a8 8 0 0 0-8-8" />
                  <circle cx="24" cy="20" r="5.5" />
                  <path d="M13 42v-2a11 11 0 0 1 22 0v2" />
                </svg>
                <svg v-else-if="c.icon === 'app'" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M18 4h12a3 3 0 0 1 3 3v34a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3z" />
                  <path d="M21 8h6" />
                  <path d="M21 40h6" />
                  <path d="M24 27V15" />
                  <path d="M19 20l5-5 5 5" />
                  <path d="M18 28v4h12v-4" />
                </svg>
                <svg v-else viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M10 26v-4a14 14 0 0 1 28 0v4" />
                  <rect x="8" y="24" width="6" height="10" rx="2.5" />
                  <rect x="34" y="24" width="6" height="10" rx="2.5" />
                  <path d="M37 34v1a7 7 0 0 1-7 7h-3" />
                  <circle cx="25" cy="42" r="2" />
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
          <a class="btn" href="https://www.trustbridgeequipment.com/contact-us/">Contact us</a>
        </div>
      </div>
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
  margin: 24px 30px 0;
  border-radius: 16px;
  box-shadow: 0 6px 20px rgba(32, 32, 43, 0.12);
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
  font-size: clamp(1.75rem, 3.4vw, 3.0519rem);
  line-height: 1.2;
  font-weight: 600;
  font-family: 'Roboto';
  color: var(--white);
}

.split-frist{
  background: var(--white);
  padding: 60px 30px;
}
.split-band {
  background: var(--paper);
  padding: 60px 30px;
}

.split {
  display: flex;
  align-items: stretch;
  width: 1400px;
  max-width: 100%;
  margin: 0 auto;
  min-height: 500px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 18px rgba(32, 32, 43, 0.08);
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
  font-size: clamp(1.5rem, 3.1vw, 2.4375rem);
  font-weight: bold;
  margin-bottom: 16px;
  color: #1A2B4C;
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
  background-image: url('/assets/work.jpg');
}

.media-11907 {
  background-image: url('/assets/storage.png');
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

.network-split {
  gap: 24px;
  border-radius: 0;
  overflow: visible;
  box-shadow: none;
}

.network-split .network-panel {
  box-sizing: border-box;
  width: auto;
  flex: 1 1 50%;
  min-width: 0;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 18px rgba(32, 32, 43, 0.08);
}

.network-panel h2 {
  text-align: center;
  color: #1A2B4C;
}

.network-photo {
  box-sizing: border-box;
  flex: 1 1 50%;
  min-width: 0;
  border-radius: 16px;
  box-shadow: 0 4px 18px rgba(32, 32, 43, 0.08);
  background: url('/assets/workshop.png') center / cover no-repeat;
  min-height: 400px;
}

.network-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.network-card {
  position: relative;
  padding: 22px 18px;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: #f7f9fc;
  border: 1px solid #eef1f6;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(27, 124, 184, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.network-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(27, 124, 184, 0.14);
}

.card-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  margin-bottom: 8px;
}

.network-card svg {
  width: 40px;
  height: 40px;
  fill: none;
  stroke: var(--blue);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke 0.3s ease;
}

.network-card:hover svg {
  stroke: var(--blue-deep);
}

.network-card h3 {
  font-family: var(--font-body);
  font-size: 20px;
  font-weight: 500;
  line-height: 1.35;
  margin: 0;
  color: #1A2B4C;
}

.network-card p {
  font-size: 15px;
  line-height: 1.6;
  margin: 0;
  padding: 0;
  color: #6b7280;
}

@media (max-width: 1200px) {
  .network-split {
    flex-direction: column;
    gap: 24px;
  }
  .network-split .network-panel,
  .network-split .network-photo {
    flex: 0 0 auto;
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
  .network-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 767px) {
  .page-hero {
    margin: 16px 16px 0;
  }
  .split-frist,
  .split-band {
    padding-left: 16px;
    padding-right: 16px;
  }
  .split {
    flex-direction: column;
    min-height: 0;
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
    gap: 16px;
  }
  .network-card {
    padding: 20px 18px;
    min-height: 160px;
  }
  .card-icon {
    width: 44px;
    height: 44px;
    margin-bottom: 6px;
  }
  .network-card svg {
    width: 36px;
    height: 36px;
  }
  .network-card h3 {
    font-size: 20px;
  }
  .network-card p {
    font-size: 17px;
  }
  .network-split .network-panel {
    padding: 30px;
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
  .network-card svg {
    transition: none;
  }
  .network-card:hover {
    transform: none;
  }
}
</style>