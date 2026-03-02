<template>
  <div class="dashboard-layout">
    <Sidebar
      active-item="parametres"
      :collapsible="true"
      :collapsed="sidebarCollapsed"
      @toggle-collapse="sidebarCollapsed = !sidebarCollapsed"
    />

    <main class="main-content" :class="{ collapsed: sidebarCollapsed }">
      <header class="topbar">
        <div>
          <h1 class="page-title">Paramètre</h1>
          <p class="page-subtitle">Espace réservé à la configuration administrateur</p>
        </div>
      </header>

      <div class="page-body">
        <section class="settings-shell">
          <div class="intro-block">
            <h2 class="section-title">Configuration de l'Entreprise</h2>
            <p class="section-desc">
              Gérez l'identité visuelle de votre espace Recruteur, suivez votre consommation IA et administrez votre équipe.
            </p>
          </div>

          <div class="tabs-bar">
            <button
              class="tab-btn"
              :class="{ active: activeTab === 'branding' }"
              @click="activeTab = 'branding'"
            >
              Identité & Branding
            </button>
            <button
              class="tab-btn"
              :class="{ active: activeTab === 'plan' }"
              @click="activeTab = 'plan'"
            >
              Forfait
            </button>
            <button
              class="tab-btn"
              :class="{ active: activeTab === 'team' }"
              @click="activeTab = 'team'"
            >
              Équipe & Recruteurs
            </button>
          </div>

          <div v-if="activeTab === 'branding'" class="card-panel">
            <h3 class="panel-title">Identité Visuelle</h3>
            <p class="panel-subtitle">Personnalisez comment vos candidats et recruteurs voient votre entreprise.</p>

            <div class="branding-grid">
              <div class="logo-col">
                <label class="field-label">Logo de l'entreprise</label>
                <input
                  ref="logoInput"
                  class="hidden-file-input"
                  type="file"
                  accept="image/png,image/jpeg,image/jpg"
                  @change="handleLogoUpload"
                >
                <button class="logo-uploader" type="button" @click="openLogoPicker">
                  <img v-if="branding.logoPreviewUrl" :src="branding.logoPreviewUrl" alt="Logo entreprise" class="logo-preview">
                  <template v-else>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                    <span>Modifier</span>
                  </template>
                </button>
                <small v-if="branding.logoFileName" class="logo-name">{{ branding.logoFileName }}</small>
                <small v-if="brandingError" class="error-text">{{ brandingError }}</small>
                <small class="hint">PNG ou JPG recommandé.<br>Taille max 2Mo.</small>
              </div>

              <div class="fields-col">
                <div class="form-group">
                  <label class="field-label" for="companyDisplayName">Nom d'affichage</label>
                  <input id="companyDisplayName" v-model="branding.displayName" class="field-input" type="text">
                </div>
                <div class="form-group">
                  <label class="field-label" for="companyDescription">Description courte</label>
                  <textarea id="companyDescription" v-model="branding.shortDescription" class="field-input field-textarea" rows="3"></textarea>
                </div>
              </div>
            </div>

            

            <div class="actions-row">
              <button class="btn-secondary" type="button" @click="resetBranding">Annuler</button>
              <button class="btn-primary" type="button" @click="saveBranding">Enregistrer les modifications</button>
            </div>
          </div>

          <div v-else-if="activeTab === 'plan'" class="card-panel">
            <div class="plan-topbar">
              <div>
                <h3 class="panel-title">Forfait</h3>
                <p class="panel-subtitle">Choisissez le plan adapté à votre entreprise et comparez vos limites.</p>
              </div>

              <div class="billing-toggle" role="group" aria-label="Périodicité de facturation">
                <button
                  type="button"
                  class="billing-btn"
                  :class="{ active: billingCycle === 'monthly' }"
                  @click="billingCycle = 'monthly'"
                >
                  Mensuel
                </button>
                <button
                  type="button"
                  class="billing-btn"
                  :class="{ active: billingCycle === 'annual' }"
                  @click="billingCycle = 'annual'"
                >
                  Annuel
                </button>
              </div>
            </div>

            <div class="current-plan-box" v-if="currentPlan">
              <div>
                <p class="current-label">Plan actuel</p>
                <h4>{{ currentPlan.name }}</h4>
                <p>{{ currentPlan.description }}</p>
              </div>
              <div class="current-price">
                <strong>{{ formatPrice(billingCycle === 'monthly' ? currentPlan.monthlyPrice : currentPlan.annualPrice) }}</strong>
                <span>{{ billingCycle === 'monthly' ? '/mois' : '/an' }}</span>
              </div>
            </div>

            <div class="plans-grid">
              <article
                v-for="plan in subscriptionPlans"
                :key="plan.id"
                class="plan-card"
                :class="{ selected: selectedPlanName === plan.name, current: currentPlanName === plan.name }"
              >
                <div class="plan-head">
                  <div>
                    <h4>{{ plan.name }}</h4>
                    <p>{{ plan.description }}</p>
                  </div>
                  <span class="badge-current" v-if="currentPlanName === plan.name">Actuel</span>
                </div>

                <div class="plan-price">
                  <span class="amount">{{ formatPrice(billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice) }}</span>
                  <span class="period">{{ billingCycle === 'monthly' ? '/mois' : '/an' }}</span>
                </div>

                <div class="plan-limits">
                  <div class="limit-item">
                    <span>Utilisateurs max</span>
                    <strong>{{ plan.maxUsers }}</strong>
                  </div>
                  <div class="limit-item">
                    <span>Offres d'emploi max</span>
                    <strong>{{ plan.maxJobOffers }}</strong>
                  </div>
                </div>

                <ul class="features-list">
                  <li v-for="feature in plan.features" :key="feature">{{ feature }}</li>
                </ul>

                <button
                  type="button"
                  class="btn-plan"
                  :disabled="currentPlanName === plan.name"
                  @click="selectedPlanName = plan.name"
                >
                  {{ currentPlanName === plan.name ? 'Plan actif' : 'Choisir ce plan' }}
                </button>
              </article>
            </div>

            <div class="actions-row">
              <button class="btn-secondary" type="button" @click="selectedPlanName = currentPlanName">Annuler</button>
              <button class="btn-primary" type="button" @click="applyPlan" :disabled="selectedPlanName === currentPlanName">
                Enregistrer le forfait
              </button>
            </div>
          </div>

          <div v-else class="card-panel">
            <div class="team-header">
              <div>
                <h3 class="panel-title">Équipe & Recruteurs</h3>
                <p class="panel-subtitle">Ajoutez plusieurs recruteurs par département et gérez leurs accès.</p>
              </div>
            </div>

            <div class="add-form">
              <div class="form-row">
                <div class="form-group">
                  <label class="field-label" for="dep">Département</label>
                  <input id="dep" v-model="newRecruiter.department" class="field-input" type="text" placeholder="Ex: Marketing, Tech, RH">
                </div>
                <div class="form-group">
                  <label class="field-label" for="fname">Prénom</label>
                  <input id="fname" v-model="newRecruiter.firstName" class="field-input" type="text">
                </div>
                <div class="form-group">
                  <label class="field-label" for="lname">Nom</label>
                  <input id="lname" v-model="newRecruiter.lastName" class="field-input" type="text">
                </div>
              </div>

              <div class="form-row form-row-bottom">
                <div class="form-group grow">
                  <label class="field-label" for="email">Email pro</label>
                  <input id="email" v-model="newRecruiter.email" class="field-input" type="email" placeholder="prenom.nom@entreprise.com">
                </div>
                <div class="form-group grow">
                  <label class="field-label" for="password">Assigner mot de passe</label>
                  <input id="password" v-model="newRecruiter.password" class="field-input" type="password" placeholder="Minimum 8 caractères">
                </div>
                <button class="btn-primary" type="button" @click="addRecruiter">Ajouter recruteur</button>
              </div>
            </div>

            <p v-if="teamError" class="error-text">{{ teamError }}</p>

            <div class="departments-list" v-if="groupedRecruiters.length">
              <div class="department-card" v-for="group in groupedRecruiters" :key="group.department">
                <div class="department-head">
                  <h4>{{ group.department }}</h4>
                  <span>{{ group.items.length }} recruteur(s)</span>
                </div>

                <table class="recruiters-table">
                  <thead>
                    <tr>
                      <th>Nom</th>
                      <th>Email</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="item in group.items" :key="item.id">
                      <td>{{ item.firstName }} {{ item.lastName }}</td>
                      <td>{{ item.email }}</td>
                      <td class="td-actions">
                        <button class="btn-link-danger" type="button" @click="removeRecruiter(item.id)">Supprimer</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <p v-else class="empty-text">Aucun recruteur ajouté pour le moment.</p>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
