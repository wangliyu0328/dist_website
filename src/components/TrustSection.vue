<script setup>
const reasons = [
  'Food & Beverage Process Expertise.',
  'China Supply Chain Access.',
  'Supplier & Interface Coordination.',
  'Transparent, Auditable Communication.',
  'End-to-End Procurement Support.'
]
</script>

<template>
  <section class="trust">
    <div class="container trust-layout">
      <div class="trust-photo" v-reveal role="img" aria-label="Milk processing equipment"></div>
      <div class="trust-content" v-reveal>
        <h2>Reasons to trust us...</h2>
        <p class="lead">
          With practical experience in international trade and dairy processing projects in the Middle East, 
          we understand the importance of technical expertise, transparent communication, and reliable project coordination.
          Our mission is to make sourcing from China more efficient, transparent, and dependable.
        </p>
        <ul class="reasons">
          <li v-for="reason in reasons" :key="reason">
            <svg class="check" viewBox="0 0 512 512" aria-hidden="true">
              <path
                d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628.001z"
              />
            </svg>
            <span>{{ reason }}</span>
          </li>
        </ul>
        <div>
          <a class="btn" href="https://www.cmntechnologyltd.co.uk/contact-us/">Contact Us</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trust {
  position: relative;
  background: var(--ink);
  padding: 100px 0;
}

.trust::before {
  content: '';
  position: absolute;
  inset: 0;
  background: url('/assets/up-image-section-05.jpg') center / cover no-repeat;
  opacity: 0.18;
  mix-blend-mode: color-dodge;
  pointer-events: none;
}

.trust-layout {
  position: relative;
  display: flex;
  gap: 60px;
  align-items: stretch;
}

.trust-photo {
  width: 45%;
  border-radius: 15px;
  background: url('/assets/factory.png') center / cover no-repeat;
  min-height: 400px;
}

.trust-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  margin-bottom: 16px;
  color: var(--white);
}

.lead {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--white);
}

.lead strong {
  font-weight: 700;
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
  line-height: 1.8;
  color: var(--white);
}

.check {
  flex: none;
  width: 24px;
  height: 24px;
  fill: var(--blue);
  margin-top: 3px;
}

@media (max-width: 1024px) {
  .trust-layout {
    flex-direction: column-reverse;
  }
  .trust-photo {
    width: 100%;
    min-height: 300px;
  }
}

@media (max-width: 767px) {
  .trust {
    padding: 50px 0;
  }
  .lead {
    font-size: 22px;
  }
}
</style>