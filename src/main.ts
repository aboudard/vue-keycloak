import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { vueKeycloak } from '@josempgon/vue-keycloak'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vueKeycloak, {
  config: {
    url: 'http://localhost:8081/',
    realm: 'vue',
    clientId: 'vuejs',
  }
})
app.mount('#app')
