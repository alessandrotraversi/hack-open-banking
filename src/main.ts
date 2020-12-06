// VUE 3
import { createApp } from 'vue'
import App from './App.vue'

// ROUTER
import router from './router'

// STORE
import store from './store'

// VUELIDATE form validation lib
// https://github.com/vuelidate/vuelidate/tree/%40vuelidate/core%402.0.0-alpha.7
import { VuelidatePlugin } from '@vuelidate/core' //TODO: implement validation

// FONTAWESOME icon set
// https://www.npmjs.com/package/@fortawesome/vue-fontawesome
import { library } from '@fortawesome/fontawesome-svg-core'
import { faUserSecret, faTimes } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

library.add(faUserSecret, faTimes)

// MONALISA css base framework
// https://github.com/LeonardoDalessandro/Monalisa
import './assets/scss/main.scss'

// SERVICE WORKER
import './registerServiceWorker'

// VUE 3 INIT
createApp(App)
  .component('font-awesome-icon', FontAwesomeIcon)
  .use(VuelidatePlugin)
  .use(store)
  .use(router)
  .mount('#app')
