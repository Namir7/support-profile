import { createApp } from 'vue'
import App from './app.vue'
import './assets/main.css'
import { i18n } from './i18n'

createApp(App).use(i18n).mount('#app')
