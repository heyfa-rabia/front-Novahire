<template>
  <div class="shared-page">
    <div class="shared-container" v-if="offer">
      <section class="job-column">
        <p class="eyebrow">OFFRE D'EMPLOI</p>
        <h1 class="job-title">{{ offer.title }}</h1>
        <p v-if="offer.welcomeMsg" class="welcome-msg">{{ offer.welcomeMsg }}</p>
        <div class="job-meta-row">
          <span class="job-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            {{ offer.location }}
          </span>
          <span class="job-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            {{ offer.date }}
          </span>
          <span class="job-meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></svg>
            {{ offer.type }}
          </span>
          <span class="job-meta-item" v-if="offer.workMode">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 20h8"/><path d="M12 18v2"/></svg>
            {{ offer.workMode }}
          </span>
          <span class="job-meta-item" v-if="offer.experience">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            {{ offer.experience }}
          </span>
          <span class="job-meta-item" v-if="offer.salary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            {{ offer.salary }}
          </span>
          <span class="job-meta-item" v-if="offer.deadline">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            Clôture: {{ formatDate(offer.deadline) }}
          </span>
        </div>

        <article class="content-card">
          <h3 class="block-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Description du poste
          </h3>
          <p>{{ offer.description }}</p>
        </article>

        <article class="content-card" v-if="offer.department">
          <h3 class="block-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            Informations générales
          </h3>
          <ul>
            <li>Département: {{ offer.department }}</li>
            <li>Type de contrat: {{ offer.type }}</li>
            <li v-if="offer.workMode">Mode de travail: {{ offer.workMode }}</li>
            <li v-if="offer.experience">Expérience: {{ offer.experience }}</li>
            <li v-if="offer.salary">Salaire: {{ offer.salary }}</li>
          </ul>
        </article>

        <article class="content-card">
          <h3 class="block-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            Ce que nous offrons
          </h3>
          <ul>
            <li v-for="(item, index) in offer.benefits" :key="`benefit-${index}`">{{ item }}</li>
          </ul>
        </article>

        <article class="content-card">
          <h3 class="block-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
            Compétences requises
          </h3>
          <div class="skills-wrap">
            <span class="skill-pill" v-for="(skill, index) in offer.skills" :key="`skill-${index}`">{{ skill }}</span>
          </div>
        </article>
      </section>

      <section class="form-column">
        <div class="apply-card">
          <h3 class="card-title">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
            Postuler maintenant
          </h3>
          <form @submit.prevent="submitApplication" class="apply-form">
            <template v-for="field in effectiveCandidatureFields" :key="field.id">
              <label>
                {{ field.name }}<span v-if="field.required"> *</span>
                <input
                  v-if="field.type !== 'Texte long' && field.type !== 'Date'"
                  v-model="form[field.id]"
                  :type="mapInputType(field.type)"
                  :placeholder="getPlaceholder(field)"
                  :required="field.required"
                />
                <input
                  v-else-if="field.type === 'Date'"
                  v-model="form[field.id]"
                  type="date"
                  :required="field.required"
                />
                <textarea
                  v-else
                  v-model="form[field.id]"
                  rows="3"
                  :placeholder="getPlaceholder(field)"
                  :required="field.required"
                ></textarea>
              </label>
            </template>

            <label v-for="doc in requiredDocs" :key="`doc-${doc.id}`">
              {{ doc.name }}<span v-if="doc.required"> *</span>
              <input type="file" :required="doc.required" @change="onDocChange($event, doc.id)" />
            </label>

            <button type="submit" class="submit-btn">Envoyer ma candidature</button>
          </form>
          <p class="apply-footer">Proposée par {{ offer.company }} via NovaHire</p>
        </div>
      </section>
    </div>

    <div v-else class="not-found-card">
      <h2>Lien invalide ou expiré</h2>
      <p>Cette offre n'est plus disponible. Merci de demander un nouveau lien public.</p>
      <router-link to="/offres" class="back-link">Retour aux offres</router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SharedJob',
  data() {
    return {
      offer: null,
      form: {},
      uploadedDocs: {}
    }
  },
  computed: {
    hiddenDocNames() {
      return ['lettre de motivation', 'diplomes', 'diplômes', 'portfolio']
    },
    effectiveCandidatureFields() {
      if (!this.offer || !Array.isArray(this.offer.candidatureFields)) {
        return this.defaultCandidatureFields
      }
      const enabled = this.offer.candidatureFields.filter(field => field.enabled)
      return enabled.length ? enabled : this.defaultCandidatureFields
    },
    requiredDocs() {
      if (!this.offer || !Array.isArray(this.offer.requiredDocs)) return this.defaultDocs
      const filtered = this.offer.requiredDocs.filter(doc => !this.isHiddenByName(doc.name, this.hiddenDocNames))
      return filtered.length ? filtered : this.defaultDocs
    },
    defaultCandidatureFields() {
      return [
        { id: 'fullName', name: 'Prénom & Nom', type: 'Texte', required: true },
        { id: 'email', name: 'Email', type: 'Email', required: true },
        { id: 'phone', name: 'Téléphone', type: 'Téléphone', required: true },
        { id: 'linkedin', name: 'LinkedIn', type: 'URL', required: false },
        { id: 'experience', name: 'Années d\'expérience', type: 'Nombre', required: false },
        { id: 'coverLetter', name: 'Lettre de motivation', type: 'Texte long', required: false }
      ]
    },
    defaultDocs() {
      return [
        { id: 'cv', name: 'CV (PDF obligatoire)', required: true }
      ]
    }
  },
  created() {
    this.loadOffer()
  },
  methods: {
    normalizeText(value) {
      return String(value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
    },
    isHiddenByName(name, blockedNames) {
      const normalizedName = this.normalizeText(name)
      return blockedNames.some(blocked => normalizedName.includes(this.normalizeText(blocked)))
    },
    loadOffer() {
      const token = this.$route.params.token
      const raw = localStorage.getItem('publicOfferLinks')
      if (!raw) return

      const links = JSON.parse(raw)
      if (links && links[token]) {
        this.offer = links[token]
        this.initializeForm()
      }
    },
    initializeForm() {
      const initialValues = {}
      this.effectiveCandidatureFields.forEach((field) => {
        initialValues[field.id] = ''
      })
      this.form = initialValues
      this.uploadedDocs = {}
    },
    mapInputType(type) {
      if (type === 'Email') return 'email'
      if (type === 'Téléphone') return 'tel'
      if (type === 'Nombre') return 'number'
      if (type === 'URL') return 'url'
      return 'text'
    },
    getPlaceholder(field) {
      if (field.type === 'Email') return 'votre-email@exemple.com'
      if (field.type === 'Téléphone') return '+216 XX XX XX XX'
      if (field.type === 'Nombre') return 'Ex: 3'
      if (field.type === 'URL') return 'https://'
      if (field.type === 'Texte long') return 'Votre réponse...'
      return `Saisir ${field.name.toLowerCase()}`
    },
    onDocChange(event, docId) {
      const [file] = event.target.files || []
      this.uploadedDocs[docId] = file || null
    },
    formatDate(dateValue) {
      if (!dateValue) return ''
      const date = new Date(dateValue)
      if (Number.isNaN(date.getTime())) return dateValue
      return date.toLocaleDateString('fr-FR')
    },
    submitApplication() {
      alert(`Candidature envoyée pour ${this.offer.title} !`)
      this.initializeForm()
    }
  }
}
</script>

