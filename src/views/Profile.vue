<template>
  <div class="profile-layout" :style="themeVars">
    <Sidebar
      active-item="profil"
      :collapsible="true"
      :collapsed="sidebarCollapsed"
      @toggle-collapse="sidebarCollapsed = !sidebarCollapsed"
    />

    <main class="main-content" :class="{ collapsed: sidebarCollapsed }">
      <header class="topbar">
        <div>
          <h1 class="page-title">Mon Profil</h1>
          <p class="page-subtitle">Gérez vos informations personnelles et vos paramètres de sécurité.</p>
        </div>
      </header>

      <div class="page-body">
        <section class="profile-grid">
          <article class="profile-card">
            <div class="cover"></div>
            <div class="avatar-wrap">
              <img class="avatar" :src="avatarPreview || profile.avatar" alt="Avatar utilisateur" />
              <label class="avatar-upload" for="profile-avatar-input" title="Modifier la photo">✎</label>
              <input id="profile-avatar-input" class="hidden-input" type="file" accept="image/png,image/jpeg,image/jpg" @change="handleAvatarUpload" />
            </div>

            <div class="identity-block">
              <h3>{{ profile.fullName }}</h3>
              <p class="role">{{ profile.role }}</p>
            </div>

            <div class="meta-list">
              <p>{{ profile.email }}</p>
              <p>{{ profile.phone }}</p>
              <p>{{ profile.department }}</p>
            </div>

            <p class="member-since">Membre depuis {{ profile.memberSince }}</p>
          </article>

          <article class="settings-card">
            <div class="tabs">
              <button class="tab-btn" :class="{ active: activeTab === 'info' }" @click="activeTab = 'info'">Informations</button>
              <button class="tab-btn" :class="{ active: activeTab === 'security' }" @click="activeTab = 'security'">Sécurité</button>
            </div>

            <template v-if="activeTab === 'info'">
              <div class="form-grid">
                <label>
                  <span>Nom complet</span>
                  <input v-model.trim="profile.fullName" type="text" />
                </label>
                <label>
                  <span>Email professionnel</span>
                  <input v-model.trim="profile.email" type="email" />
                </label>
                <label>
                  <span>Téléphone</span>
                  <input v-model.trim="profile.phone" type="text" />
                </label>
                <label>
                  <span>Rôle actuel</span>
                  <input v-model.trim="profile.role" type="text" />
                </label>
                <label>
                  <span>Département</span>
                  <input v-model.trim="profile.department" type="text" />
                </label>
                <label>
                  <span>Préférence langue</span>
                  <select v-model="profile.language">
                    <option value="fr">Français</option>
                    <option value="en">English</option>
                    <option value="ar">العربية</option>
                  </select>
                </label>
              </div>

              <div class="notice">Vos informations sont utilisées pour personnaliser vos communications et rapports.</div>

              <div class="actions">
                <button class="btn-secondary" @click="resetInfo">Annuler</button>
                <button class="btn-primary" @click="saveInfo">Enregistrer les modifications</button>
              </div>
            </template>

            <template v-else>
              <div class="security-stack">
                <section class="security-block">
                  <h4>Mot de passe</h4>
                  <div class="form-grid">
                    <label>
                      <span>Mot de passe actuel</span>
                      <input v-model="security.currentPassword" type="password" autocomplete="current-password" />
                    </label>
                    <label>
                      <span>Nouveau mot de passe</span>
                      <input v-model="security.newPassword" type="password" autocomplete="new-password" />
                    </label>
                    <label>
                      <span>Confirmer le mot de passe</span>
                      <input v-model="security.confirmPassword" type="password" autocomplete="new-password" />
                    </label>
                  </div>
                </section>

                <section class="security-block">
                  <h4>Protection du compte</h4>
                  <label class="toggle-row">
                    <input v-model="security.mfaEnabled" type="checkbox" />
                    <span>Activer l'authentification à deux facteurs (MFA)</span>
                  </label>
                  <label class="toggle-row">
                    <input v-model="security.loginAlerts" type="checkbox" />
                    <span>Recevoir une alerte email à chaque nouvelle connexion</span>
                  </label>
                  <label class="toggle-row">
                    <input v-model="security.forcePasswordRotation" type="checkbox" />
                    <span>Forcer la rotation du mot de passe tous les 90 jours</span>
                  </label>
                </section>

                <section class="security-block">
                  <h4>Sessions actives</h4>
                  <ul class="session-list">
                    <li v-for="session in security.sessions" :key="session.id">
                      <div>
                        <strong>{{ session.device }}</strong>
                        <p>{{ session.location }} · {{ session.lastSeen }}</p>
                      </div>
                      <button class="btn-link" @click="revokeSession(session.id)">Révoquer</button>
                    </li>
                  </ul>
                </section>
              </div>

              <div class="actions">
                <button class="btn-secondary" @click="resetSecurity">Réinitialiser</button>
                <button class="btn-primary" @click="saveSecurity">Enregistrer la sécurité</button>
              </div>
            </template>
          </article>
        </section>

        <section class="danger-zone">
          <div>
            <h4>Zone de danger</h4>
            <p>La suppression de votre compte est définitive. Toutes vos données seront effacées.</p>
          </div>
          <button class="btn-danger" @click="requestDeleteAccount">Supprimer mon compte</button>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
