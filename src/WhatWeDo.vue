<script setup>
import CtaBand from './components/CtaBand.vue'
const reasons=[
  { label: 'Feasibility & Supplier Vetting', text: 'Rigorous evaluation of factory capabilities and engineering standards.' },
  { label: 'Project Management', text: 'Acting as your single point of contact to eliminate miscommunication and manage risks.' },
  { label: 'Technical Optimization', text: 'Working alongside our Senior Technical Consultant to ensure the layout perfectly fits your plant' }
]
const systems = [
  {
    num: '01',
    icon: 'mixing',
    title: 'Mixing & Preparation Systems',
    text: 'Continuous/batch mixing, ingredient dissolving, precision dosing, and raw material blending for dairy & beverage processing.'
  },
  {
    num: '02',
    icon: 'heat',
    title: 'Heat Treatment Systems',
    text: 'Complete UHT sterilization and pasteurization skid systems for liquid dairy, juice and functional beverages.'
  },
  {
    num: '03',
    icon: 'filling',
    title: 'Filling & Packaging Lines',
    text: 'Liquid filling, aseptic filling solutions, secondary packaging, and turnkey filling line upgrade & retrofit services.'
  },
  {
    num: '04',
    icon: 'palletizing',
    title: 'End-of-Line Automation',
    text: 'Automated palletizing, product conveying, material handling and post-production logistics integration.'
  },
  {
    num: '05',
    icon: 'parts',
    title: 'Sanitary Parts & Accessories',
    text: 'Sanitary valves, food-grade pumps, agitator assemblies, SS piping & fittings, and complete replacement parts for processing lines.'
  }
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
        <h1 v-reveal>What We Do</h1>
      </div>
    </section>
    <div class="split-frist">
      <section class="split">
      <div class="split-text sky" v-reveal>
        <h2>Independent expertise bridging global buyers and China's top-tier equipment manufacturers</h2>
        <p>
          We provide confidential and unbiased consulting for the dairy and beverage industry.As an independent agency, TrustBridge is not tied to any single manufacturer.
        </p>
        <p>
          This guarantees our advice is always 100% focused on your commercial and technical interests.
        </p>
      </div>
      <div class="split-media media-112" role="img" aria-label="Stainless steel process tanks in a dairy processing facility"></div>
    </section>
    </div>
    <div class="split-band">
    <section class="split">
      <div class="split-media media-11907" role="img" aria-label="Bottled products on a packaging line"></div>
      <div class="split-text white" v-reveal>
        <h2>Working globally with clients all over the world</h2>
        <p>
          We bridge the gap between global buyers and China's most reliable manufacturers, supporting you across the entire project lifecycle:
        </p>
        <ul class="reasons">
          <li v-for="reason in reasons" :key="reason.label">
            <svg class="check" viewBox="0 0 512 512" aria-hidden="true">
              <path
                d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
              />
            </svg>
            <span><strong>{{ reason.label }}:</strong> {{ reason.text }}</span>
            </li>
        </ul>
        <p>
          Operating under strict NDAs, we work with clients ranging from startups to multinationals.
        </p>
        <p>
          From <strong>continuous sugar dissolving systems</strong> and <strong>Processing</strong>, to <strong>UHT & Pasteurization, filling, packaging upgrades, and final palletizing,</strong> we provide<strong> complete turnkey dairy & beverage processing lines.</strong>
          Leveraging our deep local supply chains, we ensure every detail is thoroughly optimized.
        </p>
        <div>
          <a class="btn" href="https://www.trustbridgeequipment.com/contact-us/">Contact us</a>
        </div>
      </div>
    </section>
    </div>

    <section class="systems-band" aria-labelledby="systems-title">
      <div class="container">
        <div class="systems-head" v-reveal>
          <span class="systems-eyebrow">Our Turnkey Scope</span>
          <h2 id="systems-title">From raw ingredients to finished pallets</h2>
          <p>
            Five core system groups cover every stage of your dairy &amp; beverage line — plus the sanitary parts that keep it running.
          </p>
        </div>
        <div class="systems-grid">
          <article
            v-for="(s, i) in systems"
            :key="s.title"
            class="system-card"
            v-reveal
            :style="{ animationDelay: `${i * 90}ms` }"
          >
            <div class="card-top">
              <div class="system-icon">
                <svg v-if="s.icon === 'mixing'" viewBox="0 0 48 48" aria-hidden="true">
                  <rect x="19" y="3" width="10" height="5" rx="1" />
                  <path d="M24 8v18" />
                  <path d="M16 24l8 4 8-4" />
                  <path d="M10 12h28" />
                  <path d="M12 12v18c0 5 5 8 12 8s12-3 12-8V12" />
                  <circle cx="18" cy="33" r="1" />
                  <circle cx="30" cy="32" r="1" />
                </svg>
                <svg v-else-if="s.icon === 'heat'" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M20 26V8a4 4 0 0 1 8 0v18a8 8 0 1 1-8 0z" />
                  <path d="M24 34V20" />
                  <circle cx="24" cy="34" r="2.6" />
                  <path d="M28 12h3M28 17h3" />
                  <path d="M9 12c2 2 2 4 0 6s-2 4 0 6" />
                  <path d="M14 10c2 2 2 4 0 6s-2 4 0 6" />
                </svg>
                <svg v-else-if="s.icon === 'filling'" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M19 3h10v5l-3 4h-4l-3-4V3z" />
                  <path d="M24 14c1.8 2.6 3 4.2 3 5.7a3 3 0 1 1-6 0c0-1.5 1.2-3.1 3-5.7z" />
                  <path d="M21 25h6" />
                  <path d="M21 25v4l-4 5v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V34l-4-5v-4" />
                  <path d="M17 37h14" />
                </svg>
                <svg v-else-if="s.icon === 'palletizing'" viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M24 2v6" />
                  <path d="M17 8h14" />
                  <path d="M17 8v5M31 8v5" />
                  <rect x="17" y="14" width="14" height="12" />
                  <rect x="9" y="28" width="13" height="12" />
                  <rect x="26" y="28" width="13" height="12" />
                  <path d="M6 42h36" />
                  <path d="M10 42v4M24 42v4M38 42v4" />
                </svg>
                <svg v-else viewBox="0 0 48 48" aria-hidden="true">
                  <path d="M6 27h10M6 33h10M32 27h10M32 33h10" />
                  <path d="M6 24v12M42 24v12" />
                  <path d="M16 24v12l8-6-8-6z" />
                  <path d="M32 24v12l-8-6 8-6z" />
                  <path d="M24 30V19" />
                  <ellipse cx="24" cy="16" rx="7" ry="3" />
                </svg>
              </div>
              <span class="system-num" aria-hidden="true">{{ s.num }}</span>
            </div>
            <h3>{{ s.title }}</h3>
            <p>{{ s.text }}</p>
          </article>
        </div>
      </div>
    </section>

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
  width: 100%;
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
  background-image: url('/assets/filler 4.jpg');
}

