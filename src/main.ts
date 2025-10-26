

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './style.css'

// ✅ Import PrimeVue and its styles
import PrimeVue from 'primevue/config'
import 'primevue/resources/themes/saga-blue/theme.css' // You can change theme later
import 'primevue/resources/primevue.min.css'
import 'primeicons/primeicons.css'

const app = createApp(App)

// ✅ Use PrimeVue before mounting
app.use(PrimeVue)
app.use(router)

app.mount('#app')
