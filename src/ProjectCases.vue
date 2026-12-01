<script setup>
const reasons=[
  { label: 'Scope', text: 'Design and integration of an advanced continuous sugar dissolving system for a high-capacity dairy plant.' },
  { label: 'Our Role', text: 'Technical feasibility study, equipment selection, and factory audit.' },
  { label: 'Highlight', text: "Ensured the system perfectly matched the client's existing Brix and temperature control requirements, significantly improving production efficiency and reducing energy consumption."}
]
const mixReasons = [
  { label: 'Scope', text: 'Full turnkey liquid processing line from raw material pre-treatment, continuous mixing, and filling, all the way to final palletizing.' },
  { label: 'Our Role', text: 'Full supply chain coordination, factory vetting, and technical layout optimization.' },
  { label: 'Highlight', text: "Integrated multiple sub-systems from different Chinese OEMs into a single, seamless production line, ensuring precise material flow and eliminating space constraints for the client's new facility." }
]
import WhyChooseSection from './components/WhyChooseSection.vue'
import CtaBand from './components/CtaBand.vue'
</script>

<template>
  <main id="about-us">
    <section class="hero">
      <video
        class="hero-video"
        autoplay
        muted
        loop
        playsinline
        poster="/assets/hero-poster.png"
        src="/assets/equipment_video.mp4"
        aria-hidden="true"
      ></video>
      <div class="hero-overlay" aria-hidden="true"></div>
      <div class="hero-inner">
        <h1 v-reveal>Project Cases</h1>
      </div>
    </section>
    <section class="plevnik">
      <div class="inner">
        <div class="plevnik-box" v-reveal>
          <h3>Proven Expertise in Global Equipment Sourcing</h3>
          <div class="team-photo" role="img" aria-label="The Plevnik team"></div>
          <p>Our team brings decades of combined experience in delivering high-specification processing solutions. Below are representative examples of projects successfully managed and optimized by our core team. (Client names are withheld due to strict NDAs).</p>
        </div>
      </div>
    </section>

    <section class="services">
      <div class="inner">
        <div class="services-row">
          <img class="intro-logo" src="/assets/112.jpg" alt="信桥" width="800" height="400" />
          <div class="services-intro" v-reveal>
            <div class="icon-box">
              <h2>Complete Mix Plant Production Line (Middle East)</h2>
            </div>
          </div>
        </div>
        <div class="reason-cols" v-reveal>
          <div class="reason-col" v-for="reason in mixReasons" :key="reason.label">
            <h3>{{ reason.label }}</h3>
            <p>{{ reason.text }}</p>
          </div>
        </div>
      </div>
    </section>



    <section class="welcome">
      <div class="inner welcome-row">
        <div class="welcome-text" v-reveal>
          <h2>Continuous Sugar Dissolving System Integration (Middle East)</h2>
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
        </div>
        <div class="welcome-photo" role="img" aria-label="Dairy processing equipment"></div>
       
      </div>
    </section>

    <WhyChooseSection/>
    <CtaBand />

  </main>
</template>

<style scoped>
.inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 0;
}

.hero {
  position: relative;
  overflow: hidden;
  min-height: 300px;
  display: flex;
  align-items: center;
  background: var(--dark);
  padding: 0 30px;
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
  background: rgba(32, 32, 43, 0.7);
}

.hero-inner {
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
}

h1 {
  font-size: 48.83px;
  line-height: 1.2;
  font-weight: 400;
  color: var(--white);
}

.welcome {
  padding: 0 30px;
}

.welcome-row {
  display: flex;
  flex-wrap: nowrap;
}

