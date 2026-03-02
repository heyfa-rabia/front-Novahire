<template>
  <!-- Conteneur principal de la page de connexion avec sélection de rôle -->
  <div class="auth-container auth-scaled">
    <!-- Carte d'authentification -->
    <div class="auth-card">
      <!-- Header avec logo -->
      <div class="auth-header">
        <img :src="logoUrl" alt="NovaHire Logo" class="logo">
        <p class="auth-motto">Plateforme de Gestion des Offres d'Emploi</p>
      </div>
      
      <!-- Sélection du type de compte -->
      <div v-if="!selectedRole" class="role-selection">
        <h2 class="selection-title">Connectez-vous en tant que</h2>
        <div class="role-options">
          <div class="role-card" @click="selectedRole = 'recruiter'">
            <div class="role-icon recruiter-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M15 20v-1a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v1" />
                <circle cx="9.5" cy="7" r="3" />
                <rect x="16" y="7" width="4" height="8" rx="1" ry="1" />
                <line x1="18" y1="9.5" x2="18" y2="12.5" />
              </svg>
            </div>
            <h3>Recruteur</h3>
            <p>Gérez les offres et les candidatures</p>
          </div>
          <div class="role-card" @click="selectedRole = 'company'">
            <div class="role-icon company-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3" y="8" width="18" height="11" rx="2" ry="2" />
                <path d="M9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                <line x1="3" y1="13" x2="21" y2="13" />
              </svg>
            </div>
            <h3>Entreprise</h3>
            <p>Publiez et gérez vos offres</p>
          </div>
        </div>
        <router-link to="/superadmin/connexion" class="superadmin-link">
          Accès SuperAdmin sécurisé
        </router-link>
      </div>

      <!-- Formulaire de connexion -->
      <div v-else class="login-form-container">
        <button @click="selectedRole = null" class="btn-back">
          <i class="fa fa-arrow-left"></i> Changer de type de compte
        </button>

        <h2 class="form-title">
          Connexion {{ selectedRole === 'recruiter' ? 'Recruteur' : 'Entreprise' }}
        </h2>

        <!-- Message de succès -->
        <div v-if="successMessage" class="message success-message">
          <i class="fa fa-check-circle"></i> {{ successMessage }}
        </div>

        <!-- Message d'erreur -->
        <div v-if="errorMessage" class="message error-message">
          <i class="fa fa-exclamation-circle"></i> {{ errorMessage }}
        </div>

        <!-- Formulaire -->
        <form @submit.prevent="handleLogin" class="auth-form">
          <!-- Email -->
          <div class="form-group">
            <label for="email">Adresse Email</label>
            <input 
              id="email"
              type="email" 
              v-model="email" 
              placeholder="votre@email.com" 
              class="form-input"
              required
            />
          </div>

          <!-- Mot de passe -->
          <div class="form-group">
            <div class="label-header">
              <label for="password">Mot de passe</label>
              <router-link to="/mot-de-passe-oublie" class="forgot-link">
                Oublié?
              </router-link>
            </div>
            <input 
              id="password"
              type="password" 
              v-model="password" 
              placeholder="••••••••" 
              class="form-input"
              required
            />
          </div>

          <!-- Se souvenir -->
          <div class="form-group checkbox">
            <input id="remember" type="checkbox" v-model="rememberMe" class="checkbox-input"/>
            <label for="remember">Se souvenir de moi</label>
          </div>

          <!-- Bouton -->
          <button type="submit" class="btn-submit" :disabled="isLoading">
            <span v-if="!isLoading">Se connecter</span>
            <span v-else><i class="fa fa-spinner fa-spin"></i> Connexion...</span>
          </button>
        </form>

        <!-- Lien inscription -->
        <div class="auth-footer">
          <p>Pas de compte? 
            <router-link to="/inscription" class="auth-link">
              S'inscrire ici
            </router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import logoUrl from '@/assets/Logo_NovaHire.png'

