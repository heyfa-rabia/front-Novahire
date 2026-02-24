<template>
  <div class="dashboard-layout">
    <aside class="sidebar">
      <div class="sidebar-header">
        <img src="@/assets/Logo_NovaHire.jpeg" alt="NovaHire" class="sidebar-logo" />
        <div class="sidebar-brand"><span class="brand-name">NovaHire</span><span class="brand-role">Espace Recruteur</span></div>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/dashboard" class="nav-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>Tableau de bord</router-link>
        <router-link to="/offres" class="nav-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>Offres d'emploi</router-link>
        <router-link to="/candidatures" class="nav-item active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>Candidatures</router-link>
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
          <button class="back-btn" @click="$router.push('/candidatures')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
            Retour au pipeline
          </button>
          <div>
            <h1 class="page-title">Fiche candidat</h1>
            <p class="page-subtitle">Offre : Développeur Vue.js Senior</p>
          </div>
        </div>
        <div class="topbar-right">
          <button class="btn-ghost" @click="downloadCV">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Télécharger CV
          </button>
          <button class="btn-reject" @click="rejectCandidate">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            Refuser
          </button>
          <button class="btn-primary" @click="scheduleInterview">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Planifier entretien
          </button>
        </div>
      </header>

      <div class="page-body">
        <div class="profile-layout">

          <!-- Left Column -->
          <div class="profile-left">
            <!-- Identity Card -->
            <div class="identity-card">
              <div class="identity-top">
                <div class="big-avatar">MK</div>
                <div class="identity-info">
                  <h2 class="cand-fullname">Mohamed Karim Ben Salah</h2>
                  <p class="cand-title-role">Développeur Vue.js Senior</p>
                  <div class="contact-row">
                    <span>📧 m.karim@email.com</span>
                    <span>📱 +216 55 123 456</span>
                  </div>
                  <div class="contact-row">
                    <span>📍 Tunis, Tunisie</span>
                    <a href="#" class="linkedin-link">🔗 LinkedIn</a>
                  </div>
                </div>
              </div>
              <div class="stage-select-row">
                <label>Statut du dossier :</label>
                <select v-model="currentStage" class="stage-sel">
                  <option value="new">Nouvelle candidature</option>
                  <option value="analyzed">Analysée IA</option>
                  <option value="preselected">Présélectionné</option>
                  <option value="interview">En entretien</option>
                  <option value="offer">Offre envoyée</option>
                  <option value="rejected">Refusé</option>
                </select>
              </div>
            </div>

            <!-- IA Score Block -->
            <div class="ia-block">
              <div class="ia-header">
                <span class="ia-label">🤖 Score IA NovaHire</span>
                <span class="ia-chip">Analysé</span>
              </div>
              <div class="ia-score-display">
                <div class="big-score-ring">
                  <svg viewBox="0 0 120 120" width="120" height="120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#F4F6FA" stroke-width="10"/>
                    <circle cx="60" cy="60" r="50" fill="none" stroke="url(#grad)" stroke-width="10"
                      stroke-dasharray="282" :stroke-dashoffset="282 - (282 * 0.92)"
                      stroke-linecap="round"
                      transform="rotate(-90 60 60)"/>
                    <defs>
                      <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#F7C902"/>
                        <stop offset="100%" stop-color="#11998e"/>
                      </linearGradient>
                    </defs>
                  </svg>
                  <div class="big-score-val">92%</div>
                </div>
                <div class="ia-criteria">
                  <div class="criterion" v-for="c in criteria" :key="c.name">
                    <div class="criterion-header">
                      <span class="criterion-name">{{ c.name }}</span>
                      <span class="criterion-score" :class="c.score >= 80 ? 'high' : c.score >= 60 ? 'mid' : 'low'">{{ c.score }}%</span>
                    </div>
                    <div class="criterion-bar">
                      <div class="criterion-fill" :class="c.score >= 80 ? 'high' : c.score >= 60 ? 'mid' : 'low'" :style="{ width: c.score + '%' }"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="ia-summary-box">
                <div class="ia-summary-title">📝 Résumé IA de l'expérience</div>
                <p class="ia-summary-text">{{ candidate.aiSummary }}</p>
              </div>
            </div>

            <!-- Notes recruteur -->
            <div class="card">
              <h4 class="card-title">📌 Notes recruteur</h4>
              <textarea v-model="recruiterNotes" class="notes-area" placeholder="Ajoutez vos notes privées sur ce candidat..." rows="4"></textarea>
              <button class="save-notes-btn" @click="saveNotes">Sauvegarder</button>
            </div>
          </div>

          <!-- Right Column -->
          <div class="profile-right">
            <!-- Tabs -->
            <div class="tabs">
              <button v-for="tab in tabs" :key="tab.id" class="tab" :class="{ active: activeTab === tab.id }" @click="activeTab = tab.id">
                {{ tab.label }}
              </button>
            </div>

            <!-- CV Extrait -->
            <div v-if="activeTab === 'cv'" class="tab-content">
              <div class="section-block">
                <h4 class="block-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  Expériences professionnelles
                </h4>
                <div class="exp-item" v-for="exp in candidate.experiences" :key="exp.id">
                  <div class="exp-logo">{{ exp.companyInitial }}</div>
                  <div class="exp-detail">
                    <div class="exp-title">{{ exp.role }}</div>
                    <div class="exp-company">{{ exp.company }}</div>
                    <div class="exp-period">{{ exp.period }} · {{ exp.duration }}</div>
                    <p class="exp-desc">{{ exp.description }}</p>
                  </div>
                </div>
              </div>
              <div class="section-block">
                <h4 class="block-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                  Formation
                </h4>
                <div class="edu-item" v-for="edu in candidate.education" :key="edu.id">
                  <div class="edu-icon">🎓</div>
                  <div>
                    <div class="edu-degree">{{ edu.degree }}</div>
                    <div class="edu-school">{{ edu.school }}</div>
                    <div class="edu-year">{{ edu.year }}</div>
                  </div>
                </div>
              </div>
              <div class="section-block">
                <h4 class="block-title">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  Compétences extraites par IA
                </h4>
                <div class="skills-groups">
                  <div class="skill-group" v-for="group in candidate.skillGroups" :key="group.name">
                    <div class="group-name">{{ group.name }}</div>
                    <div class="skills-row">
                      <span class="skill-badge" v-for="s in group.skills" :key="s">{{ s }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Lettre motivation -->
            <div v-if="activeTab === 'lettre'" class="tab-content">
              <div class="section-block">
                <h4 class="block-title">Lettre de motivation</h4>
                <div class="letter-box">{{ candidate.coverLetter }}</div>
              </div>
            </div>

            <!-- Timeline -->
            <div v-if="activeTab === 'timeline'" class="tab-content">
              <div class="section-block">
                <h4 class="block-title">Historique du dossier</h4>
                <div class="timeline">
                  <div class="tl-item" v-for="event in timeline" :key="event.id">
                    <div class="tl-dot" :style="{ background: event.color }"></div>
                    <div class="tl-content">
                      <div class="tl-title">{{ event.title }}</div>
                      <div class="tl-time">{{ event.time }}</div>
                      <div class="tl-desc" v-if="event.desc">{{ event.desc }}</div>
                    </div>
                  </div>
                </div>
              </div>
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
  name: 'CandidateProfile',
  data() {
    return {
      currentStage: 'analyzed',
      activeTab: 'cv',
      recruiterNotes: '',
      showToast: false,
      toastMsg: '',
      tabs: [
        { id: 'cv', label: '📄 CV extrait (IA)' },
        { id: 'lettre', label: '✉️ Lettre de motivation' },
        { id: 'timeline', label: '🕐 Historique' },
      ],
      criteria: [
        { name: 'Pertinence des compétences', score: 95 },
        { name: 'Années d\'expérience', score: 90 },
        { name: 'Niveau de formation', score: 88 },
        { name: 'Mots-clés de l\'offre', score: 92 },
        { name: 'Stabilité professionnelle', score: 85 },
      ],
      candidate: {
        aiSummary: 'Candidat hautement qualifié avec 5 ans d\'expérience en développement Vue.js et TypeScript. A travaillé sur plusieurs projets SaaS à grande échelle. Maîtrise avancée de l\'écosystème Vue (Pinia, Vue Router, Vite). Bon profil pour un poste senior. L\'IA recommande fortement ce candidat.',
        experiences: [
          { id: 1, role: 'Développeur Frontend Senior', company: 'Vermeg', companyInitial: 'V', period: 'Jan 2022 – Présent', duration: '2 ans', description: 'Développement d\'applications SaaS financières avec Vue.js 3, TypeScript et Vite. Responsable de l\'architecture frontend et de la revue de code.' },
          { id: 2, role: 'Développeur Vue.js', company: 'Sofrecom Tunisia', companyInitial: 'S', period: 'Mar 2020 – Déc 2021', duration: '1 an 9 mois', description: 'Migration d\'une application Angular vers Vue.js, mise en place de tests unitaires avec Vitest.' },
          { id: 3, role: 'Développeur Web Junior', company: 'Startup Innova', companyInitial: 'I', period: 'Juil 2019 – Fév 2020', duration: '7 mois', description: 'Développement d\'interfaces web réactives et intégration d\'API REST.' },
        ],
        education: [
          { id: 1, degree: 'Master en Ingénierie Logicielle', school: 'ESPRIT Tunis', year: '2019' },
          { id: 2, degree: 'Licence en Informatique', school: 'ISIMM Monastir', year: '2017' },
        ],
        skillGroups: [
          { name: 'Frontend', skills: ['Vue.js 3', 'TypeScript', 'JavaScript', 'Nuxt.js', 'HTML/CSS', 'Tailwind CSS'] },
          { name: 'Outils & DevOps', skills: ['Git', 'Docker', 'CI/CD', 'Vite', 'Webpack'] },
          { name: 'Backend / API', skills: ['Node.js', 'REST API', 'GraphQL', 'SQL'] },
          { name: 'Langues', skills: ['Arabe (natif)', 'Français (courant)', 'Anglais (professionnel)'] },
        ],
        coverLetter: `Madame, Monsieur,

Développeur Vue.js Senior avec 5 ans d'expérience dans la conception et le développement d'applications web à forte valeur ajoutée, je suis particulièrement intéressé par le poste que vous proposez.

Mon parcours chez Vermeg m'a permis de maîtriser les meilleures pratiques en développement frontend : architecture composants, state management avec Pinia, optimisation des performances, et collaboration agile.

Je suis convaincu que mes compétences techniques et mon expérience dans des contextes SaaS correspondent parfaitement à votre offre. Je serai ravi d'approfondir ma candidature lors d'un entretien.

Cordialement,
Mohamed Karim Ben Salah`
      },
      timeline: [
        { id: 1, title: 'Candidature reçue', time: '20/02/2026 à 09:14', color: '#E0E0E0', desc: 'CV déposé via le formulaire public' },
        { id: 2, title: 'Analyse IA lancée', time: '20/02/2026 à 09:15', color: '#6C63FF', desc: 'Pipeline IA déclenché automatiquement' },
        { id: 3, title: 'Score IA calculé : 92%', time: '20/02/2026 à 09:16', color: '#F7C902', desc: 'Candidat fortement recommandé par l\'IA' },
        { id: 4, title: 'Consulté par Ahmed Ben Ali', time: '20/02/2026 à 10:30', color: '#11998e', desc: '' },
      ]
    }
  },
  methods: {
    saveNotes() { this.toast('📌 Notes sauvegardées') },
    downloadCV() { this.toast('⬇️ Téléchargement du CV...') },
    rejectCandidate() {
      if (confirm('Confirmer le refus de ce candidat ?')) {
        this.currentStage = 'rejected'
        this.toast('❌ Candidat refusé')
      }
    },
    scheduleInterview() {
      this.currentStage = 'interview'
      this.toast('📅 Entretien planifié avec succès !')
    },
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
.topbar { background: white; padding: 14px 28px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #EBEBEB; position: sticky; top: 0; z-index: 50; flex-wrap: wrap; gap: 12px; }
.topbar-left { display: flex; align-items: center; gap: 16px; }
.back-btn { display: flex; align-items: center; gap: 5px; background: none; border: none; color: #95A5A6; font-size: 13px; cursor: pointer; padding: 0; }
.back-btn svg { width: 16px; height: 16px; }
.page-title { font-size: 20px; font-weight: 700; color: #0D1821; }
.page-subtitle { font-size: 12px; color: #95A5A6; margin-top: 2px; }
.topbar-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.btn-primary { display: flex; align-items: center; gap: 7px; background: linear-gradient(135deg,#F7C902,#D4A50E); color: #0D1821; border: none; border-radius: 8px; padding: 9px 16px; font-size: 13px; font-weight: 700; cursor: pointer; }
.btn-primary svg { width: 14px; height: 14px; }
.btn-primary:hover { box-shadow: 0 6px 16px rgba(247,201,2,.35); }
.btn-ghost { display: flex; align-items: center; gap: 7px; background: white; color: #666; border: 1px solid #E0E0E0; border-radius: 8px; padding: 9px 16px; font-size: 13px; font-weight: 600; cursor: pointer; }
.btn-ghost svg { width: 14px; height: 14px; }
.btn-ghost:hover { border-color: #F7C902; }
.btn-reject { display: flex; align-items: center; gap: 7px; background: white; color: #e74c3c; border: 1px solid #e74c3c; border-radius: 8px; padding: 9px 16px; font-size: 13px; font-weight: 700; cursor: pointer; }
.btn-reject svg { width: 14px; height: 14px; }
.btn-reject:hover { background: #FEF0EF; }

.page-body { padding: 24px 28px 40px; }
.profile-layout { display: grid; grid-template-columns: 360px 1fr; gap: 24px; align-items: start; }

/* Left */
.profile-left { display: flex; flex-direction: column; gap: 16px; }

.identity-card { background: white; border-radius: 14px; padding: 24px; box-shadow: 0 2px 10px rgba(0,0,0,.05); }
.identity-top { display: flex; gap: 16px; margin-bottom: 16px; }
.big-avatar { width: 64px; height: 64px; border-radius: 50%; background: linear-gradient(135deg,#F7C902,#D4A50E); display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 800; color: #0D1821; flex-shrink: 0; }
.identity-info { flex: 1; }
.cand-fullname { font-size: 16px; font-weight: 800; color: #0D1821; }
.cand-title-role { font-size: 12px; color: #6C63FF; font-weight: 600; margin: 3px 0 8px; }
.contact-row { display: flex; flex-direction: column; gap: 3px; }
.contact-row span, .contact-row a { font-size: 11px; color: #666; }
.linkedin-link { color: #0D1821; font-weight: 600; text-decoration: none; }
.stage-select-row { display: flex; align-items: center; gap: 10px; padding-top: 12px; border-top: 1px solid #F4F6FA; }
.stage-select-row label { font-size: 11px; font-weight: 700; color: #95A5A6; white-space: nowrap; }
.stage-sel { flex: 1; border: 1px solid #E0E0E0; border-radius: 6px; padding: 6px 10px; font-size: 12px; color: #0D1821; background: white; cursor: pointer; }

.ia-block { background: white; border-radius: 14px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,.05); }
.ia-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.ia-label { font-size: 14px; font-weight: 700; color: #0D1821; }
.ia-chip { background: linear-gradient(135deg,#6C63FF,#4A47A3); color: white; font-size: 10px; font-weight: 700; padding: 3px 10px; border-radius: 20px; }
.ia-score-display { display: flex; align-items: center; gap: 20px; margin-bottom: 16px; }
.big-score-ring { position: relative; flex-shrink: 0; }
.big-score-val { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); font-size: 22px; font-weight: 800; color: #0D1821; }
.ia-criteria { flex: 1; display: flex; flex-direction: column; gap: 10px; }
.criterion-header { display: flex; justify-content: space-between; margin-bottom: 4px; }
.criterion-name { font-size: 11px; color: #666; }
.criterion-score { font-size: 11px; font-weight: 800; }
.criterion-score.high { color: #155724; }
.criterion-score.mid { color: #856404; }
.criterion-score.low { color: #721C24; }
.criterion-bar { height: 4px; background: #F4F6FA; border-radius: 2px; }
.criterion-fill { height: 100%; border-radius: 2px; }
.criterion-fill.high { background: linear-gradient(90deg,#F7C902,#11998e); }
.criterion-fill.mid { background: #F7C902; }
.criterion-fill.low { background: #e74c3c; }
.ia-summary-box { background: #F9F9FF; border-radius: 8px; padding: 12px; border-left: 3px solid #6C63FF; }
.ia-summary-title { font-size: 11px; font-weight: 700; color: #4A47A3; margin-bottom: 6px; }
.ia-summary-text { font-size: 12px; color: #444; line-height: 1.6; }

.card { background: white; border-radius: 14px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,.05); }
.card-title { font-size: 14px; font-weight: 700; color: #0D1821; margin-bottom: 12px; }
.notes-area { width: 100%; border: 1px solid #E0E0E0; border-radius: 8px; padding: 10px; font-size: 12px; font-family: inherit; color: #0D1821; resize: vertical; outline: none; }
.notes-area:focus { border-color: #F7C902; }
.save-notes-btn { margin-top: 10px; background: none; border: 1px solid #F7C902; border-radius: 6px; padding: 6px 14px; font-size: 12px; font-weight: 600; color: #0D1821; cursor: pointer; }
.save-notes-btn:hover { background: #FFF3CD; }

/* Right */
.profile-right { display: flex; flex-direction: column; gap: 0; }
.tabs { display: flex; gap: 0; background: white; border-radius: 12px 12px 0 0; border-bottom: 1px solid #EBEBEB; overflow: hidden; }
.tab { padding: 14px 22px; font-size: 13px; font-weight: 600; color: #95A5A6; background: none; border: none; cursor: pointer; border-bottom: 2px solid transparent; transition: all .2s; }
.tab:hover { color: #0D1821; }
.tab.active { color: #0D1821; border-bottom-color: #F7C902; background: #FEFEF8; }
.tab-content { background: white; border-radius: 0 0 12px 12px; padding: 24px; box-shadow: 0 2px 10px rgba(0,0,0,.05); display: flex; flex-direction: column; gap: 28px; }

.section-block { }
.block-title { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: #0D1821; margin-bottom: 16px; padding-bottom: 8px; border-bottom: 2px solid #F7C902; }
.block-title svg { width: 16px; height: 16px; color: #F7C902; }

.exp-item { display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid #F4F6FA; }
.exp-item:last-child { border-bottom: none; }
.exp-logo { width: 36px; height: 36px; border-radius: 8px; background: linear-gradient(135deg,#0D1821,#2C3E50); display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 13px; color: white; flex-shrink: 0; }
.exp-title { font-size: 14px; font-weight: 700; color: #0D1821; }
.exp-company { font-size: 12px; color: #6C63FF; font-weight: 600; margin-top: 2px; }
.exp-period { font-size: 11px; color: #95A5A6; margin-top: 2px; }
.exp-desc { font-size: 12px; color: #555; line-height: 1.5; margin-top: 6px; }

.edu-item { display: flex; gap: 12px; padding: 8px 0; border-bottom: 1px solid #F4F6FA; }
.edu-item:last-child { border-bottom: none; }
.edu-icon { font-size: 22px; }
.edu-degree { font-size: 13px; font-weight: 700; color: #0D1821; }
.edu-school { font-size: 12px; color: #666; margin-top: 2px; }
.edu-year { font-size: 11px; color: #95A5A6; }

.skills-groups { display: flex; flex-direction: column; gap: 16px; }
.group-name { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .5px; color: #95A5A6; margin-bottom: 8px; }
.skills-row { display: flex; flex-wrap: wrap; gap: 6px; }
.skill-badge { background: #F4F6FA; border: 1px solid #E0E0E0; font-size: 12px; font-weight: 600; padding: 4px 12px; border-radius: 20px; color: #0D1821; }

.letter-box { background: #F9FAFB; border-radius: 8px; padding: 16px; font-size: 13px; color: #444; line-height: 1.8; white-space: pre-line; border-left: 3px solid #F7C902; }

.timeline { position: relative; padding-left: 20px; }
.tl-item { position: relative; padding-bottom: 20px; }
.tl-item:last-child { padding-bottom: 0; }
.tl-item::before { content: ''; position: absolute; left: -16px; top: 20px; bottom: 0; width: 2px; background: #F4F6FA; }
.tl-item:last-child::before { display: none; }
.tl-dot { position: absolute; left: -20px; top: 4px; width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
.tl-title { font-size: 13px; font-weight: 700; color: #0D1821; }
.tl-time { font-size: 11px; color: #95A5A6; margin-top: 2px; }
.tl-desc { font-size: 12px; color: #666; margin-top: 4px; }

.toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: #0D1821; color: white; padding: 12px 24px; border-radius: 8px; font-size: 13px; font-weight: 600; box-shadow: 0 8px 24px rgba(0,0,0,.2); z-index: 999; }

@media (max-width: 1100px) {
  .profile-layout { grid-template-columns: 1fr; }
}
</style>
