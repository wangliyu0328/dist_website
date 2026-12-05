<script setup>
const pillars = [
  {
    num: '01',
    tag: 'Independence',
    icon: 'shield',
    title: '100% Independent & Confidential',
    text: 'We do not represent any specific factory. We provide rigorous factory audits, legal due diligence, and unbiased technical evaluations to ensure your chosen manufacturer is 100% reliable.',
  },
  {
    num: '02',
    tag: 'Expertise',
    icon: 'gear',
    title: 'Executive-Level Engineering',
    text: 'With over 25 years of experience at Coca-Cola and Baladna, our Senior Technical Consultant optimizes every layout to ensure maximum plant efficiency and ROI.',
  },
  {
    num: '03',
    tag: 'Delivery',
    icon: 'globe',
    title: 'Seamless Turnkey Delivery',
    text: 'From factory inspection (FAT) to on-site installation supervision (led by our First-Class Constructor), we deliver a complete working plant, not just a pile of equipment.',
  },
]
</script>

<template>
  <main id="why-trustbridge">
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
        <h1 v-reveal>Why TrustBridge?</h1>
      </div>
    </section>

    <section class="pillars">
      <div class="container">
        <div class="pillars-head" v-reveal>
          <span class="pillars-eyebrow">The TrustBridge Difference</span>
          <h2 class="pillars-title">We don't just find factories; we protect your investment.</h2>
        </div>
        <div class="pillars-grid">
          <article v-for="(p, i) in pillars" :key="p.num" class="pillar" :style="{ '--delay': i * 0.15 + 's' }" v-reveal>
            <div class="pillar-top">
              <div class="icon-ring" :class="p.icon">
                <svg v-if="p.icon === 'shield'" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M24 4L40 10v12c0 10.5-6.8 18.6-16 22C14.8 40.6 8 32.5 8 22V10L24 4z" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" />
                  <path d="M16.5 23.5l5.5 5.5 10-10.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <svg v-else-if="p.icon === 'gear'" viewBox="0 0 48 48" aria-hidden="true">
                  <path
                    d="M24 6l2.2 4.6 5-.9 1.5 4.9 4.9 1.5-.9 5L41.3 24l-4.6 2.2.9 5-4.9 1.5-1.5 4.9-5-.9L24 41.3l-2.2-4.6-5 .9-1.5-4.9-4.9-1.5.9-5L6.7 24l4.6-2.2-.9-5 4.9-1.5 1.5-4.9 5 .9L24 6z"
                    fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"
                  />
                  <circle cx="24" cy="24" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6" />
                </svg>
                <svg v-else viewBox="0 0 48 48" aria-hidden="true">
                  <circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="2.6" />
                  <ellipse cx="24" cy="24" rx="8.5" ry="18" fill="none" stroke="currentColor" stroke-width="2.2" />
                  <path d="M6.5 18h35M6.5 30h35" fill="none" stroke="currentColor" stroke-width="2.2" />
                </svg>
              </div>
              <span class="pillar-num">{{ p.num }}</span>
            </div>
            <span class="pillar-tag">{{ p.tag }}</span>
            <h2>{{ p.title }}</h2>
            <p>{{ p.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="risk-cta">
      <div class="cta-glow" aria-hidden="true"></div>
      <div class="container risk-inner" v-reveal>
        <div class="risk-copy">
          <h2>Ready to eliminate your sourcing risks?</h2>
          <p>Let's build a reliable supply chain for your next project.</p>
        </div>
        <a class="risk-btn" href="https://www.trustbridgeequipment.com/contact-us/">
          Contact Us
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  </main>
</template>

<style scoped>
.page-hero {
  position: relative;
  overflow: hidden;
  min-height: 340px;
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
  background: linear-gradient(180deg, rgba(10, 37, 64, 0.82), rgba(32, 32, 43, 0.7));
}

.page-hero-inner {
  position: relative;
  width: 100%;
  padding-top: 70px;
  padding-bottom: 70px;
  text-align: center;
}

.page-hero-inner h1 {
  font-size: 48.83px;
  line-height: 1.2;
  font-weight: 600;
  font-family: 'Roboto', sans-serif;
  color: var(--white);
}

/* ---- three pillars ---- */
.pillars {
  background: var(--paper);
  padding: 90px 0;
}

.pillars-head {
  max-width: 980px;
  margin: 0 auto 64px;
  text-align: center;
}

.pillars-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--blue-deep);
}

.pillars-eyebrow::before,
.pillars-eyebrow::after {
  content: '';
  width: 40px;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--blue));
}

.pillars-eyebrow::after {
  background: linear-gradient(90deg, var(--blue), transparent);
}

