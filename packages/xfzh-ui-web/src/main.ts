import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import XfzhUI from 'xfzh-ui-vue'
import './styles/app.scss'

const app = createApp(App)
app.use(router)
app.use(XfzhUI)
app.mount('#app')
