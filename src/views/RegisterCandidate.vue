<template>
  <div class="auth-container auth-scaled">
    <div class="auth-card">
      <!-- Header -->
      <div class="auth-header">
        <img :src="logoUrl" alt="NovaHire Logo" class="logo">
        <p class="auth-motto">Plateforme de Gestion des Offres d'Emploi</p>
      </div>

      <!-- Back to Role Selection -->
      <button @click="goBackToSelection" class="btn-back">
        <i class="fa fa-arrow-left"></i> Retour
      </button>

      <!-- Form Title -->
      <h2 class="form-title">
        <i class="fa fa-user-circle"></i> S'inscrire en tant que Candidat
      </h2>

      <!-- Messages -->
      <div v-if="successMessage" class="message success-message">
        <i class="fa fa-check-circle"></i> {{ successMessage }}
      </div>
      <div v-if="errorMessage" class="message error-message">
        <i class="fa fa-exclamation-circle"></i> {{ errorMessage }}
      </div>

      <!-- Registration Form -->
      <form @submit.prevent="handleRegister" class="auth-form">
        <!-- Prénom -->
        <div class="form-group">
          <label for="firstName">Prénom <span class="required">*</span></label>
          <input 
            id="firstName"
            type="text" 
            v-model="formData.firstName" 
            placeholder="John" 
            class="form-input"
            @blur="validateField('firstName')"
            required
          />
          <small v-if="fieldErrors.firstName" class="error-text">
            {{ fieldErrors.firstName }}
          </small>
        </div>

        <!-- Nom -->
        <div class="form-group">
          <label for="lastName">Nom <span class="required">*</span></label>
          <input 
            id="lastName"
            type="text" 
            v-model="formData.lastName" 
            placeholder="Doe" 
            class="form-input"
            @blur="validateField('lastName')"
            required
          />
          <small v-if="fieldErrors.lastName" class="error-text">
            {{ fieldErrors.lastName }}
          </small>
        </div>

        <!-- Email -->
        <div class="form-group">
          <label for="email">Adresse Email <span class="required">*</span></label>
          <div class="email-input-group">
            <input 
              id="email"
              type="email" 
              v-model="formData.email" 
              placeholder="votre@email.com" 
              class="form-input"
              @blur="validateEmail"
              required
            />
            <span v-if="emailChecking" class="email-checking">
              <i class="fa fa-spinner fa-spin"></i>
            </span>
            <span v-else-if="emailValid === true" class="email-valid">
              <i class="fa fa-check-circle"></i>
            </span>
            <span v-else-if="emailValid === false" class="email-invalid">
              <i class="fa fa-times-circle"></i>
            </span>
          </div>
          <small v-if="fieldErrors.email" class="error-text">
            {{ fieldErrors.email }}
          </small>
        </div>

        <!-- Téléphone (Optionnel) -->
        <div class="form-group">
          <label for="phone">Téléphone <span class="optional">(optionnel)</span></label>
          <input 
            id="phone"
            type="tel" 
            v-model="formData.phone" 
            placeholder="+212 6XX XXX XXX" 
            class="form-input"
            @blur="validateField('phone')"
          />
          <small v-if="fieldErrors.phone" class="error-text">
            {{ fieldErrors.phone }}
          </small>
        </div>

        <!-- Mot de passe -->
        <div class="form-group">
          <label for="password">Mot de passe <span class="required">*</span></label>
          <div class="password-input-group">
            <input 
              :type="showPassword ? 'text' : 'password'" 
              id="password"
              v-model="formData.password" 
              placeholder="••••••••" 
              class="form-input"
              @blur="validateField('password')"
              required
            />
            <button 
              type="button" 
              @click="showPassword = !showPassword" 
              class="btn-toggle-password"
            >
              <i :class="showPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
            </button>
          </div>
          <small v-if="fieldErrors.password" class="error-text">
            {{ fieldErrors.password }}
          </small>
          <small class="password-hint">Min 8 caractères, 1 majuscule, 1 chiffre</small>
        </div>

        <!-- Confirmer mot de passe -->
        <div class="form-group">
          <label for="confirmPassword">Confirmer mot de passe <span class="required">*</span></label>
          <div class="password-input-group">
            <input 
              :type="showConfirmPassword ? 'text' : 'password'" 
              id="confirmPassword"
              v-model="formData.confirmPassword" 
              placeholder="••••••••" 
              class="form-input"
              @blur="validateField('confirmPassword')"
              required
            />
            <button 
              type="button" 
              @click="showConfirmPassword = !showConfirmPassword" 
              class="btn-toggle-password"
            >
              <i :class="showConfirmPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
            </button>
          </div>
          <small v-if="fieldErrors.confirmPassword" class="error-text">
            {{ fieldErrors.confirmPassword }}
          </small>
        </div>

        <!-- Conditions d'utilisation -->
        <div class="form-group checkbox">
          <input 
            id="terms" 
            type="checkbox" 
            v-model="formData.agreeToTerms" 
            class="checkbox-input"
            @blur="validateField('agreeToTerms')"
            required
          />
          <label for="terms">
            J'accepte les 
            <a href="#" class="auth-link">conditions d'utilisation</a> et la 
            <a href="#" class="auth-link">politique de confidentialité</a>
          </label>
        </div>
        <small v-if="fieldErrors.agreeToTerms" class="error-text">
          {{ fieldErrors.agreeToTerms }}
        </small>

        <!-- Submit Button -->
        <button type="submit" class="btn-submit" :disabled="isLoading">
          <span v-if="!isLoading">
            <i class="fa fa-user-plus"></i> S'inscrire
          </span>
          <span v-else>
            <i class="fa fa-spinner fa-spin"></i> Inscription en cours...
          </span>
        </button>
      </form>

      <!-- Footer -->
      <div class="auth-footer">
        <p>Vous avez déjà un compte? 
          <router-link to="/connexion" class="auth-link">
            Se connecter
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import logoUrl from '@/assets/Logo_NovaHire.png'

