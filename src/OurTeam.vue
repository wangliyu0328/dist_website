<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import CtaBand from './components/CtaBand.vue'

const members = [
  {
    name: 'Shasha Pu',
    photo: '/assets/shashapu.png',
    role: 'Founder & Principal Consultant',
    location: 'Middle East & China',
    summary:
      'Founder of TrustBridge, specializing in international business development and China-based equipment sourcing. Experienced in connecting global buyers with reliable Chinese manufacturers, with a focus on food and beverage processing solutions and cross-border supply chain coordination.',
    tags: ['International Business Development', 'Food & Beverage Solutions','China Equipment Sourcing', 'Supply Chain Integration'],
    profile: [
      'Founder of TrustBridge, specializing in international business development and China-based equipment sourcing. Experienced in connecting global buyers with reliable Chinese manufacturers, with a focus on food and beverage processing solutions and cross-border supply chain coordination.'
    ],
    expertise: [
      { title: 'Middle East & Global Business', text: 'Expert in cross-cultural communication and international project coordination.' },
      { title: 'Dairy & Beverage Sourcing', text: 'Extensive experience in sourcing complete processing lines (UHT, pasteurization, filling, and packaging) from top-tier Chinese factories.' },
      { title: 'Supply Chain Risk Management', text: 'Specialized in rigorous factory audits, technical alignment, and legal compliance checks.' },
      { title: 'Turnkey Project Coordination', text: 'Acting as the vital bridge between global buyers and Chinese manufacturers, ensuring seamless execution from inquiry to final delivery.' },
    ],
    highlights: [],
    closingTitle: 'Why Work With Me?',
    closing:
      "Instead of just being a middleman, I act as your on-the-ground project manager in China. I don't just give you a factory's price list; I ensure your equipment is technically optimized, legally protected, and delivered on time. Let's build a reliable bridge for your next project.",
    quote: true,
  },
  {
    name: 'Lee Pringle',
    photo: '/assets/lee-photo.png',
    role: 'Senior Technical Consultant',
    location: 'Middle East',
    summary:
      "Lee brings 27 years of hands-on leadership across global FMCG and food & beverage manufacturing, with senior engineering and operations roles at Coca-Cola, AG Barr (UK), and Almarai Food Industries. ",
      tags: ['Process & packaging line expertise', 'Equipment & supplier evaluation','Utilities & reliability judgment', 'Project delivery oversight'],
    profile: [
      "Lee brings 27 years of hands-on leadership across global FMCG and food & beverage manufacturing, with senior engineering and operations roles at Coca-Cola, AG Barr (UK), and Almarai Food Industries. Having operated and commissioned plants across the UK, Saudi Arabia, and middle east, he evaluates equipment and suppliers from the side that has to run the line — not from a single OEM's catalogue.",
      "His core expertise spans greenfield plant setup, digital manufacturing systems, and large-scale CAPEX delivery ($20M–$30M annually), underpinned by deep experience in Lean, TPM, and operational excellence. "
    ],
    expertise: [
      { title: 'Process & packaging line expertise', text: 'line layouts, format changeovers, bottleneck reviews, and new-line specification for juice, dairy, beverage, and food plants. ' },
      { title: 'Equipment & supplier evaluation', text: 'independent assessment of technical and commercial proposals, factory trials, and OEM capability, with no tie-in to any single manufacturer.' },
      { title: 'Project delivery oversight', text: 'machinery selection, IBI, FAT and SAT, through to start-up and handover. ' },
      { title: 'Digital manufacturing & automation', text: 'integration of SAP, MES, and AI-driven OEE monitoring to optimise line efficiency. ' },
      { title: 'Utilities & reliability judgment', text: 'power, cooling, water, compressed air, and steam systems, plus maintenance and reliability practice that protects line availability. ' },
      { title: 'Value engineering', text: ' a clear-eyed review of proposals and scope, so clients get what the plant actually needs without unnecessary cost. ' },
      { title: 'Middle East market perspective', text: 'operational and project experience in Saudi Arabia and middle east, working with processors across the GCC.' },
    ],
    highlights: [
      { title: 'Baladna Food Industries (middle east)', text: 'Led manufacturing operations for a 530-person team at Baladna, and served as a core member of the strategic international development team for a $300M dairy project'},
      { title: 'Delivered 6 Tetra Pak lines', text: 'Delivered 6 Tetra Pak lines(8,000–24,000 cph) across two companies, together with sterilisers, tanks, and CIP installations. ' },
      { title: 'Installed full Krones PET line', text: 'Installed and ramped up a full 48,000 bph Krones PET line, from preforms to pallets. ' },
      { title: 'AG Barr greenfield facility', text: 'Set up the entire engineering function for a major AG Barr greenfield facility, achieving World Class AMIS status.' },
      { title: 'Upgrad juice and dairy process systems', text: 'pasteurisers, CIP, mixing, and fermentation — across five sites. ' },
      { title: 'Led a dips and sauces project', text: 'Led a dips and sauces project from concept through packaging design, OEM selection after factory trials in Germany and Spain, layout, and FAT.' },
      { title: "Architected Coca-Cola Enterprises' European maintenance strategy", text: "ensuring full legislative and SOX financial compliance."},
      { title: "Delivered a 60% reduction in CO₂ waste​ in soft drinks manufacturing", text: "emergency replacement of a 40 t/h condensate recovery system in 36 hours; emergency drive conversion on a high-speed palletiser over a single weekend."},
    ],
    closingTitle: 'Role at TrustBridge',
    closing:
      'Lee supports international buyers with an independent, plant-side perspective on dairy and beverage processing equipment — from process and packaging line reviews, machinery selection, and factory evaluations, through in-build inspections to FAT and SAT. Having worked with leading European OEM lines as well as Chinese-made equipment, he helps clients compare proposals on real fit, reliability, and whole-life value rather than brand name alone.',
    quote: false,
  },
  {
    name: 'Liyu Wang',
    photo: '/assets/liyuwang.png',
    role: 'Project IT Lead',
    location: 'China',
    summary:
      'IT and systems specialist focused on digital infrastructure and data security, keeping TrustBridge’s global sourcing operations connected, secure and reliable.',
    tags: [ 'MES & Automation Support', 'Technical Project Support','Digital Infrastructure','Data Security'],
    profile: [
      "A dedicated IT and systems specialist with a strong focus on digital infrastructure and data security. Liyu Wang supports TrustBridge's global sourcing operations by ensuring seamless digital communication, secure data transmission, and robust system integration for complex industrial projects.",
    ],
    expertise: [
      { title: 'Industrial Digital Infrastructure', text: 'Managing secure networks and digital platforms for the dairy and beverage processing equipment sector.' },
      { title: 'Technical Project Support', text: 'Assisting the sourcing team with digital documentation, technical data translation, and system integration during equipment evaluation.' },
      { title: 'MES & Automation Support', text: 'Providing specialized IT support for Manufacturing Execution Systems (MES) and automated control system maintenance.' },
      { title: 'Data Security & Communications', text: 'Ensuring reliable email systems and secure cross-border data exchanges between global buyers and Chinese manufacturers.' },
    ],
    highlights: [],
    closingTitle: 'Role at TrustBridge',
    closing:
      'Liyu Wang manages the digital backbone of our operations. She ensures that all technical documentation, equipment layouts, and communication channels are running securely and efficiently, allowing our clients to collaborate with us with absolute peace of mind.',
    quote: false,
  },
  {
    name: 'Yi Yang',
    photo: '/assets/yiyang.png',
    role: 'Engineering Project Manager',
    location: 'China · Overseas EPC',
    summary:
      'Results-driven project manager with 15+ years in large-scale construction and overseas EPC delivery; certified First-Class Constructor and Cost Engineer in China.',
    tags: ['Overseas EPC Execution',  'Cost & Budget Control', 'Factory Construction','HSE & Quality'],
    profile: [
      "A results-driven Engineering Project Manager with over 15+ years of experience in large-scale construction, facility renovation, and overseas EPC project management. Yi holds a Bachelor's degree in Civil Engineering and is a certified First-Class Constructor and Cost Engineer in China. He specializes in end-to-end project execution, from budget control and site safety to multi-party coordination.",
    ],
    expertise: [
      { title: 'Overseas Project Execution', text: 'Extensive experience managing construction and infrastructure projects across the Middle East, Europe, and Central Asia (including Kazakhstan and Spain).' },
      { title: 'Facility & Factory Construction', text: 'Proven track record in managing industrial facilities, cleanrooms, and laboratory expansions (including LEED Gold certified projects).' },
      { title: 'Cost & Budget Control', text: 'Expert in quantity surveying, cost estimation, and change order management to ensure projects stay within budget.' },
      { title: 'HSE & Quality Management', text: 'Strict adherence to international safety standards and quality control (utilizing PDCA and 5Why analysis).' },
    ],
    highlights: [
      { title: 'Overseas Quality & Safety Management', text: 'Led quality and safety inspections for major overseas projects (Kazakhstan wind power, Spain energy storage, Australia solar).' },
      { title: 'Factory & Laboratory Projects', text: 'Managed the full lifecycle of a 4000m² office and laboratory expansion project for HP (Hewlett-Packard), achieving LEED Gold certification.' },
      { title: 'Greenfield & Infrastructure', text: 'Served as the Technical Director for landmark projects (e.g., Chengdu Panda Base Tower) and managed large-scale facility maintenance for enterprises like ZTE.' },
    ],
    closingTitle: 'Role at TrustBridge',
    closing:
      'Yi acts as our on-site Engineering Project Manager. While we handle equipment sourcing and technical optimization, Yi ensures that the physical installation, factory infrastructure, and construction phases are executed flawlessly, safely, and on schedule.',
    quote: false,
  },

  {
    name: 'Darmawan Rahardja',
    photo: '/assets/DarmawanRahardja.png',
    pos: 'center 30%',
    role: 'Indonesia Technical Lead',
    location: 'Indonesia',
    summary:
      'A veteran food technologist and plant executive with 40+ years of leadership across Indonesia’s dairy and beverage industry, specializing in UHT aseptic filling and greenfield plant operations.',
    tags: ['UHT & Aseptic Filling',  'Indonesia Market Entry','Plant Operations', 'GMP & HACCP'],
    profile: [
      'A veteran food technologist and plant executive with over 40 years of leadership across Indonesia’s dairy and beverage industry. Darmawan specializes in UHT aseptic filling, greenfield plant operations, and cross-border equipment sourcing. He ensures every project we deliver is technically sound and operationally proven in the local market.',
    ],
    expertise: [
      { title: 'Plant Operations & UHT Aseptic', text: 'Expert in dairy processing, ice cream, chocolate, and UHT/ESL milk plants, with deep experience in Tetra Pak systems and aseptic filling lines.' },
      { title: 'Indonesia Market Entry & Sourcing', text: 'Assessing local regulatory, operational, and supply chain risks; bridging Chinese equipment/EPC solutions with Indonesian factory needs.' },
      { title: 'Project Turnaround & Compliance', text: 'Specialized in solving critical production issues (sterility, browning, yield), GMP/HACCP implementation, and driving revenue growth (5x in 3 years) for major groups like 7-Eleven.' },
    ],
    highlights: [],
    closingTitle: 'Role at TrustBridge',
    closing:
      'Darmawan serves as our Indonesia Technical Lead, validating every equipment solution against real local operating conditions. From regulatory compliance to aseptic line performance, he ensures each project is not only technically sound but operationally proven in the Indonesian market.',
    quote: false,
  },
  {
    name: 'Yueping Fang',
    photo: '/assets/YuepingFang.png',
    role: 'Legal & Risk Advisor',
    location: 'China',
    summary:
      'A licensed attorney with 5+ years at Sichuan Sigao Law Firm, specializing in commercial contract law, international trade risk management, and corporate legal compliance.',
    tags: ['Trade Risk & Compliance',  'Cross-Border Legal','Dispute Resolution','Contract Drafting' ],
    profile: [
      'A licensed attorney with over 5 years of professional experience at Sichuan Sigao Law Firm. Yueping specializes in commercial contract law, international trade risk management, and corporate legal compliance. She ensures every agreement we handle is legally bulletproof.',
    ],
    expertise: [
      { title: 'Commercial Contract Drafting', text: 'Expert in international sales contracts, OEM agreements, and cross-border terms.' },
      { title: 'Risk & Compliance', text: 'Assessing legal risks in global equipment sourcing and protecting our clients from commercial fraud.' },
      { title: 'Dispute Resolution', text: 'Specialized in commercial litigation and dispute mediation for international trade entities.' },
    ],
    highlights: [],
    closingTitle: 'Role at TrustBridge',
    closing:
      'Yueping safeguards every agreement we handle. From international sales contracts to OEM terms, she reviews the legal details that protect our clients from commercial risk, ensuring each cross-border transaction is legally bulletproof.',
    quote: false,
  },
]