import Sidebar from '@/components/Sidebar.vue'

export default {
  name: 'Parametres',
  components: {
    Sidebar
  },
  beforeUnmount() {
    if (this.logoObjectUrl) {
      URL.revokeObjectURL(this.logoObjectUrl)
    }
  },
  data() {
    return {
      sidebarCollapsed: false,
      activeTab: 'branding',
      brandingError: '',
      logoObjectUrl: null,
      branding: {
        displayName: 'TechCorp Tunisia',
        shortDescription: "Agence de design d'intérieur haut de gamme spécialisée dans l'aménagement d'espaces résidentiels et commerciaux de luxe.",
        themeColor: '#34495E',
        logoPreviewUrl: '',
        logoFileName: ''
      },
      initialBranding: {
        displayName: 'TechCorp Tunisia',
        shortDescription: "Agence de design d'intérieur haut de gamme spécialisée dans l'aménagement d'espaces résidentiels et commerciaux de luxe.",
        themeColor: '#34495E',
        logoPreviewUrl: '',
        logoFileName: ''
      },
      themeColors: ['#34495E', '#18B57D', '#7786F2', '#F2B35E', '#EE8D9A', '#6AB9E6'],
      billingCycle: 'monthly',
      currentPlanName: 'Starter',
      selectedPlanName: 'Starter',
      subscriptionPlans: [
        {
          id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
          name: 'Free',
          description: 'Plan gratuit pour découvrir la plateforme',
          monthlyPrice: 0,
          annualPrice: 0,
          maxUsers: 5,
          maxJobOffers: 3,
          features: [
            "Offres d'emploi basiques",
            'Candidatures illimitées',
            'Support email'
          ]
        },
        {
          id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
          name: 'Starter',
          description: 'Pour les petites entreprises',
          monthlyPrice: 49,
          annualPrice: 499,
          maxUsers: 10,
          maxJobOffers: 10,
          features: [
            'Tout du plan Free',
            'Branding personnalisé',
            'Analyses basiques',
            'Support prioritaire'
          ]
        },
        {
          id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
          name: 'Professional',
          description: 'Pour les entreprises en croissance',
          monthlyPrice: 99,
          annualPrice: 999,
          maxUsers: 25,
          maxJobOffers: 25,
          features: [
            'Tout du plan Starter',
            'IA Scoring des candidats',
            'API Access',
            'Multi-utilisateurs avancé',
            'Support téléphonique'
          ]
        },
        {
          id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
          name: 'Enterprise',
          description: 'Solution sur mesure pour grandes entreprises',
          monthlyPrice: 299,
          annualPrice: 2999,
          maxUsers: 100,
          maxJobOffers: 100,
          features: [
            'Tout du plan Professional',
            'SSO',
            'Audit logs',
            'SLA garantie',
            'Compte dédié',
            'Formation'
          ]
        }
      ],
      newRecruiter: {
        department: '',
        firstName: '',
        lastName: '',
        email: '',
        password: ''
      },
      teamError: '',
      recruiters: [
        { id: 1, department: 'Tech', firstName: 'Nour', lastName: 'Mansouri', email: 'nour.mansouri@entreprise.com' },
        { id: 2, department: 'Tech', firstName: 'Sami', lastName: 'Jebali', email: 'sami.jebali@entreprise.com' },
        { id: 3, department: 'Marketing', firstName: 'Lina', lastName: 'Trabelsi', email: 'lina.trabelsi@entreprise.com' }
      ]
    }
  },
  computed: {
    currentPlan() {
      return this.subscriptionPlans.find((plan) => plan.name === this.currentPlanName) || null
    },
    groupedRecruiters() {
      const grouped = this.recruiters.reduce((acc, item) => {
        const dep = item.department.trim()
        if (!acc[dep]) {
          acc[dep] = []
        }
        acc[dep].push(item)
        return acc
      }, {})

      return Object.keys(grouped)
        .sort((a, b) => a.localeCompare(b))
        .map((department) => ({
          department,
          items: grouped[department]
        }))
    }
  },
  methods: {
    openLogoPicker() {
      this.$refs.logoInput?.click()
    },
    handleLogoUpload(event) {
      const [file] = event.target.files || []
      this.brandingError = ''

      if (!file) {
        return
      }

      const acceptedTypes = ['image/png', 'image/jpeg', 'image/jpg']
      if (!acceptedTypes.includes(file.type)) {
        this.brandingError = 'Format invalide. Utilisez PNG ou JPG.'
        event.target.value = ''
        return
      }

      const maxSize = 2 * 1024 * 1024
      if (file.size > maxSize) {
        this.brandingError = 'Fichier trop volumineux. Taille max 2Mo.'
        event.target.value = ''
        return
      }

      if (this.logoObjectUrl) {
        URL.revokeObjectURL(this.logoObjectUrl)
      }

      const objectUrl = URL.createObjectURL(file)
      this.logoObjectUrl = objectUrl
      this.branding.logoPreviewUrl = objectUrl
      this.branding.logoFileName = file.name
    },
    formatPrice(value) {
      return `${value}€`
    },
    applyPlan() {
      this.currentPlanName = this.selectedPlanName
    },
    resetBranding() {
      this.brandingError = ''

      if (this.logoObjectUrl) {
        URL.revokeObjectURL(this.logoObjectUrl)
        this.logoObjectUrl = null
      }

      this.branding = { ...this.initialBranding }

      if (this.branding.logoPreviewUrl) {
        this.logoObjectUrl = this.branding.logoPreviewUrl
      }
    },
    saveBranding() {
      this.initialBranding = { ...this.branding }
    },
    addRecruiter() {
      this.teamError = ''

      const payload = {
        department: this.newRecruiter.department.trim(),
        firstName: this.newRecruiter.firstName.trim(),
        lastName: this.newRecruiter.lastName.trim(),
        email: this.newRecruiter.email.trim().toLowerCase(),
        password: this.newRecruiter.password
      }

      if (!payload.department || !payload.firstName || !payload.lastName || !payload.email || !payload.password) {
        this.teamError = 'Veuillez remplir tous les champs recruteur.'
        return
      }

      if (payload.password.length < 8) {
        this.teamError = 'Le mot de passe doit contenir au moins 8 caractères.'
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(payload.email)) {
        this.teamError = 'Adresse email invalide.'
        return
      }

      if (this.recruiters.some((item) => item.email === payload.email)) {
        this.teamError = 'Ce recruteur existe déjà.'
        return
      }

      this.recruiters.push({
        id: Date.now(),
        department: payload.department,
        firstName: payload.firstName,
        lastName: payload.lastName,
        email: payload.email
      })

      this.newRecruiter = {
        department: '',
        firstName: '',
        lastName: '',
        email: '',
        password: ''
      }
    },
    removeRecruiter(id) {
      this.recruiters = this.recruiters.filter((item) => item.id !== id)
    }
  }
}
</script>

