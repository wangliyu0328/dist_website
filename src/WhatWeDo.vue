<script setup>
import CtaBand from './components/CtaBand.vue'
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
        poster="/assets/hero-poster.jpg"
        src="/assets/equipment_video.mp4"
        aria-hidden="true"
      ></video>
      <div class="page-hero-overlay" aria-hidden="true"></div>
      <div class="container page-hero-inner">
        <h1 v-reveal>What We Do</h1>
      </div>
    </section>

    <section class="split">
      <div class="split-text sky" v-reveal>
        <h2>Independent expertise bridging global buyers and China's top-tier equipment manufacturers</h2>
        <p>
          We offer confidential, impartial advice and expertise, bringing deep hands-on knowledge gained from high-specification Dairy and Beverage processing facilities worldwide. 
        </p>
        <p>
          Proudly working with clients ranging from independent startups to multinational corporations, we operate with complete discretion—often under strict confidentiality and non-disclosure agreements—to provide the finest, most objective service for every project.
        </p>
      </div>
      <div class="split-media media-112" role="img" aria-label="Stainless steel process tanks in a dairy processing facility"></div>
    </section>

    <section class="split">
      <div class="split-media media-11907" role="img" aria-label="Bottled products on a packaging line"></div>
      <div class="split-text white" v-reveal>
        <h2>Working globally with clients all over the world</h2>
        <p>
          Feasibility Studies, Factory Audits, Technical Coordination, Project Management, and Independent Sourcing Advice are all part of our core service.
        </p>
        <p>
          Our team, backed by senior technical consultants with decades of experience at industry giants like Baladna and Amaral, ensures your interests are fully protected.
        </p>
        <p>
          Projects have seen us working in Aseptic dairy operations, Glass Bottle Hot Filling Lines, Juice Processing, and Extended Shelf-Life Milk. 
        </p>
        <p>
          Our flexible and detailed engineering coordination—from evaluating KRONES OEM factories to managing complex cross-border logistics—illustrates our commitment to delivering real, practical value to your operations.
        </p>
        <div>
          <a class="btn" href="https://www.cmntechnologyltd.co.uk/contact-us/">Contact us</a>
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

h1 {
  font-size: 48.83px;
  line-height: 1.2;
  font-weight: 400;
  color: var(--white);
}

.split {
  display: flex;
  align-items: stretch;
  max-width: 1140px;
  margin: 0 auto;
  padding-left: 30px;
  padding-right: 30px;
  min-height: 600px;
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
  font-size: 35px;
  color: var(--dark);
}

.split-text p {
  font-size: 17px;
  line-height: 1.6;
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

@media (max-width: 1024px) {
  h1 {
    font-size: 39.06px;
  }
  .split-text {
    padding: 40px;
  }
}

@media (max-width: 767px) {
  h1 {
    font-size: 33.18px;
  }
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
  h2 {
    font-size: 28px;
  }
}
</style>