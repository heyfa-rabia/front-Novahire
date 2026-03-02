<template>
  <aside class="sidebar" :class="{ collapsed: isCollapsed }" :style="sidebarVars">
    <SidebarHeader
      :is-collapsed="isCollapsed"
      :show-brand-name="showBrandName"
      :show-brand-role="showBrandRole"
      :role-label="roleLabel"
      :accent-color="accentColor"
      :collapsible="collapsible"
      @toggle-collapse="$emit('toggle-collapse')"
    />

    <nav class="sidebar-nav">
      <router-link :to="dashboardPath" class="nav-item" :class="{ active: activeItem === 'dashboard' }">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
        <span v-if="!isCollapsed">Tableau de bord</span>
      </router-link>
      <router-link :to="profilePath" class="nav-item" :class="{ active: activeItem === 'profil' }">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21a8 8 0 1 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>
        <span v-if="!isCollapsed">Mon profil</span>
      </router-link>
      <router-link :to="offresPath" class="nav-item" :class="{ active: activeItem === 'offres' }">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        <span v-if="!isCollapsed">Offres d'emploi</span>
      </router-link>
      <router-link :to="candidaturesPath" class="nav-item" :class="{ active: activeItem === 'candidatures' }">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
        <span v-if="!isCollapsed">Candidatures</span>
      </router-link>
      <router-link :to="rapportsPath" class="nav-item" :class="{ active: activeItem === 'rapports' }">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
        <span v-if="!isCollapsed">Rapports & Export</span>
      </router-link>
      <router-link
        v-if="isCompanyOwner"
        :to="parametresPath"
        class="nav-item"
        :class="{ active: activeItem === 'parametres' }"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        <span v-if="!isCollapsed">Paramètre</span>
      </router-link>
    </nav>

    <SidebarFooter
      :is-collapsed="isCollapsed"
      :accent-color="accentColor"
      :accent-dark="accentDark"
      @logout="logout"
    />
  </aside>
</template>

<script>
import SidebarHeader from '@/components/SidebarHeader.vue'
import SidebarFooter from '@/components/SidebarFooter.vue'

export default {
  name: 'Sidebar',
  components: {
    SidebarHeader,
    SidebarFooter
  },
  emits: ['toggle-collapse'],
  props: {
    activeItem: {
      type: String,
      default: 'dashboard'
    },
    collapsible: {
      type: Boolean,
      default: false
    },
    collapsed: {
      type: Boolean,
      default: false
    },
    showBrandName: {
      type: Boolean,
      default: true
    },
    showBrandRole: {
      type: Boolean,
      default: true
    }
  },
  computed: {
    isCollapsed() {
      return this.collapsible && this.collapsed
    },
    storedRole() {
      return (localStorage.getItem('userRole') || '').toLowerCase()
    },
    isCompanyOwner() {
      return this.storedRole === 'company' || this.storedRole === 'admin'
    },
    roleLabel() {
      return this.isCompanyOwner ? 'Espace Admin' : 'Espace Recruteur'
    },
    accentColor() {
      return this.isCompanyOwner ? '#00A7E1' : '#F7C902'
    },
    accentDark() {
      return this.isCompanyOwner ? '#0077B6' : '#D4A50E'
    },
    sidebarVars() {
      return {
        '--accent-color': this.accentColor,
        '--accent-soft': this.isCompanyOwner ? 'rgba(0, 167, 225, .12)' : 'rgba(247, 201, 2, .12)'
      }
    },
    dashboardPath() {
      return '/dashboard'
    },
    profilePath() {
      return '/profil'
    },
    offresPath() {
      return '/offres'
    },
    candidaturesPath() {
      return '/candidatures'
    },
    rapportsPath() {
      return '/rapports'
    },
    parametresPath() {
      return '/parametres'
    }
  },
  mounted() {
    this.applyBodyTheme()
  },
  updated() {
    this.applyBodyTheme()
  },
  beforeUnmount() {
    document.body.classList.remove('admin-theme')
  },
  methods: {
    applyBodyTheme() {
      if (this.isCompanyOwner) {
        document.body.classList.add('admin-theme')
        return
      }

      document.body.classList.remove('admin-theme')
    },
    logout() {
      localStorage.removeItem('authToken')
      localStorage.removeItem('userRole')
      document.body.classList.remove('admin-theme')
      this.$router.push('/connexion')
    }
  }
}
</script>

<style scoped>
.sidebar {
  width: 250px;
  background: #f3f4f6;
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: 100;
  overflow: hidden;
  transition: width .3s;
}

.sidebar.collapsed {
  width: 72px;
  left: 12px;
  top: 16px;
  bottom: 16px;
  border-radius: 16px;
  box-shadow: 0 10px 28px rgba(13, 24, 33, 0.12);
}

.sidebar-nav {
  flex: 1;
  padding: 12px 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 12px;
  border-radius: 9px;
  color: rgb(0, 0, 0);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
  transition: all .2s;
  white-space: nowrap;
}

.nav-item svg {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.sidebar.collapsed .sidebar-nav {
  align-items: center;
  padding: 12px 6px;
}

.sidebar.collapsed .nav-item {
  width: 52px;
  height: 44px;
  justify-content: center;
  gap: 0;
  padding: 0;
}

.nav-item:hover
    {
    background: rgba(104, 104, 104, 0.12);
    }
.nav-item.active {
  background: var(--accent-soft);
  color: var(--accent-color);
}
</style>
