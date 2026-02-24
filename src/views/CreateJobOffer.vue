<template>
  <div class="dashboard-layout">
    <aside class="sidebar">
      <div class="sidebar-header">
        <img src="@/assets/Logo_NovaHire.jpeg" alt="NovaHire" class="sidebar-logo" />
        <div class="sidebar-brand">
          <span class="brand-name">NovaHire</span>
          <span class="brand-role">Espace Recruteur</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/dashboard" class="nav-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>Tableau de bord</router-link>
        <router-link to="/offres" class="nav-item active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>Offres d'emploi</router-link>
        <router-link to="/candidatures" class="nav-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>Candidatures</router-link>
        <router-link to="/rapports" class="nav-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>Rapports & Export</router-link>
      </nav>
      <div class="sidebar-footer">
        <div class="user-avatar-sm">AB</div>
        <div class="user-details"><span class="user-name">Ahmed Ben Ali</span><span class="user-company">TechCorp Tunisia</span></div>
        <button class="logout-btn" @click="$router.push('/connexion')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg></button>
      </div>
    </aside>

    <main class="main-content">
      <header class="topbar">
        <div class="topbar-left">
          <button class="back-btn" @click="$router.push('/offres')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
            Retour aux offres
          </button>
          <div>
            <h1 class="page-title">Créer une offre d'emploi</h1>
            <p class="page-subtitle">Remplissez les informations et personnalisez votre formulaire</p>
          </div>
        </div>
        <div class="topbar-right">
          <button class="btn-secondary" @click="saveDraft">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            Sauvegarder brouillon
          </button>
          <button class="btn-primary" @click="publishOffer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2L15 22 11 13 2 9l20-7z"/></svg>
            Publier l'offre
          </button>
        </div>
      </header>

      <!-- Steps -->
      <div class="steps-bar">
        <div class="step" v-for="(s, i) in steps" :key="i" :class="{ active: currentStep === i, done: currentStep > i }" @click="currentStep = i">
          <div class="step-num">{{ currentStep > i ? '✓' : i + 1 }}</div>
          <span>{{ s }}</span>
        </div>
      </div>

      <div class="page-body">
        <div class="form-layout">
          <!-- Left: Form -->
          <div class="form-main">

            <!-- Step 1: Informations générales -->
            <div v-if="currentStep === 0" class="form-section">
              <h3 class="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                Informations générales
              </h3>
              <div class="form-group">
                <label>Titre du poste <span class="req">*</span></label>
                <input type="text" v-model="form.title" class="form-inp" placeholder="Ex: Développeur Vue.js Senior" />
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Département <span class="req">*</span></label>
                  <select v-model="form.department" class="form-inp">
                    <option value="">Sélectionner...</option>
                    <option>Technologie</option>
                    <option>Management</option>
                    <option>Finance</option>
                    <option>Marketing</option>
                    <option>Ressources humaines</option>
                    <option>R&D</option>
                    <option>Design</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>Type de contrat <span class="req">*</span></label>
                  <select v-model="form.type" class="form-inp">
                    <option value="">Sélectionner...</option>
                    <option>CDI</option>
                    <option>CDD</option>
                    <option>Stage</option>
                    <option>Freelance</option>
                    <option>Alternance</option>
                  </select>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Lieu <span class="req">*</span></label>
                  <input type="text" v-model="form.location" class="form-inp" placeholder="Ex: Tunis, Sfax, Remote..." />
                </div>
                <div class="form-group">
                  <label>Mode de travail</label>
                  <select v-model="form.workMode" class="form-inp">
                    <option>Présentiel</option>
                    <option>Remote</option>
                    <option>Hybride</option>
                  </select>
                </div>
              </div>
              <div class="form-row">
                <div class="form-group">
                  <label>Salaire (TND/mois)</label>
                  <input type="text" v-model="form.salary" class="form-inp" placeholder="Ex: 2500 - 3500 TND" />
                </div>
                <div class="form-group">
                  <label>Expérience requise</label>
                  <select v-model="form.experience" class="form-inp">
                    <option>Sans expérience</option>
                    <option>1-2 ans</option>
                    <option>3-5 ans</option>
                    <option>5+ ans</option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label>Description du poste <span class="req">*</span></label>
                <div class="editor-toolbar">
                  <button type="button" @click="formatText('bold')"><b>B</b></button>
                  <button type="button" @click="formatText('italic')"><i>I</i></button>
                  <button type="button" @click="formatText('list')">≡</button>
                </div>
                <textarea v-model="form.description" class="form-textarea" rows="6" placeholder="Décrivez le rôle, les missions principales, l'équipe..."></textarea>
              </div>
              <div class="form-group">
                <label>Compétences requises</label>
                <div class="tags-input">
                  <span class="tag" v-for="(tag, i) in form.skills" :key="i">
                    {{ tag }} <button @click="removeSkill(i)">×</button>
                  </span>
                  <input type="text" v-model="newSkill" class="tag-input" placeholder="Ajouter une compétence..." @keydown.enter.prevent="addSkill" @keydown.comma.prevent="addSkill" />
                </div>
                <p class="hint">Appuyez sur Entrée ou virgule pour ajouter</p>
              </div>
            </div>

            <!-- Step 2: Formulaire candidature -->
            <div v-if="currentStep === 1" class="form-section">
              <h3 class="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                Personnaliser le formulaire de candidature
              </h3>
              <p class="section-desc">Choisissez les champs à inclure dans votre formulaire public</p>
              <div class="field-list">
                <div class="field-item" v-for="field in candidatureFields" :key="field.id">
                  <div class="field-info">
                    <span class="field-name">{{ field.name }}</span>
                    <span class="field-type">{{ field.type }}</span>
                  </div>
                  <div class="field-controls">
                    <label class="toggle-wrap">
                      <input type="checkbox" v-model="field.enabled" class="toggle-inp" />
                      <span class="toggle-slider"></span>
                    </label>
                    <label class="req-wrap" v-if="field.enabled">
                      <input type="checkbox" v-model="field.required" />
                      <span>Obligatoire</span>
                    </label>
                  </div>
                </div>
              </div>
              <div class="form-group mt-24">
                <label>Pièces jointes acceptées</label>
                <div class="checkboxes">
                  <label class="cb-item" v-for="doc in requiredDocs" :key="doc.id">
                    <input type="checkbox" v-model="doc.required" />
                    <span>{{ doc.name }}</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- Step 3: Affichage public -->
            <div v-if="currentStep === 2" class="form-section">
              <h3 class="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                Personnalisation de l'affichage public
              </h3>
              <div class="form-row">
                <div class="form-group">
                  <label>Couleur principale de la page</label>
                  <div class="color-row">
                    <div class="color-swatch" v-for="c in colorOptions" :key="c" :style="{ background: c }" :class="{ selected: form.pageColor === c }" @click="form.pageColor = c"></div>
                  </div>
                </div>
              </div>
              <div class="form-group">
                <label>Message de bienvenue</label>
                <textarea v-model="form.welcomeMsg" class="form-textarea" rows="3" placeholder="Ex: Rejoignez notre équipe innovante !"></textarea>
              </div>
              <div class="form-group">
                <label>Visibilité de l'offre</label>
                <div class="radio-group">
                  <label class="radio-item">
                    <input type="radio" v-model="form.visibility" value="public" />
                    <span>🌍 Public – visible sur notre site carrières</span>
                  </label>
                  <label class="radio-item">
                    <input type="radio" v-model="form.visibility" value="link" />
                    <span>🔗 Lien uniquement – accessible seulement par lien</span>
                  </label>
                  <label class="radio-item">
                    <input type="radio" v-model="form.visibility" value="private" />
                    <span>🔒 Privé – brouillon interne</span>
                  </label>
                </div>
              </div>
              <div class="form-group">
                <label>Date de clôture</label>
                <input type="date" v-model="form.deadline" class="form-inp" />
              </div>
            </div>

            <!-- Navigation buttons -->
            <div class="step-nav">
              <button class="btn-ghost" v-if="currentStep > 0" @click="currentStep--">← Précédent</button>
              <div style="flex:1"></div>
              <button class="btn-primary" v-if="currentStep < steps.length - 1" @click="currentStep++">Suivant →</button>
              <button class="btn-primary publish" v-else @click="publishOffer">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2L15 22 11 13 2 9l20-7z"/></svg>
                Publier l'offre
              </button>
            </div>
          </div>

          <!-- Right: Preview -->
          <div class="preview-panel">
            <div class="preview-header">
              <span class="preview-label">Aperçu de l'offre</span>
              <button class="copy-link-btn" @click="copyPublicLink">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                Copier le lien public
              </button>
            </div>
            <div class="preview-card" :style="{ '--pcolor': form.pageColor }">
              <div class="preview-top">
                <div class="preview-company">TechCorp Tunisia</div>
                <h2 class="preview-title">{{ form.title || 'Titre du poste' }}</h2>
                <div class="preview-tags">
                  <span v-if="form.type">{{ form.type }}</span>
                  <span v-if="form.location">📍 {{ form.location }}</span>
                  <span v-if="form.workMode">{{ form.workMode }}</span>
                </div>
              </div>
              <div class="preview-body">
                <p class="preview-desc">{{ form.description || 'La description du poste apparaîtra ici...' }}</p>
                <div class="preview-skills" v-if="form.skills.length">
                  <div class="preview-skill-tag" v-for="s in form.skills" :key="s">{{ s }}</div>
                </div>
              </div>
              <div class="preview-cta">
                <button class="preview-apply-btn">Postuler maintenant</button>
              </div>
            </div>
            <div class="public-url">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/></svg>
              novahire.tn/offres/{{ slugifiedTitle }}
            </div>
          </div>
        </div>
      </div>

      <div class="toast" v-if="showToast">{{ toastMsg }}</div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'CreateJobOffer',
  data() {
    return {
      currentStep: 0,
      showToast: false,
      toastMsg: '',
      newSkill: '',
      steps: ['Informations générales', 'Formulaire candidature', 'Affichage public'],
      colorOptions: ['#F7C902', '#0D1821', '#6C63FF', '#11998e', '#e74c3c', '#3498db'],
      form: {
        title: '',
        department: '',
        type: '',
        location: '',
        workMode: 'Hybride',
        salary: '',
        experience: '1-2 ans',
        description: '',
        skills: ['Vue.js', 'JavaScript'],
        pageColor: '#F7C902',
        welcomeMsg: '',
        visibility: 'public',
        deadline: ''
      },
      candidatureFields: [
        { id: 1, name: 'Prénom & Nom', type: 'Texte', enabled: true, required: true },
        { id: 2, name: 'Email', type: 'Email', enabled: true, required: true },
        { id: 3, name: 'Téléphone', type: 'Téléphone', enabled: true, required: false },
        { id: 4, name: 'LinkedIn', type: 'URL', enabled: true, required: false },
        { id: 5, name: 'Portfolio / GitHub', type: 'URL', enabled: false, required: false },
        { id: 6, name: 'Lettre de motivation', type: 'Texte long', enabled: true, required: false },
        { id: 7, name: 'Années d\'expérience', type: 'Nombre', enabled: false, required: false },
        { id: 8, name: 'Disponibilité', type: 'Date', enabled: false, required: false },
      ],
      requiredDocs: [
        { id: 1, name: 'CV (PDF obligatoire)', required: true },
        { id: 2, name: 'Lettre de motivation', required: false },
        { id: 3, name: 'Diplômes', required: false },
        { id: 4, name: 'Portfolio', required: false },
      ]
    }
  },
  computed: {
    slugifiedTitle() {
      return this.form.title
        ? this.form.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '').substring(0, 40)
        : 'titre-du-poste'
    }
  },
  methods: {
    addSkill() {
      const s = this.newSkill.trim().replace(',', '')
      if (s && !this.form.skills.includes(s)) {
        this.form.skills.push(s)
      }
      this.newSkill = ''
    },
    removeSkill(i) { this.form.skills.splice(i, 1) },
    formatText(cmd) {},
    saveDraft() { this.toast('✅ Brouillon sauvegardé !') },
    publishOffer() { this.toast('🚀 Offre publiée avec succès !') },
    copyPublicLink() { this.toast('🔗 Lien copié !') },
    toast(msg) {
      this.toastMsg = msg
      this.showToast = true
      setTimeout(() => { this.showToast = false }, 2500)
    }
  }
}
</script>