const stats = [
  { value: '27+', label: 'Years of Experience' },
  { value: 'China-Global', label: 'Sourcing Network' },
  { value: '360°', label: 'Project Support' },
  { value: '3 Regions', label: 'Middle East • Europe • Asia' },
]

const active = ref(null)

function openProfile(i) {
  active.value = i
}

function closeProfile() {
  active.value = null
}

function step(dir) {
  if (active.value === null) return
  active.value = (active.value + dir + members.length) % members.length
}

function onKeydown(e) {
  if (active.value === null) return
  if (e.key === 'Escape') closeProfile()
  else if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}

watch(active, (val) => {
  document.body.style.overflow = val === null ? '' : 'hidden'
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <main id="our-team">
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
        <h1 v-reveal>Our Team</h1>
        <p v-reveal>Your dedicated experts from first inquiry to final plant commissioning.</p>
      </div>
    </section>

    <section class="intro">
      <div class="container intro-row">
        <div class="intro-text" v-reveal>
          <h2>Meet the TrustBridge Team</h2>
          <div class="intro-p">Global Expertise. Trusted Connections. Reliable Solutions.</div>
          <p>
            From supplier evaluation and technical coordination to factory acceptance testing and project delivery support, we help clients navigate every stage of their equipment procurement journey.          </p>
          <p>
            <strong  class="highlight">
              We don't just connect buyers with suppliers. We connect the right expertise, the right manufacturers, and the right solutions.
            </strong>
          </p>
        </div>
        <ul class="stats">
          <li v-for="s in stats" :key="s.label" v-reveal>
            <strong>{{ s.value }}</strong>
            <span>{{ s.label }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="team">
      <div class="container">
        <div class="team-grid">
          <article
            v-for="(m, i) in members"
            :key="m.name"
            class="member-card"
            v-reveal
            role="button"
            tabindex="0"
            :aria-label="'View full profile of ' + m.name"
            @click="openProfile(i)"
            @keydown.enter.prevent="openProfile(i)"
            @keydown.space.prevent="openProfile(i)"
          >
            <div class="member-photo">
              <img
                :src="m.photo"
                :alt="m.name"
                loading="lazy"
                :style="m.pos ? { objectPosition: m.pos } : null"
              />
            </div>
            <div class="member-info">
              <div class="member-top">
                <h3>{{ m.name }}</h3>
                <span class="loc">
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
                    />
                  </svg>
                  {{ m.location }}
                </span>
              </div>
              <p class="role">{{ m.role }}</p>
              <div class="rule" aria-hidden="true"></div>
              <p class="summary">{{ m.summary }}</p>
              <ul class="tags">
                <li v-for="t in m.tags" :key="t">{{ t }}</li>
              </ul>
              <span class="more">
                View full profile
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="currentColor" d="M13 5l7 7-7 7-1.4-1.4L16.2 13H4v-2h12.2l-4.6-4.6L13 5z" />
                </svg>
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>

    <CtaBand />

    <Teleport to="body">
      <Transition name="modal">
        <div v-if="active !== null" class="modal-backdrop" @click.self="closeProfile">
          <div
            class="modal"
            role="dialog"
            aria-modal="true"
            :aria-label="members[active].name + ' — full profile'"
          >
            <header class="modal-head">
              <img class="modal-avatar" :src="members[active].photo" :alt="members[active].name" />
              <div class="modal-title">
                <h3>{{ members[active].name }}</h3>
                <p>{{ members[active].role }}</p>
                <span class="loc">
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path
                      fill="currentColor"
                      d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
                    />
                  </svg>
                  {{ members[active].location }}
                </span>
              </div>
              <button class="modal-close" aria-label="Close profile" @click="closeProfile">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 5.7 18.3 4.3 16.9 10.6 10.6 4.3 4.3l1.4-1.4 6.3 6.3 6.3-6.3 1.4 1.4z"
                  />
                </svg>
              </button>
            </header>

            <div class="modal-body" :key="active">
              <section>
                <h4>Profile</h4>
                <p v-for="(p, pi) in members[active].profile" :key="pi">{{ p }}</p>
              </section>

              <section>
                <h4>Core Areas of Expertise</h4>
                <ul class="detail-list">
                  <li v-for="e in members[active].expertise" :key="e.title">
                    <strong>{{ e.title }} :</strong>
                    <span>{{ e.text }}</span>
                  </li>
                </ul>
              </section>

              <section v-if="members[active].highlights.length">
                <h4>Key Career Highlights</h4>
                <ul class="detail-list">
                  <li v-for="h in members[active].highlights" :key="h.title">
                    <strong>{{ h.title }}:</strong>
                    <span>{{ h.text }}</span>
                  </li>
                </ul>
              </section>

              <section>
                <h4>{{ members[active].closingTitle }}</h4>
                <blockquote v-if="members[active].quote">{{ members[active].closing }}</blockquote>
                <p v-else>{{ members[active].closing }}</p>
              </section>
            </div>

            <footer class="modal-foot">
              <button class="nav-btn" @click="step(-1)">
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="currentColor" d="M11 19l-7-7 7-7 1.4 1.4L7.8 11H20v2H7.8l4.6 4.6L11 19z" />
                </svg>
                Previous
              </button>
              <span class="counter">{{ active + 1 }} / {{ members.length }}</span>
              <button class="nav-btn" @click="step(1)">
                Next
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="currentColor" d="M13 5l7 7-7 7-1.4-1.4L16.2 13H4v-2h12.2l-4.6-4.6L13 5z" />
                </svg>
              </button>
            </footer>
          </div>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>

<style scoped>
.highlight{
  color: var(--dark);
  font-weight: 600;
}
.intro-p{
  margin-bottom: 20px;
  font-size: 22px;
  line-height: 1.8;
  color:var(--blue);
  padding: 5px;
}

.hero {
  position: relative;
  overflow: hidden;
  min-height: 340px;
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
  background: linear-gradient(120deg, rgba(32, 32, 43, 0.85), rgba(27, 124, 184, 0.55));
}

.hero-inner {
  position: relative;
  width: 100%;
  width: 1400px;
  margin: 0 auto;
  text-align: center;
}

.hero-inner h1 {
  font-size: clamp(2rem, 3.8vw, 3.0519rem);
  line-height: 1.2;
  font-weight: 600;
  font-family: 'Roboto';
  color: var(--white);
}

.hero-inner p {
  margin-top: 14px;
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--paper);
}

.intro {
  background: var(--paper);
  padding: 60px 0;
}

.intro-row {
  display: flex;
  align-items: center;
  gap: 60px;
}

.intro-text {
  flex: 1 1 55%;
  min-width: 0;
}

.intro-text h2 {
  font-size: 39.06px;
  margin-bottom: 16px;
}

.intro-text p {
  font-size: 22px;
  line-height: 1.8;
  color: #555555;
  padding: 5px;
}

.stats {
  flex: 1 1 45%;
  min-width: 0;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.stats li {
  background: var(--white);
  border-top: 3px solid var(--blue);
  padding: 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.stats strong {
  font-family: 'Roboto';
  font-size: 28px;
  font-weight: 600;
  color: var(--blue-deep);
  line-height: 1.1;
}

.stats span {
  font-size: 14px;
  line-height: 1.5;
  font-weight: 600;
  color:  #555555;
}

.team {
  background: var(--white);
  padding: 70px 0 90px;
}

.container {
  width: 1100px;
  max-width: 100%;
  margin: 0 auto;
  padding-left: 30px;
  padding-right: 30px;
}

/* 桌面端整体缩约 10%：1100px → 990px，字号/间距/图片等比缩小 */
@media (min-width: 1101px) {
  .container {
    zoom: 0.9;
  }
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
}

.member-card {
  display: flex;
  flex-direction: column;
  background: var(--paper);
  border: 1px solid var(--line);
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
}

.member-card:hover,
.member-card:focus-visible {
  transform: translateY(-6px);
  border-color: var(--blue);
  /* box-shadow: 0 22px 44px rgba(32, 32, 43, 0.16); */
  box-shadow: 0 22px 44px  #F7F9FC;
  outline: none;
}

.member-photo {
  flex: 0 0 auto;
  width: 100%;
  aspect-ratio: 4 / 5;
  min-height: 200px;
  min-width: 0;
  overflow: hidden;
  background: var(--dark);
}

.member-photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
  transform: scale(1.02);
  transition: transform 0.45s ease;
}

.member-card:hover .member-photo img,
.member-card:focus-visible .member-photo img {
  transform: scale(1.07);
}

.member-info {
  flex: 1 1 auto;
  min-width: 0;
  padding: 28px 24px;
  display: flex;
  flex-direction: column;
}

.member-top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}

.member-info h3 {
  font-size: 28px;
  font-weight: 700;
  font-family: Roboto;
  line-height: 1.15;
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: #1A2B4C;
}

.loc {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 16px;
  font-weight: 500;
  color: var(--blue-deep);
  white-space: nowrap;
}

.role {
  margin-top: 4px;
  font-size: 20px;
  font-weight: 700;
  color:  var(--blue-deep);
}

.rule {
  height: 1px;
  background: var(--line);
  margin: 16px 0;
}

.summary {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  font-weight:500;
  color: var(--text);
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
  /* 每个标签独占一行 */
  flex-direction: column;
  align-items: flex-start;
}

.tags li {
  font-size: 16px;
  font-weight: 500;
  color: var(--blue-deep);
  background: var(--sky);
  padding: 4px 10px;
  border-radius: 6px;
}

.more {
  margin-top: auto;
  padding-top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 15px;
  font-weight: 500;
  color: var(--dark);
}

.more svg {
  transition: transform 0.3s ease;
}

.member-card:hover .more svg {
  transform: translateX(5px);
}

/* Modal */
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(8, 8, 8, 0.66);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30px;
}

.modal {
  width: 100%;
  max-width: 820px;
  max-height: 88vh;
  display: flex;
  flex-direction: column;
  background: var(--white);
  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.4);
}

