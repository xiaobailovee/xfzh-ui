import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import XfzhUI from '@xfzh/ui'
import './styles/app.scss'

const app = createApp(App)
app.use(router)
app.use(XfzhUI)

// Wait for the initial route to resolve so the first render already knows the
// current path — the prerender pass reads the head values right after render.
router.isReady().then(() => app.mount('#app'))
