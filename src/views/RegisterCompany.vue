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

      <!-- Progress Indicator -->
      <div class="progress-section">
        <h3 class="form-title">
          <i class="fa fa-building"></i> Inscription Entreprise
        </h3>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: progressWidth }"></div>
        </div>
        <div class="step-indicators">
          <div class="step-indicator" :class="{ active: currentStep === 1, completed: currentStep > 1 }">
            <span class="step-number">1</span>
            <span class="step-label">Entreprise</span>
          </div>
          <div class="step-indicator" :class="{ active: currentStep === 2, completed: currentStep > 2 }">
            <span class="step-number">2</span>
            <span class="step-label">Admin</span>
          </div>
          <div class="step-indicator" :class="{ active: currentStep === 3 }">
            <span class="step-number">3</span>
            <span class="step-label">Recruteur</span>
          </div>
        </div>
      </div>

      <!-- Messages -->
      <div v-if="successMessage" class="message success-message">
        <i class="fa fa-check-circle"></i> {{ successMessage }}
      </div>
      <div v-if="errorMessage" class="message error-message">
        <i class="fa fa-exclamation-circle"></i> {{ errorMessage }}
      </div>

      <!-- Step 1: Company Information -->
      <form v-if="currentStep === 1" @submit.prevent="goToStep2" class="auth-form">
        <h4 class="step-title">Informations de l'Entreprise</h4>

        <div class="form-group">
          <label for="companyName">Nom de l'Entreprise <span class="required">*</span></label>
          <input 
            id="companyName"
            type="text" 
            v-model="formData.companyName" 
            placeholder="Acme Corporation" 
            class="form-input"
            @blur="validateField('companyName')"
            required
          />
          <small v-if="fieldErrors.companyName" class="error-text">
            {{ fieldErrors.companyName }}
          </small>
        </div>

        <div class="form-group">
          <label for="industry">Secteur d'Activité <span class="required">*</span></label>
          <select 
            id="industry"
            v-model="formData.industry" 
            class="form-input form-select"
            @change="handleIndustryChange"
            @blur="validateField('industry')"
            required
          >
            <option value="">-- Sélectionnez --</option>
            <option value="tech">Technologie</option>
            <option value="finance">Finance</option>
            <option value="healthcare">Santé</option>
            <option value="education">Éducation</option>
            <option value="retail">Commerce</option>
            <option value="manufacturing">Fabrication</option>
            <option value="services">Services</option>
            <option value="other">Autre</option>
          </select>
          <small v-if="fieldErrors.industry" class="error-text">
            {{ fieldErrors.industry }}
          </small>
        </div>

        <!-- Custom Industry Input -->
        <div v-if="formData.industry === 'other'" class="form-group custom-input-group">
          <label for="customIndustry">Spécifiez votre secteur <span class="required">*</span></label>
          <input 
            id="customIndustry"
            type="text" 
            v-model="formData.customIndustry" 
            placeholder="Ex: Agro-alimentaire" 
            class="form-input"
            @blur="validateField('customIndustry')"
            required
          />
          <small v-if="fieldErrors.customIndustry" class="error-text">
            {{ fieldErrors.customIndustry }}
          </small>
        </div>

        <div class="form-group">
          <label>Plan d'Abonnement <span class="required">*</span></label>
          <div class="plan-options">
            <label
              v-for="plan in subscriptionPlans"
              :key="plan.code"
              class="plan-option"
              :class="{ selected: formData.subscriptionPlan === plan.code }"
            >
              <input
                type="radio"
                name="subscriptionPlan"
                :value="plan.code"
                v-model="formData.subscriptionPlan"
                @change="validateField('subscriptionPlan')"
                required
              />
              <div class="plan-content">
                <strong>{{ plan.name }}</strong>
                <span>{{ plan.description }}</span>
                <small>{{ plan.monthlyPrice === 0 ? 'Gratuit' : `${plan.monthlyPrice}€/mois` }}</small>
              </div>
            </label>
          </div>
          <small v-if="fieldErrors.subscriptionPlan" class="error-text">
            {{ fieldErrors.subscriptionPlan }}
          </small>
        </div>

        <div class="form-group">
          <label for="companyEmail">Email Professionnel <span class="required">*</span></label>
          <div class="email-input-group">
            <input 
              id="companyEmail"
              type="email" 
              v-model="formData.companyEmail" 
              placeholder="contact@entreprise.com" 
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
          <small v-if="fieldErrors.companyEmail" class="error-text">
            {{ fieldErrors.companyEmail }}
          </small>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="phone">Téléphone <span class="required">*</span></label>
            <input 
              id="phone"
              type="tel" 
              v-model="formData.phone" 
              placeholder="+212 6XX XXX XXX" 
              class="form-input"
              @blur="validateField('phone')"
              required
            />
            <small v-if="fieldErrors.phone" class="error-text">
              {{ fieldErrors.phone }}
            </small>
          </div>

          <div class="form-group">
            <label for="employees">Nb. Employés <span class="required">*</span></label>
            <select 
              id="employees"
              v-model="formData.employees" 
              class="form-input form-select"
              @blur="validateField('employees')"
              required
            >
              <option value="">-- Sélectionnez --</option>
              <option value="1-10">1-10</option>
              <option value="11-50">11-50</option>
              <option value="51-200">51-200</option>
              <option value="201-500">201-500</option>
              <option value="500+">500+</option>
            </select>
            <small v-if="fieldErrors.employees" class="error-text">
              {{ fieldErrors.employees }}
            </small>
          </div>
        </div>

        <div class="form-group">
          <label for="address">Adresse <span class="required">*</span></label>
          <input 
            id="address"
            type="text" 
            v-model="formData.address" 
            placeholder="123 Rue Principal" 
            class="form-input"
            @blur="validateField('address')"
            required
          />
          <small v-if="fieldErrors.address" class="error-text">
            {{ fieldErrors.address }}
          </small>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="city">Ville <span class="required">*</span></label>
            <input 
              id="city"
              type="text" 
              v-model="formData.city" 
              placeholder="Casablanca" 
              class="form-input"
              @blur="validateField('city')"
              required
            />
            <small v-if="fieldErrors.city" class="error-text">
              {{ fieldErrors.city }}
            </small>
          </div>

          <div class="form-group">
            <label for="postalCode">Code Postal <span class="required">*</span></label>
            <input 
              id="postalCode"
              type="text" 
              v-model="formData.postalCode" 
              placeholder="20000" 
              class="form-input"
              @blur="validateField('postalCode')"
              required
            />
            <small v-if="fieldErrors.postalCode" class="error-text">
              {{ fieldErrors.postalCode }}
            </small>
          </div>
        </div>

        <div class="form-group">
          <label for="description">Description (optionnel)</label>
          <textarea 
            id="description"
            v-model="formData.description" 
            placeholder="Décrivez votre entreprise..." 
            class="form-input"
            rows="3"
            maxlength="500"
          ></textarea>
          <small class="char-count">{{ formData.description.length }}/500</small>
        </div>

        <!-- Navigation -->
        <div class="form-actions">
          <button type="submit" class="btn-submit">
            Continuer <i class="fa fa-arrow-right"></i>
          </button>
        </div>
      </form>

      <!-- Step 2: Admin Account -->
      <form v-else-if="currentStep === 2" @submit.prevent="goToStep3" class="auth-form">
        <h4 class="step-title">Compte Administrateur</h4>
        <p class="step-description">Créez le compte administrateur de l'entreprise</p>

        <div class="form-row">
          <div class="form-group">
            <label for="adminFirstName">Prénom <span class="required">*</span></label>
            <input 
              id="adminFirstName"
              type="text" 
              v-model="formData.adminFirstName" 
              placeholder="Jean" 
              class="form-input"
              @blur="validateField('adminFirstName')"
              required
            />
            <small v-if="fieldErrors.adminFirstName" class="error-text">
              {{ fieldErrors.adminFirstName }}
            </small>
          </div>

          <div class="form-group">
            <label for="adminLastName">Nom <span class="required">*</span></label>
            <input 
              id="adminLastName"
              type="text" 
              v-model="formData.adminLastName" 
              placeholder="Dupont" 
              class="form-input"
              @blur="validateField('adminLastName')"
              required
            />
            <small v-if="fieldErrors.adminLastName" class="error-text">
              {{ fieldErrors.adminLastName }}
            </small>
          </div>
        </div>

        <div class="form-group">
          <label for="adminEmail">Email <span class="required">*</span></label>
          <input 
            id="adminEmail"
            type="email" 
            v-model="formData.adminEmail" 
            placeholder="admin@entreprise.com" 
            class="form-input"
            @blur="validateField('adminEmail')"
            required
          />
          <small v-if="fieldErrors.adminEmail" class="error-text">
            {{ fieldErrors.adminEmail }}
          </small>
        </div>

        <div class="form-group">
          <label for="adminPassword">Mot de passe <span class="required">*</span></label>
          <div class="password-input-group">
            <input 
              :type="showAdminPassword ? 'text' : 'password'" 
              id="adminPassword"
              v-model="formData.adminPassword" 
              placeholder="••••••••" 
              class="form-input"
              @blur="validateField('adminPassword')"
              required
            />
            <button 
              type="button" 
              @click="showAdminPassword = !showAdminPassword" 
              class="btn-toggle-password"
            >
              <i :class="showAdminPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
            </button>
          </div>
          <small v-if="fieldErrors.adminPassword" class="error-text">
            {{ fieldErrors.adminPassword }}
          </small>
          <small class="password-hint">Min 8 caractères, 1 majuscule, 1 chiffre</small>
        </div>

        <div class="form-group">
          <label for="adminConfirmPassword">Confirmer mot de passe <span class="required">*</span></label>
          <div class="password-input-group">
            <input 
              :type="showAdminConfirmPassword ? 'text' : 'password'" 
              id="adminConfirmPassword"
              v-model="formData.adminConfirmPassword" 
              placeholder="••••••••" 
              class="form-input"
              @blur="validateField('adminConfirmPassword')"
              required
            />
            <button 
              type="button" 
              @click="showAdminConfirmPassword = !showAdminConfirmPassword" 
              class="btn-toggle-password"
            >
              <i :class="showAdminConfirmPassword ? 'fa fa-eye-slash' : 'fa fa-eye'"></i>
            </button>
          </div>
          <small v-if="fieldErrors.adminConfirmPassword" class="error-text">
            {{ fieldErrors.adminConfirmPassword }}
          </small>
        </div>

        <!-- Navigation -->
        <div class="form-actions">
          <button type="button" @click="currentStep = 1" class="btn-secondary">
            <i class="fa fa-arrow-left"></i> Retour
          </button>
          <button type="submit" class="btn-submit">
            Continuer <i class="fa fa-arrow-right"></i>
          </button>
        </div>
      </form>

      <!-- Step 3: First Recruiter (Optional) -->
      <form v-else-if="currentStep === 3" @submit.prevent="handleRegister" class="auth-form">
        <h4 class="step-title">Ajouter un Recruteur (Optionnel)</h4>
        <p class="step-description">Créez le premier profil recruteur de votre équipe</p>

        <div class="checkbox-toggle">
          <input 
            id="skipRecruiter"
            type="checkbox" 
            v-model="skipRecruiter" 
            class="checkbox-input"
          />
          <label for="skipRecruiter">Ignorer cette étape pour le moment</label>
        </div>

        <!-- Recruiter Form (Hidden if Skip) -->
        <div v-if="!skipRecruiter" class="recruiter-form-section">
          <div class="form-row">
            <div class="form-group">
              <label for="recruiterFirstName">Prénom <span class="required">*</span></label>
              <input 
                id="recruiterFirstName"
                type="text" 
                v-model="formData.recruiterFirstName" 
                placeholder="Marie" 
                class="form-input"
                @blur="validateField('recruiterFirstName')"
                :required="!skipRecruiter"
              />
              <small v-if="fieldErrors.recruiterFirstName" class="error-text">
                {{ fieldErrors.recruiterFirstName }}
              </small>
            </div>

            <div class="form-group">
              <label for="recruiterLastName">Nom <span class="required">*</span></label>
              <input 
                id="recruiterLastName"
                type="text" 
                v-model="formData.recruiterLastName" 
                placeholder="Martin" 
                class="form-input"
                @blur="validateField('recruiterLastName')"
                :required="!skipRecruiter"
              />
              <small v-if="fieldErrors.recruiterLastName" class="error-text">
                {{ fieldErrors.recruiterLastName }}
              </small>
            </div>
          </div>

          <div class="form-group">
            <label for="recruiterEmail">Email <span class="required">*</span></label>
            <input 
              id="recruiterEmail"
              type="email" 
              v-model="formData.recruiterEmail" 
              placeholder="marie@entreprise.com" 
              class="form-input"
              @blur="validateField('recruiterEmail')"
              :required="!skipRecruiter"
            />
            <small v-if="fieldErrors.recruiterEmail" class="error-text">
              {{ fieldErrors.recruiterEmail }}
            </small>
          </div>

          <div class="form-group">
            <label for="recruiterDepartment">Département <span class="required">*</span></label>
            <select 
              id="recruiterDepartment"
              v-model="formData.recruiterDepartment" 
              class="form-input form-select"
              @blur="validateField('recruiterDepartment')"
              :required="!skipRecruiter"
            >
              <option value="">-- Sélectionnez --</option>
              <option value="hr">Ressources Humaines</option>
              <option value="it">Informatique</option>
              <option value="sales">Ventes</option>
              <option value="marketing">Marketing</option>
              <option value="operations">Opérations</option>
              <option value="finance">Finance</option>
              <option value="other">Autre</option>
            </select>
            <small v-if="fieldErrors.recruiterDepartment" class="error-text">
              {{ fieldErrors.recruiterDepartment }}
            </small>
          </div>

          <!-- Custom Department Input -->
          <div v-if="formData.recruiterDepartment === 'other'" class="form-group custom-input-group">
            <label for="customDepartment">Spécifiez le département <span class="required">*</span></label>
            <input 
              id="customDepartment"
              type="text" 
              v-model="formData.customDepartment" 
              placeholder="Ex: Support Client" 
              class="form-input"
              @blur="validateField('customDepartment')"
              :required="!skipRecruiter && formData.recruiterDepartment === 'other'"
            />
            <small v-if="fieldErrors.customDepartment" class="error-text">
              {{ fieldErrors.customDepartment }}
            </small>
          </div>
        </div>

        <!-- Terms -->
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

        <!-- Navigation -->
        <div class="form-actions">
          <button type="button" @click="currentStep = 2" class="btn-secondary">
            <i class="fa fa-arrow-left"></i> Retour
          </button>
          <button type="submit" class="btn-submit" :disabled="isLoading">
            <span v-if="!isLoading">
              <i class="fa fa-check"></i> Terminer l'Inscription
            </span>
            <span v-else>
              <i class="fa fa-spinner fa-spin"></i> Inscription...
            </span>
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import logoUrl from '@/assets/Logo_NovaHire.png'

