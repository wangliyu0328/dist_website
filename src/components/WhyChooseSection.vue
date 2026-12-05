<script setup>
const points = [
  'Scope: Upgrading an existing beverage packaging facility with advanced automated labeling, coding, and palletizing systems.',
  'Our Role: On-site technical troubleshooting, equipment selection, and vendor management.',
  "Highlight: Successfully integrated new automated equipment into the client's legacy system without halting daily production. Improved overall packaging.",
]
</script>

<template>
  <section class="why-choose">
    <div class="container why-layout">
      <div class="why-intro" v-reveal>
        <h2> Packaging Line Upgrade & Automation (Middle East)</h2>
        <p class="lead">With TrustBridge, compliance is not a barrier—it's your competitive edge.</p>
        <div>
          <a class="contact-btn" href="https://www.trustbridgeequipment.com/contact-us/">Contact</a>
        </div>
      </div>
      <ul class="why-points" v-reveal>
        <li v-for="point in points" :key="point">
          <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M2 8H14.5M14.5 8L8.5 2M14.5 8L8.5 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>{{ point }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.why-choose {
  --accent: #ff4d00;
  --accent-deep: #ff4d00;
  background: #f4f6fa;
  padding: 100px 0;
}

.why-layout {
  display: flex;
  align-items: center;
  gap: 80px;
}

.why-intro {
  width: 42%;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.why-intro h2 {
  font-family: var(--font-body);
  font-size: 40px;
  font-weight: 600;
  line-height: 1.2;
  color: var(--dark);
}

.lead {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--text);
  max-width: 340px;
}

.contact-btn {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--white);
  background: var(--accent);
  padding: 13px 30px;
  border-radius: 4px;
  transition: background-color 0.3s ease, transform 0.3s ease;
}

.contact-btn:hover {
  background: var(--accent-deep);
  transform: translateY(-2px);
}

.why-points {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.why-points li {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 24px 0;
  font-size: 22px;
  line-height: 1.8;
  color: var(--dark);
}

.why-points li + li {
  border-top: 1px solid var(--line);
}

.why-points li:first-child {
  padding-top: 0;
}

.why-points li:last-child {
  padding-bottom: 0;
}

.arrow {
  flex: none;
  width: 22px;
  height: 22px;
  color: var(--accent);
  margin-top: 5px;
  transition: transform 0.3s ease;
}

.why-points li:hover .arrow {
  transform: translateX(5px);
}

@media (max-width: 1024px) {
  .why-layout {
    flex-direction: column;
    align-items: flex-start;
    gap: 50px;
  }
  .why-intro {
    width: 100%;
  }
  .why-intro h2 {
    font-size: 33px;
  }
  .lead {
    max-width: none;
  }
}

@media (max-width: 767px) {
  .why-choose {
    padding: 60px 0;
  }
  .why-intro h2 {
    font-size: 28px;
  }
  .why-points li {
    font-size: 22px;
    padding: 20px 0;
  }
}
</style>