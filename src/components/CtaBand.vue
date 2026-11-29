<script setup>
</script>

<template>
  <section class="cta">
    <div class="container">
      <h2 v-reveal>
        Practical solutions... <span class="gap"></span>Then enter the world of TrustBridge
      </h2>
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
  color: var(--white);
  font-size: 28px;
  line-height: 1.5;
}

.gap {
  display: inline-block;
  width: 2em;
}

@media (max-width: 767px) {
  .cta {
    min-height: 220px;
  }
  h2 {
    font-size: 24px;
  }
  .gap {
    display: block;
    width: 0;
    height: 0;
  }
}
</style>