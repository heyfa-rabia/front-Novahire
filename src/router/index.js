import { createRouter, createWebHistory } from 'vue-router'

// Auth
import Welcome from '../views/Welcome.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import RegisterCompany from '../views/RegisterCompany.vue'
import CompanyPayment from '../views/CompanyPayment.vue'
import ForgotPassword from '../views/ForgotPassword.vue'

// Plateforme recruteur
import RecruiterDashboard from '../views/RecruiterDashboard.vue'
import JobOffers from '../views/JobOffers.vue'
import CreateJobOffer from '../views/CreateJobOffer.vue'
import Candidatures from '../views/Candidatures.vue'
import CandidateProfile from '../views/CandidateProfile.vue'
import Rapports from '../views/Rapports.vue'
import Parametres from '../views/Parametres.vue'
import Profile from '../views/Profile.vue'
import SharedJob from '../views/SharedJob.vue'
import SuperAdminLogin from '../views/SuperAdminLogin.vue'
import SuperAdminDashboard from '../views/SuperAdminDashboard.vue'

const routes = [
  { path: '/', name: 'Welcome', component: Welcome },

  // ── Auth ──
  { path: '/connexion', name: 'Login', component: Login },
  { path: '/mot-de-passe-oublie', name: 'ForgotPassword', component: ForgotPassword },
  { path: '/inscription', name: 'Register', component: Register },
  { path: '/inscription/entreprise', name: 'RegisterCompany', component: RegisterCompany },
  { path: '/inscription/entreprise/paiement', name: 'CompanyPayment', component: CompanyPayment },

  // ── Plateforme recruteur ──
  { path: '/dashboard', name: 'RecruiterDashboard', component: RecruiterDashboard },
  { path: '/offres', name: 'JobOffers', component: JobOffers },
  { path: '/offres/nouvelle', name: 'CreateJobOffer', component: CreateJobOffer },
  { path: '/candidatures', name: 'Candidatures', component: Candidatures },
  { path: '/candidatures/profil', name: 'CandidateProfile', component: CandidateProfile },
  { path: '/profil', name: 'Profile', component: Profile },
  { path: '/rapports', name: 'Rapports', component: Rapports },
  { path: '/parametres', name: 'Parametres', component: Parametres },
  { path: '/shared-job/:token', name: 'SharedJob', component: SharedJob },

  // ── SuperAdmin ──
  { path: '/superadmin/connexion', name: 'SuperAdminLogin', component: SuperAdminLogin },
  { path: '/superadmin/dashboard', name: 'SuperAdminDashboard', component: SuperAdminDashboard },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  if (to.name === 'SuperAdminDashboard') {
    const localRole = (localStorage.getItem('userRole') || '').toLowerCase()
    const sessionRole = (sessionStorage.getItem('userRole') || '').toLowerCase()
    if (localRole === 'superadmin' || sessionRole === 'superadmin') {
      next()
      return
    }

    next('/superadmin/connexion')
    return
  }

  if (to.name === 'SuperAdminLogin') {
    const localRole = (localStorage.getItem('userRole') || '').toLowerCase()
    const sessionRole = (sessionStorage.getItem('userRole') || '').toLowerCase()
    if (localRole === 'superadmin' || sessionRole === 'superadmin') {
      next('/superadmin/dashboard')
      return
    }
  }

  if (to.name === 'Parametres') {
    const userRole = (localStorage.getItem('userRole') || '').toLowerCase()
    if (userRole === 'company' || userRole === 'admin') {
      next()
      return
    }

    next('/dashboard')
    return
  }

  next()
})

export default router