<style scoped>
* { box-sizing: border-box; }

.shared-page {
  min-height: 100vh;
  background: #F4F6FA;
  padding: 28px 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.shared-container {
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 22px;
}

.eyebrow {
  color: #C59D0E;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 6px;
  letter-spacing: .4px;
}

.job-title {
  font-size: 42px;
  font-weight: 800;
  color: #111827;
  line-height: 1.1;
}

.job-meta-row {
  margin-top: 14px;
  margin-bottom: 18px;
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  color: #6B7280;
  font-size: 14px;
}

.job-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.job-meta-item svg {
  width: 14px;
  height: 14px;
  color: #6B7280;
  flex-shrink: 0;
}

.welcome-msg {
  margin-top: 10px;
  color: #4B5563;
  font-size: 14px;
}

.content-card {
  background: white;
  border-radius: 14px;
  box-shadow: 0 2px 10px rgba(0,0,0,.05);
  padding: 18px;
  margin-bottom: 14px;
}

.block-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 15px;
  font-weight: 700;
  color: #0D1821;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 2px solid #F7C902;
}

.block-title svg {
  width: 16px;
  height: 16px;
  color: #F7C902;
}

.content-card p,
.content-card li {
  color: #4B5563;
  font-size: 14px;
  line-height: 1.7;
}

.content-card ul {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 6px;
}

.skills-wrap {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.skill-pill {
  background: #F4F6FA;
  border: 1px solid #E0E0E0;
  color: #0D1821;
  border-radius: 20px;
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 600;
}

.apply-card {
  background: white;
  border-radius: 14px;
  box-shadow: 0 2px 10px rgba(0,0,0,.05);
  padding: 20px;
  position: sticky;
  top: 20px;
}

.card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 700;
  color: #0D1821;
  margin-bottom: 14px;
}

.card-title svg {
  width: 16px;
  height: 16px;
  color: #F7C902;
}

.apply-form {
  display: grid;
  gap: 11px;
}

.apply-form label {
  display: grid;
  gap: 6px;
  font-size: 13px;
  color: #374151;
  font-weight: 600;
}

.apply-form input,
.apply-form textarea {
  width: 100%;
  border: 1px solid #E0E0E0;
  border-radius: 8px;
  background: white;
  padding: 10px 12px;
  font-size: 12px;
  color: #0D1821;
  outline: none;
}

.apply-form input:focus,
.apply-form textarea:focus {
  border-color: #F7C902;
  background: #FFFFFF;
}

.submit-btn {
  margin-top: 4px;
  border: none;
  border-radius: 12px;
  padding: 11px 16px;
  font-size: 14px;
  font-weight: 700;
  background: linear-gradient(135deg,#F7C902,#E0AF07);
  color: #111827;
  cursor: pointer;
}

.apply-footer {
  margin-top: 12px;
  text-align: center;
  font-size: 12px;
  color: #6B7280;
}

.not-found-card {
  max-width: 520px;
  margin: 90px auto 0;
  background: #FFFFFF;
  border: 1px solid #ECECEC;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
}

.not-found-card h2 {
  color: #111827;
  margin-bottom: 8px;
}

.not-found-card p {
  color: #6B7280;
  margin-bottom: 14px;
}

.back-link {
  color: #856404;
  font-weight: 700;
  text-decoration: none;
}

@media (max-width: 980px) {
  .shared-container { grid-template-columns: 1fr; }
  .apply-card { position: static; }
  .job-title { font-size: 34px; }
}
</style>