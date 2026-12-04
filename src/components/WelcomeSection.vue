<script setup>
</script>

<template>
  <section class="welcome">
    <div class="container welcome-layout">
      <div class="welcome-intro" v-reveal>
        <h2>Welcome to TrustBridge</h2>
        <div>
          <a class="btn" href="https://www.cmntechnologyltd.co.uk/about-us/">Learn more</a>
        </div>
      </div>
      <div class="welcome-text" v-reveal>
        <p class="tagline">Your Trusted Sourcing Partner</p>
        <p class="body">
          TrustBridge provides <strong>end-to-end</strong> project coordination, technical clarification, 
          and supply chain management for dairy and beverage processing projects. 
          We act as your single point of contact, protecting your commercial interests from factory audits to final delivery.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.welcome {
  background: var(--white);
  padding: 90px 0;
}

.welcome-layout {
  display: flex;
  gap: 60px;
  align-items: flex-start;
}

.welcome-intro {
  width: 45%;
  display: flex;
  flex-direction: column;
  gap: 30px;
}

h2 {
  font-family: 'Roboto', sans-serif;
  font-size: 39px;
  font-weight: bold;
  margin-bottom: 16px;
  color: var(--dark);
}

.welcome-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tagline {
  font-family: var(--font-display);
  font-size: 35px;
  line-height: 1.3;
  color: var(--dark);
}

.body {
  font-size: 22px;
  line-height: 1.8;
  padding: 5px;
  color: var(--dark);
}

.body strong {
  font-weight: 700;
}

@media (max-width: 1024px) {
  .welcome-layout {
    flex-direction: column;
    gap: 40px;
  }
  .welcome-intro {
    width: 100%;
  }
}

@media (max-width: 767px) {
  .welcome {
    padding: 50px 0;
  }
  .tagline {
    font-size: 28px;
  }
  .body {
    font-size: 22px;
  }
}
</style>