export default {
  name: 'RegisterCompany',
  data() {
    return {
      logoUrl,
      currentStep: 1,
      skipRecruiter: false,
      formData: {
        // Company
        companyName: '',
        industry: '',
        customIndustry: '',
        subscriptionPlan: '',
        companyEmail: '',
        phone: '',
        employees: '',
        address: '',
        city: '',
        postalCode: '',
        description: '',
        // Admin
        adminFirstName: '',
        adminLastName: '',
        adminEmail: '',
        adminPassword: '',
        adminConfirmPassword: '',
        // Recruiter
        recruiterFirstName: '',
        recruiterLastName: '',
        recruiterEmail: '',
        recruiterDepartment: '',
        customDepartment: '',
        // Terms
        agreeToTerms: false
      },
      fieldErrors: {},
      showAdminPassword: false,
      showAdminConfirmPassword: false,
      successMessage: '',
      errorMessage: '',
      isLoading: false,
      emailChecking: false,
      emailValid: null,
      subscriptionPlans: [
        {
          code: 'free',
          name: 'Free',
          description: 'Plan gratuit pour découvrir la plateforme',
          monthlyPrice: 0
        },
        {
          code: 'starter',
          name: 'Starter',
          description: 'Pour les petites entreprises',
          monthlyPrice: 49
        },
        {
          code: 'professional',
          name: 'Professional',
          description: 'Pour les entreprises en croissance',
          monthlyPrice: 99
        },
        {
          code: 'enterprise',
          name: 'Enterprise',
          description: 'Solution sur mesure pour grandes entreprises',
          monthlyPrice: 299
        }
      ]
    }
  },
  computed: {
    progressWidth() {
      return `${(this.currentStep / 3) * 100}%`
    }
  },
  methods: {
    validateField(fieldName) {
      this.fieldErrors[fieldName] = ''

      switch (fieldName) {
        // Company Fields
        case 'companyName':
          if (!this.formData.companyName.trim()) {
            this.fieldErrors.companyName = 'Le nom est requis'
          } else if (this.formData.companyName.trim().length < 2) {
            this.fieldErrors.companyName = 'Min 2 caractères'
          }
          break

        case 'industry':
          if (!this.formData.industry) {
            this.fieldErrors.industry = 'Sélectionnez un secteur'
          } else if (this.formData.industry !== 'other') {
            this.fieldErrors.customIndustry = ''
          }
          break

        case 'customIndustry':
          if (this.formData.industry === 'other' && !this.formData.customIndustry.trim()) {
            this.fieldErrors.customIndustry = 'Spécifiez votre secteur'
          }
          break

        case 'subscriptionPlan':
          if (!this.formData.subscriptionPlan) {
            this.fieldErrors.subscriptionPlan = 'Sélectionnez un plan'
          }
          break

        case 'companyEmail':
          if (!this.formData.companyEmail) {
            this.fieldErrors.companyEmail = 'Email requis'
          }
          break

        case 'phone':
          if (!this.formData.phone) {
            this.fieldErrors.phone = 'Téléphone requis'
          } else if (this.formData.phone.length < 10) {
            this.fieldErrors.phone = 'Téléphone invalide'
          }
          break

        case 'employees':
          if (!this.formData.employees) {
            this.fieldErrors.employees = 'Sélectionnez'
          }
          break

        case 'address':
          if (!this.formData.address.trim()) {
            this.fieldErrors.address = 'Adresse requise'
          }
          break

        case 'city':
          if (!this.formData.city.trim()) {
            this.fieldErrors.city = 'Ville requise'
          }
          break

        case 'postalCode':
          if (!this.formData.postalCode.trim()) {
            this.fieldErrors.postalCode = 'Code requis'
          }
          break

        // Admin Fields
        case 'adminFirstName':
          if (!this.formData.adminFirstName.trim()) {
            this.fieldErrors.adminFirstName = 'Prénom requis'
          }
          break

        case 'adminLastName':
          if (!this.formData.adminLastName.trim()) {
            this.fieldErrors.adminLastName = 'Nom requis'
          }
          break

        case 'adminEmail':
          if (!this.formData.adminEmail) {
            this.fieldErrors.adminEmail = 'Email requis'
          }
          break

        case 'adminPassword':
          if (!this.formData.adminPassword) {
            this.fieldErrors.adminPassword = 'Mot de passe requis'
          } else if (this.formData.adminPassword.length < 8) {
            this.fieldErrors.adminPassword = 'Min 8 caractères'
          } else if (!/[A-Z]/.test(this.formData.adminPassword)) {
            this.fieldErrors.adminPassword = 'Min 1 majuscule'
          } else if (!/\d/.test(this.formData.adminPassword)) {
            this.fieldErrors.adminPassword = 'Min 1 chiffre'
          }
          break

        case 'adminConfirmPassword':
          if (this.formData.adminConfirmPassword !== this.formData.adminPassword) {
            this.fieldErrors.adminConfirmPassword = 'Mots de passe non identiques'
          }
          break

        // Recruiter Fields
        case 'recruiterFirstName':
          if (!this.skipRecruiter && !this.formData.recruiterFirstName.trim()) {
            this.fieldErrors.recruiterFirstName = 'Prénom requis'
          }
          break

        case 'recruiterLastName':
          if (!this.skipRecruiter && !this.formData.recruiterLastName.trim()) {
            this.fieldErrors.recruiterLastName = 'Nom requis'
          }
          break

        case 'recruiterEmail':
          if (!this.skipRecruiter && !this.formData.recruiterEmail) {
            this.fieldErrors.recruiterEmail = 'Email requis'
          }
          break

        case 'recruiterDepartment':
          if (!this.skipRecruiter && !this.formData.recruiterDepartment) {
            this.fieldErrors.recruiterDepartment = 'Département requis'
          }
          break

        case 'customDepartment':
          if (!this.skipRecruiter && this.formData.recruiterDepartment === 'other' && !this.formData.customDepartment.trim()) {
            this.fieldErrors.customDepartment = 'Spécifiez le département'
          }
          break

        case 'agreeToTerms':
          if (!this.formData.agreeToTerms) {
            this.fieldErrors.agreeToTerms = 'Vous devez accepter'
          }
          break
      }
    },

    validateEmail() {
      if (!this.formData.companyEmail) {
        this.fieldErrors.companyEmail = 'Email requis'
        this.emailValid = false
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.formData.companyEmail)) {
        this.fieldErrors.companyEmail = 'Email invalide'
        this.emailValid = false
        return
      }

      this.emailChecking = true
      setTimeout(() => {
        this.emailChecking = false
        this.emailValid = true
        this.fieldErrors.companyEmail = ''
      }, 800)
    },

    validateStep(step) {
      const fieldsToCheck = {
        1: ['companyName', 'industry', 'subscriptionPlan', 'companyEmail', 'phone', 'employees', 'address', 'city', 'postalCode'],
        2: ['adminFirstName', 'adminLastName', 'adminEmail', 'adminPassword', 'adminConfirmPassword'],
        3: ['agreeToTerms']
      }

      fieldsToCheck[step].forEach(field => this.validateField(field))

      if (step === 1) {
        if (this.formData.industry === 'other') {
          this.validateField('customIndustry')
        } else {
          this.formData.customIndustry = ''
          this.fieldErrors.customIndustry = ''
        }
      }

      return Object.keys(this.fieldErrors).every(key => !this.fieldErrors[key])
    },

    handleIndustryChange() {
      this.validateField('industry')
      if (this.formData.industry !== 'other') {
        this.formData.customIndustry = ''
        this.fieldErrors.customIndustry = ''
      }
    },

    goToStep2() {
      if (this.validateStep(1)) {
        this.currentStep = 2
        this.errorMessage = ''
      } else {
        this.errorMessage = 'Veuillez corriger les erreurs'
        window.scrollTo(0, 0)
      }
    },

    goToStep3() {
      if (this.validateStep(2)) {
        this.currentStep = 3
        this.errorMessage = ''
      } else {
        this.errorMessage = 'Veuillez corriger les erreurs'
        window.scrollTo(0, 0)
      }
    },

    async handleRegister() {
      if (!this.validateStep(3)) {
        this.errorMessage = 'Veuillez accepter les conditions'
        return
      }

      if (!this.skipRecruiter) {
        const recruiterFields = ['recruiterFirstName', 'recruiterLastName', 'recruiterEmail', 'recruiterDepartment']
        recruiterFields.forEach(field => this.validateField(field))
        if (!Object.keys(this.fieldErrors).length === 0) {
          this.errorMessage = 'Veuillez corriger les erreurs'
          return
        }
      }

      this.errorMessage = ''
      this.isLoading = true

      try {
        // TODO: Call registration API with all form data
        await new Promise(resolve => setTimeout(resolve, 2000))

        const selectedPlan = this.subscriptionPlans.find(plan => plan.code === this.formData.subscriptionPlan)
        const isPaidPlan = !!selectedPlan && selectedPlan.monthlyPrice > 0

        this.successMessage = isPaidPlan
          ? 'Inscription réussie! Redirection vers le paiement...'
          : 'Inscription réussie! Redirection...'
        setTimeout(() => {
          localStorage.setItem('userRole', 'company')
          localStorage.setItem('authToken', 'demo-session-token')

          if (isPaidPlan) {
            this.$router.push({
              name: 'CompanyPayment',
              query: {
                plan: selectedPlan.name,
                amount: selectedPlan.monthlyPrice.toString(),
                company: this.formData.companyName
              }
            })
            return
          }

          this.$router.push('/dashboard')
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
  max-width: 550px;
  width: 100%;
  animation: slideUp 0.5s ease-out;
  max-height: 90vh;
  box-sizing: border-box;
  overflow-y: auto;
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
  margin-bottom: 25px;
}

.logo {
  height: 80px;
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
  transition: color 0.3s;
}

.btn-back:hover {
  color: #0D1821;
}

.progress-section {
  margin-bottom: 25px;
}

.form-title {
  color: #0D1821;
  margin: 0 0 15px 0;
  font-size: 18px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
}

.progress-bar {
  height: 6px;
  background: #E0E0E0;
  border-radius: 3px;
  margin-bottom: 15px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #F7C902 0%, #D4A50E 100%);
  transition: width 0.3s ease;
}

.step-indicators {
  display: flex;
  justify-content: space-around;
}

.step-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  opacity: 0.5;
  transition: opacity 0.3s;
}

.step-indicator.active {
  opacity: 1;
}

.step-indicator.completed {
  opacity: 1;
}

.step-number {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #E0E0E0;
  color: #0D1821;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 13px;
  transition: all 0.3s;
}

.step-indicator.active .step-number {
  background: #F7C902;
  box-shadow: 0 0 0 4px rgba(247, 201, 2, 0.2);
}

.step-indicator.completed .step-number {
  background: #27AE60;
  color: transparent;
  position: relative;
}

.step-indicator.completed .step-number:before {
  content: '';
  width: 6px;
  height: 12px;
  border-right: 2px solid white;
  border-bottom: 2px solid white;
  transform: rotate(45deg);
  position: absolute;
  top: 7px;
}

.step-label {
  font-size: 12px;
  font-weight: 500;
  color: #666;
}

.step-indicator.active .step-label {
  color: #0D1821;
  font-weight: 600;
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

.step-title {
  color: #0D1821;
  margin: 0 0 6px 0;
  font-size: 16px;
  font-weight: 600;
}

.step-description {
  color: #666;
  margin: 0 0 20px 0;
  font-size: 13px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group label {
  color: #0D1821;
  font-weight: 600;
  font-size: 13px;
  margin-bottom: 6px;
  display: block;
}

.required {
  color: #E74C3C;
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

.form-select {
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 18px;
  padding-right: 35px;
  color: #0D1821;
}

.form-select option {
  color: #0D1821;
  background: #FFFFFF;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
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
  font-size: 14px;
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

textarea {
  resize: vertical;
  font-family: inherit;
}

.char-count {
  display: block;
  color: #999;
  font-size: 11px;
  text-align: right;
  margin-top: 4px;
}

.error-text {
  display: block;
  color: #E74C3C;
  font-size: 12px;
  margin-top: 4px;
}

.checkbox-toggle {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 15px;
  background: #F9F9F9;
  border-radius: 8px;
  margin-bottom: 20px;
}

.checkbox-input {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #F7C902;
  flex-shrink: 0;
}

.checkbox-toggle label {
  margin: 0;
  font-weight: 500;
  font-size: 13px;
  cursor: pointer;
}

.recruiter-form-section {
  padding: 15px;
  background: #F9F9F9;
  border-radius: 8px;
  margin-bottom: 20px;
}

.custom-input-group {
  animation: slideDown 0.3s ease-out;
  padding: 12px;
  background: rgba(247, 201, 2, 0.08);
  border-radius: 8px;
  border-left: 3px solid #F7C902;
}

.plan-options {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  margin-top: 8px;
}

.plan-option {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  border: 2px solid #E0E0E0;
  border-radius: 8px;
  padding: 10px 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #FFFFFF;
}

.plan-option:hover {
  border-color: #F7C902;
  background: #FFF9E6;
}

.plan-option.selected {
  border-color: #F7C902;
  background: #FFF9E6;
}

.plan-option input[type='radio'] {
  margin-top: 2px;
  accent-color: #F7C902;
}

.plan-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.plan-content strong {
  color: #0D1821;
  font-size: 13px;
}

.plan-content span {
  color: #666;
  font-size: 12px;
}

.plan-content small {
  color: #0D1821;
  font-weight: 600;
  font-size: 12px;
}

.form-group.checkbox {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 8px;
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
  font-weight: 500;
}
.auth-link:hover {
  color: #0D1821;
  text-decoration: underline;
}

.form-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 30px;
}

.btn-submit,
.btn-secondary {
  padding: 11px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-submit {
  background: linear-gradient(135deg, #F7C902 0%, #D4A50E 100%);
  color: #0D1821;
  grid-column: span 2;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(247, 201, 2, 0.4);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-secondary {
  background: #E0E0E0;
  color: #0D1821;
}

.btn-secondary:hover {
  background: #D0D0D0;
  transform: translateY(-2px);
}

.auth-footer {
  text-align: center;
  color: #666;
  font-size: 13px;
  margin-top: 20px;
}

@media (max-width: 600px) {
  .auth-card {
    padding: 25px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    grid-template-columns: 1fr;
  }

  .btn-submit {
    grid-column: span 1;
  }

  .logo {
    height: 90px;
  }

  .form-title {
    font-size: 16px;
  }
}
</style>
