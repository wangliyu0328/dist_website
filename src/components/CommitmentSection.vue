<script setup>
const commitments = [
  {
    title: 'Rigorous Factory Audits',
    icon: '/assets/project-management_3286685.png',
    text: 'We verify manufacturing capability, quality systems, and workshop conditions on the ground before you commit.',
  },
  {
    title: 'Legal Compliance Checks',
    icon: '/assets/agreement_9167124.png',
    text: 'We review supplier credentials, certifications, and contract terms so every deal stands on solid legal footing.',
  },
  {
    title: 'On-Site Factory Acceptance Tests',
    icon: '/assets/machine_2719036.png',
    text: 'We witness FAT at the factory floor, confirming equipment performance against your specifications before shipment.',
  },
]
</script>

<template>
  <section class="commitment" id="commitment">
    <div class="container">
      <div class="commitment-head" v-reveal>
        <span class="badge">100% Free</span>
        <h2>Our Commitment: 100% Free Value-Added Services</h2>
        <p class="lead">
          We provide free rigorous factory audits, legal compliance checks, and on-site
          Factory Acceptance Tests (FAT) to minimize your investment risk.
        </p>
      </div>
      <div class="commitment-grid">
        <article
          v-for="item in commitments"
          :key="item.title"
          class="commitment-card"
          v-reveal
        >
          <img :src="item.icon" :alt="item.title" width="60" height="60" />
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
          <span class="included">
            <svg class="check" viewBox="0 0 512 512" aria-hidden="true">
              <path
                d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
              />
            </svg>
            Included at no cost
          </span>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.commitment {
  background: var(--paper);
  padding: 90px 0;
}

.commitment-head {
  max-width: 1000px;
  margin: 0 auto 50px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
}

.badge {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--white);
  background: var(--blue);
  padding: 6px 18px;
  border-radius: 30px;
}

h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  color: var(--dark);
}

.lead {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--dark);
}

.commitment-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.commitment-card {
  background: var(--white);
  border-top: 4px solid var(--blue);
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: 0 6px 24px rgba(8, 8, 8, 0.06);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.commitment-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 14px 34px rgba(41, 152, 219, 0.18);
}

.commitment-card img {
  width: 60px;
  height: 60px;
  margin-bottom: 8px;
}

.commitment-card h3 {
  font-family: var(--font-body);
  font-size: 24px;
  font-weight: 700;
  color: var(--dark);
}

.commitment-card p {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--text);
  flex: 1;
}

.included {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 700;
  color: var(--blue-deep);
}

.check {
  flex: none;
  width: 20px;
  height: 20px;
  fill: var(--blue);
}

@media (max-width: 1024px) {
  .commitment-grid {
    grid-template-columns: 1fr;
  }
  .commitment-card {
    padding: 30px;
  }
}

@media (max-width: 767px) {
  .commitment {
    padding: 50px 0;
  }
  h2 {
    font-size: 30px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .commitment-card {
    transition: none;
  }
  .commitment-card:hover {
    transform: none;
  }
}
</style>