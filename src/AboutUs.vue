<script setup>
const services = [
  {
    title: 'Consultancy',
    icon: '/assets/mentoring_16904628.png',
    tone: 'paper',
    text: 'confidential impartial advice and expertise bringing a wealth of knowledge and over forty years experience',
  },
  {
    title: 'Project Management',
    icon: '/assets/project-management_3286685.png',
    tone: 'sky',
    text: 'We can offer a full design and specification service in order to draw up detailed specifications for suppliers to bid against.',
  },
  {
    title: 'Acquisitions & Disposals',
    icon: '/assets/agreement_9167124.png',
    tone: 'sky',
    text: 'Confidential advice on company acquisitions, independently evaluating opportunities for both our clients and their acquisition targets.',
  },
  {
    title: 'Equipment',
    icon: '/assets/machine_2719036.png',
    tone: 'paper',
    text: 'Our specialist knowledge allows us to offer clients the very best process plant available around the world at competitive prices.',
  },
]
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
        <h1 v-reveal>About Us</h1>
      </div>
    </section>

    <section class="welcome">
      <div class="inner welcome-row">
        <div class="welcome-text" v-reveal>
          <h2>Welcome To Trustbridge Equipment</h2>
          <div class="t-dark">
            <p>Charles Wait our director, has wealth of technical knowledge as well as hands on experience in the Dairy, Food and Beverage processing.</p>
            <p>Initially starting in 1982, Charles has had over 40 years involvement in building a wide variety of Dairy processing and packaging operations here in the UK and around the world.</p>
          </div>
          <div class="t-gray">
            <p>Our independent knowledge, expertise and experience particularly Dairy Processing and Packaging</p>
            <p>Supplying Project Management, Consultancy and new and used Machinery worldwide from our base in the Northwest of England our projects have seen us working in over 27 countries including Japan, India, USA, Spain, Germany, Denmark, Australia, South Africa in fact over 27 different countries over the years.</p>
            <p>We work with processors and machinery manufacturers to innovate and improve their offerings to the market through out our extensive network of contacts providing an unrivalled source of cost-effective modern processing solutions allowing our customers to maximise their budgets.</p>
          </div>
          <div class="t-dark">
            <p>We are the sole distributor for the UK and Ireland of Plevnik Milk, Yoghurt and cheese processing equipment.</p>
          </div>
        </div>
        <div class="welcome-photo" role="img" aria-label="Dairy processing equipment"></div>
        <div class="welcome-stack">
          <div class="stack-factory" role="img" aria-label="Processing plant interior"></div>
          <div class="stack-charles" role="img" aria-label="Charles Wait, company director"></div>
        </div>
      </div>
    </section>

    <section class="services">
      <div class="inner services-row">
        <div class="services-intro" v-reveal>
          <div class="icon-box">
            <h2>Trustbridge Equipment Services</h2>
            <p class="desc">Our Independent knowledge, expertise and experience particularly in Aseptic Processing and Packaging is unrivalled outside of multinational machinery suppliers who have a vested interest in providing their corporate solution rather than having the freedom to be totally objective in the selection of processing and packaging systems.</p>
          </div>
          <div>
            <a class="ab-btn" href="https://www.trustbridgeequipment.com/contact-us/">Contact Us</a>
          </div>
        </div>
        <div class="services-cards">
          <div class="card-row">
            <article v-for="s in services.slice(0, 2)" :key="s.title" class="card" :class="s.tone" v-reveal>
              <div class="card-body">
                <img :src="s.icon" :alt="s.title" width="60" height="60" />
                <h3>{{ s.title }}</h3>
                <p>{{ s.text }}</p>
              </div>
            </article>
          </div>
          <div class="card-row reverse">
            <article v-for="s in services.slice(2)" :key="s.title" class="card" :class="s.tone" v-reveal>
              <div class="card-body">
                <img :src="s.icon" :alt="s.title" width="60" height="60" />
                <h3>{{ s.title }}</h3>
                <p>{{ s.text }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="plevnik">
      <div class="inner">
        <div class="plevnik-box" v-reveal>
          <h3>We are pleased to be working with <img class="plevnik-logo" src="/assets/plevnik-logo.png" alt="Plevnik" /> as their official distributor in the UK for Milk, Cheese and Yoghurt processing Equipment.</h3>
          <div class="team-photo" role="img" aria-label="The Plevnik team"></div>
          <p>Meet the team at Plevnik, a family business from Slovenija. Since 1992 they have been creating innovative, high-quality equipment to add value to milk. Our shared mission is to support the development of successful dairy processing businesses.</p>
          <div>
            <a
              class="ab-btn ab-btn-block"
              href="https://www.cmntechnologyltd.co.uk/wp-content/uploads/2025/10/PH-SKH-H_Pasteurizers-Cheese-kettles-with-heating-cooling-unit_brochure_EN_27-03-2023_125dpi.pdf"
              target="_blank"
              rel="noopener"
            >View Brochure</a>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.inner {
  max-width: 1400px;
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
  max-width: 1400px;
  margin: 0 auto;
  text-align: center;
}

h1 {
  font-size: clamp(1.5rem, 3.4vw, 3.0519rem);
  line-height: 1.2;
  font-weight: 400;
  color: var(--blue);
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
  color: #1A2B4C;
  margin: 0;
}

.t-dark p {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--dark);
  margin: 0 0 14.4px;
}

.t-gray p {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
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
  background: var(--dark);
  padding: 0 30px;
}

.services::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('/assets/up-image-section-05.jpg') center / cover no-repeat;
  mix-blend-mode: overlay;
  pointer-events: none;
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
  background: var(--dark);
  padding: 60px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
}

.icon-box {
  margin-bottom: 15px;
}

.services-intro h2 {
  font-size: 48.83px;
  line-height: 1.2;
  font-weight: 400;
  color: var(--blue);
  margin: 8px 0 16px;
}

.services-intro .desc {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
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
  color: #1A2B4C;
  margin: 8px 0 10px;
}

.card p {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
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
  color: #1A2B4C;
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
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--text);
  margin: 0 0 14.4px;
}

.ab-btn-block {
  display: block;
  width: 100%;
  text-align: center;
  color: var(--white);
}

@media (max-width: 1400px) {
  .card-body {
    padding: 30px;
    width: 47%;
    max-width: 47%;
  }
}

@media (max-width: 1024px) {
  .inner {
    max-width: 1024px;
  }
  .welcome-text h2,
  .services-intro h2 {
    font-size: 39.06px;
  }
  .plevnik-box h3 {
    font-size: 31.25px;
  }
  .card h3 {
    font-size: 24px;
  }
  .welcome-text,
  .services-intro,
  .plevnik-box {
    padding: 40px;
  }
  .services-row {
    flex-wrap: wrap;
  }
  .services-intro {
    width: 100%;
  }
}

@media (max-width: 880px) {
  .welcome-row {
    flex-wrap: wrap;
  }
}

@media (max-width: 767px) {
  .welcome-text h2,
  .services-intro h2 {
    font-size: 24px;
  }
  .plevnik-box h3 {
    font-size: 22px;
  }
  .card h3 {
    font-size: 22px;
  }
  .t-dark p,
  .services-intro .desc,
  .plevnik-box p {
    font-size: 17px;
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