<style scoped>
* { box-sizing: border-box; margin: 0; padding: 0; }

.dashboard-layout {
  display: flex;
  min-height: 100vh;
  background: #F4F6FA;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.main-content {
  margin-left: 250px;
  flex: 1;
  display: flex;
  flex-direction: column;
  transition: margin-left .3s;
}

.main-content.collapsed {
  margin-left: 68px;
}

.topbar {
  background: #FFFFFF;
  padding: 18px 28px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #EBEBEB;
  position: sticky;
  top: 0;
  z-index: 50;
}

.page-title {
  font-size: 20px;
  font-weight: 700;
  color: #0D1821;
}

.page-subtitle {
  font-size: 12px;
  color: #95A5A6;
  margin-top: 2px;
}

.page-body {
  padding: 24px 28px 32px;
}

.settings-shell {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, .05);
}

.intro-block {
  margin-bottom: 18px;
}

.section-title {
  font-size: 40px;
  line-height: 1.1;
  font-weight: 700;
  color: #0D1821;
  margin-bottom: 8px;
}

.section-desc {
  font-size: 14px;
  color: #667085;
  line-height: 1.6;
}

.tabs-bar {
  display: flex;
  gap: 12px;
  border-bottom: 1px solid #D8DEE6;
  padding-bottom: 4px;
  margin-bottom: 20px;
}