.modal-head {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px 30px;
  background: var(--dark);
}

.modal-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center top;
  border: 2px solid var(--blue);
  flex: 0 0 auto;
}

.modal-title {
  min-width: 0;
}

.modal-title h3 {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.01em;
  white-space: nowrap;
  color: var(--white);
}

.modal-title p {
  font-size: 15px;
  font-weight: 500;
  color: var(--blue);
}

.modal-title .loc {
  margin-top: 2px;
  color: var(--sky);
}

.modal-close {
  margin-left: auto;
  flex: 0 0 auto;
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: var(--paper);
  cursor: pointer;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.modal-close:hover {
  background: var(--blue);
  border-color: var(--blue);
}

.modal-body {
  overflow-y: auto;
  padding: 30px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.modal-body::-webkit-scrollbar {
  width: 8px;
}

.modal-body::-webkit-scrollbar-track {
  background: var(--paper);
}

.modal-body::-webkit-scrollbar-thumb {
  background: var(--blue);
}

.modal-body::-webkit-scrollbar-thumb:hover {
  background: var(--dark);
}

.modal-body h4 {
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #1A2B4C;
  margin-bottom: 10px;
}

.modal-body p {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--text);
  margin-bottom: 10px;
}

.modal-body p:last-child {
  margin-bottom: 0;
}

@media (max-width: 768px) {
  /* 弹窗 Teleport 到 body，不继承 #app 的移动端字号刻度，需在此同步 */
  .modal-body p {
    font-size: 1.0625rem;
    line-height: 1.7;
  }
}

.detail-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-list li {
  position: relative;
  padding-left: 20px;
  font-size: 22px;
  line-height: 1.8;
}

.detail-list li::before {
  content: '';
  position: absolute;
  left: 0;
  /* 行高的一半减去方框的一半，使方框与首行文字垂直居中 */
  top: calc(0.9em - 4px);
  width: 8px;
  height: 8px;
  background: var(--blue);
}

.detail-list strong {
  color: var(--dark);
  font-weight: 600;
  margin-right: 6px;
}

.detail-list span {
  color: var(--text);
}

blockquote {
  border-left: 3px solid var(--blue);
  background: var(--sky);
  padding: 18px 22px;
  font-size: 22px;
  line-height: 1.8;
  color: var(--dark);
  font-style: italic;
}

.modal-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 30px;
  border-top: 1px solid var(--line);
  background: var(--paper);
}

