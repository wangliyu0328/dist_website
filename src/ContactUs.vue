<script setup>
import { reactive, ref } from 'vue'
import CtaBand from './components/CtaBand.vue'

// 站点与接口同域，走 Worker 的 /api/submit
const CONTACT_ENDPOINT = '/api/submit'

const form = reactive({
  name: '',
  email: '',
  company: '',
  phone: '',
  country: '',
  projectDetails: '',
})

const countries = [
  'Afghanistan', 'Albania', 'Algeria', 'Argentina', 'Armenia', 'Australia', 'Austria',
  'Azerbaijan', 'Bahrain', 'Bangladesh', 'Belarus', 'Belgium', 'Bolivia', 'Bosnia and Herzegovina',
  'Brazil', 'Bulgaria', 'Cambodia', 'Cameroon', 'Canada', 'Chile', 'China', 'Colombia',
  'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Denmark', 'Dominican Republic',
  'Ecuador', 'Egypt', 'El Salvador', 'Estonia', 'Ethiopia', 'Finland', 'France', 'Georgia',
  'Germany', 'Ghana', 'Greece', 'Guatemala', 'Honduras', 'Hungary', 'Iceland', 'India',
  'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Ivory Coast', 'Japan',
  'Jordan', 'Kazakhstan', 'Kenya', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon',
  'Libya', 'Lithuania', 'Luxembourg', 'Malaysia', 'Mexico', 'Moldova', 'Mongolia', 'Montenegro',
  'Morocco', 'Mozambique', 'Myanmar', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua',
  'Nigeria', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Panama', 'Paraguay', 'Peru',
  'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Saudi Arabia', 'Senegal',
  'Serbia', 'Singapore', 'Slovakia', 'Slovenia', 'South Africa', 'South Korea', 'Spain',
  'Sri Lanka', 'Sudan', 'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania',
  'Thailand', 'Tunisia', 'Turkey', 'Turkmenistan', 'Uganda', 'Ukraine', 'United Arab Emirates',
  'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Venezuela', 'Vietnam', 'Yemen',
  'Zambia', 'Zimbabwe',
]

const errors = reactive({})
const status = ref('idle') // idle | sending | sent | error
const errorMessage = ref('')

function clearError(field) {
  delete errors[field]
}

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!form.projectDetails.trim()) errors.projectDetails = 'Please tell us about your project.'
  return Object.keys(errors).length === 0
}

async function onSubmit() {
  if (status.value === 'sending') return
  if (!validate()) return

  status.value = 'sending'
  errorMessage.value = ''

  try {
    const res = await fetch(CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        phone: form.phone.trim(),
        country: form.country,
        message: form.projectDetails.trim(),
      }),
    })
    const payload = await res.json().catch(() => null)
    if (!res.ok || !payload?.ok) {
      throw new Error(payload?.error || `Request failed with status ${res.status}`)
    }
    status.value = 'sent'
  } catch (error) {
    console.error('Contact form submission failed:', error)
    status.value = 'error'
    errorMessage.value = 'Sorry, we could not send your message. Please try again.'
  }
}

function sendAnother() {
  Object.assign(form, { name: '', email: '', company: '', phone: '', country: '', projectDetails: '' })
  Object.keys(errors).forEach((k) => delete errors[k])
  errorMessage.value = ''
  status.value = 'idle'
}
</script>