.welcome-text {
  flex: 0 1 auto;
  min-width: 0;
  width: 100%;
  background: var(--sky);
  padding: 60px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.welcome-text h2 {
  font-size: 48.83px;
  line-height: 1.2;
  font-weight: 400;
  color: var(--dark);
  margin: 0;
}

.t-dark p {
  font-size: 21px;
  line-height: 1.6;
  color: var(--dark);
  margin: 0 0 14.4px;
}

.t-gray p {
  font-size: 17px;
  line-height: 1.8;
  color: var(--text);
  margin: 0 0 14.4px;
}

.welcome-photo {
  flex: 0 1 auto;
  min-width: 0;
  width: 50%;
  min-height: 300px;
  background: url('/assets/13239.jpg') center / cover no-repeat;
}

.welcome-stack {
  flex: 0 1 auto;
  min-width: 0;
  width: 50%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.stack-factory {
  min-height: 475px;
  background: url('/assets/2010-10-13-12.58.31-scaled.jpg') center / cover no-repeat;
}

.stack-charles {
  min-height: 568px;
  background: url('/assets/charles-683x1024.jpg') center / cover no-repeat;
}

.services {
  position: relative;
  background: #000;
  padding: 0 30px;
}

.services-row {
  position: relative;
  display: flex;
  flex-wrap: nowrap;
  gap: 60px;
}

.services-intro {
  flex: 0 1 auto;
  min-width: 0;
  width: 75%;
  min-height: 320px;
  background: transparent;
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
}

.services-row > .intro-logo {
  flex: 0 1 40%;
  min-width: 0;
  width: 40%;
  height: auto;
  align-self: stretch;
  object-fit: cover;
}

.icon-box {
  margin-bottom: 15px;
}
.services-intro h2 {
  font-size: 38px;
  line-height: 1.2;
  font-weight: 400;
  color: var(--white);
  margin: 8px 0 16px;
}

.services-intro .desc {
  font-size: 21px;
  line-height: 1.6;
  color: var(--paper);
  margin: 0;
}

.ab-btn {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 18px;
  font-weight: 500;
  line-height: 1.8;
  color: var(--dark);
  background: var(--blue);
  padding: 10px 20px;
  border: none;
  border-radius: 0;
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.ab-btn:hover {
  background: var(--dark);
  color: var(--paper);
}

.services-cards {
  flex: 0 1 auto;
  min-width: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.card-row {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}

.card {
  flex: 0 1 auto;
  min-width: 0;
  width: 45%;
  min-height: 420px;
}

.card-row.reverse .card {
  width: 100%;
  min-height: 0;
}

.card-body {
  padding: 40px;
}

.card.paper {
  background: var(--paper);
}

.card.sky {
  background: var(--sky);
}

.card img {
  width: 60px;
  height: 60px;
}

.card h3 {
  font-family: var(--font-body);
  font-size: 25px;
  font-weight: 400;
  text-transform: capitalize;
  line-height: 1.5;
  color: var(--dark);
  margin: 8px 0 10px;
}

.card p {
  font-size: 17px;
  line-height: 1.8;
  color: var(--text);
  margin: 0;
}

.plevnik {
  background: var(--paper);
  padding: 0 30px;
}

.plevnik-box {
  background: var(--white);
  padding: 60px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.plevnik-box h3 {
  font-size: 39.06px;
  line-height: 1.3;
  font-weight: 400;
  color: var(--dark);
  margin: 8px 0 16px;
}

.plevnik-logo {
  display: inline;
  width: 80px;
  vertical-align: baseline;
}

.team-photo {
  min-height: 588px;
  background: url('/assets/Team-Plevnik.jpg') center / cover no-repeat;
}

.plevnik-box p {
  font-size: 24px;
  line-height: 1.6;
  color: #000;
  margin: 0 0 14.4px;
}

.ab-btn-block {
  display: block;
  width: 100%;
  text-align: center;
  color: var(--white);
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
  font-size: 24px;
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

.reason-cols {
  display: flex;
  gap: 48px;
  margin-top: 50px;
}

.reason-col {
  flex: 1 1 0;
  min-width: 0;
}

.reason-col h3 {
  font-family: var(--font-body);
  font-size: 24px;
  font-weight: 700;
  line-height: 1.4;
  text-align: center;
  color: var(--white);
  margin: 0 0 12px;
}

.reason-col p {
  font-size: 24px;
  line-height: 1.6;
  color: var(--paper);
  margin: 0;
}

@media (max-width: 1200px) {
  .card-body {
    padding: 30px;
  }
}

@media (max-width: 1024px) {
  .inner {
    max-width: 1024px;
  }
  h1,
  .welcome-text h2 {
    font-size: 39.06px;
  }
  .plevnik-box h3 {
    font-size: 31.25px;
  }
  .card h3 {
    font-size: 20px;
  }
  .welcome-text,
  .services-intro,
  .plevnik-box {
    padding: 40px;
  }
  .services-row {
    flex-wrap: wrap;
  }
  .services-row > .intro-logo {
    width: 100%;
    flex-basis: 100%;
    max-height: 420px;
  }
  .services-intro {
    width: 100%;
    min-height: 0;
  }
}

@media (max-width: 880px) {
  .welcome-row {
    flex-wrap: wrap;
  }
}

@media (max-width: 767px) {
  h1,
  .welcome-text h2 {
    font-size: 33.18px;
  }
  .reason-cols {
    flex-direction: column;
    gap: 24px;
  }
  .plevnik-box h3 {
    font-size: 27.65px;
  }
  .card h3 {
    font-size: 19.2px;
  }
  .t-dark p,
  .services-intro .desc {
    font-size: 20px;
  }
  .plevnik-box p {
    font-size: 22px;
  }
  .welcome-text,
  .services-intro,
  .plevnik-box {
    padding: 30px;
  }
  .welcome-photo,
  .welcome-stack {
    width: 100%;
  }
  .services-row {
    gap: 40px;
  }
  .card-row.reverse {
    flex-direction: column-reverse;
  }
  .card {
    width: 100%;
    min-height: 346px;
  }
  .card-body {
    width: 100%;
    max-width: 100%;
  }
  .team-photo {
    min-height: 300px;
  }
}

</style>