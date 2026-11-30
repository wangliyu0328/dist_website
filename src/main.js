import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

const reveal = {
  mounted(el) {
    el.classList.add('reveal')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          io.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    io.observe(el)
  },
}

createApp(App).directive('reveal', reveal).use(router).mount('#app')