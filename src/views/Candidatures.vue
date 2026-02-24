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
        <router-link to="/candidatures" class="nav-item active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>Candidatures</router-link>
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
        <div>
          <h1 class="page-title">Pipeline des candidatures</h1>
          <p class="page-subtitle">{{ totalCandidates }} candidats · Offre : {{ selectedOffer }}</p>
        </div>
        <div class="topbar-right">
          <select v-model="selectedOffer" class="offer-sel">
            <option>Développeur Vue.js Senior</option>
            <option>Chef de projet IT</option>
            <option>Data Scientist</option>
            <option>Stage PFE – IA</option>
          </select>
          <div class="view-toggle">
            <button :class="{ active: viewMode === 'kanban' }" @click="viewMode = 'kanban'">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="4" height="18"/><rect x="10" y="3" width="4" height="18"/><rect x="17" y="3" width="4" height="10"/></svg>
            </button>
            <button :class="{ active: viewMode === 'list' }" @click="viewMode = 'list'">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            </button>
          </div>
          <button class="btn-ia" @click="runAIAnalysis">
            <span>🤖</span> Analyser tous les CV (IA)
          </button>
        </div>
      </header>

      <div class="page-body">
        <!-- KANBAN -->
        <div v-if="viewMode === 'kanban'" class="kanban-board">
          <div class="kanban-col" v-for="col in columns" :key="col.id">
            <div class="col-header" :style="{ borderColor: col.color }">
              <div class="col-title-row">
                <span class="col-dot" :style="{ background: col.color }"></span>
                <span class="col-title">{{ col.title }}</span>
                <span class="col-count">{{ col.candidates.length }}</span>
              </div>
            </div>
            <div class="col-body">
              <div class="cand-card" v-for="c in col.candidates" :key="c.id" @click="openCandidate(c)">
                <div class="cand-card-head">
                  <div class="cand-avatar" :style="{ background: c.avatarBg }">{{ c.initials }}</div>
                  <div class="cand-meta">
                    <div class="cand-name">{{ c.name }}</div>
                    <div class="cand-role">{{ c.role }}</div>
                  </div>
                  <div class="ia-score-mini" :class="scoreClass(c.score)" v-if="c.score !== null">
                    {{ c.score }}%
                  </div>
                  <div class="ia-score-mini pending" v-else>IA...</div>
                </div>
                <div class="cand-card-body">
                  <div class="cand-skills">
                    <span v-for="s in c.skills.slice(0,3)" :key="s" class="skill-tag">{{ s }}</span>
                  </div>
                  <div class="cand-footer">
                    <span class="cand-date">{{ c.date }}</span>
                    <div class="cand-actions">
                      <button class="icon-btn" title="Voir profil" @click.stop="openCandidate(c)">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                      </button>
                      <button class="icon-btn accept" title="Présélectionner" @click.stop="moveCard(c, col.id, 'preselected')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                      </button>
                      <button class="icon-btn reject" title="Rejeter" @click.stop="moveCard(c, col.id, 'rejected')">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- LIST VIEW -->
        <div v-else class="table-wrap">
          <table class="cand-table">
            <thead>
              <tr>
                <th>Candidat</th>
                <th>Compétences</th>
                <th>Score IA</th>
                <th>Résumé IA</th>
                <th>Statut</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="c in allCandidates" :key="c.id" class="table-row" @click="openCandidate(c)">
                <td>
                  <div class="cand-cell">
                    <div class="cand-avatar-sm" :style="{ background: c.avatarBg }">{{ c.initials }}</div>
                    <div>
                      <div class="cand-name-sm">{{ c.name }}</div>
                      <div class="cand-role-sm">{{ c.role }}</div>
                    </div>
                  </div>
                </td>
                <td><div class="skills-cell"><span v-for="s in c.skills.slice(0,2)" :key="s" class="skill-tag">{{ s }}</span></div></td>
                <td>
                  <div class="score-bar-wrap">
                    <span class="score-num" :class="scoreClass(c.score)">{{ c.score !== null ? c.score + '%' : '–' }}</span>
                    <div class="score-bar" v-if="c.score !== null"><div class="score-fill" :style="{ width: c.score + '%' }" :class="scoreClass(c.score)"></div></div>
                  </div>
                </td>
                <td class="summary-cell">{{ c.aiSummary }}</td>
                <td><span class="stage-badge" :style="{ background: getStageColor(c.stage) + '22', color: getStageColor(c.stage) }">{{ getStageName(c.stage) }}</span></td>
                <td class="date-cell">{{ c.date }}</td>
                <td>
                  <div class="actions">
                    <button class="action-btn" @click.stop="openCandidate(c)">Voir</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- AI Analysis modal -->
      <div class="modal-overlay" v-if="showAIModal" @click="showAIModal = false">
        <div class="modal-box" @click.stop>
          <h3>🤖 Analyse IA en cours...</h3>
          <p>Extraction et notation de {{ totalCandidates }} CV</p>
          <div class="progress-bar"><div class="progress-fill" :style="{ width: aiProgress + '%' }"></div></div>
          <span class="progress-text">{{ aiProgress }}%</span>
          <button class="btn-primary mt" @click="showAIModal = false" v-if="aiProgress >= 100">Terminer</button>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'Candidatures',
  data() {
    return {
      viewMode: 'kanban',
      selectedOffer: 'Développeur Vue.js Senior',
      showAIModal: false,
      aiProgress: 0,
      columns: [
        {
          id: 'new', title: 'Nouvelles', color: '#E0E0E0',
          candidates: [
            { id: 1, name: 'Malek Dridi', initials: 'MD', role: 'Développeur Frontend', skills: ['Vue.js', 'JavaScript', 'CSS'], score: null, date: 'Il y a 2h', stage: 'new', aiSummary: 'En attente d\'analyse', avatarBg: '#EBF5FB' },
            { id: 2, name: 'Rim Baccar', initials: 'RB', role: 'Full Stack Developer', skills: ['React', 'Node.js', 'MongoDB'], score: null, date: 'Il y a 4h', stage: 'new', aiSummary: 'En attente d\'analyse', avatarBg: '#FEF9E7' },
          ]
        },
        {
          id: 'analyzed', title: 'Analysées IA', color: '#6C63FF',
          candidates: [
            { id: 3, name: 'Mohamed Karim', initials: 'MK', role: 'Vue.js Senior Dev', skills: ['Vue.js', 'TypeScript', 'Docker'], score: 92, date: '20/02/2026', stage: 'analyzed', aiSummary: '5 ans expérience Vue.js, fort profil technique', avatarBg: '#EAF2FF' },
            { id: 4, name: 'Nour El Houda', initials: 'NH', role: 'Frontend Engineer', skills: ['Vue.js', 'Nuxt', 'GraphQL'], score: 88, date: '19/02/2026', stage: 'analyzed', aiSummary: 'Expérience Nuxt.js et bonnes pratiques CI/CD', avatarBg: '#F9EBEA' },
            { id: 5, name: 'Yassine Fourati', initials: 'YF', role: 'Web Developer', skills: ['JavaScript', 'Angular', 'SQL'], score: 55, date: '18/02/2026', stage: 'analyzed', aiSummary: 'Profil junior, manque d\'expérience Vue.js', avatarBg: '#EBF5EB' },
          ]
        },
        {
          id: 'preselected', title: 'Présélectionnés', color: '#F7C902',
          candidates: [
            { id: 6, name: 'Sarra Belhaj', initials: 'SB', role: 'Senior Vue Developer', skills: ['Vue.js', 'Pinia', 'Vite'], score: 78, date: '15/02/2026', stage: 'preselected', aiSummary: 'Bon niveau, expérience SaaS appréciable', avatarBg: '#FEF9E7' },
          ]
        },
        {
          id: 'interview', title: 'Entretien', color: '#11998e',
          candidates: [
            { id: 7, name: 'Anis Mejri', initials: 'AM', role: 'Lead Frontend Dev', skills: ['Vue.js', 'Architecture', 'DevOps'], score: 95, date: '10/02/2026', stage: 'interview', aiSummary: 'Profil exceptionnel, forte recommandation IA', avatarBg: '#E8F8F5' },
          ]
        },
        {
          id: 'rejected', title: 'Refusés', color: '#e74c3c',
          candidates: [
            { id: 8, name: 'Zied Ammar', initials: 'ZA', role: 'Junior Developer', skills: ['HTML', 'CSS', 'JavaScript'], score: 32, date: '12/02/2026', stage: 'rejected', aiSummary: 'Profil insuffisant par rapport aux exigences', avatarBg: '#FDEDEC' },
          ]
        },
      ]
    }
  },
  computed: {
    totalCandidates() {
      return this.columns.reduce((sum, col) => sum + col.candidates.length, 0)
    },
    allCandidates() {
      return this.columns.flatMap(col => col.candidates)
    }
  },
  methods: {
    scoreClass(s) {
      if (s === null) return 'pending'
      return s >= 80 ? 'high' : s >= 60 ? 'mid' : 'low'
    },
    getStageColor(stage) {
      const map = { new: '#95A5A6', analyzed: '#6C63FF', preselected: '#F7C902', interview: '#11998e', rejected: '#e74c3c' }
      return map[stage] || '#95A5A6'
    },
    getStageName(stage) {
      const map = { new: 'Nouvelle', analyzed: 'Analysée', preselected: 'Présélectionnée', interview: 'Entretien', rejected: 'Refusée' }
      return map[stage] || stage
    },
    openCandidate(c) {
      this.$router.push('/candidatures/profil')
    },
    moveCard(candidate, fromColId, toColId) {
      const fromCol = this.columns.find(c => c.id === fromColId)
      const toCol = this.columns.find(c => c.id === toColId)
      if (!fromCol || !toCol) return
      const idx = fromCol.candidates.findIndex(c => c.id === candidate.id)
      if (idx !== -1) {
        const [moved] = fromCol.candidates.splice(idx, 1)
        moved.stage = toColId
        toCol.candidates.push(moved)
      }
    },
    runAIAnalysis() {
      this.showAIModal = true
      this.aiProgress = 0
      const interval = setInterval(() => {
        this.aiProgress += 8
        if (this.aiProgress >= 100) {
          this.aiProgress = 100
          clearInterval(interval)
          // Auto-assign scores to pending candidates
          this.columns[0].candidates.forEach(c => {
            c.score = Math.floor(Math.random() * 40 + 50)
            c.aiSummary = 'Analyse IA terminée'
          })
        }
      }, 200)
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

.main-content { margin-left: 250px; flex: 1; display: flex; flex-direction: column; overflow-x: auto; }
.topbar { background: white; padding: 16px 28px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #EBEBEB; position: sticky; top: 0; z-index: 50; flex-wrap: wrap; gap: 12px; }
.page-title { font-size: 20px; font-weight: 700; color: #0D1821; }
.page-subtitle { font-size: 12px; color: #95A5A6; margin-top: 2px; }
.topbar-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.offer-sel { border: 1px solid #E0E0E0; border-radius: 8px; padding: 8px 14px; font-size: 13px; color: #0D1821; background: white; cursor: pointer; }
.view-toggle { display: flex; gap: 4px; background: white; border: 1px solid #E0E0E0; border-radius: 8px; padding: 4px; }
.view-toggle button { background: none; border: none; border-radius: 5px; padding: 5px 8px; cursor: pointer; color: #95A5A6; }
.view-toggle button.active { background: #F7C902; color: #0D1821; }
.view-toggle button svg { width: 16px; height: 16px; display: block; }
.btn-ia { display: flex; align-items: center; gap: 7px; background: linear-gradient(135deg,#6C63FF,#4A47A3); color: white; border: none; border-radius: 8px; padding: 9px 16px; font-size: 13px; font-weight: 700; cursor: pointer; transition: all .2s; }
.btn-ia:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(108,99,255,.35); }

.page-body { padding: 24px 28px 40px; min-width: 0; }

/* KANBAN */
.kanban-board { display: flex; gap: 16px; overflow-x: auto; padding-bottom: 16px; align-items: flex-start; }
.kanban-col { min-width: 240px; width: 240px; flex-shrink: 0; }
.col-header { background: white; border-radius: 10px 10px 0 0; padding: 12px 14px; border-top: 3px solid; }
.col-title-row { display: flex; align-items: center; gap: 8px; }
.col-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.col-title { font-size: 13px; font-weight: 700; color: #0D1821; flex: 1; }
.col-count { background: #F4F6FA; color: #666; font-size: 11px; font-weight: 700; padding: 1px 7px; border-radius: 20px; }
.col-body { background: #F4F6FA; border-radius: 0 0 10px 10px; padding: 8px; min-height: 200px; display: flex; flex-direction: column; gap: 8px; }

.cand-card { background: white; border-radius: 10px; box-shadow: 0 1px 6px rgba(0,0,0,.07); cursor: pointer; transition: all .2s; border: 1px solid transparent; }
.cand-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,.12); border-color: #F7C902; transform: translateY(-2px); }
.cand-card-head { display: flex; align-items: center; gap: 8px; padding: 10px 10px 6px; }
.cand-avatar { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 11px; color: #0D1821; flex-shrink: 0; }
.cand-meta { flex: 1; overflow: hidden; }
.cand-name { font-size: 12px; font-weight: 700; color: #0D1821; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cand-role { font-size: 10px; color: #95A5A6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ia-score-mini { font-size: 10px; font-weight: 800; padding: 2px 7px; border-radius: 20px; flex-shrink: 0; }
.ia-score-mini.high { background: #D4EDDA; color: #155724; }
.ia-score-mini.mid { background: #FFF3CD; color: #856404; }
.ia-score-mini.low { background: #F8D7DA; color: #721C24; }
.ia-score-mini.pending { background: #EBF5FB; color: #2980B9; }
.cand-card-body { padding: 4px 10px 10px; }
.cand-skills { display: flex; flex-wrap: wrap; gap: 4px; margin-bottom: 8px; }
.skill-tag { background: #F4F6FA; font-size: 9px; font-weight: 600; padding: 2px 7px; border-radius: 20px; color: #666; }
.cand-footer { display: flex; align-items: center; justify-content: space-between; }
.cand-date { font-size: 9px; color: #B2BEC3; }
.cand-actions { display: flex; gap: 3px; }
.icon-btn { width: 22px; height: 22px; border: 1px solid #E0E0E0; border-radius: 4px; background: white; cursor: pointer; display: flex; align-items: center; justify-content: center; color: #95A5A6; transition: all .15s; }
.icon-btn svg { width: 11px; height: 11px; }
.icon-btn:hover { border-color: #F7C902; color: #F7C902; }
.icon-btn.accept:hover { border-color: #11998e; color: #11998e; }
.icon-btn.reject:hover { border-color: #e74c3c; color: #e74c3c; }

/* TABLE */
.table-wrap { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,.05); }
.cand-table { width: 100%; border-collapse: collapse; }
.cand-table thead tr { background: #F9FAFB; border-bottom: 1px solid #EBEBEB; }
.cand-table th { padding: 12px 16px; text-align: left; font-size: 11px; font-weight: 700; color: #95A5A6; text-transform: uppercase; letter-spacing: .5px; }
.table-row { border-bottom: 1px solid #F4F6FA; cursor: pointer; transition: background .15s; }
.table-row:hover { background: #FEFEF8; }
.table-row:last-child { border-bottom: none; }
.cand-table td { padding: 12px 16px; vertical-align: middle; }
.cand-cell { display: flex; align-items: center; gap: 10px; }
.cand-avatar-sm { width: 34px; height: 34px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; color: #0D1821; flex-shrink: 0; }
.cand-name-sm { font-size: 13px; font-weight: 600; color: #0D1821; }
.cand-role-sm { font-size: 11px; color: #95A5A6; }
.skills-cell { display: flex; gap: 4px; flex-wrap: wrap; }
.score-bar-wrap { display: flex; flex-direction: column; gap: 4px; }
.score-num { font-size: 13px; font-weight: 800; }
.score-num.high { color: #155724; }
.score-num.mid { color: #856404; }
.score-num.low { color: #721C24; }
.score-bar { height: 4px; background: #F0F0F0; border-radius: 2px; width: 60px; }
.score-fill { height: 100%; border-radius: 2px; }
.score-fill.high { background: #11998e; }
.score-fill.mid { background: #F7C902; }
.score-fill.low { background: #e74c3c; }
.summary-cell { font-size: 11px; color: #666; max-width: 200px; }
.stage-badge { font-size: 10px; font-weight: 700; padding: 3px 10px; border-radius: 20px; white-space: nowrap; }
.date-cell { font-size: 12px; color: #95A5A6; white-space: nowrap; }
.action-btn { padding: 5px 12px; background: white; border: 1px solid #E0E0E0; border-radius: 6px; font-size: 12px; font-weight: 600; color: #666; cursor: pointer; }
.action-btn:hover { border-color: #F7C902; color: #F7C902; }

/* Modal */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,.5); display: flex; align-items: center; justify-content: center; z-index: 500; }
.modal-box { background: white; border-radius: 16px; padding: 32px; text-align: center; min-width: 320px; }
.modal-box h3 { font-size: 18px; font-weight: 700; color: #0D1821; margin-bottom: 8px; }
.modal-box p { font-size: 13px; color: #95A5A6; margin-bottom: 24px; }
.progress-bar { width: 100%; height: 8px; background: #F4F6FA; border-radius: 4px; overflow: hidden; }
.progress-fill { height: 100%; background: linear-gradient(90deg,#6C63FF,#F7C902); border-radius: 4px; transition: width .3s; }
.progress-text { display: block; font-size: 13px; font-weight: 700; color: #0D1821; margin-top: 8px; }
.btn-primary { display: inline-flex; align-items: center; gap: 7px; background: linear-gradient(135deg,#F7C902,#D4A50E); color: #0D1821; border: none; border-radius: 8px; padding: 9px 24px; font-size: 13px; font-weight: 700; cursor: pointer; }
.mt { margin-top: 20px; }
</style>