.pillars-title {
  margin-top: 18px;
  font-size: 42px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--dark);
}

.pillars-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

.pillar {
  position: relative;
  display: flex;
  flex-direction: column;
  background: var(--white);
  border: 1px solid var(--line);
  border-top: 4px solid var(--blue);
  padding: 40px 34px 44px;
  transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
}

.pillar.reveal.is-visible {
  animation: fadeIn 1s ease var(--delay, 0s) forwards;
}

.pillar:hover {
  transform: translateY(-8px);
  box-shadow: 0 22px 44px rgba(27, 124, 184, 0.16);
  border-top-color: var(--blue-deep);
}

.pillar-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 26px;
}

.icon-ring {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 92px;
  height: 92px;
  border-radius: 50%;
  color: var(--blue-deep);
  background: linear-gradient(145deg, var(--sky), var(--mint));
  border: 1px solid rgba(41, 152, 219, 0.35);
  transition: transform 0.35s ease, color 0.35s ease;
}

.icon-ring svg {
  width: 48px;
  height: 48px;
}

.pillar:hover .icon-ring {
  transform: scale(1.08);
  color: var(--blue);
}

.pillar:hover .icon-ring.gear svg {
  animation: gear-spin 6s linear infinite;
}

@keyframes gear-spin {
  to {
    transform: rotate(360deg);
  }
}

.pillar-num {
  font-size: 52px;
  font-weight: 700;
  line-height: 1;
  color: rgba(41, 152, 219, 0.18);
  user-select: none;
}

.pillar-tag {
  align-self: flex-start;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--blue-deep);
  background: var(--sky);
  padding: 4px 12px;
  border-radius: 999px;
  margin-bottom: 14px;
}

.pillar h2 {
  font-size: 26px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--dark);
  margin-bottom: 14px;
}

.pillar p {
  font-size: 22px;
  line-height: 1.8;
  padding: 0;
  color: var(--text);
}

/* ---- deep-blue CTA band ---- */
.risk-cta {
  position: relative;
  overflow: hidden;
  background: linear-gradient(120deg, #0a2540 0%, #10365e 55%, #1b7cb8 130%);
  padding: 80px 0;
}

.cta-glow {
  position: absolute;
  top: -160px;
  right: -120px;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(41, 152, 219, 0.35), transparent 65%);
  pointer-events: none;
}

.risk-inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
}

.risk-copy h2 {
  font-size: 38px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--white);
  margin-bottom: 10px;
}

.risk-copy p {
  font-size: 22px;
  line-height: 1.7;
  padding: 0;
  color: var(--sky);
}

.risk-btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--white);
  background: var(--blue);
  padding: 18px 42px;
  border-radius: 4px;
  box-shadow: 0 12px 30px rgba(255, 77, 0, 0.35);
  transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}

.risk-btn svg {
  width: 22px;
  height: 22px;
  transition: transform 0.3s ease;
}

.risk-btn:hover {
  background: var(--dark);
  color: var(--paper);
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(255, 77, 0, 0.45);
}

.risk-btn:hover svg {
  transform: translateX(5px);
}

@media (prefers-reduced-motion: reduce) {
  .pillar.reveal.is-visible {
    animation: none;
    opacity: 1;
  }
  .pillar:hover .icon-ring.gear svg {
    animation: none;
  }
}

@media (max-width: 1024px) {
  .pillars {
    padding: 60px 0;
  }
  .pillars-title {
    font-size: 34px;
  }
  .pillars-grid {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .pillar {
    padding: 32px 26px 36px;
  }
  .risk-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 30px;
  }
  .risk-copy h2 {
    font-size: 30px;
  }
}

@media (max-width: 767px) {
  .page-hero {
    min-height: 260px;
  }
  .page-hero-inner {
    padding-top: 50px;
    padding-bottom: 50px;
  }
  .page-hero-inner h1 {
    font-size: 34px;
  }
  .pillars-head {
    margin-bottom: 40px;
  }
  .pillars-title {
    font-size: 27px;
  }
  .pillars-eyebrow {
    font-size: 12px;
    gap: 10px;
  }
  .pillars-eyebrow::before,
  .pillars-eyebrow::after {
    width: 24px;
  }
  .icon-ring {
    width: 76px;
    height: 76px;
  }
  .icon-ring svg {
    width: 40px;
    height: 40px;
  }
  .pillar-num {
    font-size: 42px;
  }
  .pillar h2 {
    font-size: 23px;
  }
  .risk-cta {
    padding: 56px 0;
  }
  .risk-copy h2 {
    font-size: 26px;
  }
  .risk-copy p {
    font-size: 19px;
  }
  .risk-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>