export default {
  name: 'Login',
  data() {
    return {
      logoUrl,
      selectedRole: null,
      email: '',
      password: '',
      rememberMe: false,
      successMessage: '',
      errorMessage: '',
      isLoading: false
    }
  },
  methods: {
    handleLogin() {
      this.successMessage = ''
      this.errorMessage = ''

      if (!this.email || !this.password) {
        this.errorMessage = 'Veuillez remplir tous les champs'
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.email)) {
        this.errorMessage = 'Email invalide'
        return
      }

      this.isLoading = true

      // TODO: Appel API AuthService.login()
      setTimeout(() => {
        const storedRole = this.selectedRole === 'company' ? 'company' : 'recruiter'
        localStorage.setItem('userRole', storedRole)
        localStorage.setItem('authToken', 'demo-session-token')

        this.successMessage = 'Connexion réussie!'
        setTimeout(() => {
          this.$router.push('/dashboard')
        }, 1500)
        this.isLoading = false
      }, 800)
    }
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #F7C902 0%, #0D1821 100%);
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-attachment: fixed;
}

.auth-card {
  background: #FFFFFF;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(13, 24, 33, 0.3);
  padding: 50px;
  max-width: 500px;
  width: 100%;
  box-sizing: border-box;
  animation: slideUp 0.5s ease-out;
}

.auth-container.auth-scaled {
  overflow-x: hidden;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.auth-header {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  height: 80px;
  margin-bottom: 18px;
  object-fit: contain;
  filter: drop-shadow(0 4px 8px rgba(247, 201, 2, 0.2));
}

.auth-title {
  color: #0D1821;
  margin: 0;
  font-size: 28px;
  font-weight: 700;
}

.auth-motto {
  color: #666;
  margin: 8px 0 0 0;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Role Selection */
.role-selection {
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.selection-title {
  text-align: center;
  color: #0D1821;
  margin-bottom: 30px;
  font-size: 18px;
}

.role-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

.superadmin-link {
  margin-top: 8px;
  display: inline-flex;
  color: #0D1821;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  text-decoration: none;
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 700;
  transition: all 0.2s;
}

.superadmin-link:hover {
  border-color: #40C9A2;
  color: #227D64;
  background: #EFFFFA;
}

.role-card {
  border: 2px solid #E0E0E0;
  border-radius: 12px;
  padding: 25px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  background: #F9F9F9;
}

.role-card:hover {
  border-color: #F7C902;
  background: #FFF9E6;
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(247, 201, 2, 0.2);
}

.role-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
  transition: all 0.3s;
}

.role-icon svg {
  width: 54px;
  height: 54px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.recruiter-icon {
  color: #F7C902;
}

.company-icon {
  color: #0D1821;
}

.role-card:hover .role-icon {
  transform: scale(1.1);
}

.role-card h3 {
  color: #0D1821;
  margin: 0 0 8px 0;
  font-size: 16px;
}

.role-card p {
  color: #666;
  margin: 0;
  font-size: 13px;
}

/* Login Form */
.login-form-container {
  animation: fadeIn 0.3s ease-out;
}

.btn-back {
  background: none;
  border: none;
  color: #F7C902;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s;
}

.btn-back:hover {
  color: #0D1821;
}

.form-title {
  color: #0D1821;
  margin: 0 0 25px 0;
  font-size: 22px;
  font-weight: 600;
}

.message {
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.success-message {
  background: #D4EDDA;
  color: #155724;
  border: 1px solid #C3E6CB;
}

.error-message {
  background: #F8D7DA;
  color: #721C24;
  border: 1px solid #F5C6CB;
}

.auth-form {
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 20px;
}

.label-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.form-group label {
  color: #0D1821;
  font-weight: 600;
  font-size: 14px;
  margin: 0;
}

.forgot-link {
  color: #F7C902;
  font-size: 12px;
  text-decoration: none;
  transition: color 0.3s;
}

.forgot-link:hover {
  color: #0D1821;
  text-decoration: underline;
}

.form-input {
  width: 100%;
  padding: 12px;
  border: 2px solid #E0E0E0;
  border-radius: 8px;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.3s;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #F7C902;
  box-shadow: 0 0 0 3px rgba(247, 201, 2, 0.1);
}

.form-group.checkbox {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 30px;
}

.checkbox-input {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #F7C902;
}

.btn-submit {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #F7C902 0%, #D4A50E 100%);
  color: #0D1821;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(247, 201, 2, 0.4);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.auth-footer {
  text-align: center;
  color: #666;
  font-size: 14px;
}

.auth-link {
  color: #F7C902;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.auth-link:hover {
  color: #0D1821;
}

@media (max-width: 600px) {
  .auth-card {
    padding: 30px;
  }

  .role-options {
    grid-template-columns: 1fr;
  }

  .auth-title {
    font-size: 24px;
  }
}
</style>
