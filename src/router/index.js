import { createRouter, createWebHistory } from 'vue-router'

// Auth
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import RegisterCandidate from '../views/RegisterCandidate.vue'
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

const routes = [
  { path: '/', redirect: '/connexion' },

  // ── Auth ──
  { path: '/connexion', name: 'Login', component: Login },
  { path: '/mot-de-passe-oublie', name: 'ForgotPassword', component: ForgotPassword },
  { path: '/inscription', name: 'Register', component: Register },
  { path: '/inscription/candidat', name: 'RegisterCandidate', component: RegisterCandidate },
  { path: '/inscription/entreprise', name: 'RegisterCompany', component: RegisterCompany },
  { path: '/inscription/entreprise/paiement', name: 'CompanyPayment', component: CompanyPayment },

  // ── Plateforme recruteur ──
  { path: '/dashboard', name: 'RecruiterDashboard', component: RecruiterDashboard },
  { path: '/offres', name: 'JobOffers', component: JobOffers },
  { path: '/offres/nouvelle', name: 'CreateJobOffer', component: CreateJobOffer },
  { path: '/candidatures', name: 'Candidatures', component: Candidatures },
  { path: '/candidatures/profil', name: 'CandidateProfile', component: CandidateProfile },
  { path: '/rapports', name: 'Rapports', component: Rapports },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