<template>
  <main id="contact-us">
    <section class="page-hero">
      <video
        class="page-hero-video"
        autoplay
        muted
        loop
        playsinline
        poster="/assets/hero-poster.png"
        src="/assets/equipment_video.mp4"
        aria-hidden="true"
      ></video>
      <div class="page-hero-overlay" aria-hidden="true"></div>
      <div class="container page-hero-inner">
        <h1 v-reveal>Contact US</h1>
      </div>
    </section>

    <section class="contact-section">
      <div class="container contact-grid">
        <aside class="contact-info" v-reveal>
          <h2>Contact Information</h2>
          <p class="info-lead">
            Tell us about your project — our team will get back to you within one business day.
          </p>
          <ul class="info-list">
            <li>
              <span class="info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3.5 6.5l8.5 6 8.5-6" />
                </svg>
              </span>
              <div>
                <span class="info-label">Email</span>
                <a class="info-value" href="mailto:shasha@trustbridgeequipment.com">shasha@trustbridgeequipment.com</a>
              </div>
            </li>
            <li>
              <span class="info-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                </svg>
              </span>
              <div>
                <span class="info-label">WhatsApp</span>
                <a class="info-value" href="https://wa.me/8613281263159" target="_blank" rel="noopener">+86 13281263159</a>
              </div>
            </li>
          </ul>
        </aside>

        <div class="contact-form-col" v-reveal>
          <h2>Send Us a Message</h2>
          <div v-if="status === 'sent'" class="form-success" role="status">
            <svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true">
              <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" stroke-width="1.6" />
              <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <h3>Thank you, {{ form.name.trim() }}!</h3>
            <p>Your inquiry has been sent. We'll get back to you within one business day.</p>
            <button type="button" class="submit-btn" @click="sendAnother">Send another message</button>
          </div>

          <form v-else class="contact-form" novalidate @submit.prevent="onSubmit">
            <div class="field">
              <input
                v-model="form.name"
                type="text"
                name="name"
                placeholder="Your Name"
                aria-label="Your Name"
                autocomplete="name"
                :class="{ invalid: errors.name }"
                :aria-invalid="!!errors.name"
                @input="clearError('name')"
              />
              <span v-if="errors.name" class="error">{{ errors.name }}</span>
            </div>
            <div class="field">
              <input
                v-model="form.email"
                type="email"
                name="email"
                placeholder="Your Email"
                aria-label="Your Email"
                autocomplete="email"
                :class="{ invalid: errors.email }"
                :aria-invalid="!!errors.email"
                @input="clearError('email')"
              />
              <span v-if="errors.email" class="error">{{ errors.email }}</span>
            </div>
            <div class="field">
              <input
                v-model="form.company"
                type="text"
                name="company"
                placeholder="Your Company"
                aria-label="Your Company"
                autocomplete="organization"
              />
            </div>
            <div class="field">
              <input
                v-model="form.phone"
                type="tel"
                name="phone"
                placeholder="Your Phone"
                aria-label="Your Phone"
                autocomplete="tel"
              />
            </div>
            <div class="field field-full">
              <select
                v-model="form.country"
                name="country"
                aria-label="Your Country"
                autocomplete="country-name"
                :class="{ placeholder: !form.country }"
              >
                <option value="">Your Country</option>
                <option v-for="country in countries" :key="country" :value="country">
                  {{ country }}
                </option>
              </select>
            </div>
            <div class="field field-full">
              <textarea
                v-model="form.projectDetails"
                name="projectDetails"
                rows="5"
                placeholder="Project Details"
                aria-label="Project Details"
                :class="{ invalid: errors.projectDetails }"
                :aria-invalid="!!errors.projectDetails"
                @input="clearError('projectDetails')"
              ></textarea>
              <span v-if="errors.projectDetails" class="error">{{ errors.projectDetails }}</span>
            </div>
            <div class="field-full">
              <button type="submit" class="submit-btn" :disabled="status === 'sending'">
                {{ status === 'sending' ? 'Submitting…' : 'Submit' }}
              </button>
              <p v-if="status === 'error'" class="form-error" role="alert">
                {{ errorMessage }} You can also email us at
                <a href="mailto:shasha@trustbridgeequipment.com">shasha@trustbridgeequipment.com</a>.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
    <CtaBand />
  </main>
</template>

<style scoped>
.page-hero {
  position: relative;
  overflow: hidden;
  min-height: 340px;
  display: flex;
  align-items: center;
  background: var(--dark);
}

.page-hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.page-hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(10, 37, 64, 0.82), rgba(32, 32, 43, 0.7));
}

.page-hero-inner {
  position: relative;
  width: 100%;
  padding-top: 70px;
  padding-bottom: 70px;
  text-align: center;
}