<style scoped>
* { box-sizing: border-box; margin: 0; padding: 0; }
.dashboard-layout { display: flex; min-height: 100vh; background: #F4F6FA; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }

.sidebar { width: 250px; background: #0D1821; display: flex; flex-direction: column; position: fixed; top: 0; left: 0; bottom: 0; z-index: 100; overflow: hidden; }
.sidebar-header { display: flex; align-items: center; gap: 10px; padding: 20px 14px; border-bottom: 1px solid rgba(255,255,255,.07); }
.sidebar-logo { width: 36px; height: 36px; border-radius: 8px; object-fit: cover; flex-shrink: 0; }
.sidebar-brand { flex: 1; }
.brand-name { display: block; color: #F7C902; font-weight: 700; font-size: 16px; }
.brand-role { display: block; color: rgba(255,255,255,.4); font-size: 10px; }
.sidebar-nav { flex: 1; padding: 12px 8px; display: flex; flex-direction: column; gap: 2px; }
.nav-item { display: flex; align-items: center; gap: 12px; padding: 11px 12px; border-radius: 9px; color: rgba(255,255,255,.5); text-decoration: none; font-size: 13px; font-weight: 500; transition: all .2s; white-space: nowrap; }
.nav-item svg { width: 18px; height: 18px; flex-shrink: 0; }
.nav-item:hover, .nav-item.active { background: rgba(247,201,2,.12); color: #F7C902; }
.sidebar-footer { padding: 14px; border-top: 1px solid rgba(255,255,255,.07); display: flex; align-items: center; gap: 10px; }
.user-avatar-sm { width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg,#F7C902,#D4A50E); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; color: #0D1821; flex-shrink: 0; }
.user-details { flex: 1; overflow: hidden; }
.user-name { display: block; color: white; font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.user-company { display: block; color: rgba(255,255,255,.35); font-size: 10px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.logout-btn { background: none; border: none; color: rgba(255,255,255,.35); cursor: pointer; }
.logout-btn svg { width: 16px; height: 16px; }

.main-content { margin-left: 250px; flex: 1; display: flex; flex-direction: column; }
.topbar { background: white; padding: 16px 28px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #EBEBEB; position: sticky; top: 0; z-index: 50; gap: 16px; flex-wrap: wrap; }
.topbar-left { display: flex; align-items: center; gap: 16px; }
.back-btn { display: flex; align-items: center; gap: 6px; background: none; border: none; color: #95A5A6; font-size: 13px; cursor: pointer; font-weight: 500; padding: 0; }
.back-btn svg { width: 16px; height: 16px; }
.page-title { font-size: 20px; font-weight: 700; color: #0D1821; }
.page-subtitle { font-size: 12px; color: #95A5A6; margin-top: 2px; }
.topbar-right { display: flex; align-items: center; gap: 10px; }
.btn-primary { display: flex; align-items: center; gap: 7px; background: linear-gradient(135deg,#F7C902,#D4A50E); color: #0D1821; border: none; border-radius: 8px; padding: 9px 18px; font-size: 13px; font-weight: 700; cursor: pointer; transition: all .2s; }
.btn-primary svg { width: 14px; height: 14px; }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(247,201,2,.35); }
.btn-secondary { display: flex; align-items: center; gap: 7px; background: white; color: #0D1821; border: 1px solid #E0E0E0; border-radius: 8px; padding: 9px 18px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all .2s; }
.btn-secondary svg { width: 14px; height: 14px; }
.btn-secondary:hover { border-color: #F7C902; }

/* Steps */
.steps-bar { background: white; padding: 16px 28px; border-bottom: 1px solid #EBEBEB; display: flex; gap: 0; }
.step { display: flex; align-items: center; gap: 10px; padding: 8px 20px 8px 0; cursor: pointer; position: relative; }
.step:not(:last-child)::after { content: '→'; position: absolute; right: 4px; color: #E0E0E0; font-size: 14px; }
.step-num { width: 28px; height: 28px; border-radius: 50%; border: 2px solid #E0E0E0; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #95A5A6; background: white; flex-shrink: 0; transition: all .2s; }
.step span { font-size: 12px; color: #95A5A6; font-weight: 500; white-space: nowrap; }
.step.active .step-num { border-color: #F7C902; background: #F7C902; color: #0D1821; }
.step.active span { color: #0D1821; font-weight: 700; }
.step.done .step-num { border-color: #11998e; background: #11998e; color: white; }

.page-body { padding: 24px 28px 40px; }
.form-layout { display: grid; grid-template-columns: 1fr 380px; gap: 24px; align-items: start; }

.form-main { background: white; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,.05); overflow: hidden; }
.form-section { padding: 28px; }
.section-title { display: flex; align-items: center; gap: 10px; font-size: 16px; font-weight: 700; color: #0D1821; margin-bottom: 24px; padding-bottom: 12px; border-bottom: 2px solid #F7C902; }
.section-title svg { width: 20px; height: 20px; color: #F7C902; }
.section-desc { font-size: 13px; color: #95A5A6; margin-bottom: 20px; margin-top: -12px; }

.form-group { margin-bottom: 18px; }
.form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.form-group label { display: block; font-size: 12px; font-weight: 700; color: #0D1821; margin-bottom: 6px; text-transform: uppercase; letter-spacing: .4px; }
.req { color: #e74c3c; }
.form-inp { width: 100%; padding: 10px 14px; border: 1px solid #E0E0E0; border-radius: 8px; font-size: 13px; color: #0D1821; background: white; outline: none; transition: border .2s; font-family: inherit; }
.form-inp:focus { border-color: #F7C902; box-shadow: 0 0 0 3px rgba(247,201,2,.1); }
.form-textarea { width: 100%; padding: 10px 14px; border: 1px solid #E0E0E0; border-radius: 8px; font-size: 13px; color: #0D1821; background: white; outline: none; font-family: inherit; resize: vertical; transition: border .2s; }
.form-textarea:focus { border-color: #F7C902; }
.editor-toolbar { display: flex; gap: 4px; margin-bottom: 6px; }
.editor-toolbar button { background: #F4F6FA; border: 1px solid #E0E0E0; border-radius: 4px; padding: 4px 10px; cursor: pointer; font-size: 13px; }
.hint { font-size: 10px; color: #95A5A6; margin-top: 4px; }

.tags-input { min-height: 44px; padding: 6px 10px; border: 1px solid #E0E0E0; border-radius: 8px; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; cursor: text; }
.tag { background: #FFF3CD; color: #856404; font-size: 12px; font-weight: 600; padding: 3px 8px; border-radius: 20px; display: flex; align-items: center; gap: 4px; }
.tag button { background: none; border: none; cursor: pointer; color: #856404; font-size: 14px; line-height: 1; padding: 0; }
.tag-input { border: none; outline: none; font-size: 13px; color: #0D1821; min-width: 120px; flex: 1; font-family: inherit; }

.field-list { display: flex; flex-direction: column; gap: 2px; }
.field-item { display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; border-radius: 8px; background: #F9FAFB; }
.field-name { font-size: 13px; font-weight: 600; color: #0D1821; }
.field-type { font-size: 11px; color: #95A5A6; background: #E9ECEF; padding: 1px 7px; border-radius: 20px; margin-left: 8px; }
.field-controls { display: flex; align-items: center; gap: 12px; }
.toggle-wrap { display: flex; align-items: center; cursor: pointer; }
.toggle-inp { display: none; }
.toggle-slider { width: 36px; height: 20px; background: #E0E0E0; border-radius: 20px; position: relative; transition: background .2s; flex-shrink: 0; }
.toggle-slider::after { content: ''; position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; background: white; border-radius: 50%; transition: left .2s; }
.toggle-inp:checked + .toggle-slider { background: #F7C902; }
.toggle-inp:checked + .toggle-slider::after { left: 19px; }
.req-wrap { display: flex; align-items: center; gap: 5px; font-size: 12px; color: #666; cursor: pointer; }

.mt-24 { margin-top: 24px; }
.checkboxes { display: flex; flex-direction: column; gap: 10px; }
.cb-item { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #0D1821; cursor: pointer; }
.cb-item input { accent-color: #F7C902; width: 16px; height: 16px; }

.color-row { display: flex; gap: 10px; margin-top: 8px; }
.color-swatch { width: 36px; height: 36px; border-radius: 8px; cursor: pointer; border: 3px solid transparent; transition: border .2s; }
.color-swatch.selected { border-color: #0D1821; }

.radio-group { display: flex; flex-direction: column; gap: 10px; }
.radio-item { display: flex; align-items: center; gap: 10px; font-size: 13px; color: #0D1821; cursor: pointer; padding: 10px 14px; border: 1px solid #E0E0E0; border-radius: 8px; transition: border .2s; }
.radio-item:has(input:checked) { border-color: #F7C902; background: #FEFEF8; }
.radio-item input { accent-color: #F7C902; }

.step-nav { display: flex; align-items: center; padding: 20px 28px; border-top: 1px solid #F4F6FA; }
.btn-ghost { background: none; border: 1px solid #E0E0E0; border-radius: 8px; padding: 9px 18px; font-size: 13px; font-weight: 600; color: #666; cursor: pointer; }
.btn-ghost:hover { border-color: #F7C902; color: #0D1821; }

/* Preview */
.preview-panel { position: sticky; top: 80px; }
.preview-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.preview-label { font-size: 12px; font-weight: 700; color: #95A5A6; text-transform: uppercase; letter-spacing: .5px; }
.copy-link-btn { display: flex; align-items: center; gap: 6px; background: none; border: 1px solid #E0E0E0; border-radius: 6px; padding: 5px 10px; font-size: 11px; color: #666; cursor: pointer; }
.copy-link-btn svg { width: 12px; height: 12px; }
.copy-link-btn:hover { border-color: #F7C902; color: #F7C902; }

.preview-card { background: white; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,.05); overflow: hidden; border-top: 4px solid var(--pcolor); }
.preview-top { padding: 20px; background: linear-gradient(135deg, var(--pcolor) 0%, color-mix(in srgb, var(--pcolor) 60%, white) 100%); }
.preview-company { font-size: 11px; font-weight: 700; color: rgba(0,0,0,.5); text-transform: uppercase; letter-spacing: .5px; }
.preview-title { font-size: 18px; font-weight: 800; color: #0D1821; margin: 4px 0 10px; }
.preview-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.preview-tags span { background: rgba(255,255,255,.7); font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 20px; color: #0D1821; }
.preview-body { padding: 16px 20px; }
.preview-desc { font-size: 12px; color: #555; line-height: 1.6; }
.preview-skills { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
.preview-skill-tag { background: #F4F6FA; border: 1px solid #E0E0E0; font-size: 11px; padding: 3px 9px; border-radius: 20px; color: #666; }
.preview-cta { padding: 12px 20px 16px; }
.preview-apply-btn { width: 100%; background: var(--pcolor); border: none; border-radius: 8px; padding: 10px; font-size: 13px; font-weight: 700; color: #0D1821; cursor: pointer; }

.public-url { margin-top: 10px; padding: 10px 14px; background: #F4F6FA; border-radius: 8px; display: flex; align-items: center; gap: 8px; font-size: 11px; color: #95A5A6; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.public-url svg { width: 14px; height: 14px; flex-shrink: 0; }

.toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: #0D1821; color: white; padding: 12px 24px; border-radius: 8px; font-size: 13px; font-weight: 600; box-shadow: 0 8px 24px rgba(0,0,0,.2); z-index: 999; }

@media (max-width: 1100px) {
  .form-layout { grid-template-columns: 1fr; }
  .preview-panel { position: static; }
}
</style>
