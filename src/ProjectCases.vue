<script setup>
import CtaBand from './components/CtaBand.vue'

const cases = [
  {
    id: '01',
    region: 'Qatar',
    sector: 'Dairy Processing',
    title: '$300M Mega Dairy Greenfield Project',
    // image: '/assets/CocaCola.png',
    image: '/assets/milk silos.png',
    alt: 'Stainless steel pipework and valve clusters of a continuous sugar dissolving system',
    points: [
      { label: 'Scope', text: 'End-to-end plant design, budget estimation, and supplier assessment for a mega dairy production facility.' },
      { label: 'Our Role', text: 'Strategic Development & Project Lead (Led by Lee Pringle)' },
      { label: 'Impact', text: "Strategic Development & Project Lead (Led by Lee Pringle)" },
    ],
  },
  {
    id: '02',
    region: 'UK',
    sector: 'Turnkey Delivery',
    title: 'Turnkey Liquid Processing & Packaging Line',
    image: '/assets/filler2.jpg',
    alt: 'Operator supervising a conveyor and filling line inside a liquid processing plant',
    points: [
      { label: 'Scope', text: 'Set up the entire engineering function for a greenfield manufacturing facility (capacity: 2.8M litres/day) and developed the European maintenance strategy.' },
      { label: 'Our Role', text: 'Head of Engineering (Led by Lee Pringle)' },
      { label: 'Impact', text: "Achieved World Class AMIS status; ensured full legislative and SOX financial compliance across the site." },
    ],
  },
  {
    id: '03',
    region: 'Middle East',
    sector: 'Engineering Leadership',
    title: 'Continuous Sugar Dissolving System Integration',
    image: '/assets/tank.png',
    alt: 'Engineer inspecting a stainless steel processing line in a greenfield dairy facility',
    points: [
      { label: 'Scope', text: 'Full turnkey integration of an advanced continuous sugar dissolving system for a high-capacity dairy plant.' },
      { label: 'Our Role', text: 'Technical Optimization & Supply Chain Coordination (Led by Shasha Pu)' },
      { label: 'Impact', text: "Integrated sub-systems from Chinese OEMs to perfectly match the client's Brix and temperature control requirements, significantly improving energy efficiency."},
    ],
  },
  {
    id: '04',
    region: 'Middle East',
    sector: 'Process Upgrade',
    title: 'Complete Mix Plant Production Line',
    image: '/assets/walve.jpg',
    alt: 'Plate heat exchangers and automated valve matrix of a modernized pasteurization plant',
    points: [
      { label: 'Scope', text: 'Full turnkey liquid processing line from raw material pre-treatment, continuous mixing, and filling, to final palletizing.' },
      { label: 'Our Role', text: 'Factory Vetting & Layout Optimization (Led by Shasha Pu)' },
      { label: 'Impact', text: "Successfully combined multiple sub-systems from different Chinese factories into a single seamless line, eliminating space constraints for the client's new facility."},
    ],
  },
]
</script>

<template>
  <main id="project-cases">
    <section class="hero">
      <video
        class="hero-video"
        autoplay
        muted
        loop
        playsinline
        poster="/assets/whatwedo.png"
        src="/assets/equipment_video.mp4"
        aria-hidden="true"
      ></video>
      <div class="hero-overlay" aria-hidden="true"></div>
      <div class="hero-inner">
        <h1 v-reveal>Project Cases</h1>
      </div>
    </section>

    <section class="cases">
      <div class="inner">
        <div class="cases-intro" v-reveal>
          <h2>Proven Expertise in Global Equipment Sourcing &amp; Turnkey Delivery</h2>
          <p>
            Our team combines executive manufacturing leadership with deep local supply chain
            execution. Below are representative projects delivered across the Middle East and Europe.
            <em>(Client names are withheld due to strict NDAs.)</em>
          </p>
        </div>

        <div class="case-list">
          <article v-for="c in cases" :key="c.id" class="case-card" v-reveal>
            <div class="case-body">
              <div class="case-meta">
                <span class="case-no">Case {{ c.id }}</span>
                <span class="case-chip region">{{ c.region }}</span>
                <span class="case-chip sector">{{ c.sector }}</span>
              </div>
              <h2>{{ c.title }}</h2>
              <ul class="reasons">
                <li v-for="point in c.points" :key="point.label">
                  <svg class="check" viewBox="0 0 512 512" aria-hidden="true">
                    <path
                      d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
                    />
                  </svg>
                  <span><strong>{{ point.label }}:</strong> {{ point.text }}</span>
                </li>
              </ul>
            </div>
            <div class="case-media">
              <img :src="c.image" :alt="c.alt" loading="lazy" />
            </div>
          </article>
        </div>
      </div>
    </section>
    <CtaBand />
  </main>
