<template>
  <div class="auth-container">
    <div class="auth-card">
      <div class="auth-header">
        <img :src="logoUrl" alt="NovaHire Logo" class="logo" />
        <p class="auth-motto">Plateforme de Gestion des Offres d'Emploi</p>
      </div>

      <button @click="$router.push('/connexion')" class="btn-back">
        <i class="fa fa-arrow-left"></i> Retour à la connexion
      </button>

      <h2 class="form-title">Mot de passe oublié</h2>
      <p class="form-subtitle">Saisissez votre adresse email pour recevoir un lien de réinitialisation.</p>

      <div v-if="successMessage" class="message success-message">
        <i class="fa fa-check-circle"></i> {{ successMessage }}
      </div>

      <div v-if="errorMessage" class="message error-message">
        <i class="fa fa-exclamation-circle"></i> {{ errorMessage }}
      </div>

      <form @submit.prevent="handlePasswordResetRequest" class="auth-form">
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

        <button type="submit" class="btn-submit" :disabled="isLoading">
          <span v-if="!isLoading">Envoyer le lien</span>
          <span v-else><i class="fa fa-spinner fa-spin"></i> Envoi...</span>
        </button>
      </form>

      <div class="auth-footer">
        <p>
          Vous vous souvenez du mot de passe?
          <router-link to="/connexion" class="auth-link">Se connecter</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import logoUrl from '@/assets/Logo_NovaHire.jpeg'
import authService from '@/services/authService'

export default {
  name: 'ForgotPassword',
  data() {
    return {
      logoUrl,
      email: '',
      isLoading: false,
      successMessage: '',
      errorMessage: ''
    }
  },
  methods: {
    async handlePasswordResetRequest() {
      this.successMessage = ''
      this.errorMessage = ''

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.email)) {
        this.errorMessage = 'Veuillez saisir une adresse email valide.'
        return
      }

      this.isLoading = true

      try {
        await authService.requestPasswordReset(this.email)
        this.successMessage = 'Si cet email existe, un lien de réinitialisation a été envoyé.'
      } catch (error) {
        this.errorMessage = error.message || 'Erreur lors de l\'envoi du lien de réinitialisation.'
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #F7C902 0%, #0D1821 100%);
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.auth-card {
  background: #FFFFFF;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(13, 24, 33, 0.3);
  padding: 40px;
  max-width: 500px;
  width: 100%;
}

.auth-header {
  text-align: center;
  margin-bottom: 25px;
}

.logo {
  height: 140px;
  margin-bottom: 18px;
  object-fit: contain;
  filter: drop-shadow(0 4px 8px rgba(247, 201, 2, 0.2));
}

.auth-motto {
  color: #666;
  margin: 6px 0 0 0;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-back {
  background: none;
  border: none;
  color: #F7C902;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 6px;
}

.form-title {
  color: #0D1821;
  margin: 0 0 8px 0;
  font-size: 24px;
  font-weight: 700;
}

.form-subtitle {
  color: #666;
  margin-bottom: 20px;
  font-size: 14px;
}

.message {
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 16px;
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

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  color: #0D1821;
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 6px;
  display: block;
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
}

.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.auth-footer {
  margin-top: 20px;
  text-align: center;
  font-size: 13px;
  color: #666;
}

.auth-link {
  color: #F7C902;
  text-decoration: none;
  font-weight: 600;
}

.auth-link:hover {
  color: #0D1821;
  text-decoration: underline;
}

@media (max-width: 600px) {
  .auth-card {
    padding: 25px;
  }

  .logo {
    height: 90px;
  }
}
</style>
