<template>
  <div class="dashboard-layout">
    <!-- Sidebar -->
    <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
      <div class="sidebar-header">
        <img src="@/assets/Logo_NovaHire.jpeg" alt="NovaHire" class="sidebar-logo" />
        <div class="sidebar-brand" v-if="!sidebarCollapsed">
          <span class="brand-name">NovaHire</span>
          <span class="brand-role">Espace Recruteur</span>
        </div>
        <button class="collapse-btn" @click="sidebarCollapsed = !sidebarCollapsed">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/dashboard" class="nav-item active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          <span v-if="!sidebarCollapsed">Tableau de bord</span>
        </router-link>
        <router-link to="/offres" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          <span v-if="!sidebarCollapsed">Offres d'emploi</span>
        </router-link>
        <router-link to="/candidatures" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span v-if="!sidebarCollapsed">Candidatures</span>
        </router-link>
        <router-link to="/rapports" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          <span v-if="!sidebarCollapsed">Rapports & Export</span>
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <div class="user-avatar-sm">AB</div>
        <div class="user-details" v-if="!sidebarCollapsed">
          <span class="user-name">Ahmed Ben Ali</span>
          <span class="user-company">TechCorp Tunisia</span>
        </div>
        <button class="logout-btn" @click="$router.push('/connexion')" v-if="!sidebarCollapsed" title="Déconnexion">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        </button>
      </div>
    </aside>

    <!-- Main -->
    <main class="main-content" :class="{ 'ml-collapsed': sidebarCollapsed }">
      <header class="topbar">
        <div>
          <h1 class="page-title">Tableau de bord</h1>
          <p class="page-subtitle">Bienvenue, Ahmed Ben Ali 👋</p>
        </div>
        <div class="topbar-right">
          <button class="btn-primary" @click="$router.push('/offres/nouvelle')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Nouvelle Offre
          </button>
          <div class="notif-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <span class="notif-badge">3</span>
          </div>
        </div>
      </header>

      <div class="page-body">
        <!-- Stats -->
        <div class="stats-grid">
          <div class="stat-card" v-for="stat in stats" :key="stat.label" :style="{ '--grad': stat.bg }">
            <div class="stat-icon-wrap">
              <span v-html="stat.icon"></span>
            </div>
            <div>
              <div class="stat-val">{{ stat.value }}</div>
              <div class="stat-lbl">{{ stat.label }}</div>
              <div class="stat-trend" :class="stat.trend > 0 ? 'up' : 'down'">
                {{ stat.trend > 0 ? '▲' : '▼' }} {{ Math.abs(stat.trend) }}% ce mois
              </div>
            </div>
          </div>
        </div>

        <!-- Grid -->
        <div class="content-grid">
          <!-- Offres récentes -->
          <div class="card">
            <div class="card-head">
              <h3>Offres récentes</h3>
              <router-link to="/offres" class="see-all">Voir tout →</router-link>
            </div>
            <div class="offer-item" v-for="o in recentOffers" :key="o.id">
              <div>
                <div class="offer-title">{{ o.title }}</div>
                <div class="offer-meta">{{ o.location }} · {{ o.type }}</div>
              </div>
              <div class="offer-right">
                <span class="offer-count">{{ o.applications }} candidatures</span>
                <span class="badge" :class="o.status">{{ o.statusLabel }}</span>
              </div>
            </div>
          </div>

          <!-- IA Activité -->
          <div class="card">
            <div class="card-head">
              <h3><span class="ia-chip">IA</span> Analyses récentes</h3>
            </div>
            <div class="ai-item" v-for="a in aiActivities" :key="a.id">
              <span class="ai-emoji">🤖</span>
              <div class="ai-info">
                <div class="ai-title">{{ a.title }}</div>
                <div class="ai-time">{{ a.time }}</div>
              </div>
              <span class="score-pill" :class="scoreClass(a.score)">{{ a.score }}%</span>
            </div>
          </div>

          <!-- Pipeline -->
          <div class="card wide">
            <div class="card-head">
              <h3>Pipeline des candidatures</h3>
              <select class="sel">
                <option>Ce mois</option>
                <option>Cette semaine</option>
                <option>Ce trimestre</option>
              </select>
            </div>
            <div class="pipeline">
              <div class="p-stage" v-for="s in pipeline" :key="s.name">
                <div class="p-bar-wrap">
                  <div class="p-bar" :style="{ height: s.pct + '%', background: s.color }"></div>
                </div>
                <div class="p-count">{{ s.count }}</div>
                <div class="p-label">{{ s.name }}</div>
              </div>
            </div>
          </div>

          <!-- Top candidats -->
          <div class="card">
            <div class="card-head">
              <h3>Top candidats IA</h3>
              <router-link to="/candidatures" class="see-all">Voir tout →</router-link>
            </div>
            <div class="cand-item" v-for="c in topCandidates" :key="c.id">
              <div class="cand-av">{{ c.initials }}</div>
              <div class="cand-info">
                <div class="cand-name">{{ c.name }}</div>
                <div class="cand-role">{{ c.role }}</div>
              </div>
              <div class="score-ring">
                <svg viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15" fill="none" stroke="#F4F6FA" stroke-width="3"/>
                  <circle cx="18" cy="18" r="15" fill="none" stroke="#F7C902" stroke-width="3"
                    :stroke-dasharray="`${c.score * 0.942} 94.2`"
                    stroke-linecap="round"
                    transform="rotate(-90 18 18)"/>
                </svg>
                <span>{{ c.score }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'RecruiterDashboard',
  data() {
    return {
      sidebarCollapsed: false,
      stats: [
        { label: 'Offres actives', value: 12, trend: 8, bg: 'linear-gradient(135deg,#F7C902,#D4A50E)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0D1821" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>' },
        { label: 'Candidatures reçues', value: 147, trend: 23, bg: 'linear-gradient(135deg,#0D1821,#2C3E50)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F7C902" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>' },
        { label: 'Analyses IA', value: 89, trend: 45, bg: 'linear-gradient(135deg,#6C63FF,#4A47A3)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>' },
        { label: 'Entretiens planifiés', value: 8, trend: -5, bg: 'linear-gradient(135deg,#11998e,#38ef7d)', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>' },
      ],
      recentOffers: [
        { id: 1, title: 'Développeur Vue.js Senior', location: 'Tunis', type: 'CDI', applications: 23, status: 'active', statusLabel: 'Active' },
        { id: 2, title: 'Chef de projet IT', location: 'Sfax', type: 'CDI', applications: 15, status: 'active', statusLabel: 'Active' },
        { id: 3, title: 'Data Scientist', location: 'Remote', type: 'CDD', applications: 41, status: 'paused', statusLabel: 'En pause' },
        { id: 4, title: 'DevOps Engineer', location: 'Tunis', type: 'CDI', applications: 9, status: 'active', statusLabel: 'Active' },
      ],
      aiActivities: [
        { id: 1, title: 'CV analysé – Mohamed Karim', time: 'il y a 5 min', score: 92 },
        { id: 2, title: 'CV analysé – Sarra Belhaj', time: 'il y a 12 min', score: 78 },
        { id: 3, title: 'CV analysé – Yassine Fourati', time: 'il y a 30 min', score: 55 },
        { id: 4, title: 'CV analysé – Nour El Houda', time: 'il y a 1h', score: 88 },
      ],
      pipeline: [
        { name: 'Reçues', count: 147, pct: 100, color: '#E0E0E0' },
        { name: 'Analysées', count: 89, pct: 61, color: '#6C63FF' },
        { name: 'Présélect.', count: 34, pct: 23, color: '#F7C902' },
        { name: 'Entretien', count: 12, pct: 8, color: '#11998e' },
        { name: 'Offre', count: 4, pct: 3, color: '#0D1821' },
      ],
      topCandidates: [
        { id: 1, name: 'Mohamed Karim', initials: 'MK', role: 'Dev Vue.js Senior', score: 92 },
        { id: 2, name: 'Nour El Houda', initials: 'NH', role: 'Data Scientist', score: 88 },
        { id: 3, name: 'Sarra Belhaj', initials: 'SB', role: 'Chef de projet IT', score: 78 },
      ]
    }
  },
  methods: {
    scoreClass(s) { return s >= 80 ? 'high' : s >= 60 ? 'mid' : 'low' }
  }
}
</script>

<style scoped>
* { box-sizing: border-box; margin: 0; padding: 0; }

.dashboard-layout {
  display: flex; min-height: 100vh;
  background: #F4F6FA;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* ── SIDEBAR ── */
.sidebar {
  width: 250px; background: #0D1821;
  display: flex; flex-direction: column;
  position: fixed; top: 0; left: 0; bottom: 0;
  transition: width .3s; overflow: hidden; z-index: 100;
}
.sidebar.collapsed { width: 68px; }
.sidebar-header {
  display: flex; align-items: center; gap: 10px;
  padding: 20px 14px; border-bottom: 1px solid rgba(255,255,255,.07);
}
.sidebar-logo { width: 36px; height: 36px; border-radius: 8px; object-fit: cover; flex-shrink: 0; }
.sidebar-brand { flex: 1; overflow: hidden; }
.brand-name { display: block; color: #F7C902; font-weight: 700; font-size: 16px; white-space: nowrap; }
.brand-role { display: block; color: rgba(255,255,255,.4); font-size: 10px; white-space: nowrap; }
.collapse-btn { margin-left: auto; background: none; border: none; color: rgba(255,255,255,.4); cursor: pointer; flex-shrink: 0; }
.collapse-btn svg { width: 18px; height: 18px; }

.sidebar-nav { flex: 1; padding: 12px 8px; display: flex; flex-direction: column; gap: 2px; }
.nav-item {
  display: flex; align-items: center; gap: 12px; padding: 11px 12px;
  border-radius: 9px; color: rgba(255,255,255,.5);
  text-decoration: none; font-size: 13px; font-weight: 500;
  transition: all .2s; white-space: nowrap;
}
.nav-item svg { width: 18px; height: 18px; flex-shrink: 0; }
.nav-item:hover, .nav-item.active { background: rgba(247,201,2,.12); color: #F7C902; }

.sidebar-footer {
  padding: 14px; border-top: 1px solid rgba(255,255,255,.07);
  display: flex; align-items: center; gap: 10px;
}
.user-avatar-sm {
  width: 34px; height: 34px; border-radius: 50%; background: linear-gradient(135deg,#F7C902,#D4A50E);
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 12px; color: #0D1821; flex-shrink: 0;
}
.user-details { flex: 1; overflow: hidden; }
.user-name { display: block; color: white; font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.user-company { display: block; color: rgba(255,255,255,.35); font-size: 10px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.logout-btn { background: none; border: none; color: rgba(255,255,255,.35); cursor: pointer; }
.logout-btn svg { width: 16px; height: 16px; }

/* ── MAIN ── */
.main-content { margin-left: 250px; flex: 1; display: flex; flex-direction: column; transition: margin-left .3s; }
.main-content.ml-collapsed { margin-left: 68px; }

.topbar {
  background: white; padding: 18px 28px;
  display: flex; justify-content: space-between; align-items: center;
  border-bottom: 1px solid #EBEBEB; position: sticky; top: 0; z-index: 50;
}
.page-title { font-size: 20px; font-weight: 700; color: #0D1821; }
.page-subtitle { font-size: 12px; color: #95A5A6; margin-top: 2px; }
.topbar-right { display: flex; align-items: center; gap: 14px; }

.btn-primary {
  display: flex; align-items: center; gap: 7px;
  background: linear-gradient(135deg,#F7C902,#D4A50E);
  color: #0D1821; border: none; border-radius: 8px;
  padding: 9px 18px; font-size: 13px; font-weight: 700;
  cursor: pointer; transition: all .2s;
}
.btn-primary svg { width: 15px; height: 15px; }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(247,201,2,.35); }

.notif-wrap {
  position: relative; width: 38px; height: 38px;
  background: #F4F6FA; border-radius: 8px;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
}
.notif-wrap svg { width: 18px; height: 18px; color: #0D1821; }
.notif-badge {
  position: absolute; top: 4px; right: 4px;
  background: #F7C902; color: #0D1821; font-size: 8px; font-weight: 800;
  width: 15px; height: 15px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
}

.page-body { padding: 24px 28px 32px; }

/* Stats */
.stats-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 16px; margin-bottom: 24px; }
.stat-card {
  background: white; border-radius: 12px; padding: 20px;
  display: flex; align-items: center; gap: 14px;
  box-shadow: 0 2px 10px rgba(0,0,0,.05);
}
.stat-icon-wrap {
  width: 48px; height: 48px; border-radius: 10px;
  background: var(--grad); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.stat-val { font-size: 26px; font-weight: 800; color: #0D1821; line-height: 1; }
.stat-lbl { font-size: 11px; color: #95A5A6; margin-top: 3px; }
.stat-trend { font-size: 10px; font-weight: 700; margin-top: 4px; }
.stat-trend.up { color: #11998e; }
.stat-trend.down { color: #e74c3c; }

/* Content grid */
.content-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.card {
  background: white; border-radius: 12px; padding: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,.05);
}
.card.wide { grid-column: 1 / -1; }

.card-head {
  display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;
}
.card-head h3 {
  font-size: 15px; font-weight: 700; color: #0D1821;
  display: flex; align-items: center; gap: 8px;
}
.see-all { color: #F7C902; font-size: 12px; font-weight: 600; text-decoration: none; }
.ia-chip {
  background: linear-gradient(135deg,#6C63FF,#4A47A3); color: white;
  font-size: 9px; font-weight: 700; padding: 2px 6px; border-radius: 4px;
}

.offer-item {
  display: flex; justify-content: space-between; align-items: center;
  padding: 10px 0; border-bottom: 1px solid #F4F6FA;
}
.offer-item:last-child { border-bottom: none; }
.offer-title { font-size: 13px; font-weight: 600; color: #0D1821; }
.offer-meta { font-size: 11px; color: #95A5A6; margin-top: 2px; }
.offer-right { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
.offer-count { font-size: 11px; color: #95A5A6; }
.badge { font-size: 10px; font-weight: 700; padding: 2px 9px; border-radius: 20px; }
.badge.active { background: #D4EDDA; color: #155724; }
.badge.paused { background: #FFF3CD; color: #856404; }

.ai-item { display: flex; align-items: center; gap: 10px; padding: 9px 0; border-bottom: 1px solid #F4F6FA; }
.ai-item:last-child { border-bottom: none; }
.ai-emoji { font-size: 18px; }
.ai-info { flex: 1; }
.ai-title { font-size: 12px; font-weight: 600; color: #0D1821; }
.ai-time { font-size: 10px; color: #95A5A6; margin-top: 1px; }
.score-pill { font-size: 11px; font-weight: 800; padding: 3px 9px; border-radius: 20px; }
.score-pill.high { background: #D4EDDA; color: #155724; }
.score-pill.mid { background: #FFF3CD; color: #856404; }
.score-pill.low { background: #F8D7DA; color: #721C24; }

.sel { border: 1px solid #E0E0E0; border-radius: 6px; padding: 5px 10px; font-size: 12px; color: #0D1821; background: white; cursor: pointer; }

.pipeline { display: flex; align-items: flex-end; justify-content: space-around; height: 140px; gap: 12px; padding-bottom: 4px; }
.p-stage { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }
.p-bar-wrap { flex: 1; width: 100%; display: flex; align-items: flex-end; }
.p-bar { width: 100%; border-radius: 5px 5px 0 0; min-height: 6px; }
.p-count { font-size: 14px; font-weight: 800; color: #0D1821; }
.p-label { font-size: 10px; color: #95A5A6; text-align: center; }

.cand-item { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid #F4F6FA; }
.cand-item:last-child { border-bottom: none; }
.cand-av {
  width: 36px; height: 36px; border-radius: 50%;
  background: linear-gradient(135deg,#F7C902,#D4A50E);
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 12px; color: #0D1821; flex-shrink: 0;
}
.cand-info { flex: 1; }
.cand-name { font-size: 13px; font-weight: 600; color: #0D1821; }
.cand-role { font-size: 11px; color: #95A5A6; margin-top: 1px; }
.score-ring {
  position: relative; width: 40px; height: 40px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
}
.score-ring svg { width: 40px; height: 40px; position: absolute; top: 0; left: 0; }
.score-ring span { font-size: 10px; font-weight: 800; color: #0D1821; position: relative; z-index: 1; }

@media (max-width: 1100px) {
  .stats-grid { grid-template-columns: repeat(2,1fr); }
}
@media (max-width: 800px) {
  .content-grid { grid-template-columns: 1fr; }
  .card.wide { grid-column: auto; }
  .main-content { margin-left: 68px; }
}
</style>
