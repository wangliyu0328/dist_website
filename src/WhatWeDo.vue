<script setup>
import CtaBand from './components/CtaBand.vue'
const reasons=[
  { label: 'Feasibility & Supplier Vetting', text: 'Rigorous evaluation of factory capabilities and engineering standards.' },
  { label: 'Project Management', text: 'Acting as your single point of contact to eliminate miscommunication and manage risks.' },
  { label: 'Technical Optimization', text: 'Working alongside our Senior Technical Consultant to ensure the layout perfectly fits your plant' }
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
}
</style>