.page-hero-inner h1 {
  font-size: clamp(1.75rem, 3.4vw, 3.0519rem);
  line-height: 1.2;
  font-weight: 600;
  font-family: 'Roboto', sans-serif;
  color: var(--white);
}

.contact-section {
  background: var(--sky);
  padding: 80px 0 100px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 2fr 3fr;
  gap: 70px;
  align-items: start;
}

.contact-info h2,
.contact-form-col h2 {
  font-family: var(--font-display);
  font-size: 32px;
  font-weight: 600;
  color: #1A2B4C;
  line-height: 1.3;
}

.info-lead {
  font-size: 22px;
  line-height: 1.7;
  color: var(--text);
  margin-top: 14px;
  padding: 0;
}

.info-list {
  margin-top: 34px;
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.info-list li {
  display: flex;
  align-items: center;
  gap: 16px;
}

.info-icon {
  flex: none;
  width: 46px;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--white);
  color: var(--blue-deep);
}

.info-label {
  display: block;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8a8a8a;
  line-height: 1.4;
}

.info-value {
  display: block;
  font-size: 22px;
  color: var(--dark);
  line-height: 1.5;
  overflow-wrap: anywhere;
  transition: color 0.25s ease;
}

.info-value:hover {
  color: var(--blue-deep);
}

.contact-form-col {
  border-left: 1px solid rgba(10, 37, 64, 0.16);
  padding-left: 70px;
}

.contact-form {
  margin-top: 30px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.field {
  display: flex;
  flex-direction: column;
}

.field-full {
  grid-column: 1 / -1;
}

.contact-form input,
.contact-form textarea,
.contact-form select {
  width: 100%;
  font-family: var(--font-body);
  font-size: 22px;
  color: var(--dark);
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 0;
  padding: 13px 15px;
  outline: none;
  transition: border-color 0.25s ease;
}

.contact-form select {
  appearance: none;
  cursor: pointer;
  padding-right: 46px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%231a2b4c' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 18px center;
  background-size: 12px 8px;
}

.contact-form select.placeholder {
  color: #9c9c9c;
}

.contact-form textarea {
  resize: vertical;
  min-height: 150px;
  line-height: 1.6;
}

.contact-form input::placeholder,
.contact-form textarea::placeholder {
  color: #9c9c9c;
}

.contact-form input:focus,
.contact-form textarea:focus,
.contact-form select:focus {
  border-color: var(--blue-deep);
}

.contact-form .invalid {
  border-color: #d64545;
}

.error {
  font-size: 14px;
  line-height: 1.5;
  color: #c0392b;
  margin-top: 6px;
}

.submit-btn {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 17px;
  font-weight: 500;
  line-height: 1.4;
  color: #1d1d28;
  background: var(--blue);
  padding: 13px 42px;
  border: none;
  border-radius: 0;
  cursor: pointer;
  transition: background-color 0.3s ease, color 0.3s ease;
}

.submit-btn:hover:not(:disabled) {
  background: var(--dark);
  color: var(--paper);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: wait;
}

.form-error {
  margin-top: 12px;
  font-size: 16px;
  line-height: 1.6;
  color: #c0392b;
}

.form-error a {
  color: inherit;
  text-decoration: underline;
}

.form-success {
  margin-top: 30px;
  background: var(--white);
  padding: 46px 36px;
  color: var(--blue-deep);
}

.form-success h3 {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 600;
  color: #1A2B4C;
  margin-top: 14px;
}

.form-success p {
  font-size: 17px;
  color: var(--text);
  margin: 8px 0 24px;
  padding: 0;
}

@media (max-width: 900px) {
  .contact-section {
    padding: 56px 0 70px;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 46px;
  }

  .contact-form-col {
    border-left: none;
    padding-left: 0;
    border-top: 1px solid rgba(10, 37, 64, 0.16);
    padding-top: 46px;
  }

  .contact-info h2,
  .contact-form-col h2 {
    font-size: 27px;
  }
}

@media (max-width: 600px) {
  .contact-form {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .submit-btn {
    width: 100%;
  }
}
</style>