</template>

<style scoped>
.inner {
  max-width: 1400px;
  margin: 0 auto;
  padding: 80px 0;
}

.hero {
  position: relative;
  overflow: hidden;
  min-height: 340px;
  display: flex;
  align-items: center;
  background: var(--dark);
  padding: 40px 30px;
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
  background: linear-gradient(100deg, rgba(32, 32, 43, 0.88) 0%, rgba(27, 124, 184, 0.55) 100%);
}

.hero-inner {
  position: relative;
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  text-align: center;
}

h2 {
  font-family: 'Roboto', sans-serif;
  font-size: clamp(1.5rem, 3.1vw, 2.4375rem);
  font-weight: bold;
  margin-bottom: 16px;
  color: #1A2B4C;
}

.hero-inner h1 {
  font-size: clamp(1.75rem, 3.4vw, 3.0519rem);
  line-height: 1.2;
  font-weight: 600;
  font-family: 'Roboto';
  color: var(--white);
}

.cases {
  background: var(--white);
  padding: 0 30px;
}

.cases-intro {
  max-width: 1200px;
  margin: 0 0 56px;
  text-align: center;
}

.cases-intro p {
  height: 100px;
  font-size: 22px;
  line-height: 1.8;
  color: var(--text);
  text-align: left;
  padding: 0;
  margin: 0;
}

.cases-intro em {
  font-style: normal;
  color: var(--blue-deep);
  font-weight: 600;
}

.case-list {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.case-card {
  display: flex;
  flex-direction: row-reverse;
  align-items: stretch;
  background: #F7F9FC;
  border: 1px solid var(--line);
  overflow: hidden;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}

.case-card:nth-child(odd) {
  background: var(--sky);
  flex-direction: row;
}

.case-card:nth-child(odd) .case-chip.sector {
  background: var(--white);
}

.case-card:hover {
  border-color: var(--blue);
  box-shadow: 0 18px 44px rgba(32, 32, 43, 0.12);
}

.case-body {
  flex: 0 0 50%;
  max-width: 50%;
  min-width: 0;
  padding: 48px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.case-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.case-no {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--blue-deep);
}

.case-chip {
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  padding: 7px 12px;
}

.case-chip.region {
  background: var(--dark);
  color: var(--white);
}

.case-chip.sector {
  background: var(--sky);
  color: var(--blue-deep);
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
  line-height: 1.7;
  color: var(--text);
}

.reasons li strong {
  font-weight: 700;
  color: var(--dark);
}

.check {
  flex: none;
  width: 24px;
  height: 22px;
  fill: var(--blue);
  height: 1.8em;
}

.case-media {
  flex: 0 0 50%;
  max-width: 50%;
  min-width: 0;
  position: relative;
  overflow: hidden;
  background: var(--dark);
}

.case-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.case-card:hover .case-media img {
  transform: scale(1.05);
}

@media (max-width: 1024px) {
  .case-body {
    padding: 36px;
  }
}

@media (max-width: 880px) {
  .inner {
    padding: 56px 0;
  }
  .case-list {
    gap: 36px;
  }
  .case-card {
    flex-wrap: wrap;
  }
  .case-body {
    flex-basis: 100%;
    max-width: 100%;
    padding: 30px;
  }
  .case-media {
    flex-basis: 100%;
    max-width: 100%;
    min-height: 260px;
  }
}

@media (max-width: 767px) {
  .reasons li {
    font-size: 22px;
  }
  .case-media {
    min-height: 220px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .case-media img,
  .case-card {
    transition: none;
  }
  .case-card:hover .case-media img {
    transform: none;
  }
}
</style>