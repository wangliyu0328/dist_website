<script setup>
</script>

<template>
  <section class="cta">
    <div class="cta-glow" aria-hidden="true"></div>
    <div class="container cta-inner" v-reveal>
      <div class="cta-copy">
        <h2>Ready to optimize your next project?</h2>
      </div>
      <a class="cta-btn" href="https://www.trustbridgeequipment.com/contact-us/">
        Contact Us
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </a>
    </div>
  </section>
</template>

<style scoped>
.cta {
  position: relative;
  overflow: hidden;
  background: linear-gradient(120deg, #0a2540 0%, #10365e 55%, #1b7cb8 130%);
  padding: 80px 0;
}

.cta-glow {
  position: absolute;
  top: -160px;
  right: -120px;
  width: 520px;
  height: 520px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(41, 152, 219, 0.35), transparent 65%);
  pointer-events: none;
}

.cta-inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
}

.cta-copy h2 {
  font-size: 38px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--white);
  margin-bottom: 0;
}

.cta-btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--white);
  background: var(--blue);
  padding: 18px 42px;
  border-radius: 4px;
  box-shadow: 0 12px 30px rgba(255, 77, 0, 0.35);
  transition: background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}

.cta-btn svg {
  width: 22px;
  height: 22px;
  transition: transform 0.3s ease;
}

.cta-btn:hover {
  background: var(--dark);
  color: var(--paper);
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(255, 77, 0, 0.45);
}

.cta-btn:hover svg {
  transform: translateX(5px);
}

@media (max-width: 1024px) {
  .cta-inner {
    flex-direction: column;
    align-items: flex-start;
    gap: 30px;
  }
  .cta-copy h2 {
    font-size: 30px;
  }
}

@media (max-width: 767px) {
  .cta {
    padding: 56px 0;
  }
  .cta-copy h2 {
    font-size: 26px;
  }
  .cta-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>