<script setup>
</script>

<template>
  <section class="plan">
    <div class="container plan-layout">
      <div class="plan-card" v-reveal>
        <h2>Ready to Optimize Your Next Project?...</h2>
        <p>
          TrustBridge Team combines decades of hands-on experience in the dairy and beverage industry with a vetted network of top-tier Chinese manufacturers. 
          Let us help you secure the right equipment and minimize investment risks.
        </p>
        <div>
          <a class="btn" href="https://www.cmntechnologyltd.co.uk/contact-us/">Contact Us</a>
        </div>
      </div>
      <div class="plan-photo" v-reveal>
        
      </div>
    </div>
  </section>
</template>

<style scoped>
.plan {
  background: var(--white);
  padding: 90px 0;
}

.plan-layout {
  display: flex;
  gap: 60px;
  align-items: stretch;
}

.plan-card {
  flex: 1;
  background: var(--sky);
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 25px;
}

h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  margin-bottom: 16px;
  color: var(--dark);
}

p {
  font-size: 20px;
  line-height: 1.8;
  padding: 5px;
  color: var(--dark);
}

.plan-photo {
  flex: 1;
  min-height: 400px;
  background: url('/assets/lee-photo.png') center / cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.plan-photo img {
  height: 360px;
  width: auto;
  max-width: 100%;
  object-fit: cover;
  box-shadow: 0 10px 30px rgba(8, 8, 8, 0.35);
}

@media (max-width: 1024px) {
  .plan-layout {
    flex-direction: column-reverse;
  }
  .plan-card {
    padding: 30px;
  }
}

@media (max-width: 767px) {
  .plan {
    padding: 50px 0;
  }
  p {
    font-size: 20px;
  }
  .plan-photo {
    min-height: 300px;
  }
  .plan-photo img {
    height: 260px;
  }
}
</style>