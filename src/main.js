import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // строка должна быть!
import './assets/main.css'

const app = createApp(App)
app.use(router) // обязательно!
app.mount('#app')