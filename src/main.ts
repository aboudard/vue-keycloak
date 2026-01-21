import { createPinia } from 'pinia'
import { createApp } from 'vue'

import App from './App.vue'
import router from './router'
import KeyCloakService from './services/keycloak-service'

const renderApp = () => {
  const app = createApp(App)
  app.use(createPinia())
  app.use(router)
  app.mount('#app')
}

KeyCloakService.CallLogin(renderApp)
