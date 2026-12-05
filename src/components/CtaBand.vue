<script setup>
</script>

<template>
  <section class="cta">
    <div class="container">
      <h2 v-reveal>
        <!-- Practical solutions... <span class="gap"></span>Then enter the world of TrustBridge -->
        Ready to optimize your next project?
      </h2>
      <div>
        <a class="btn" href="https://www.trustbridgeequipment.com/contact-us/">Contact Us</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta {
  background: var(--dark);
  min-height: 300px;
  display: flex;
  align-items: center;
  padding: 60px 0;
}

h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  margin-bottom: 16px;
  line-height: 1.5;
  color: var(--white);
}

.gap {
  display: inline-block;
  width: 2em;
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

@media (max-width: 767px) {
  .cta {
    min-height: 220px;
  }
  .gap {
    display: block;
    width: 0;
    height: 0;
  }

}
</style>