import Sidebar from '@/components/Sidebar.vue'

export default {
  name: 'Profile',
  components: {
    Sidebar
  },
  data() {
    const storedRole = (localStorage.getItem('userRole') || '').toLowerCase()
    const isCompanyOwner = storedRole === 'company' || storedRole === 'admin'

    const seedProfile = {
      fullName: isCompanyOwner ? 'Sophie Martin' : 'Ahmed Ben Ali',
      email: isCompanyOwner ? 's.martin@novahire.com' : 'a.benali@novahire.com',
      phone: isCompanyOwner ? '+33 123 45 67 89' : '+216 20 456 321',
      role: isCompanyOwner ? 'Company Admin' : 'Lead Recruteur',
      department: isCompanyOwner ? 'Département Tech & Produit' : 'Talent Acquisition',
      memberSince: isCompanyOwner ? 'Janvier 2023' : 'Mars 2024',
      language: 'fr',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80'
    }

    return {
      sidebarCollapsed: false,
      activeTab: 'info',
      avatarPreview: '',
      profile: { ...seedProfile },
      initialProfile: { ...seedProfile },
      security: {
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
        mfaEnabled: true,
        loginAlerts: true,
        forcePasswordRotation: false,
        sessions: [
          { id: 'sess-1', device: 'Windows · Chrome', location: 'Tunis', lastSeen: 'Actif maintenant' },
          { id: 'sess-2', device: 'iPhone · Safari', location: 'Paris', lastSeen: 'Il y a 2h' }
        ]
      },
      initialSecurity: null,
      isCompanyOwner
    }
  },
  computed: {
    themeVars() {
      const accentColor = this.isCompanyOwner ? '#00A7E1' : '#F7C902'
      const accentDark = this.isCompanyOwner ? '#0077B6' : '#D4A50E'

      return {
        '--accent-color': accentColor,
        '--accent-dark': accentDark,
        '--accent-contrast': this.isCompanyOwner ? '#FFFFFF' : '#0D1821'
      }
    }
  },
  created() {
    this.initialSecurity = JSON.parse(JSON.stringify(this.security))
  },
  beforeUnmount() {
    if (this.avatarPreview && this.avatarPreview.startsWith('blob:')) {
      URL.revokeObjectURL(this.avatarPreview)
    }
  },
  methods: {
    handleAvatarUpload(event) {
      const file = event?.target?.files?.[0]
      if (!file) {
        return
      }

      const isImage = ['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)
      if (!isImage) {
        return
      }

      if (this.avatarPreview && this.avatarPreview.startsWith('blob:')) {
        URL.revokeObjectURL(this.avatarPreview)
      }

      this.avatarPreview = URL.createObjectURL(file)
      this.profile.avatar = this.avatarPreview
    },
    resetInfo() {
      this.profile = { ...this.initialProfile }
      if (this.avatarPreview && this.avatarPreview.startsWith('blob:')) {
        URL.revokeObjectURL(this.avatarPreview)
      }
      this.avatarPreview = ''
    },
    saveInfo() {
      this.initialProfile = { ...this.profile }
    },
    resetSecurity() {
      this.security = JSON.parse(JSON.stringify(this.initialSecurity))
    },
    saveSecurity() {
      if (this.security.newPassword || this.security.confirmPassword || this.security.currentPassword) {
        if (!this.security.currentPassword || !this.security.newPassword || !this.security.confirmPassword) {
          return
        }

        if (this.security.newPassword.length < 8) {
          return
        }

        if (this.security.newPassword !== this.security.confirmPassword) {
          return
        }
      }

      this.security.currentPassword = ''
      this.security.newPassword = ''
      this.security.confirmPassword = ''
      this.initialSecurity = JSON.parse(JSON.stringify(this.security))
    },
    revokeSession(sessionId) {
      this.security.sessions = this.security.sessions.filter((session) => session.id !== sessionId)
    },
    requestDeleteAccount() {
      const confirmed = window.confirm('Confirmez-vous la suppression définitive de votre compte ?')
      if (!confirmed) {
        return
      }

      this.$router.push('/connexion')
    }
  }
}
</script>

<style scoped>
.profile-layout {
  min-height: 100vh;
  background: #f4f6fa;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.main-content {
  margin-left: 250px;
  min-height: 100vh;
  transition: margin-left 0.3s;
  display: flex;
  flex-direction: column;
}

.main-content.collapsed {
  margin-left: 68px;
}

.topbar {
  background: #fff;
  border-bottom: 1px solid #ebebeb;
  padding: 18px 28px;
}

.page-title {
  margin: 0;
  font-size: 30px;
  color: #1f2d3a;
}

.page-subtitle {
  margin: 4px 0 0;
  color: #667787;
  font-size: 14px;
}

.page-body {
  padding: 22px;
  display: grid;
  gap: 16px;
}

.profile-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 16px;
  align-items: start;
}

