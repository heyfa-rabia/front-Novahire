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
        <router-link to="/candidatures" class="nav-item"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>Candidatures</router-link>
        <router-link to="/rapports" class="nav-item active"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>Rapports & Export</router-link>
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
          <h1 class="page-title">Rapports & Export</h1>
          <p class="page-subtitle">Analyses détaillées et exportation des données</p>
        </div>
        <div class="topbar-right">
          <select v-model="selectedOffer" class="offer-sel">
            <option value="">Toutes les offres</option>
            <option>Développeur Vue.js Senior</option>
            <option>Chef de projet IT</option>
            <option>Data Scientist</option>
          </select>
          <input type="date" v-model="dateFrom" class="date-inp" />
          <span class="date-sep">→</span>
          <input type="date" v-model="dateTo" class="date-inp" />
        </div>
      </header>

      <div class="page-body">

        <!-- KPI Row -->
        <div class="kpi-row">
          <div class="kpi-card" v-for="kpi in kpis" :key="kpi.label">
            <div class="kpi-icon" :style="{ background: kpi.bg }"><span v-html="kpi.icon"></span></div>
            <div class="kpi-val">{{ kpi.value }}</div>
            <div class="kpi-lbl">{{ kpi.label }}</div>
          </div>
        </div>

        <div class="reports-grid">

          <!-- Graphique Pipeline -->
          <div class="report-card wide">
            <div class="report-head">
              <h3>Distribution du pipeline par statut</h3>
              <div class="legend">
                <span v-for="s in pipelineData" :key="s.name" class="legend-item">
                  <span class="legend-dot" :style="{ background: s.color }"></span>{{ s.name }}
                </span>
              </div>
            </div>
            <div class="bar-chart">
              <div class="bar-item" v-for="s in pipelineData" :key="s.name">
                <div class="bar-label">{{ s.name }}</div>
                <div class="bar-track">
                  <div class="bar-fill" :style="{ width: (s.count / maxPipeline * 100) + '%', background: s.color }"></div>
                  <span class="bar-count">{{ s.count }}</span>
                </div>
                <div class="bar-pct">{{ Math.round(s.count / totalCandidates * 100) }}%</div>
              </div>
            </div>
          </div>

          <!-- Score IA Distribution -->
          <div class="report-card">
            <div class="report-head">
              <h3>Distribution des scores IA</h3>
            </div>
            <div class="score-dist">
              <div class="score-range" v-for="r in scoreRanges" :key="r.label">
                <div class="range-head">
                  <span class="range-lbl" :class="r.class">{{ r.label }}</span>
                  <span class="range-count">{{ r.count }} candidats</span>
                </div>
                <div class="range-bar">
                  <div class="range-fill" :class="r.class" :style="{ width: (r.count / 89 * 100) + '%' }"></div>
                </div>
              </div>
            </div>
            <div class="donut-wrap">
              <svg viewBox="0 0 100 100" width="100" height="100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#F4F6FA" stroke-width="16"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#11998e" stroke-width="16"
                  stroke-dasharray="100 151" stroke-dashoffset="-27" transform="rotate(-90 50 50)"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#F7C902" stroke-width="16"
                  stroke-dasharray="62 151" stroke-dashoffset="-127" transform="rotate(-90 50 50)"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#e74c3c" stroke-width="16"
                  stroke-dasharray="40 151" transform="rotate(-90 50 50)"/>
              </svg>
              <div class="donut-center">89<br><span>analysés</span></div>
            </div>
          </div>

          <!-- Top offres -->
          <div class="report-card">
            <div class="report-head">
              <h3>Top offres par candidatures</h3>
            </div>
            <div class="top-offers">
              <div class="top-offer-item" v-for="(o, i) in topOffers" :key="o.title">
                <div class="rank" :class="'rank-' + (i + 1)">{{ i + 1 }}</div>
                <div class="top-offer-info">
                  <div class="top-offer-title">{{ o.title }}</div>
                  <div class="top-offer-bar">
                    <div class="top-offer-fill" :style="{ width: (o.count / 62 * 100) + '%' }"></div>
                  </div>
                </div>
                <div class="top-offer-count">{{ o.count }}</div>
              </div>
            </div>
          </div>

          <!-- IA Insights -->
          <div class="report-card wide">
            <div class="report-head">
              <h3>🤖 Insights IA du mois</h3>
            </div>
            <div class="insights-grid">
              <div class="insight-item" v-for="insight in insights" :key="insight.title">
                <div class="insight-icon">{{ insight.emoji }}</div>
                <div class="insight-content">
                  <div class="insight-title">{{ insight.title }}</div>
                  <div class="insight-value">{{ insight.value }}</div>
                  <div class="insight-desc">{{ insight.desc }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Export -->
          <div class="report-card wide">
            <div class="report-head">
              <h3>Exporter les données</h3>
              <p class="export-desc">Générez des rapports détaillés incluant les résultats d'analyse IA</p>
            </div>
            <div class="export-grid">
              <div class="export-option" v-for="exp in exportOptions" :key="exp.format">
                <div class="export-icon" :style="{ background: exp.bg }">
                  <span v-html="exp.icon"></span>
                </div>
                <div class="export-info">
                  <div class="export-format">{{ exp.format }}</div>
                  <div class="export-desc-sm">{{ exp.desc }}</div>
                </div>
                <button class="export-btn" :style="{ background: exp.color }" @click="exportData(exp.format)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  Exporter
                </button>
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
  name: 'Rapports',
  data() {
    return {
      selectedOffer: '',
      dateFrom: '2026-02-01',
      dateTo: '2026-02-22',
      showToast: false,
      toastMsg: '',
      kpis: [
        { label: 'Total candidatures', value: '147', bg: 'linear-gradient(135deg,#0D1821,#2C3E50)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F7C902" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>' },
        { label: 'CV analysés par IA', value: '89', bg: 'linear-gradient(135deg,#6C63FF,#4A47A3)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/></svg>' },
        { label: 'Taux de présélection', value: '23%', bg: 'linear-gradient(135deg,#F7C902,#D4A50E)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0D1821" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>' },
        { label: 'Score IA moyen', value: '74%', bg: 'linear-gradient(135deg,#11998e,#38ef7d)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>' },
        { label: 'Temps moyen analyse', value: '< 2 min', bg: 'linear-gradient(135deg,#e74c3c,#c0392b)', icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' },
      ],
      pipelineData: [
        { name: 'Nouvelles', count: 58, color: '#E0E0E0' },
        { name: 'Analysées IA', count: 89, color: '#6C63FF' },
        { name: 'Présélectionnées', count: 34, color: '#F7C902' },
        { name: 'En entretien', count: 12, color: '#11998e' },
        { name: 'Offre envoyée', count: 4, color: '#0D1821' },
        { name: 'Refusées', count: 47, color: '#e74c3c' },
      ],
      scoreRanges: [
        { label: 'Excellent (80-100%)', class: 'high', count: 28 },
        { label: 'Bon (60-79%)', class: 'mid', count: 39 },
        { label: 'Insuffisant (<60%)', class: 'low', count: 22 },
      ],
      topOffers: [
        { title: 'Stage PFE – IA', count: 62 },
        { title: 'Data Scientist', count: 41 },
        { title: 'Développeur Vue.js Senior', count: 23 },
        { title: 'UX/UI Designer', count: 18 },
        { title: 'Chef de projet IT', count: 15 },
      ],
      insights: [
        { emoji: '🎯', title: 'Compétence la plus demandée', value: 'Vue.js / TypeScript', desc: 'Présente dans 78% des profils analysés' },
        { emoji: '⚡', title: 'Pic de candidatures', value: 'Lundi 09h-11h', desc: 'Meilleur moment pour publier vos offres' },
        { emoji: '🏆', title: 'Offre la plus attractive', value: 'Stage PFE – IA', desc: '62 candidatures en 18 jours' },
        { emoji: '📊', title: 'Taux de conversion IA', value: '39% recommandés', desc: 'Des candidats ont passé le seuil IA (75%)' },
      ],
      exportOptions: [
        { format: 'Excel (.xlsx)', desc: 'Liste complète avec scores IA, compétences et statuts', bg: '#E8F5E9', color: '#27AE60', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#27AE60" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>' },
        { format: 'Word (.docx)', desc: 'Rapport narratif formaté avec analyses détaillées', bg: '#EBF5FB', color: '#2980B9', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2980B9" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' },
        { format: 'PDF', desc: 'Rapport visuel avec graphiques et résumés IA', bg: '#FDEDEC', color: '#E74C3C', icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#E74C3C" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>' },
      ]
    }
  },
  computed: {
    totalCandidates() { return this.pipelineData.reduce((s, i) => s + i.count, 0) },
    maxPipeline() { return Math.max(...this.pipelineData.map(p => p.count)) }
  },
  methods: {
    exportData(format) {
      this.toastMsg = `⬇️ Export ${format} en cours...`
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
.topbar { background: white; padding: 16px 28px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #EBEBEB; position: sticky; top: 0; z-index: 50; flex-wrap: wrap; gap: 12px; }
.page-title { font-size: 20px; font-weight: 700; color: #0D1821; }
.page-subtitle { font-size: 12px; color: #95A5A6; margin-top: 2px; }
.topbar-right { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.offer-sel { border: 1px solid #E0E0E0; border-radius: 8px; padding: 8px 14px; font-size: 13px; color: #0D1821; background: white; cursor: pointer; }
.date-inp { border: 1px solid #E0E0E0; border-radius: 8px; padding: 8px 12px; font-size: 12px; color: #0D1821; background: white; cursor: pointer; }
.date-sep { font-size: 12px; color: #95A5A6; }

.page-body { padding: 24px 28px 40px; }

.kpi-row { display: grid; grid-template-columns: repeat(5,1fr); gap: 14px; margin-bottom: 24px; }
.kpi-card { background: white; border-radius: 12px; padding: 16px; box-shadow: 0 2px 10px rgba(0,0,0,.05); display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; }
.kpi-icon { width: 44px; height: 44px; border-radius: 10px; display: flex; align-items: center; justify-content: center; }
.kpi-val { font-size: 22px; font-weight: 800; color: #0D1821; }
.kpi-lbl { font-size: 10px; color: #95A5A6; font-weight: 600; text-align: center; }

.reports-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.report-card { background: white; border-radius: 12px; padding: 22px; box-shadow: 0 2px 10px rgba(0,0,0,.05); }
.report-card.wide { grid-column: 1 / -1; }
.report-head { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 20px; flex-wrap: wrap; gap: 8px; }
.report-head h3 { font-size: 15px; font-weight: 700; color: #0D1821; }
.export-desc { font-size: 12px; color: #95A5A6; margin-top: 4px; }

.legend { display: flex; gap: 12px; flex-wrap: wrap; }
.legend-item { display: flex; align-items: center; gap: 5px; font-size: 11px; color: #666; }
.legend-dot { width: 8px; height: 8px; border-radius: 50%; }

.bar-chart { display: flex; flex-direction: column; gap: 12px; }
.bar-item { display: flex; align-items: center; gap: 10px; }
.bar-label { font-size: 12px; color: #666; min-width: 120px; text-align: right; }
.bar-track { flex: 1; height: 24px; background: #F4F6FA; border-radius: 6px; position: relative; display: flex; align-items: center; }
.bar-fill { height: 100%; border-radius: 6px; transition: width .6s ease; }
.bar-count { position: absolute; right: 8px; font-size: 11px; font-weight: 700; color: white; }
.bar-pct { font-size: 11px; color: #95A5A6; min-width: 32px; }

.score-dist { display: flex; flex-direction: column; gap: 14px; margin-bottom: 20px; }
.range-head { display: flex; justify-content: space-between; margin-bottom: 4px; }
.range-lbl { font-size: 12px; font-weight: 700; }
.range-lbl.high { color: #155724; }
.range-lbl.mid { color: #856404; }
.range-lbl.low { color: #721C24; }
.range-count { font-size: 12px; color: #95A5A6; }
.range-bar { height: 6px; background: #F4F6FA; border-radius: 3px; }
.range-fill { height: 100%; border-radius: 3px; }
.range-fill.high { background: #11998e; }
.range-fill.mid { background: #F7C902; }
.range-fill.low { background: #e74c3c; }

.donut-wrap { display: flex; justify-content: center; position: relative; }
.donut-center { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); text-align: center; font-size: 18px; font-weight: 800; color: #0D1821; line-height: 1; }
.donut-center span { display: block; font-size: 10px; font-weight: 400; color: #95A5A6; margin-top: 2px; }

.top-offers { display: flex; flex-direction: column; gap: 10px; }
.top-offer-item { display: flex; align-items: center; gap: 12px; }
.rank { width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 800; flex-shrink: 0; }
.rank-1 { background: #F7C902; color: #0D1821; }
.rank-2 { background: #E0E0E0; color: #666; }
.rank-3 { background: #FDE3A7; color: #856404; }
.rank-4, .rank-5 { background: #F4F6FA; color: #95A5A6; }
.top-offer-info { flex: 1; }
.top-offer-title { font-size: 12px; font-weight: 600; color: #0D1821; margin-bottom: 4px; }
.top-offer-bar { height: 4px; background: #F4F6FA; border-radius: 2px; }
.top-offer-fill { height: 100%; background: linear-gradient(90deg,#F7C902,#D4A50E); border-radius: 2px; }
.top-offer-count { font-size: 13px; font-weight: 800; color: #0D1821; min-width: 24px; text-align: right; }

.insights-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; }
.insight-item { background: #F9FAFB; border-radius: 10px; padding: 16px; }
.insight-icon { font-size: 24px; margin-bottom: 10px; }
.insight-title { font-size: 11px; font-weight: 700; color: #95A5A6; text-transform: uppercase; letter-spacing: .4px; margin-bottom: 6px; }
.insight-value { font-size: 15px; font-weight: 800; color: #0D1821; margin-bottom: 4px; }
.insight-desc { font-size: 11px; color: #95A5A6; line-height: 1.4; }

.export-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; }
.export-option { background: #F9FAFB; border-radius: 10px; padding: 18px; display: flex; align-items: center; gap: 14px; }
.export-icon { width: 48px; height: 48px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.export-info { flex: 1; }
.export-format { font-size: 14px; font-weight: 700; color: #0D1821; }
.export-desc-sm { font-size: 11px; color: #95A5A6; margin-top: 3px; line-height: 1.4; }
.export-btn { display: flex; align-items: center; gap: 6px; color: white; border: none; border-radius: 8px; padding: 8px 14px; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap; transition: all .2s; }
.export-btn svg { width: 14px; height: 14px; }
.export-btn:hover { opacity: .88; transform: translateY(-1px); }

.toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: #0D1821; color: white; padding: 12px 24px; border-radius: 8px; font-size: 13px; font-weight: 600; box-shadow: 0 8px 24px rgba(0,0,0,.2); z-index: 999; }

@media (max-width: 1200px) { .kpi-row { grid-template-columns: repeat(3,1fr); } .insights-grid { grid-template-columns: repeat(2,1fr); } .export-grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 900px) { .reports-grid { grid-template-columns: 1fr; } .report-card.wide { grid-column: auto; } .kpi-row { grid-template-columns: repeat(2,1fr); } }
</style>