.media-11907 {
  background-image: url('/assets/filler 5.jpg');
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
  font-weight: 600;
  color: var(--dark);
}

.reasons li strong {
  font-weight: 800;
  font-size: clamp(1.0625rem, 0.92rem + 0.66vw, 1.5rem);
}

.check {
  flex: none;
  width: 1.1em;
  /* 高度等于一行行高，SVG 默认居中缩放，使图标与首行文字垂直居中 */
  height: 1.8em;
  fill: var(--blue);
}

.systems-band {
  background: var(--white);
  padding: 70px 0 80px;
}

.systems-head {
  text-align: center;
  max-width: 860px;
  margin: 0 auto 48px;
}

.systems-eyebrow {
  display: inline-block;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--blue-deep);
  margin-bottom: 12px;
}

.systems-head h2 {
  margin-bottom: 14px;
}

.systems-head p {
  font-size: 20px;
  line-height: 1.7;
  padding: 0;
  color: var(--text);
}

.systems-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
}

/* 虚线串联五张卡片，暗示从原料到成品的完整产线流程 */
.systems-grid::before {
  content: '';
  position: absolute;
  top: 54px;
  left: 6%;
  right: 6%;
  border-top: 2px dashed rgba(41, 152, 219, 0.4);
}

.system-card {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 26px 20px;
  background: #f7f9fc;
  border: 1px solid #eef1f6;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(27, 124, 184, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.system-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 28px rgba(27, 124, 184, 0.14);
}

.card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 6px;
}

.system-icon {
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--sky);
  border-radius: 12px;
}

.system-icon svg {
  width: 40px;
  height: 40px;
  fill: none;
  stroke: var(--blue-deep);
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke 0.3s ease;
}

.system-card:hover .system-icon svg {
  stroke: var(--blue);
}

.system-num {
  font-size: 42px;
  font-weight: 800;
  line-height: 1;
  color: rgba(41, 152, 219, 0.18);
  transition: color 0.3s ease;
}

.system-card:hover .system-num {
  color: rgba(41, 152, 219, 0.38);
}

.system-card h3 {
  font-family: var(--font-body);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.35;
  color: #1A2B4C;
}

.system-card p {
  font-size: 15px;
  line-height: 1.65;
  padding: 0;
  color: #6b7280;
}

@media (max-width: 1199px) {
  .systems-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  .systems-grid::before {
    display: none;
  }
}


@media (max-width: 1024px) {
  .split-text {
    padding: 40px;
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
  .systems-band {
    padding: 48px 0 56px;
  }
  .systems-band .container {
    padding-left: 16px;
    padding-right: 16px;
  }
  .systems-head {
    margin-bottom: 32px;
  }
  .systems-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  .system-card {
    padding: 22px 18px;
  }
  .system-icon {
    width: 48px;
    height: 48px;
  }
  .system-icon svg {
    width: 34px;
    height: 34px;
  }
  .system-num {
    font-size: 34px;
  }
}

@media (max-width: 560px) {
  .systems-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .system-card,
  .system-icon svg,
  .system-num {
    transition: none;
  }
  .system-card:hover {
    transform: none;
  }
}
</style>