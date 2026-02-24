// Importation de Vue et du composant principal
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/style.css'

// Création de l'application Vue
const app = createApp(App)

// Utilisation du router pour la navigation
app.use(router)

// Montage de l'application sur l'élément #app
app.mount('#app')
