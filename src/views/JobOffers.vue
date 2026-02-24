<template>
  <div class="dashboard-layout">
    <!-- Sidebar identique -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <img src="@/assets/Logo_NovaHire.jpeg" alt="NovaHire" class="sidebar-logo" />
        <div class="sidebar-brand">
          <span class="brand-name">NovaHire</span>
          <span class="brand-role">Espace Recruteur</span>
        </div>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/dashboard" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          Tableau de bord
        </router-link>
        <router-link to="/offres" class="nav-item active">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          Offres d'emploi
        </router-link>
        <router-link to="/candidatures" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          Candidatures
        </router-link>
        <router-link to="/rapports" class="nav-item">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          Rapports & Export
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <div class="user-avatar-sm">AB</div>
        <div class="user-details">
          <span class="user-name">Ahmed Ben Ali</span>
          <span class="user-company">TechCorp Tunisia</span>
        </div>
        <button class="logout-btn" @click="$router.push('/connexion')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        </button>
      </div>
    </aside>

    <main class="main-content">
      <header class="topbar">
        <div>
          <h1 class="page-title">Offres d'emploi</h1>
          <p class="page-subtitle">{{ filteredOffers.length }} offre(s) trouvée(s)</p>
        </div>
        <div class="topbar-right">
          <button class="btn-primary" @click="$router.push('/offres/nouvelle')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            Créer une offre
          </button>
        </div>
      </header>

      <div class="page-body">
        <!-- Filters -->
        <div class="filters-bar">
          <div class="search-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" v-model="search" placeholder="Rechercher une offre..." class="search-input" />
          </div>
          <select v-model="filterStatus" class="filter-sel">
            <option value="">Tous les statuts</option>
            <option value="active">Active</option>
            <option value="paused">En pause</option>
            <option value="closed">Fermée</option>
          </select>
          <select v-model="filterType" class="filter-sel">
            <option value="">Tous les types</option>
            <option value="CDI">CDI</option>
            <option value="CDD">CDD</option>
            <option value="Stage">Stage</option>
            <option value="Freelance">Freelance</option>
          </select>
          <div class="view-toggle">
            <button :class="{ active: viewMode === 'table' }" @click="viewMode = 'table'">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>
            </button>
            <button :class="{ active: viewMode === 'cards' }" @click="viewMode = 'cards'">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            </button>
          </div>
        </div>

        <!-- Table View -->
        <div v-if="viewMode === 'table'" class="table-wrap">
          <table class="offers-table">
            <thead>
              <tr>
                <th>Titre du poste</th>
                <th>Lieu</th>
                <th>Type</th>
                <th>Candidatures</th>
                <th>Date publication</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="offer in filteredOffers" :key="offer.id" class="table-row">
                <td>
                  <div class="offer-title-cell">
                    <div class="offer-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
                    </div>
                    <div>
                      <div class="offer-name">{{ offer.title }}</div>
                      <div class="offer-dept">{{ offer.department }}</div>
                    </div>
                  </div>
                </td>
                <td class="td-meta">{{ offer.location }}</td>
                <td><span class="type-chip">{{ offer.type }}</span></td>
                <td>
                  <div class="cand-bar">
                    <span class="cand-num">{{ offer.applications }}</span>
                    <div class="mini-bar"><div class="mini-fill" :style="{ width: (offer.applications / 50 * 100) + '%' }"></div></div>
                  </div>
                </td>
                <td class="td-meta">{{ offer.date }}</td>
                <td><span class="status-pill" :class="offer.status">{{ offer.statusLabel }}</span></td>
                <td>
                  <div class="actions">
                    <button class="action-btn" title="Voir les candidatures" @click="$router.push('/candidatures')">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
                    </button>
                    <button class="action-btn" title="Copier le lien public">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                    </button>
                    <button class="action-btn" title="Modifier">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                    </button>
                    <button class="action-btn danger" title="Supprimer" @click="deleteOffer(offer.id)">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Cards View -->
        <div v-else class="cards-grid">
          <div class="offer-card" v-for="offer in filteredOffers" :key="offer.id">
            <div class="offer-card-head">
              <div class="offer-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              </div>
              <span class="status-pill" :class="offer.status">{{ offer.statusLabel }}</span>
            </div>
            <h3 class="offer-card-title">{{ offer.title }}</h3>
            <div class="offer-card-meta">
              <span>📍 {{ offer.location }}</span>
              <span>🗓 {{ offer.date }}</span>
            </div>
            <div class="offer-card-tags">
              <span class="type-chip">{{ offer.type }}</span>
              <span class="dept-chip">{{ offer.department }}</span>
            </div>
            <div class="offer-card-footer">
              <span class="cand-count-big">{{ offer.applications }} candidatures</span>
              <div class="card-actions">
                <button class="action-btn small" @click="$router.push('/candidatures')">Voir</button>
                <button class="action-btn small copy" @click="copyLink(offer)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Toast -->
        <div class="toast" v-if="showToast">✅ Lien copié dans le presse-papiers !</div>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'JobOffers',
  data() {
    return {
      search: '',
      filterStatus: '',
      filterType: '',
      viewMode: 'table',
      showToast: false,
      offers: [
        { id: 1, title: 'Développeur Vue.js Senior', department: 'Tech', location: 'Tunis', type: 'CDI', applications: 23, date: '01/02/2026', status: 'active', statusLabel: 'Active' },
        { id: 2, title: 'Chef de projet IT', department: 'Management', location: 'Sfax', type: 'CDI', applications: 15, date: '15/01/2026', status: 'active', statusLabel: 'Active' },
        { id: 3, title: 'Data Scientist', department: 'Data', location: 'Remote', type: 'CDD', applications: 41, date: '10/01/2026', status: 'paused', statusLabel: 'En pause' },
        { id: 4, title: 'DevOps Engineer', department: 'Infrastructure', location: 'Tunis', type: 'CDI', applications: 9, date: '20/02/2026', status: 'active', statusLabel: 'Active' },
        { id: 5, title: 'Stage PFE – Intelligence Artificielle', department: 'R&D', location: 'Tunis', type: 'Stage', applications: 62, date: '05/02/2026', status: 'active', statusLabel: 'Active' },
        { id: 6, title: 'UX/UI Designer', department: 'Design', location: 'Tunis', type: 'Freelance', applications: 18, date: '28/01/2026', status: 'closed', statusLabel: 'Fermée' },
      ]
    }
  },
  computed: {
    filteredOffers() {
      return this.offers.filter(o => {
        const matchSearch = !this.search || o.title.toLowerCase().includes(this.search.toLowerCase()) || o.location.toLowerCase().includes(this.search.toLowerCase())
        const matchStatus = !this.filterStatus || o.status === this.filterStatus
        const matchType = !this.filterType || o.type === this.filterType
        return matchSearch && matchStatus && matchType
      })
    }
  },
  methods: {
    deleteOffer(id) {
      if (confirm('Supprimer cette offre ?')) {
        this.offers = this.offers.filter(o => o.id !== id)
      }
    },
    copyLink(offer) {
      const link = `https://novahire.tn/offres/${offer.id}`
      navigator.clipboard.writeText(link).catch(() => {})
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
.topbar { background: white; padding: 18px 28px; display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #EBEBEB; position: sticky; top: 0; z-index: 50; }
.page-title { font-size: 20px; font-weight: 700; color: #0D1821; }
.page-subtitle { font-size: 12px; color: #95A5A6; margin-top: 2px; }
.topbar-right { display: flex; align-items: center; gap: 14px; }
.btn-primary { display: flex; align-items: center; gap: 7px; background: linear-gradient(135deg,#F7C902,#D4A50E); color: #0D1821; border: none; border-radius: 8px; padding: 9px 18px; font-size: 13px; font-weight: 700; cursor: pointer; transition: all .2s; }
.btn-primary svg { width: 15px; height: 15px; }
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(247,201,2,.35); }

.page-body { padding: 24px 28px 32px; }

.filters-bar { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; flex-wrap: wrap; }
.search-wrap { position: relative; flex: 1; min-width: 200px; }
.search-wrap svg { position: absolute; left: 12px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: #95A5A6; }
.search-input { width: 100%; padding: 10px 12px 10px 38px; border: 1px solid #E0E0E0; border-radius: 8px; font-size: 13px; color: #0D1821; background: white; outline: none; }
.search-input:focus { border-color: #F7C902; }
.filter-sel { border: 1px solid #E0E0E0; border-radius: 8px; padding: 9px 14px; font-size: 13px; color: #0D1821; background: white; cursor: pointer; }
.view-toggle { display: flex; gap: 4px; background: white; border: 1px solid #E0E0E0; border-radius: 8px; padding: 4px; }
.view-toggle button { background: none; border: none; border-radius: 5px; padding: 5px 8px; cursor: pointer; color: #95A5A6; }
.view-toggle button.active { background: #F7C902; color: #0D1821; }
.view-toggle button svg { width: 16px; height: 16px; }

/* Table */
.table-wrap { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 10px rgba(0,0,0,.05); }
.offers-table { width: 100%; border-collapse: collapse; }
.offers-table thead tr { background: #F9FAFB; border-bottom: 1px solid #EBEBEB; }
.offers-table th { padding: 12px 16px; text-align: left; font-size: 11px; font-weight: 700; color: #95A5A6; text-transform: uppercase; letter-spacing: .5px; }
.table-row { border-bottom: 1px solid #F4F6FA; transition: background .15s; }
.table-row:hover { background: #FEFEF8; }
.table-row:last-child { border-bottom: none; }
.offers-table td { padding: 14px 16px; vertical-align: middle; }
.offer-title-cell { display: flex; align-items: center; gap: 10px; }
.offer-icon { width: 36px; height: 36px; background: linear-gradient(135deg,#FFF3CD,#F7C902); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.offer-icon svg { width: 16px; height: 16px; stroke: #856404; }
.offer-name { font-size: 13px; font-weight: 600; color: #0D1821; }
.offer-dept { font-size: 11px; color: #95A5A6; margin-top: 1px; }
.td-meta { font-size: 12px; color: #666; }
.type-chip { background: #EBF5FB; color: #1A5276; font-size: 10px; font-weight: 700; padding: 3px 9px; border-radius: 20px; }
.cand-bar { display: flex; align-items: center; gap: 8px; }
.cand-num { font-size: 13px; font-weight: 700; color: #0D1821; min-width: 24px; }
.mini-bar { flex: 1; height: 4px; background: #F0F0F0; border-radius: 2px; min-width: 50px; }
.mini-fill { height: 100%; background: linear-gradient(90deg,#F7C902,#D4A50E); border-radius: 2px; }
.status-pill { font-size: 10px; font-weight: 700; padding: 3px 10px; border-radius: 20px; }
.status-pill.active { background: #D4EDDA; color: #155724; }
.status-pill.paused { background: #FFF3CD; color: #856404; }
.status-pill.closed { background: #F8D7DA; color: #721C24; }
.actions { display: flex; gap: 4px; }
.action-btn { width: 30px; height: 30px; border: 1px solid #E0E0E0; border-radius: 6px; background: white; cursor: pointer; display: flex; align-items: center; justify-content: center; color: #666; transition: all .15s; }
.action-btn svg { width: 14px; height: 14px; }
.action-btn:hover { border-color: #F7C902; color: #F7C902; }
.action-btn.danger:hover { border-color: #e74c3c; color: #e74c3c; }

/* Cards */
.cards-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 16px; }
.offer-card { background: white; border-radius: 12px; padding: 20px; box-shadow: 0 2px 10px rgba(0,0,0,.05); display: flex; flex-direction: column; gap: 12px; transition: transform .2s, box-shadow .2s; }
.offer-card:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,.1); }
.offer-card-head { display: flex; justify-content: space-between; align-items: center; }
.offer-card-icon { width: 40px; height: 40px; background: linear-gradient(135deg,#FFF3CD,#F7C902); border-radius: 10px; display: flex; align-items: center; justify-content: center; }
.offer-card-icon svg { width: 18px; height: 18px; stroke: #856404; }
.offer-card-title { font-size: 15px; font-weight: 700; color: #0D1821; }
.offer-card-meta { display: flex; flex-direction: column; gap: 4px; }
.offer-card-meta span { font-size: 11px; color: #95A5A6; }
.offer-card-tags { display: flex; gap: 6px; flex-wrap: wrap; }
.dept-chip { background: #F0F4FF; color: #3B5BDB; font-size: 10px; font-weight: 700; padding: 3px 9px; border-radius: 20px; }
.offer-card-footer { display: flex; justify-content: space-between; align-items: center; margin-top: auto; }
.cand-count-big { font-size: 13px; font-weight: 700; color: #0D1821; }
.card-actions { display: flex; gap: 6px; }
.action-btn.small { height: 28px; padding: 0 12px; font-size: 12px; font-weight: 600; color: #F7C902; border-color: #F7C902; border-radius: 6px; }
.action-btn.small.copy { width: 28px; padding: 0; }

.toast { position: fixed; bottom: 24px; left: 50%; transform: translateX(-50%); background: #0D1821; color: white; padding: 12px 24px; border-radius: 8px; font-size: 13px; font-weight: 600; box-shadow: 0 8px 24px rgba(0,0,0,.2); z-index: 999; animation: fadeIn .3s ease; }
@keyframes fadeIn { from { opacity: 0; transform: translateX(-50%) translateY(10px); } to { opacity: 1; transform: translateX(-50%) translateY(0); } }

@media (max-width: 1100px) { .cards-grid { grid-template-columns: repeat(2,1fr); } }
@media (max-width: 800px) { .cards-grid { grid-template-columns: 1fr; } }
</style>
