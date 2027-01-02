import { createApp } from 'vue'
import App from './App.vue'
import { services } from './services'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/caveat'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './styles/global.css'
import './styles/home.css'
import './styles/footer.css'

createApp(App).mount('#app')

if (
  import.meta.env.PROD &&
  import.meta.env.MODE === 'production' &&
  services.umamiHosts.includes(location.hostname) &&
  services.umamiId &&
  services.umamiScript
) {
  const script = document.createElement('script')
  script.src = services.umamiScript
  script.dataset.websiteId = services.umamiId
  script.defer = true
  document.head.append(script)
}