.nav-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 500;
  color: var(--dark);
  background: none;
  border: none;
  padding: 8px 10px;
  cursor: pointer;
  transition: color 0.3s ease;
}

.nav-btn:hover {
  color: var(--blue);
}

.nav-btn:focus-visible,
.modal-close:focus-visible {
  outline: 2px solid var(--blue);
  outline-offset: 2px;
}

.counter {
  font-size: 14px;
  font-weight: 500;
  color: var(--text);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-active .modal,
.modal-leave-active .modal {
  transition: transform 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal,
.modal-leave-to .modal {
  transform: translateY(24px) scale(0.97);
}

@media (max-width: 1024px) {
  .intro-text h2 {
    font-size: 31.25px;
    font-family: 'Roboto';
    font-weight: bold;
    color: #1A2B4C;
  }
  .intro-row {
    flex-direction: column;
    align-items: stretch;
    gap: 36px;
  }
  .team-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  /* 图文环绕：人像左浮动，姓名/职务/摘要绕排其右侧，越过人像底部后恢复通栏 */
  .member-card {
    display: flow-root;
    padding: 16px;
  }
  .member-photo {
    float: left;
    /* 38% 相对卡片外框；百分比按内容盒解析，需补回左右 padding */
    width: calc(38% + 12px);
    aspect-ratio: 4 / 5;
    min-height: 0;
    margin: 0 14px 6px 0;
  }
  /* info 拆盒：子元素直接参与卡片文档流，文本才能绕排浮动人像 */
  .member-info {
    display: contents;
  }
  .member-top {
    gap: 4px;
    text-align: left;
  }
  .member-info h3 {
    font-size: 28px;
    white-space: normal;
  }
  .member-info .loc {
    white-space: normal;
    font-size: 14px;
  }
  /* 全局 #app p 字号权重更高，需提权才能压缩职务行高，给摘要留出绕排空间 */
  #app .member-info .role {
    font-size: 16px;
    text-align: left;
  }
  .rule {
    display: none;
  }
  .summary {
    padding: 0;
    margin-top: 8px;
    color: #333333;
    line-height: 1.7;
    text-align: left;
  }
  .tags {
    padding: 0;
    margin-top: 14px;
  }
  /* 自适应宽度胶囊：浅蓝灰底 + 全圆角 */
  .tags li {
    background: #e8eef4;
    border-radius: 999px;
    padding: 5px 14px;
    max-width: 100%;
    line-height: 1.45;
  }
  .more {
    display: flex;
    width: fit-content;
    clear: both;
    margin-top: 0;
    padding: 16px 0 0;
  }
}

@media (max-width: 640px) {
  .hero {
    min-height: 280px;
  }
  .hero-inner p {
    font-size: 22px;
  }
  .team-grid {
    grid-template-columns: 1fr;
  }
  .stats {
    grid-template-columns: 1fr 1fr;
    gap: 14px;
  }
  .stats strong {
    font-size: 28px;
  }
  .modal-backdrop {
    padding: 14px;
  }
  .modal-head {
    padding: 18px 20px;
    gap: 14px;
  }
  .modal-avatar {
    width: 56px;
    height: 56px;
  }
  .modal-title h3 {
    font-size: 20px;
  }
  .modal-body {
    padding: 22px 20px;
  }
  .modal-foot {
    padding: 12px 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .member-card,
  .member-photo img,
  .more svg {
    transition: none;
  }
  .member-card:hover,
  .member-card:focus-visible {
    transform: none;
  }
}

@media (max-width: 768px) {
  /* 必须放在基础规则之后，同权重才能覆盖桌面字号 */
  .detail-list li {
    font-size: 1.0625rem;
    line-height: 1.7;
  }

  blockquote {
    font-size: 1.0625rem;
    line-height: 1.7;
    padding: 14px 18px;
  }

  /* 4:5 人像较矮，头部需更紧凑才能给摘要留出绕排区 */
  .member-top {
    gap: 2px;
  }

  #app .member-info .role {
    font-size: 15px;
    line-height: 1.45;
    margin-top: 2px;
  }

  .member-info .loc {
    font-size: 13px;
    line-height: 1.35;
    gap: 3px;
  }

  .member-info .loc svg {
    width: 12px;
    height: 12px;
  }

  /* 标签字号/行高收一档，独占一行的胶囊更紧凑 */
  #app .tags li {
    font-size: 14px;
    line-height: 1.45;
  }

  .summary {
    margin-top: 6px;
  }
}
</style>