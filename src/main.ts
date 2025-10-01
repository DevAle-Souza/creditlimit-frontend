import { createApp } from 'vue'
import pinia from './plugins/pinia'
import './style.css'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import router from './router'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 30,
      retry: 0
    }
  }
})

const app = createApp(App)
app.use(pinia)
app.use(vuetify)
app.use(VueQueryPlugin, { queryClient })
app.use(router)
app.mount('#app')