.tab-btn {
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  padding: 8px 2px;
  font-size: 14px;
  color: #667085;
  cursor: pointer;
  font-weight: 500;
}

.tab-btn.active {
  color: #1F2937;
  border-bottom-color: #2D4B63;
}

.card-panel {
  border: 1px solid #D8DEE6;
  border-radius: 10px;
  background: #FFFFFF;
  overflow: hidden;
  padding: 20px;
}

.panel-title {
  font-size: 34px;
  font-weight: 700;
  color: #1F2937;
  margin-bottom: 6px;
}

.panel-subtitle {
  font-size: 18px;
  color: #667085;
  margin-bottom: 18px;
}

.branding-grid {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 20px;
  padding-bottom: 18px;
 
}

.logo-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.hidden-file-input {
  display: none;
}

.field-label {
  font-size: 13px;
  font-weight: 600;
  color: #1F2937;
  margin-bottom: 6px;
}

.logo-uploader {
  width: 102px;
  height: 102px;
  border: 1px dashed #BFC8D4;
  border-radius: 14px;
  background: #F9FAFB;
  color: #4B5563;
  font-size: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
}

.logo-uploader svg {
  width: 18px;
  height: 18px;
}

.logo-preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 12px;
}

.logo-name {
  color: #344054;
  font-size: 11px;
  word-break: break-word;
}

