<script setup>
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
</script>

<template>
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
</template>

<style scoped>
.services {
  position: relative;
  background: var(--ink);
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

h2 {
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
  font-size: 19px;
  color: var(--dark);
  margin-bottom: 10px;
}

.service-card p {
  font-size: 20px;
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

@media (max-width: 1200px) {
  .services-layout {
    flex-direction: column;
  }
  .service-card {
    padding: 30px;
  }
  .services-photo {
    min-height: 300px;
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
</style>