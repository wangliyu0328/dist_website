<script setup>
</script>

<template>
  <section class="plan">
    <div class="container plan-layout">
      <div class="plan-card" v-reveal>
        <h2>Build a plan that will grow with you...</h2>
        <p>
          TrustBridge is an independent sourcing and project oversight partner, 
          combining decades of hands-on experience in food and beverage processing with a vetted network of equipment manufacturers, 
          engineers and food technologists worldwide.
        </p>
        <div>
          <a class="btn" href="https://www.cmntechnologyltd.co.uk/contact-us/">Contact Us</a>
        </div>
      </div>
      <div class="plan-photo" v-reveal>
        <img src="/assets/charles-683x1024.jpg" alt="Charles Wait, director and founder of CMN" />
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
  font-size: 33px;
  color: var(--dark);
}

p {
  font-size: 20px;
  line-height: 1.6;
  color: var(--dark);
}

.plan-photo {
  flex: 1;
  min-height: 400px;
  background: url('/assets/13239.jpg') center / cover no-repeat;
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
  h2 {
    font-size: 28px;
  }
  p {
    font-size: 18px;
  }
  .plan-photo {
    min-height: 300px;
  }
  .plan-photo img {
    height: 260px;
  }
}
</style>