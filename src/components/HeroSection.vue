<script setup>
</script>

<template>
  <section class="hero">
    <video
      class="hero-video"
      autoplay
      muted
      loop
      playsinline
      poster="/assets/hero-poster.jpg"
      src="/assets/website_video.mp4"
      aria-hidden="true"
    ></video>
    <div class="hero-overlay" aria-hidden="true"></div>
    <div class="container">
      <div class="hero-content" v-reveal>
        <h1>Your Trusted Partner in Food and Beverage Processing Equipment Sourcing</h1>
        <p>
          TrustBridge is an independent sourcing and project solutions partner specializing in food and beverage processing equipment in China.
          We connect international buyers with suitable Chinese manufacturers, helping them source reliable machinery, evaluate technical solutions, and coordinate equipment procurement for dairy and beverage processing projects.
        </p>
        <div>
          <a class="btn" href="https://www.cmntechnologyltd.co.uk/contact-us/">Contact Us</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  background: var(--line);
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
  background: url('/assets/up-img-bg-v2-min.png') center center / cover no-repeat;
}

.container {
  position: relative;
}

.hero-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;
  min-height: 650px;
  width: 46%;
}

h1 {
  font-size: 48px;
  line-height: 53px;
  color: var(--dark);
}

p {
  font-size: 20px;
  line-height: 1.6;
  color: var(--dark);
}

@media (max-width: 1024px) {
  .hero-content {
    width: 60%;
  }
  h1 {
    font-size: 40px;
    line-height: 1.2;
  }
}

@media (max-width: 767px) {
  .hero-content {
    width: 100%;
    min-height: 500px;
    padding: 60px 0;
  }
  h1 {
    font-size: 34px;
  }
  p {
    font-size: 18px;
  }
}
</style>