.profile-card,
.settings-card,
.danger-zone {
  background: #fff;
  border: 1px solid #e4e9ef;
  border-radius: 14px;
}

.profile-card {
  overflow: hidden;
  display: grid;
  align-self: start;
  height: fit-content;
}

.cover {
  height: 78px;
  background: #f2eee3;
}

.avatar-wrap {
  position: relative;
  width: 112px;
  margin: -42px auto 0;
}

.avatar {
  width: 112px;
  height: 112px;
  border-radius: 999px;
  object-fit: cover;
  border: 4px solid #fff;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.12);
}

.hidden-input {
  display: none;
}

.avatar-upload {
  position: absolute;
  right: 4px;
  bottom: 6px;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: #22c55e;
  color: #fff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: 2px solid #fff;
}

.identity-block {
  text-align: center;
  margin-top: 10px;
}

.identity-block h3 {
  margin: 0;
  font-size: 30px;
  color: #1e2c39;
}

.role {
  margin: 4px 0 0;
  color: #eab308;
  font-weight: 700;
  font-size: 13px;
  text-transform: uppercase;
}

.meta-list {
  margin: 14px 20px 0;
  border-top: 1px solid #ebeff4;
  padding-top: 12px;
  display: grid;
  gap: 8px;
  color: #4f6172;
  font-size: 14px;
}

.member-since {
  margin: 12px 0 14px;
  text-align: center;
  color: #8798a8;
  font-size: 12px;
}

.settings-card {
  padding: 16px;
  display: grid;
  gap: 14px;
}

.tabs {
  width: 100%;
  background: #f3f5f8;
  border-radius: 11px;
  padding: 4px;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.tab-btn {
  border: none;
  background: transparent;
  border-radius: 8px;
  min-height: 34px;
  font-size: 14px;
  font-weight: 700;
  color: #556879;
  cursor: pointer;
}

.tab-btn.active {
  background: #fff;
  color: #1b2b38;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.form-grid label {
  display: grid;
  gap: 6px;
}

.form-grid span {
  color: #607284;
  font-size: 12px;
  font-weight: 700;
}

.form-grid input,
.form-grid select {
  min-height: 40px;
  border: 1px solid #dbe2e8;
  border-radius: 10px;
  padding: 0 10px;
  font-size: 14px;
  color: #1f2d3a;
}

.form-grid input:focus,
.form-grid select:focus {
  outline: none;
  border-color: var(--accent-color);
  box-shadow: 0 0 0 3px rgba(64, 201, 162, 0.2);
}

.notice {
  border: 1px solid #f4ddaa;
  background: #fff8e7;
  color: #88630d;
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 13px;
}

.security-stack {
  display: grid;
  gap: 10px;
}

.security-block {
  border: 1px solid #e7edf3;
  border-radius: 10px;
  padding: 10px;
}

.security-block h4 {
  margin: 0 0 10px;
  color: #2a3a48;
  font-size: 15px;
}

.toggle-row {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  color: #4b5e70;
  font-size: 14px;
  margin-bottom: 8px;
}

.session-list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 8px;
}

.session-list li {
  border: 1px solid #e8eef3;
  border-radius: 10px;
  padding: 8px 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.session-list p {
  margin: 2px 0 0;
  color: #667888;
  font-size: 12px;
}

.btn-link {
  border: none;
  background: transparent;
  color: #cb6060;
  font-weight: 700;
  cursor: pointer;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 8px;
}

.btn-primary,
.btn-secondary,
.btn-danger {
  min-height: 40px;
  border-radius: 10px;
  padding: 0 14px;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.btn-primary {
  border: none;
  background: linear-gradient(135deg, var(--accent-color), var(--accent-dark));
  color: var(--accent-contrast);
}

.btn-secondary {
  border: 1px solid #d8e0e7;
  background: #fff;
  color: #475a6b;
}

.danger-zone {
  border-color: #f2c9c9;
  background: #fff9f9;
  padding: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.danger-zone h4 {
  margin: 0;
  color: #c54e4e;
}

.danger-zone p {
  margin: 4px 0 0;
  color: #856060;
  font-size: 13px;
}

.btn-danger {
  border: 1px solid #f0b8b8;
  background: #fff;
  color: #cf4f4f;
}

@media (max-width: 1200px) {
  .profile-grid {
    grid-template-columns: 1fr;
  }

  .identity-block h3 {
    font-size: 24px;
  }
}

@media (max-width: 900px) {
  .main-content {
    margin-left: 0;
  }

  .main-content.collapsed {
    margin-left: 0;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .danger-zone {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