.hint {
  color: #98A2B3;
  font-size: 11px;
  line-height: 1.4;
}

.fields-col {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.field-input {
  width: 100%;
  border: 1px solid #D0D7E2;
  border-radius: 8px;
  background: #F9FAFB;
  padding: 10px 12px;
  color: #111827;
  font-size: 14px;
  outline: none;
}

.field-input:focus {
  border-color: #00A7E1;
  background: #FFFFFF;
}

.field-textarea {
  resize: vertical;
  min-height: 90px;
}

.theme-block {
  padding-top: 16px;
}

.theme-swatches {
  display: flex;
  gap: 10px;
}

.swatch {
  width: 34px;
  height: 34px;
  border: 2px solid transparent;
  border-radius: 50%;
  cursor: pointer;
}

.swatch.selected {
  border-color: #FFFFFF;
  box-shadow: 0 0 0 2px #2D4B63;
}

.actions-row {
  margin-top: 18px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  border-top: 1px solid #D8DEE6;
  padding-top: 14px;
}

.btn-secondary,
.btn-primary {
  border-radius: 8px;
  padding: 9px 16px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.btn-secondary {
  border: 1px solid #D0D7E2;
  background: #FFFFFF;
  color: #374151;
}

.btn-primary {
  border: none;
  background: #2D4B63;
  color: #FFFFFF;
}

.plan-topbar {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 14px;
}

.billing-toggle {
  border: 1px solid #D0D7E2;
  border-radius: 9px;
  background: #F9FAFB;
  padding: 3px;
  display: inline-flex;
}

.billing-btn {
  border: none;
  background: transparent;
  color: #667085;
  padding: 7px 12px;
  font-size: 12px;
  border-radius: 7px;
  cursor: pointer;
  font-weight: 600;
}

.billing-btn.active {
  background: #FFFFFF;
  color: #1F2937;
  box-shadow: 0 1px 2px rgba(0, 0, 0, .06);
}

.current-plan-box {
  border: 1px solid #D8DEE6;
  border-radius: 10px;
  background: #F8FBFF;
  padding: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 14px;
}

.current-label {
  font-size: 11px;
  color: #667085;
  text-transform: uppercase;
  letter-spacing: .4px;
}

.current-plan-box h4 {
  font-size: 16px;
  color: #1F2937;
  margin: 2px 0;
}

.current-plan-box p {
  font-size: 13px;
  color: #667085;
}

.current-price {
  text-align: right;
}

.current-price strong {
  display: block;
  font-size: 24px;
  color: #2D4B63;
}

.current-price span {
  font-size: 12px;
  color: #667085;
}

.plans-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.plan-card {
  border: 1px solid #D8DEE6;
  border-radius: 12px;
  background: #FFFFFF;
  padding: 14px;
  display: flex;
  flex-direction: column;
}

.plan-card.selected {
  border-color: #00A7E1;
  box-shadow: 0 0 0 2px rgba(0, 167, 225, .12);
}

.plan-card.current {
  background: #F9FCFF;
}

.plan-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.plan-head h4 {
  font-size: 17px;
  color: #1F2937;
  margin-bottom: 4px;
}

.plan-head p {
  font-size: 13px;
  color: #667085;
}

.badge-current {
  background: #2D4B63;
  color: #FFFFFF;
  font-size: 11px;
  border-radius: 999px;
  padding: 4px 8px;
  font-weight: 600;
}

.plan-price {
  margin-top: 10px;
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.amount {
  font-size: 28px;
  font-weight: 700;
  color: #111827;
}

.period {
  font-size: 12px;
  color: #667085;
}

.plan-limits {
  margin-top: 12px;
  border-top: 1px solid #EEF2F6;
  border-bottom: 1px solid #EEF2F6;
  padding: 10px 0;
  display: grid;
  gap: 8px;
}

.limit-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: #4B5563;
}

.limit-item strong {
  color: #111827;
}

.features-list {
  margin-top: 10px;
  padding-left: 18px;
  display: grid;
  gap: 6px;
}

.features-list li {
  font-size: 13px;
  color: #4B5563;
}

.btn-plan {
  margin-top: 12px;
  border: 1px solid #D0D7E2;
  background: #FFFFFF;
  color: #1F2937;
  border-radius: 8px;
  padding: 9px 12px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.btn-plan:disabled {
  cursor: default;
  color: #98A2B3;
  background: #F9FAFB;
}

.team-header {
  margin-bottom: 14px;
}

.add-form {
  border: 1px solid #D8DEE6;
  border-radius: 10px;
  padding: 14px;
  background: #FAFBFC;
  margin-bottom: 14px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.form-row-bottom {
  grid-template-columns: repeat(2, minmax(0, 1fr)) auto;
  margin-top: 10px;
}

.grow {
  min-width: 280px;
}

.error-text {
  color: #B42318;
  font-size: 13px;
  margin-bottom: 12px;
}

.departments-list {
  display: grid;
  gap: 12px;
}

.department-card {
  border: 1px solid #D8DEE6;
  border-radius: 10px;
  overflow: hidden;
}

.department-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  background: #F4F7FB;
  border-bottom: 1px solid #D8DEE6;
}

.department-head h4 {
  font-size: 15px;
  font-weight: 700;
  color: #1F2937;
}

.department-head span {
  font-size: 12px;
  color: #667085;
}

.recruiters-table {
  width: 100%;
  border-collapse: collapse;
}

.recruiters-table th,
.recruiters-table td {
  text-align: left;
  font-size: 13px;
  color: #374151;
  padding: 10px 14px;
  border-bottom: 1px solid #EEF2F6;
}

.recruiters-table th {
  background: #FFFFFF;
  color: #667085;
  font-weight: 600;
}

.recruiters-table tr:last-child td {
  border-bottom: none;
}

.td-actions {
  text-align: right;
}

.btn-link-danger {
  border: none;
  background: none;
  color: #B42318;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
}

.empty-text {
  font-size: 14px;
  color: #667085;
}

@media (max-width: 980px) {
  .plan-topbar {
    flex-direction: column;
    align-items: stretch;
  }

  .plans-grid {
    grid-template-columns: 1fr;
  }

  .current-plan-box {
    flex-direction: column;
    align-items: flex-start;
  }

  .branding-grid {
    grid-template-columns: 1fr;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .form-row-bottom {
    grid-template-columns: 1fr;
  }

  .actions-row {
    justify-content: flex-start;
  }
}
</style>