export default {
  name: 'RegisterCandidate',
  data() {
    return {
      logoUrl,
      formData: {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: '',
        agreeToTerms: false
      },
      fieldErrors: {},
      showPassword: false,
      showConfirmPassword: false,
      successMessage: '',
      errorMessage: '',
      isLoading: false,
      emailChecking: false,
      emailValid: null
    }
  },
  methods: {
    validateField(fieldName) {
      this.fieldErrors[fieldName] = ''

      switch (fieldName) {
        case 'firstName':
          if (!this.formData.firstName.trim()) {
            this.fieldErrors.firstName = 'Le prénom est requis'
          } else if (this.formData.firstName.trim().length < 2) {
            this.fieldErrors.firstName = 'Le prénom doit contenir au moins 2 caractères'
          }
          break

        case 'lastName':
          if (!this.formData.lastName.trim()) {
            this.fieldErrors.lastName = 'Le nom est requis'
          } else if (this.formData.lastName.trim().length < 2) {
            this.fieldErrors.lastName = 'Le nom doit contenir au moins 2 caractères'
          }
          break

        case 'email':
          if (!this.formData.email) {
            this.fieldErrors.email = 'L\'email est requis'
          }
          break

        case 'phone':
          if (this.formData.phone && this.formData.phone.length < 10) {
            this.fieldErrors.phone = 'Téléphone invalide'
          }
          break

        case 'password':
          if (!this.formData.password) {
            this.fieldErrors.password = 'Le mot de passe est requis'
          } else if (this.formData.password.length < 8) {
            this.fieldErrors.password = 'Min 8 caractères'
          } else if (!/[A-Z]/.test(this.formData.password)) {
            this.fieldErrors.password = 'Min 1 majuscule requise'
          } else if (!/\d/.test(this.formData.password)) {
            this.fieldErrors.password = 'Min 1 chiffre requis'
          }
          break

        case 'confirmPassword':
          if (this.formData.confirmPassword !== this.formData.password) {
            this.fieldErrors.confirmPassword = 'Les mots de passe ne correspondent pas'
          }
          break

        case 'agreeToTerms':
          if (!this.formData.agreeToTerms) {
            this.fieldErrors.agreeToTerms = 'Vous devez accepter les conditions'
          }
          break
      }
    },

    validateEmail() {
      if (!this.formData.email) {
        this.fieldErrors.email = 'L\'email est requis'
        this.emailValid = false
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.formData.email)) {
        this.fieldErrors.email = 'Email invalide'
        this.emailValid = false
        return
      }

      this.emailChecking = true
      // TODO: Check email availability via API
      setTimeout(() => {
        this.emailChecking = false
        this.emailValid = true // Assuming email is available
        this.fieldErrors.email = ''
      }, 800)
    },

    validateAllFields() {
      const fieldsToValidate = ['firstName', 'lastName', 'email', 'phone', 'password', 'confirmPassword', 'agreeToTerms']
      fieldsToValidate.forEach(field => this.validateField(field))
      return Object.keys(this.fieldErrors).every(key => !this.fieldErrors[key])
    },

    async handleRegister() {
      if (!this.validateAllFields()) {
        this.errorMessage = 'Veuillez corriger les erreurs du formulaire'
        return
      }

      this.errorMessage = ''
      this.isLoading = true

      try {
        // TODO: Call registration API
        await new Promise(resolve => setTimeout(resolve, 1500))

        this.successMessage = 'Inscription réussie! Redirection...'
        setTimeout(() => {
          // TODO: Redirect to dashboard or confirmation page
          this.$router.push('/connexion?registered=true')
        }, 2000)
      } catch (error) {
        this.errorMessage = error.message || 'Erreur lors de l\'inscription'
      } finally {
        this.isLoading = false
      }
    },

    goBackToSelection() {
      this.$router.push('/inscription')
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
  padding: 40px;
  max-width: 500px;
  width: 100%;
  animation: slideUp 0.5s ease-out;
  max-height: 90vh;
  overflow-y: auto;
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
  margin-bottom: 30px;
}

.logo {
  height: 80px;
  margin-bottom: 18px;
  object-fit: contain;
  filter: drop-shadow(0 4px 8px rgba(247, 201, 2, 0.2));
}
.auth-container.auth-scaled {
  overflow-x: hidden;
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
  transition: color 0.3s;
}

.btn-back:hover {
  color: #0D1821;
}

.form-title {
  color: #0D1821;
  margin: 0 0 20px 0;
  font-size: 18px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
}

.message {
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 13px;
  display: flex;
  align-items: center;
  gap: 10px;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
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
  margin-bottom: 18px;
}

.form-group label {
  color: #0D1821;
  font-weight: 600;
  font-size: 13px;
  margin-bottom: 6px;
  display: block;
}

.auth-container.auth-scaled {
  overflow-x: hidden;
}

.required {
  color: #E74C3C;
}

.optional {
  color: #999;
  font-weight: 400;
}

.form-input {
  width: 100%;
  padding: 10px 12px;
  border: 2px solid #E0E0E0;
  border-radius: 8px;
  font-size: 13px;
  font-family: inherit;
  transition: all 0.3s;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #F7C902;
  box-shadow: 0 0 0 3px rgba(247, 201, 2, 0.1);
}

.email-input-group {
  position: relative;
  display: flex;
  align-items: center;
}

.email-input-group .form-input {
  padding-right: 40px;
}

.email-checking,
.email-valid,
.email-invalid {
  position: absolute;
  right: 12px;
  cursor: default;
}

.email-checking {
  color: #F7C902;
}

.email-valid {
  color: #27AE60;
}

.email-invalid {
  color: #E74C3C;
}

.password-input-group {
  position: relative;
  display: flex;
  align-items: center;
}

.password-input-group .form-input {
  padding-right: 40px;
}

.btn-toggle-password {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  font-size: 14px;
  transition: color 0.3s;
  padding: 0;
}

.btn-toggle-password:hover {
  color: #F7C902;
}

.password-hint {
  display: block;
  color: #999;
  font-size: 11px;
  margin-top: 4px;
}

.error-text {
  display: block;
  color: #E74C3C;
  font-size: 12px;
  margin-top: 4px;
}

.form-group.checkbox {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 8px;
}

.checkbox-input {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #F7C902;
  margin-top: 2px;
  flex-shrink: 0;
}

.form-group.checkbox label {
  margin: 0;
  font-weight: 400;
  font-size: 12px;
  margin-top: 2px;
}

.auth-link {
  color: #F7C902;
  text-decoration: none;
  transition: color 0.3s;
}

.auth-link:hover {
  box-sizing: border-box;
  color: #0D1821;
  text-decoration: underline;
}
.auth-container.auth-scaled {
  overflow-x: hidden;
}

.btn-submit {
  width: 100%;
  padding: 11px;
  background: linear-gradient(135deg, #F7C902 0%, #D4A50E 100%);
  color: #0D1821;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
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
  font-size: 13px;
}

@media (max-width: 600px) {
  .auth-card {
    padding: 25px;
  }

  .logo {
    height: 90px;
  }

  .form-title {
    font-size: 16px;
  }

  .form-input {
    font-size: 14px;
  }
}
</style>
