<template>
  <main class="not-found">
    <section class="nf-wrap">
      <div class="nf-inner" v-reveal>
        <span class="nf-code" aria-hidden="true">404</span>
        <h1>Page Not Found</h1>
        <p>The page you are looking for doesn't exist or may have moved.</p>
        <div class="nf-actions">
          <router-link class="nf-btn primary" :to="{ name: 'home' }">
            Back to Home
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </router-link>
          <router-link class="nf-btn ghost" :to="{ name: 'contact-us' }">Contact Us</router-link>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.not-found {
  background: linear-gradient(120deg, #0a2540 0%, #10365e 55%, #1b7cb8 130%);
  min-height: 70vh;
  display: flex;
  align-items: center;
  padding: 100px 0;
}

.nf-wrap {
  width: 100%;
}

.nf-inner {
  max-width: 760px;
  margin: 0 auto;
  padding: 0 24px;
  text-align: center;
}

.nf-code {
  display: block;
  font-size: 150px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.04em;
  color: transparent;
  -webkit-text-stroke: 2px rgba(212, 239, 255, 0.55);
  user-select: none;
  margin-bottom: 8px;
}

.nf-inner h1 {
  font-size: 38px;
  font-weight: 700;
  line-height: 1.25;
  color: var(--white);
  margin-bottom: 14px;
}

.nf-inner p {
  font-size: 22px;
  line-height: 1.7;
  color: var(--sky);
  margin-bottom: 40px;
}

.nf-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  flex-wrap: wrap;
}

.nf-btn {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 16px 34px;
  border-radius: 4px;
  transition: background-color 0.3s ease, color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}

.nf-btn svg {
  width: 20px;
  height: 20px;
  transition: transform 0.3s ease;
}

.nf-btn.primary {
  color: var(--white);
  background: var(--blue);
  box-shadow: 0 12px 30px rgba(255, 77, 0, 0.35);
}

.nf-btn.primary:hover {
  background: var(--dark);
  transform: translateY(-3px);
  box-shadow: 0 18px 38px rgba(255, 77, 0, 0.45);
}

.nf-btn.primary:hover svg {
  transform: translateX(5px);
}

.nf-btn.ghost {
  color: var(--sky);
  border: 2px solid rgba(212, 239, 255, 0.45);
}

.nf-btn.ghost:hover {
  color: var(--white);
  border-color: var(--sky);
  background: rgba(212, 239, 255, 0.1);
  transform: translateY(-3px);
}

@media (max-width: 767px) {
  .not-found {
    padding: 64px 0;
    min-height: 60vh;
  }
  .nf-code {
    font-size: 96px;
  }
  .nf-inner h1 {
    font-size: 26px;
  }
  .nf-inner p {
    font-size: 17px;
    margin-bottom: 30px;
  }
  .nf-actions {
    flex-direction: column;
  }
  .nf-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
