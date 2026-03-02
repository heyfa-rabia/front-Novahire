<template>
  <div class="sa-layout" :style="themeVars">
    <aside class="sa-sidebar">
      <div class="sa-brand">
        <div class="sa-logo">N</div>
        <div>
          <h2>NovaHire Admin</h2>
          <p>Supervision</p>
        </div>
      </div>

      <nav class="sa-nav">
        <button
          v-for="item in navItems"
          :key="item.id"
          class="nav-btn"
          :class="{ active: activeSection === item.id }"
          @click="activeSection = item.id"
        >
          <svg v-if="item.id === 'supervision'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
          </svg>
          <svg v-else-if="item.id === 'inscriptions'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="8" y1="13" x2="16" y2="13" />
            <line x1="8" y1="17" x2="13" y2="17" />
          </svg>
          <svg v-else-if="item.id === 'entreprises'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M3 21h18" />
            <path d="M5 21V7l7-4 7 4v14" />
            <path d="M9 21v-6h6v6" />
            <path d="M9 10h.01" />
            <path d="M15 10h.01" />
          </svg>
          <svg v-else-if="item.id === 'utilisateurs'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <svg v-else-if="item.id === 'abonnements'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="2" y="5" width="20" height="14" rx="2" ry="2" />
            <line x1="2" y1="10" x2="22" y2="10" />
            <line x1="6" y1="15" x2="10" y2="15" />
          </svg>
          <svg v-else-if="item.id === 'plans'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M3 7h18" />
            <path d="M3 12h18" />
            <path d="M3 17h18" />
            <path d="M7 4v16" />
          </svg>
          <svg v-else-if="item.id === 'profile'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M20 21a8 8 0 1 0-16 0" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <svg v-else-if="item.id === 'logs'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
          <span>{{ item.label }}</span>
        </button>
      </nav>

      <button class="logout-btn" @click="logout">Déconnexion</button>
    </aside>

    <main class="sa-main">
      <header class="sa-topbar">
        <div class="top-actions">
          <input
            v-model.trim="searchQuery"
            class="search"
            type="text"
            :placeholder="searchPlaceholder"
          />
          <button
            class="ghost-btn"
            :class="{ 'header-action-hidden': activeSection !== 'supervision' }"
            :disabled="activeSection !== 'supervision'"
          >
            Export Rapport
          </button>
          <button
            class="primary-btn"
            :class="{ 'header-action-hidden': activeSection !== 'supervision' }"
            :disabled="activeSection !== 'supervision'"
          >
            Filtres Avancés
          </button>
        </div>
      </header>

      <p v-if="apiError" class="api-error">{{ apiError }}</p>

      <template v-if="activeSection === 'supervision'">
        <section class="stat-grid">
          <article class="stat-card" v-for="metric in metrics" :key="metric.label">
            <p>{{ metric.label }}</p>
            <h3>{{ metric.value }}</h3>
            <small :class="metric.delta >= 0 ? 'up' : 'down'">
              {{ metric.delta >= 0 ? '+' : '' }}{{ metric.delta }}% vs mois dernier
            </small>
          </article>
        </section>

        <section class="chart-grid">
          <article class="panel panel-lg">
            <div class="panel-head">
              <h3>Consommation IA Globale</h3>
              <span class="chip">Jetons (K)</span>
            </div>
            <div class="line-chart">
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                <polyline points="0,29 12,26 24,28 36,17 48,19 60,10 72,8 84,7 100,5" />
              </svg>
            </div>
          </article>

          <article class="panel">
            <div class="panel-head">
              <h3>Répartition des Plans</h3>
            </div>
            <div class="donut-wrap">
              <div class="donut"></div>
              <div class="donut-center">
                <strong>342</strong>
                <span>Total clients</span>
              </div>
            </div>
            <ul class="legend">
              <li v-for="plan in planSplit" :key="plan.name">
                <span class="dot" :style="{ background: plan.color }"></span>
                <span>{{ plan.name }}</span>
                <strong>{{ plan.value }}%</strong>
              </li>
            </ul>
          </article>
        </section>

        <section class="panel company-panel">
          <div class="panel-head company-head">
            <div>
              <h3>Gestion des Entreprises</h3>
              <p>Contrôle multi-tenant, activité et statut de facturation.</p>
            </div>
            <button class="ghost-btn">Trier par MRR</button>
          </div>

          <table class="company-table">
            <thead>
              <tr>
                <th>Entreprise</th>
                <th>Plan</th>
                <th>Utilisation IA</th>
                <th>MRR</th>
                <th>Date entrée</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="isLoadingCompanies">
                <td colspan="7">Chargement des entreprises...</td>
              </tr>
              <tr v-else-if="!filteredCompanies.length">
                <td colspan="7">Aucune entreprise trouvée.</td>
              </tr>
              <tr v-for="company in filteredCompanies" :key="company.id">
                <td>
                  <div class="company-cell">
                    <div class="avatar">{{ company.initials }}</div>
                    <div>
                      <strong>{{ company.name }}</strong>
                      <p>ID: {{ company.id }}</p>
                    </div>
                  </div>
                </td>
                <td><span class="tag">{{ company.plan }}</span></td>
                <td>
                  <div class="usage-col">
                    <span>{{ company.usage }}%</span>
                    <div class="usage-track">
                      <div class="usage-fill" :style="{ width: `${company.usage}%` }"></div>
                    </div>
                  </div>
                </td>
                <td>{{ company.mrr }}</td>
                <td>{{ company.joinDate }}</td>
                <td>
                  <span class="status" :class="company.statusClass">{{ company.status }}</span>
                </td>
                <td>
                  <button class="danger-btn">Suspendre</button>
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        <section class="footer-cards">
          <article class="mini-card">
            <h4>Serveurs API IA</h4>
            <p>99.95% disponibilité · 240ms</p>
          </article>
          <article class="mini-card">
            <h4>Sécurité Plateforme</h4>
            <p>Aucune vulnérabilité critique · Dernière analyse 2h</p>
          </article>
          <article class="mini-card">
            <h4>Croissance Utilisateurs</h4>
            <p>Nouveaux inscrits: +15% cette semaine</p>
          </article>
        </section>
      </template>

      <template v-else-if="activeSection === 'inscriptions'">
        <section class="panel company-panel">
          <div class="panel-head company-head">
            <div>
              <h3>Demandes d'inscription</h3>
              <p>Suivi des inscriptions et demandes récentes de la plateforme.</p>
            </div>
          </div>

          <table class="company-table">
            <thead>
              <tr>
                <th>Référence</th>
                <th>Nom</th>
                <th>Email</th>
                <th>Type</th>
                <th>Date</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="isLoadingRegistrations">
                <td colspan="6">Chargement des demandes...</td>
              </tr>
              <tr v-else-if="!filteredRegistrations.length">
                <td colspan="6">Aucune demande trouvée.</td>
              </tr>
              <tr v-for="item in filteredRegistrations" :key="item.id">
                <td>{{ item.id }}</td>
                <td>{{ item.name }}</td>
                <td>{{ item.email }}</td>
                <td><span class="tag">{{ item.type }}</span></td>
                <td>{{ item.date }}</td>
                <td><span class="status" :class="item.statusClass">{{ item.status }}</span></td>
              </tr>
            </tbody>
          </table>
        </section>
      </template>

      <template v-else-if="activeSection === 'utilisateurs'">
        <section class="panel company-panel">
          <div class="panel-head company-head">
            <div>
              <h3>Utilisateurs Globaux</h3>
              <p>Vue consolidée des comptes utilisateurs de la plateforme.</p>
            </div>
            <div class="panel-actions">
              <button class="ghost-btn danger-btn" :disabled="!selectedUserIds.length" @click="deleteSelectedUsers">
                Supprimer sélection ({{ selectedUserIds.length }})
              </button>
              <button class="primary-btn" @click="openCreateUserModal">Ajouter utilisateur</button>
            </div>
          </div>

          <table class="company-table">
            <thead>
              <tr>
                <th class="select-col">
                  <input
                    type="checkbox"
                    :checked="areAllFilteredUsersSelected"
                    @change="toggleSelectAllUsers($event.target.checked)"
                  />
                </th>
                <th>Utilisateur</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Entreprise</th>
                <th>Dernière activité</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="isLoadingUsers">
                <td colspan="8">Chargement des utilisateurs...</td>
              </tr>
              <tr v-else-if="!filteredUsers.length">
                <td colspan="8">Aucun utilisateur trouvé.</td>
              </tr>
              <tr v-for="user in filteredUsers" :key="user.id">
                <td class="select-col">
                  <input
                    type="checkbox"
                    :checked="isUserSelected(user.id)"
                    @change="toggleUserSelection(user.id, $event.target.checked)"
                  />
                </td>
                <td>
                  <div class="company-cell">
                    <div class="avatar">{{ user.initials }}</div>
                    <div>
                      <strong>{{ user.name }}</strong>
                      <p>ID: {{ user.id }}</p>
                    </div>
                  </div>
                </td>
                <td>{{ user.email }}</td>
                <td><span class="tag">{{ user.role }}</span></td>
                <td>{{ user.companyName || '—' }}</td>
                <td>{{ user.lastActive }}</td>
                <td><span class="status" :class="user.statusClass">{{ user.status }}</span></td>
                <td>
                  <div class="action-group">
                    <button class="ghost-btn" @click="openUserEditor(user)">Modifier</button>
                    <button
                      class="ghost-btn"
                      :class="{ 'danger-btn': user.statusClass === 'ok' }"
                      @click="toggleUserStatus(user.id)"
                    >
                      {{ user.statusClass === 'ok' ? 'Désactiver' : 'Activer' }}
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </template>

      <template v-else-if="activeSection === 'entreprises'">
        <section class="panel company-panel">
          <div class="panel-head company-head">
            <div>
              <h3>Répertoire des Entreprises</h3>
              <p>Vue dédiée entreprises avec plan, revenus et état d'activation.</p>
            </div>
            <div class="panel-actions">
              <button
                class="ghost-btn danger-btn"
                :disabled="!selectedCompanyIds.length"
                @click="deleteSelectedCompanies"
              >
                Supprimer sélection ({{ selectedCompanyIds.length }})
              </button>
              <button class="primary-btn" @click="openCreateCompanyModal">Ajouter entreprise</button>
            </div>
          </div>

          <table class="company-table">
            <thead>
              <tr>
                <th class="select-col">
                  <input
                    type="checkbox"
                    :checked="areAllFilteredCompaniesSelected"
                    @change="toggleSelectAllCompanies($event.target.checked)"
                  />
                </th>
                <th>Entreprise</th>
                <th>Email</th>
                <th>Plan</th>
                <th>MRR</th>
                <th>Date entrée</th>
                <th>Statut</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="isLoadingCompanies">
                <td colspan="8">Chargement des entreprises...</td>
              </tr>
              <tr v-else-if="!filteredCompanyDirectory.length">
                <td colspan="8">Aucune entreprise trouvée.</td>
              </tr>
              <tr v-for="company in filteredCompanyDirectory" :key="company.id">
                <td class="select-col">
                  <input
                    type="checkbox"
                    :checked="isCompanySelected(company.id)"
                    @change="toggleCompanySelection(company.id, $event.target.checked)"
                  />
                </td>
                <td>
                  <div class="company-cell">
                    <div class="avatar">{{ company.initials }}</div>
                    <div>
                      <strong>{{ company.name }}</strong>
                      <p>ID: {{ company.id }}</p>
                    </div>
                  </div>
                </td>
                <td>{{ company.email }}</td>
                <td><span class="tag">{{ company.plan }}</span></td>
                <td>{{ company.mrr }}</td>
                <td>{{ company.joinDate }}</td>
                <td><span class="status" :class="company.statusClass">{{ company.status }}</span></td>
                <td>
                  <button class="ghost-btn" @click="openCompanyEditor(company)">Modifier</button>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </template>

      <template v-else-if="activeSection === 'abonnements'">
        <section class="panel company-panel abonnements-shell">
          <div class="panel-head company-head">
            <div>
              <h3>Gestion des Revenus</h3>
              <p>Surveillez les cycles de facturation, gérez les accès et intervenez sur les comptes en retard.</p>
            </div>
          </div>

          <div class="abonnement-kpis">
            <article class="abonnement-kpi kpi-soft-yellow">
              <p>Total Abonnements Actifs</p>
              <strong>{{ abonnementsOverview.active }}</strong>
              <small>↗ +12% vs mois dernier</small>
            </article>
            <article class="abonnement-kpi kpi-soft-blue">
              <p>Revenu Mensuel (MRR)</p>
              <strong>{{ abonnementsOverview.mrr }}</strong>
              <small>↗ +5.4% croissance</small>
            </article>
            <article class="abonnement-kpi kpi-soft-red">
              <p>Paiements en Retard</p>
              <strong>{{ abonnementsOverview.overdue }}</strong>
              <small>↗ Action requise</small>
            </article>
            <article class="abonnement-kpi kpi-soft-gray">
              <p>Taux de Rétention</p>
              <strong>{{ abonnementsOverview.retention }}</strong>
              <small>↗ Objectif: 98%</small>
            </article>
          </div>

          <table class="company-table abonnement-table">
            <thead>
              <tr>
                <th>Entreprise</th>
                <th>Plan</th>
                <th>Revenu/Mois</th>
                <th>Expiration</th>
                <th>Statut de Paiement</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="!filteredAbonnements.length">
                <td colspan="6">Aucun abonnement trouvé.</td>
              </tr>
              <tr v-for="row in filteredAbonnements" :key="row.id">
                <td>
                  <div class="company-cell">
                    <div class="avatar">{{ row.initials }}</div>
                    <div>
                      <strong>{{ row.company }}</strong>
                      <p>{{ row.id }}</p>
                    </div>
                  </div>
                </td>
                <td><span class="tag">{{ row.plan }}</span></td>
                <td>{{ row.revenue }}</td>
                <td>{{ row.expiration }}</td>
                <td>
                  <span class="status" :class="row.statusClass">{{ row.status }}</span>
                </td>
                <td>
                  <div class="action-group">
                    <button class="ghost-btn">Voir</button>
                    <button class="ghost-btn" :class="{ 'danger-btn': row.statusClass !== 'ok' }">Relancer</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          <div class="abonnement-footer-cards">
            <article class="mini-card">
              <h4>Procédures de Relance</h4>
              <p>
                Le système NovaHire envoie automatiquement une notification J-7 avant expiration. En cas de retard
                supérieur à 5 jours, l’accès au tableau de bord des recruteurs est restreint.
              </p>
            </article>
            <article class="mini-card">
              <h4>Santé du Portefeuille</h4>
              <p>Taux de churn mensuel: {{ abonnementsOverview.churn }}</p>
              <p>Objectif annuel revenu: {{ abonnementsOverview.revenueGoal }}</p>
            </article>
          </div>
        </section>
      </template>

      <template v-else-if="activeSection === 'plans'">
        <section class="panel company-panel plans-shell">
          <div class="plans-header">
            <div>
              <h3>Configuration de l'Offre</h3>
              <p>Définissez les tarifs, quotas et fonctionnalités pour chaque niveau d’abonnement.</p>
            </div>
            <div class="plans-header-actions">
              <span class="chip">Dernière mise à jour: Aujourd'hui, 09:42</span>
              <button class="primary-btn" @click="createPlanDraft">Créer un Plan</button>
            </div>
          </div>

          <div class="plans-kpis">
            <article class="plans-kpi-card">
              <p>Plans actifs</p>
              <strong>{{ plansOverview.activeCount }}</strong>
            </article>
            <article class="plans-kpi-card">
              <p>Brouillons</p>
              <strong>{{ plansOverview.draftCount }}</strong>
            </article>
            <article class="plans-kpi-card">
              <p>Prix moyen</p>
              <strong>{{ plansOverview.averagePrice }}</strong>
            </article>
            <article class="plans-kpi-card">
              <p>Taux convers. (Pro)</p>
              <strong>{{ plansOverview.proConversion }}</strong>
            </article>
          </div>

          <div class="plans-grid">
            <article class="plan-card" v-for="plan in filteredSubscriptionPlans" :key="plan.id">
              <span class="plan-popular" v-if="plan.isPopular">PLUS POPULAIRE</span>
              <div class="plan-head-row">
                <span class="status" :class="plan.isActive ? 'ok' : 'warn'">{{ plan.isActive ? 'Actif' : 'Brouillon' }}</span>
                <div class="action-group">
                  <button class="ghost-btn" @click="openPlanEditor(plan.id)">Modifier</button>
                  <button class="ghost-btn" @click="togglePlanStatus(plan.id)">
                    {{ plan.isActive ? 'Désactiver' : 'Activer' }}
                  </button>
                  <button class="ghost-btn danger-btn" @click="deleteSubscriptionPlan(plan.id)">🗑</button>
                </div>
              </div>

              <h4>{{ plan.name }}</h4>
              <p class="plan-price">{{ plan.priceLabel }} <span>par mois</span></p>
              <p class="plan-desc">{{ plan.description }}</p>

              <p class="plan-limits-title">QUOTAS ET LIMITES</p>
              <ul class="plan-limits">
                <li>
                  <span>Utilisateurs</span>
                  <strong>{{ plan.maxUsers }}</strong>
                </li>
                <li>
                  <span>Offres actives</span>
                  <strong>{{ plan.maxJobOffers }}</strong>
                </li>
                <li>
                  <span>Facturation annuelle</span>
                  <strong>{{ plan.annualPriceLabel }}</strong>
                </li>
              </ul>

              <button class="ghost-btn plan-details-btn" @click="openPlanDetails(plan.id)">Détails du Plan</button>
            </article>
          </div>

          <button class="plans-fab" @click="createPlanDraft">+</button>
        </section>
      </template>

      <template v-else-if="activeSection === 'logs'">
        <section class="panel company-panel">
          <div class="panel-head company-head">
            <div>
              <h3>Logs Système</h3>
              <p>Journal d'activité (endpoint dédié si disponible, sinon fallback local).</p>
            </div>
          </div>

          <table class="company-table">
            <thead>
              <tr>
                <th>Horodatage</th>
                <th>Niveau</th>
                <th>Source</th>
                <th>Message</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="isLoadingLogs">
                <td colspan="4">Chargement des logs...</td>
              </tr>
              <tr v-else-if="!filteredLogs.length">
                <td colspan="4">Aucun log disponible.</td>
              </tr>
              <tr v-for="entry in filteredLogs" :key="entry.id">
                <td>{{ entry.timestamp }}</td>
                <td><span class="status" :class="entry.levelClass">{{ entry.level }}</span></td>
                <td>{{ entry.source }}</td>
                <td>{{ entry.message }}</td>
              </tr>
            </tbody>
          </table>
        </section>
      </template>

      <template v-else-if="activeSection === 'profile'">
        <section class="panel company-panel">
          <div class="panel-head company-head">
            <div>
              <h3>Profil SuperAdmin</h3>
              <p>Gérez vos informations de profil et créez de nouveaux comptes SuperAdmin.</p>
            </div>
          </div>

          <div class="editor-grid">
            <label>
              <span>Prénom</span>
              <input v-model.trim="superAdminProfileDraft.firstName" type="text" class="editor-input" />
            </label>
            <label>
              <span>Nom</span>
              <input v-model.trim="superAdminProfileDraft.lastName" type="text" class="editor-input" />
            </label>
            <label>
              <span>Email</span>
              <input v-model.trim="superAdminProfileDraft.email" type="email" class="editor-input" />
            </label>
            <label>
              <span>Téléphone</span>
              <input v-model.trim="superAdminProfileDraft.phone" type="text" class="editor-input" />
            </label>
          </div>

          <div class="editor-actions">
            <button class="primary-btn" :disabled="isSavingSuperAdminProfile" @click="saveSuperAdminProfile">
              {{ isSavingSuperAdminProfile ? 'Enregistrement...' : 'Enregistrer le profil' }}
            </button>
          </div>
        </section>

        <section class="panel company-panel">
          <div class="panel-head company-head">
            <div>
              <h3>Changer mot de passe</h3>
              <p>Mise à jour du mot de passe de votre compte SuperAdmin.</p>
            </div>
          </div>

          <div class="editor-grid">
            <label>
              <span>Mot de passe actuel</span>
              <input v-model="superAdminPasswordDraft.currentPassword" type="password" class="editor-input" />
            </label>
            <label>
              <span>Nouveau mot de passe</span>
              <input v-model="superAdminPasswordDraft.newPassword" type="password" class="editor-input" />
            </label>
            <label>
              <span>Confirmer le mot de passe</span>
              <input v-model="superAdminPasswordDraft.confirmPassword" type="password" class="editor-input" />
            </label>
          </div>

          <div class="editor-actions">
            <button class="primary-btn" :disabled="isChangingSuperAdminPassword" @click="changeSuperAdminPassword">
              {{ isChangingSuperAdminPassword ? 'Mise à jour...' : 'Changer mot de passe' }}
            </button>
          </div>
        </section>

        <section class="panel company-panel">
          <div class="panel-head company-head">
            <div>
              <h3>Ajouter un SuperAdmin</h3>
              <p>Création d'un nouveau compte SuperAdmin global.</p>
            </div>
          </div>

          <div class="editor-grid">
            <label>
              <span>Prénom</span>
              <input v-model.trim="newSuperAdminDraft.firstName" type="text" class="editor-input" />
            </label>
            <label>
              <span>Nom</span>
              <input v-model.trim="newSuperAdminDraft.lastName" type="text" class="editor-input" />
            </label>
            <label>
              <span>Email</span>
              <input v-model.trim="newSuperAdminDraft.email" type="email" class="editor-input" />
            </label>
            <label>
              <span>Mot de passe</span>
              <input v-model="newSuperAdminDraft.password" type="password" class="editor-input" />
            </label>
          </div>

          <div class="editor-actions">
            <button class="primary-btn" :disabled="isCreatingSuperAdmin" @click="createSuperAdminFromDraft">
              {{ isCreatingSuperAdmin ? 'Création...' : 'Créer SuperAdmin' }}
            </button>
          </div>
        </section>

        <section class="panel company-panel">
          <div class="panel-head company-head">
            <div>
              <h3>SuperAdmins existants</h3>
              <p>Liste des comptes SuperAdmin actuellement disponibles.</p>
            </div>
          </div>

          <table class="company-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Email</th>
                <th>Téléphone</th>
                <th>Dernière activité</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="isLoadingSuperAdmins">
                <td colspan="5">Chargement des SuperAdmins...</td>
              </tr>
              <tr v-else-if="!filteredSuperAdmins.length">
                <td colspan="5">Aucun SuperAdmin trouvé.</td>
              </tr>
              <tr v-for="item in filteredSuperAdmins" :key="item.id">
                <td>{{ item.name }}</td>
                <td>{{ item.email }}</td>
                <td>{{ item.phone || '—' }}</td>
                <td>{{ item.lastActive }}</td>
                <td><span class="status" :class="item.statusClass">{{ item.status }}</span></td>
              </tr>
            </tbody>
          </table>
        </section>
      </template>

      <template v-else>
        <section class="panel placeholder">
          <h3>{{ currentSectionTitle }}</h3>
          <p>Section non disponible pour le moment.</p>
        </section>
      </template>

      <div v-if="showPlanDetailsModal && selectedPlan" class="editor-overlay" @click.self="closePlanDetails">
        <section class="editor-modal editor-modal-user">
          <div class="editor-modal-head">
            <div>
              <h3>Détails du plan {{ selectedPlan.name }}</h3>
              <p>Résumé fonctionnel pour onboarding des nouveaux administrateurs.</p>
            </div>
            <button class="ghost-btn" @click="closePlanDetails">Fermer</button>
          </div>

          <div class="editor-scroll">
            <section class="editor-section plan-details-grid">
              <div><strong>Statut:</strong> {{ selectedPlan.isActive ? 'Actif' : 'Brouillon' }}</div>
              <div><strong>Prix mensuel:</strong> {{ selectedPlan.priceLabel }}</div>
              <div><strong>Prix annuel:</strong> {{ selectedPlan.annualPriceLabel }}</div>
              <div><strong>Utilisateurs max:</strong> {{ selectedPlan.maxUsers }}</div>
              <div><strong>Offres max:</strong> {{ selectedPlan.maxJobOffers }}</div>
            </section>

            <section class="editor-section">
              <h4>Description</h4>
              <p class="plan-detail-text">{{ selectedPlan.description }}</p>
            </section>

            <section class="editor-section">
              <h4>Perks / Fonctionnalités incluses</h4>
              <ul class="plan-perks-list">
                <li v-for="(feature, index) in selectedPlan.features" :key="`feature-${index}`">{{ feature }}</li>
              </ul>
            </section>
          </div>
        </section>
      </div>

      <div v-if="showPlanEditorModal" class="editor-overlay" @click.self="closePlanEditor">
        <section class="editor-modal editor-modal-company">
          <div class="editor-modal-head">
            <div>
              <h3>Modifier le plan</h3>
              <p>Ajustez les tarifs, quotas et perks du plan d'abonnement.</p>
            </div>
            <button class="ghost-btn" @click="closePlanEditor">Fermer</button>
          </div>

          <div class="editor-scroll">
            <section class="editor-section">
              <h4>Informations</h4>
              <div class="editor-grid">
                <label>
                  <span>Nom</span>
                  <input v-model.trim="planEditorDraft.name" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Description</span>
                  <input v-model.trim="planEditorDraft.description" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Prix mensuel (€)</span>
                  <input v-model.number="planEditorDraft.monthlyPrice" type="number" min="0" class="editor-input" />
                </label>
                <label>
                  <span>Prix annuel (€)</span>
                  <input v-model.number="planEditorDraft.annualPrice" type="number" min="0" class="editor-input" />
                </label>
                <label>
                  <span>Utilisateurs max</span>
                  <input v-model.trim="planEditorDraft.maxUsers" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Offres max</span>
                  <input v-model.trim="planEditorDraft.maxJobOffers" type="text" class="editor-input" />
                </label>
              </div>
            </section>

            <section class="editor-section">
              <h4>Perks / Fonctionnalités (une par ligne)</h4>
              <textarea v-model="planEditorDraft.featuresText" rows="8" class="editor-input"></textarea>
            </section>
          </div>

          <div class="editor-actions">
            <button class="ghost-btn" @click="closePlanEditor">Annuler</button>
            <button class="primary-btn" @click="savePlanEditor">Enregistrer</button>
          </div>
        </section>
      </div>

      <div v-if="showCompanyEditor" class="editor-overlay" @click.self="cancelCompanyEdit">
        <section class="editor-modal editor-modal-company">
          <div class="editor-modal-head">
            <div>
              <h3>Modifier l'entreprise</h3>
              <p>Mise à jour complète des informations entreprise.</p>
            </div>
            <button class="ghost-btn" @click="cancelCompanyEdit">Fermer</button>
          </div>

          <div class="editor-scroll">
            <section class="editor-section">
              <h4>Informations principales</h4>
              <div class="editor-grid">
                <label>
                  <span>Nom</span>
                  <input v-model.trim="companyDraft.name" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Email</span>
                  <input v-model.trim="companyDraft.email" type="email" class="editor-input" />
                </label>
                <label>
                  <span>Plan</span>
                  <div class="plan-radio-group">
                    <label v-for="plan in availablePlans" :key="plan" class="plan-radio-item">
                      <input v-model="companyDraft.plan" type="radio" :value="plan" />
                      <span>{{ plan }}</span>
                    </label>
                  </div>
                </label>
                <label>
                  <span>MRR</span>
                  <div class="editor-readonly">{{ companyDraft.mrr || '—' }}</div>
                </label>
                <label>
                  <span>Utilisation IA (%)</span>
                  <div class="editor-readonly">{{ companyDraft.usage ?? 0 }}%</div>
                </label>
                <label>
                  <span>Statut</span>
                  <select v-model="companyDraft.status" class="editor-input">
                    <option>Active</option>
                    <option>Warning</option>
                    <option>Suspended</option>
                  </select>
                </label>
              </div>
            </section>

            <section class="editor-section">
              <h4>Contact & Branding</h4>
              <div class="editor-grid">
                <label>
                  <span>Téléphone</span>
                  <input v-model.trim="companyDraft.phone" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Site web</span>
                  <input v-model.trim="companyDraft.website" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Ville</span>
                  <input v-model.trim="companyDraft.city" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Adresse</span>
                  <input v-model.trim="companyDraft.address" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Logo (URL)</span>
                  <input v-model.trim="companyDraft.logoUrl" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Couleur primaire</span>
                  <input v-model.trim="companyDraft.primaryColor" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Couleur secondaire</span>
                  <input v-model.trim="companyDraft.secondaryColor" type="text" class="editor-input" />
                </label>
              </div>

              <label class="editor-block">
                <span>Description</span>
                <textarea v-model.trim="companyDraft.description" rows="4" class="editor-input"></textarea>
              </label>
            </section>
          </div>

          <div class="editor-actions">
            <button class="ghost-btn" @click="cancelCompanyEdit">Annuler</button>
            <button class="primary-btn" @click="saveCompanyEdit">Enregistrer</button>
          </div>
        </section>
      </div>

      <div v-if="showCompanyCreate" class="editor-overlay" @click.self="cancelCreateCompanyModal">
        <section class="editor-modal editor-modal-company">
          <div class="editor-modal-head">
            <div>
              <h3>Ajouter une entreprise</h3>
              <p>Créer une entreprise avec ses informations et son compte administrateur.</p>
            </div>
            <button class="ghost-btn" @click="cancelCreateCompanyModal">Fermer</button>
          </div>

          <div class="editor-scroll">
            <section class="editor-section">
              <h4>Entreprise</h4>
              <div class="editor-grid">
                <label>
                  <span>Nom</span>
                  <input v-model.trim="newCompanyDraft.name" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Email</span>
                  <input v-model.trim="newCompanyDraft.email" type="email" class="editor-input" />
                </label>
                <label>
                  <span>Plan</span>
                  <div class="plan-radio-group">
                    <label v-for="plan in availablePlans" :key="`new-${plan}`" class="plan-radio-item">
                      <input v-model="newCompanyDraft.plan" type="radio" :value="plan" />
                      <span>{{ plan }}</span>
                    </label>
                  </div>
                </label>
                <label>
                  <span>Statut</span>
                  <select v-model="newCompanyDraft.status" class="editor-input">
                    <option>Active</option>
                    <option>Warning</option>
                    <option>Suspended</option>
                  </select>
                </label>
                <label>
                  <span>Téléphone</span>
                  <input v-model.trim="newCompanyDraft.phone" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Site web</span>
                  <input v-model.trim="newCompanyDraft.website" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Ville</span>
                  <input v-model.trim="newCompanyDraft.city" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Adresse</span>
                  <input v-model.trim="newCompanyDraft.address" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Logo (URL)</span>
                  <input v-model.trim="newCompanyDraft.logoUrl" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Couleur primaire</span>
                  <input v-model.trim="newCompanyDraft.primaryColor" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Couleur secondaire</span>
                  <input v-model.trim="newCompanyDraft.secondaryColor" type="text" class="editor-input" />
                </label>
              </div>

              <label class="editor-block">
                <span>Description</span>
                <textarea v-model.trim="newCompanyDraft.description" rows="4" class="editor-input"></textarea>
              </label>
            </section>

            <section class="editor-section">
              <h4>Compte admin entreprise</h4>
              <div class="editor-grid">
                <label>
                  <span>Email admin</span>
                  <input v-model.trim="newCompanyDraft.adminEmail" type="email" class="editor-input" />
                </label>
                <label>
                  <span>Mot de passe admin</span>
                  <input v-model="newCompanyDraft.adminPassword" type="password" class="editor-input" />
                </label>
              </div>
            </section>
          </div>

          <div class="editor-actions">
            <button class="ghost-btn" @click="cancelCreateCompanyModal">Annuler</button>
            <button class="primary-btn" @click="createCompanyFromDraft">Créer l'entreprise</button>
          </div>
        </section>
      </div>

      <div v-if="showUserEditor" class="editor-overlay" @click.self="cancelUserEdit">
        <section class="editor-modal editor-modal-user">
          <div class="editor-modal-head">
            <div>
              <h3>Modifier l'utilisateur</h3>
              <p>Mise à jour complète des informations utilisateur.</p>
            </div>
            <button class="ghost-btn" @click="cancelUserEdit">Fermer</button>
          </div>

          <div class="editor-scroll">
            <section class="editor-section">
              <h4>Profil utilisateur</h4>
              <div class="editor-grid">
                <label>
                  <span>Prénom</span>
                  <input v-model.trim="userDraft.firstName" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Nom</span>
                  <input v-model.trim="userDraft.lastName" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Email</span>
                  <input v-model.trim="userDraft.email" type="email" class="editor-input" />
                </label>
                <label>
                  <span>Rôle</span>
                  <select v-model="userDraft.role" class="editor-input">
                    <option>SuperAdmin</option>
                    <option>CompanyAdmin</option>
                    <option>Recruiter</option>
                    <option>Candidate</option>
                  </select>
                </label>
              </div>
            </section>

            <section class="editor-section">
              <h4>Affectation & Statut</h4>
              <div class="editor-grid">
                <label>
                  <span>Entreprise</span>
                  <input v-model.trim="userDraft.companyName" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Téléphone</span>
                  <input v-model.trim="userDraft.phone" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Département</span>
                  <input v-model.trim="userDraft.department" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Statut</span>
                  <select v-model="userDraft.status" class="editor-input">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </label>
                <label>
                  <span>Dernière activité</span>
                  <input v-model.trim="userDraft.lastActive" type="text" class="editor-input" />
                </label>
              </div>
            </section>
          </div>

          <div class="editor-actions">
            <button class="ghost-btn" @click="cancelUserEdit">Annuler</button>
            <button class="primary-btn" @click="saveUserEdit">Enregistrer</button>
          </div>
        </section>
      </div>

      <div v-if="showUserCreate" class="editor-overlay" @click.self="cancelCreateUserModal">
        <section class="editor-modal editor-modal-user">
          <div class="editor-modal-head">
            <div>
              <h3>Ajouter un utilisateur</h3>
              <p>Créer un nouvel utilisateur global avec toutes ses informations.</p>
            </div>
            <button class="ghost-btn" @click="cancelCreateUserModal">Fermer</button>
          </div>

          <div class="editor-scroll">
            <section class="editor-section">
              <h4>Identité & accès</h4>
              <div class="editor-grid">
                <label>
                  <span>Prénom</span>
                  <input v-model.trim="newUserDraft.firstName" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Nom</span>
                  <input v-model.trim="newUserDraft.lastName" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Email</span>
                  <input v-model.trim="newUserDraft.email" type="email" class="editor-input" />
                </label>
                <label>
                  <span>Mot de passe</span>
                  <input v-model="newUserDraft.password" type="password" class="editor-input" />
                </label>
                <label>
                  <span>Rôle</span>
                  <select v-model="newUserDraft.role" class="editor-input">
                    <option>SuperAdmin</option>
                    <option>CompanyAdmin</option>
                    <option>Recruiter</option>
                    <option>Candidate</option>
                  </select>
                </label>
                <label>
                  <span>Statut</span>
                  <select v-model="newUserDraft.status" class="editor-input">
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </label>
              </div>
            </section>

            <section class="editor-section">
              <h4>Affectation & détails</h4>
              <div class="editor-grid">
                <label>
                  <span>Entreprise</span>
                  <input v-model.trim="newUserDraft.companyName" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Département</span>
                  <input v-model.trim="newUserDraft.department" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Téléphone</span>
                  <input v-model.trim="newUserDraft.phone" type="text" class="editor-input" />
                </label>
                <label>
                  <span>Dernière activité (texte)</span>
                  <input v-model.trim="newUserDraft.lastActive" type="text" class="editor-input" />
                </label>
              </div>
            </section>
          </div>

          <div class="editor-actions">
            <button class="ghost-btn" @click="cancelCreateUserModal">Annuler</button>
            <button class="primary-btn" @click="createUserFromDraft">Créer l'utilisateur</button>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
import authService from '@/services/authService'

const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.VUE_APP_API_URL) ||
  'http://localhost:5000/api'
const USE_STATIC_DASHBOARD_DATA =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_USE_STATIC_SUPERADMIN_DASHBOARD) !==
  'false'

export default {
  name: 'SuperAdminDashboard',
  data() {
    return {
      activeSection: 'supervision',
      searchQuery: '',
      isLoadingSummary: false,
      isLoadingCompanies: false,
      isLoadingRegistrations: false,
      isLoadingUsers: false,
      isLoadingLogs: false,
      isLoadingSuperAdmins: false,
      isSavingSuperAdminProfile: false,
      isCreatingSuperAdmin: false,
      isChangingSuperAdminPassword: false,
      apiError: '',
      navItems: [
        { id: 'supervision', label: 'Supervision' },
        { id: 'inscriptions', label: "Demandes d'inscription" },
        { id: 'entreprises', label: 'Entreprises' },
        { id: 'utilisateurs', label: 'Utilisateurs Globaux' },
        { id: 'abonnements', label: 'Abonnements' },
        { id: 'plans', label: 'Plans' },
        { id: 'profile', label: 'Profil SuperAdmin' },
        { id: 'logs', label: 'Logs Système' }
      ],
      metrics: [
        { label: 'Utilisateurs Totaux', value: '0', delta: 0 },
        { label: 'Entreprises Totales', value: '0', delta: 0 },
        { label: "Offres d'emploi", value: '0', delta: 0 },
        { label: 'Candidatures', value: '0', delta: 0 }
      ],
      planSplit: [
        { name: 'Free', value: 18, color: '#34495E' },
        { name: 'Starter', value: 34, color: '#89CAE5' },
        { name: 'Professional', value: 30, color: '#E16363' },
        { name: 'Enterprise', value: 18, color: '#EAB33A' }
      ],
      companies: [],
      users: [],
      superAdmins: [],
      superAdminProfileDraft: {
        id: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
      },
      newSuperAdminDraft: {
        firstName: '',
        lastName: '',
        email: '',
        password: ''
      },
      superAdminPasswordDraft: {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      },
      abonnementsOverview: {
        active: 428,
        mrr: '84,250 €',
        overdue: 14,
        retention: '96.8%',
        churn: '2.4%',
        revenueGoal: '1,000,000 €'
      },
      abonnements: [
        {
          id: 'SUB-001',
          company: 'TechPulse Solutions',
          initials: 'TS',
          plan: 'Enterprise',
          revenue: '1,200 €',
          expiration: '12 Oct 2024',
          status: 'Payé',
          statusClass: 'ok'
        },
        {
          id: 'SUB-002',
          company: 'Lumina Marketing',
          initials: 'LM',
          plan: 'Pro',
          revenue: '450 €',
          expiration: '05 Sep 2024',
          status: 'En retard',
          statusClass: 'warn'
        },
        {
          id: 'SUB-003',
          company: 'GreenRoot Agri',
          initials: 'GA',
          plan: 'Standard',
          revenue: '190 €',
          expiration: '22 Nov 2024',
          status: 'Payé',
          statusClass: 'ok'
        },
        {
          id: 'SUB-004',
          company: 'Nexus Fintech',
          initials: 'NF',
          plan: 'Enterprise',
          revenue: '1,200 €',
          expiration: '01 Oct 2024',
          status: 'Payé',
          statusClass: 'ok'
        },
        {
          id: 'SUB-005',
          company: 'Skyline Logistics',
          initials: 'SL',
          plan: 'Pro',
          revenue: '450 €',
          expiration: '15 Aug 2024',
          status: 'Impayé',
          statusClass: 'down'
        },
        {
          id: 'SUB-006',
          company: 'Artisan Lab',
          initials: 'AL',
          plan: 'Standard',
          revenue: '190 €',
          expiration: '30 Dec 2024',
          status: 'Payé',
          statusClass: 'ok'
        }
      ],
      subscriptionPlans: [
        {
          id: 'plan-free',
          name: 'Free',
          description: 'Plan gratuit pour découvrir la plateforme',
          monthlyPrice: 0,
          annualPrice: 0,
          priceLabel: '0€',
          annualPriceLabel: '0€',
          maxUsers: 5,
          maxJobOffers: 3,
          isActive: true,
          isPopular: false,
          features: [
            "Offres d'emploi basiques",
            'Candidatures illimitées',
            'Support email'
          ]
        },
        {
          id: 'plan-starter',
          name: 'Starter',
          description: 'Pour les petites entreprises',
          monthlyPrice: 49,
          annualPrice: 499,
          priceLabel: '49€',
          annualPriceLabel: '499€',
          maxUsers: 10,
          maxJobOffers: 10,
          isActive: true,
          isPopular: false,
          features: [
            'Tout du plan Free',
            'Branding personnalisé',
            'Analyses basiques',
            'Support prioritaire'
          ]
        },
        {
          id: 'plan-professional',
          name: 'Professional',
          description: 'Pour les entreprises en croissance',
          monthlyPrice: 99,
          annualPrice: 999,
          priceLabel: '99€',
          annualPriceLabel: '999€',
          maxUsers: 25,
          maxJobOffers: 25,
          isActive: true,
          isPopular: true,
          features: [
            'Tout du plan Starter',
            'IA Scoring des candidats',
            'API Access',
            'Multi-utilisateurs avancé',
            'Support téléphonique'
          ]
        },
        {
          id: 'plan-enterprise',
          name: 'Enterprise',
          description: 'Solution sur mesure pour grandes entreprises',
          monthlyPrice: 299,
          annualPrice: 2999,
          priceLabel: '299€',
          annualPriceLabel: '2999€',
          maxUsers: 100,
          maxJobOffers: 100,
          isActive: true,
          isPopular: false,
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
      registrations: [],
      logs: [],
      showCompanyEditor: false,
      showCompanyCreate: false,
      showUserEditor: false,
      showUserCreate: false,
      showPlanDetailsModal: false,
      showPlanEditorModal: false,
      selectedPlanId: '',
      planEditorDraft: {
        id: '',
        name: '',
        description: '',
        monthlyPrice: 0,
        annualPrice: 0,
        maxUsers: '',
        maxJobOffers: '',
        featuresText: ''
      },
      editingCompanyId: '',
      editingUserId: '',
      companyDraft: {},
      userDraft: {},
      newCompanyDraft: {},
      newUserDraft: {},
      selectedUserIds: [],
      selectedCompanyIds: [],
      loadedSections: {
        supervision: false,
        inscriptions: false,
        entreprises: false,
        utilisateurs: false,
        abonnements: false,
        plans: false,
        profile: false,
        logs: false
      }
    }
  },
  computed: {
    themeVars() {
      return {
        '--sa-primary': '#40C9A2',
        '--sa-primary-dark': '#2D9F80',
        '--sa-bg': '#F4F6F8',
        '--sa-text': '#192532'
      }
    },
    filteredCompanies() {
      const query = this.searchQuery.trim().toLowerCase()
      if (!query) {
        return this.companies
      }

      return this.companies.filter((company) => {
        const byName = company.name.toLowerCase().includes(query)
        const byId = company.id.toLowerCase().includes(query)
        return byName || byId
      })
    },
    filteredCompanyDirectory() {
      const query = this.searchQuery.trim().toLowerCase()
      if (!query) {
        return this.companies
      }

      return this.companies.filter((company) => {
        const byName = (company.name || '').toLowerCase().includes(query)
        const byId = (company.id || '').toLowerCase().includes(query)
        const byEmail = (company.email || '').toLowerCase().includes(query)
        return byName || byId || byEmail
      })
    },
    filteredUsers() {
      const query = this.searchQuery.trim().toLowerCase()
      if (!query) {
        return this.users
      }

      return this.users.filter((user) => {
        const byName = (user.name || '').toLowerCase().includes(query)
        const byEmail = (user.email || '').toLowerCase().includes(query)
        const byRole = (user.role || '').toLowerCase().includes(query)
        const byCompany = (user.companyName || '').toLowerCase().includes(query)
        return byName || byEmail || byRole || byCompany
      })
    },
    filteredRegistrations() {
      const query = this.searchQuery.trim().toLowerCase()
      const filtered = this.registrations.filter((item) => {
        const normalizedType = String(item.type || '').toLowerCase()
        return normalizedType !== 'candidate' && normalizedType !== 'candidat'
      })

      if (!query) {
        return filtered
      }

      return filtered.filter((item) => {
        const byName = (item.name || '').toLowerCase().includes(query)
        const byEmail = (item.email || '').toLowerCase().includes(query)
        const byType = (item.type || '').toLowerCase().includes(query)
        const byId = (item.id || '').toLowerCase().includes(query)
        return byName || byEmail || byType || byId
      })
    },
    filteredLogs() {
      const query = this.searchQuery.trim().toLowerCase()
      if (!query) {
        return this.logs
      }

      return this.logs.filter((entry) => {
        const byLevel = (entry.level || '').toLowerCase().includes(query)
        const bySource = (entry.source || '').toLowerCase().includes(query)
        const byMessage = (entry.message || '').toLowerCase().includes(query)
        return byLevel || bySource || byMessage
      })
    },
    filteredSuperAdmins() {
      const query = this.searchQuery.trim().toLowerCase()
      if (!query) {
        return this.superAdmins
      }

      return this.superAdmins.filter((item) => {
        const byName = (item.name || '').toLowerCase().includes(query)
        const byEmail = (item.email || '').toLowerCase().includes(query)
        return byName || byEmail
      })
    },
    filteredAbonnements() {
      const query = this.searchQuery.trim().toLowerCase()
      if (!query) {
        return this.abonnements
      }

      return this.abonnements.filter((row) => {
        const byCompany = (row.company || '').toLowerCase().includes(query)
        const byId = (row.id || '').toLowerCase().includes(query)
        const byPlan = (row.plan || '').toLowerCase().includes(query)
        const byStatus = (row.status || '').toLowerCase().includes(query)
        return byCompany || byId || byPlan || byStatus
      })
    },
    filteredSubscriptionPlans() {
      const query = this.searchQuery.trim().toLowerCase()
      if (!query) {
        return this.subscriptionPlans
      }

      return this.subscriptionPlans.filter((plan) => {
        const byName = (plan.name || '').toLowerCase().includes(query)
        const byDescription = (plan.description || '').toLowerCase().includes(query)
        const byState = (plan.isActive ? 'actif' : 'brouillon').includes(query)
        return byName || byDescription || byState
      })
    },
    plansOverview() {
      const activePlans = this.subscriptionPlans.filter((plan) => plan.isActive)
      const draftPlans = this.subscriptionPlans.filter((plan) => !plan.isActive)
      const pricedPlans = this.subscriptionPlans.filter((plan) => Number(plan.monthlyPrice) > 0)
      const totalPrice = pricedPlans.reduce((acc, plan) => acc + Number(plan.monthlyPrice || 0), 0)
      const average = pricedPlans.length ? Math.round(totalPrice / pricedPlans.length) : 0

      return {
        activeCount: activePlans.length,
        draftCount: draftPlans.length,
        averagePrice: `${average}€`,
        proConversion: '64%'
      }
    },
    searchPlaceholder() {
      const placeholders = {
        supervision: 'Rechercher une entreprise...',
        inscriptions: "Rechercher une demande d'inscription...",
        entreprises: 'Rechercher une entreprise...',
        utilisateurs: 'Rechercher un utilisateur global...',
        abonnements: 'Rechercher une entreprise...',
        plans: 'Rechercher un plan...',
        profile: 'Rechercher un superadmin...',
        logs: 'Rechercher un log système...'
      }

      return placeholders[this.activeSection] || 'Rechercher...'
    },
    availablePlans() {
      const defaultPlans = ['Free', 'Starter', 'Professional', 'Enterprise']
      const fromSplit = (this.planSplit || []).map((plan) => plan.name).filter(Boolean)
      return fromSplit.length ? fromSplit : defaultPlans
    },
    areAllFilteredUsersSelected() {
      if (!this.filteredUsers.length) {
        return false
      }

      return this.filteredUsers.every((user) => this.selectedUserIds.includes(user.id))
    },
    areAllFilteredCompaniesSelected() {
      if (!this.filteredCompanyDirectory.length) {
        return false
      }

      return this.filteredCompanyDirectory.every((company) => this.selectedCompanyIds.includes(company.id))
    },
    selectedPlan() {
      return this.subscriptionPlans.find((plan) => plan.id === this.selectedPlanId) || null
    },
    currentSectionTitle() {
      const current = this.navItems.find(item => item.id === this.activeSection)
      return current ? current.label : 'Section'
    }
  },
  watch: {
    activeSection(newSection) {
      this.loadSectionData(newSection)
    }
  },
  created() {
    const role = this.getCurrentRole()
    if (role !== 'superadmin') {
      this.$router.replace('/superadmin/connexion')
      return
    }

    if (USE_STATIC_DASHBOARD_DATA) {
      this.loadStaticDemoData()
      return
    }

    this.loadAdminData()
  },
  methods: {
    getCurrentRole() {
      const localRole = (localStorage.getItem('userRole') || '').toLowerCase()
      const sessionRole = (sessionStorage.getItem('userRole') || '').toLowerCase()
      return localRole || sessionRole
    },
    getAuthToken() {
      return localStorage.getItem('authToken') || sessionStorage.getItem('authToken') || ''
    },
    buildAuthHeaders() {
      const token = this.getAuthToken()
      const headers = {
        'Content-Type': 'application/json'
      }

      if (token) {
        headers.Authorization = `Bearer ${token}`
      }

      return headers
    },
    formatDate(value) {
      if (!value) {
        return '—'
      }

      const date = new Date(value)
      if (Number.isNaN(date.getTime())) {
        return '—'
      }

      return date.toLocaleDateString('fr-FR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    },
    initialsFromName(name) {
      const parts = (name || '').trim().split(/\s+/).filter(Boolean)
      if (!parts.length) {
        return 'NA'
      }

      if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase()
      }

      return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
    },
    async loadAdminData() {
      this.apiError = ''
      await Promise.all([this.fetchSummary(), this.fetchCompanies()])
      this.loadedSections.supervision = true
    },
    loadStaticDemoData() {
      this.apiError = ''

      this.metrics = [
        { label: 'Utilisateurs Totaux', value: '1248', delta: 14 },
        { label: 'Entreprises Totales', value: '86', delta: 8 },
        { label: "Offres d'emploi", value: '312', delta: 11 },
        { label: 'Candidatures', value: '4920', delta: 19 }
      ]

      this.companies = [
        {
          id: 'CMP-001',
          initials: 'NT',
          name: 'NovaTech',
          email: 'contact@novatech.fr',
          plan: 'Enterprise',
          usage: 92,
          mrr: '4200€',
          joinDate: '03 janv. 2026',
          status: 'Warning',
          statusClass: 'warn',
          description: 'Cabinet de recrutement IT spécialisé profils seniors.',
          logoUrl: 'https://picsum.photos/seed/novatech/140/140',
          address: '12 Rue de la République',
          city: 'Paris',
          phone: '+33 1 45 20 30 40',
          website: 'https://novatech.fr',
          primaryColor: '#40C9A2',
          secondaryColor: '#192532'
        },
        {
          id: 'CMP-002',
          initials: 'HD',
          name: 'Helios Digital',
          email: 'admin@helios-digital.com',
          plan: 'Professional',
          usage: 64,
          mrr: '2400€',
          joinDate: '14 févr. 2026',
          status: 'Active',
          statusClass: 'ok',
          description: 'Agence digitale orientée recrutement data et produit.',
          logoUrl: 'https://picsum.photos/seed/helios/140/140',
          address: '8 Avenue Habib Bourguiba',
          city: 'Tunis',
          phone: '+216 71 200 300',
          website: 'https://helios-digital.com',
          primaryColor: '#2D9F80',
          secondaryColor: '#243746'
        },
        {
          id: 'CMP-003',
          initials: 'AS',
          name: 'Atlas Solutions',
          email: 'ops@atlas-solutions.io',
          plan: 'Starter',
          usage: 38,
          mrr: '890€',
          joinDate: '27 nov. 2025',
          status: 'Active',
          statusClass: 'ok',
          description: 'Startup RH pour postes techniques en Afrique du Nord.',
          logoUrl: 'https://picsum.photos/seed/atlas/140/140',
          address: '45 Bd Mohammed V',
          city: 'Casablanca',
          phone: '+212 5 22 31 44 55',
          website: 'https://atlas-solutions.io',
          primaryColor: '#48B6A5',
          secondaryColor: '#1F2B38'
        },
        {
          id: 'CMP-004',
          initials: 'OR',
          name: 'Orion RH',
          email: 'support@orion-rh.fr',
          plan: 'Professional',
          usage: 81,
          mrr: '1800€',
          joinDate: '08 oct. 2025',
          status: 'Active',
          statusClass: 'ok',
          description: 'Cabinet RH multi-secteurs, focus industrie et services.',
          logoUrl: 'https://picsum.photos/seed/orion/140/140',
          address: '3 Place Bellecour',
          city: 'Lyon',
          phone: '+33 4 78 00 11 22',
          website: 'https://orion-rh.fr',
          primaryColor: '#36C29A',
          secondaryColor: '#233B4A'
        },
        {
          id: 'CMP-005',
          initials: 'VX',
          name: 'Vertex Labs',
          email: 'contact@vertexlabs.dev',
          plan: 'Starter',
          usage: 17,
          mrr: '620€',
          joinDate: '21 déc. 2025',
          status: 'Suspended',
          statusClass: 'down',
          description: 'Studio produit avec besoins recrutement ponctuels.',
          logoUrl: 'https://picsum.photos/seed/vertex/140/140',
          address: '22 Rue Didouche Mourad',
          city: 'Alger',
          phone: '+213 21 33 44 55',
          website: 'https://vertexlabs.dev',
          primaryColor: '#31B48E',
          secondaryColor: '#263C44'
        }
      ]

      this.users = [
        {
          id: 'USR-001',
          initials: 'AC',
          name: 'Ali Chniter',
          firstName: 'Ali',
          lastName: 'Chniter',
          email: 'admin@neoledge.com',
          role: 'SuperAdmin',
          companyName: 'NeoLedge',
          phone: '+216 20 111 222',
          department: 'Direction Produit',
          lastActive: '01 mars 2026',
          status: 'Active',
          statusClass: 'ok'
        },
        {
          id: 'USR-014',
          initials: 'LM',
          name: 'Lina Martin',
          firstName: 'Lina',
          lastName: 'Martin',
          email: 'lina.martin@novatech.fr',
          role: 'CompanyAdmin',
          companyName: 'NovaTech',
          phone: '+33 6 10 20 30 40',
          department: 'Administration',
          lastActive: '28 févr. 2026',
          status: 'Active',
          statusClass: 'ok'
        },
        {
          id: 'USR-027',
          initials: 'SK',
          name: 'Sami Khelifi',
          firstName: 'Sami',
          lastName: 'Khelifi',
          email: 'sami.khelifi@helios-digital.com',
          role: 'Recruiter',
          companyName: 'Helios Digital',
          phone: '+216 50 334 778',
          department: 'Talent Acquisition',
          lastActive: '27 févr. 2026',
          status: 'Active',
          statusClass: 'ok'
        },
        {
          id: 'USR-081',
          initials: 'NB',
          name: 'Nour Benali',
          firstName: 'Nour',
          lastName: 'Benali',
          email: 'nour.benali@mail.com',
          role: 'Candidate',
          companyName: '—',
          phone: '+216 22 654 300',
          department: '—',
          lastActive: '26 févr. 2026',
          status: 'Inactive',
          statusClass: 'down'
        },
        {
          id: 'USR-099',
          initials: 'TR',
          name: 'Tarek Rahmani',
          firstName: 'Tarek',
          lastName: 'Rahmani',
          email: 't.rahmani@atlas-solutions.io',
          role: 'Recruiter',
          companyName: 'Atlas Solutions',
          phone: '+212 6 77 20 40 55',
          department: 'Recrutement Tech',
          lastActive: '25 févr. 2026',
          status: 'Active',
          statusClass: 'ok'
        }
      ]

      this.registrations = [
        {
          id: 'REQ-301',
          name: 'Khaled Mansour',
          email: 'k.mansour@helios-digital.com',
          type: 'Recruiter',
          date: '01 mars 2026',
          status: 'En attente',
          statusClass: 'warn'
        },
        {
          id: 'REQ-289',
          name: 'Zeta Hiring Group',
          email: 'contact@zetahiring.com',
          type: 'Company',
          date: '27 févr. 2026',
          status: 'Rejetée',
          statusClass: 'down'
        }
      ]

      this.logs = [
        {
          id: 'LOG-1',
          timestamp: '01 mars 2026 10:42',
          level: 'INFO',
          levelClass: 'ok',
          source: 'auth/superadmin',
          message: 'Connexion superadmin réussie (mode démo).'
        },
        {
          id: 'LOG-2',
          timestamp: '01 mars 2026 10:15',
          level: 'WARN',
          levelClass: 'warn',
          source: 'admin/companies',
          message: 'Seuil d’utilisation IA élevé pour NovaTech (92%).'
        },
        {
          id: 'LOG-3',
          timestamp: '01 mars 2026 09:58',
          level: 'INFO',
          levelClass: 'ok',
          source: 'admin/users',
          message: '5 comptes utilisateurs chargés dans la vue globale.'
        },
        {
          id: 'LOG-4',
          timestamp: '01 mars 2026 09:37',
          level: 'ERROR',
          levelClass: 'down',
          source: 'billing/sync',
          message: 'Échec ponctuel de synchronisation facture, retry planifié.'
        }
      ]

      this.loadedSections = {
        supervision: true,
        inscriptions: true,
        entreprises: true,
        utilisateurs: true,
        abonnements: true,
        plans: true,
        profile: true,
        logs: true
      }

      this.syncSuperAdminsFromUsers()
    },
    extractCollection(payload) {
      if (Array.isArray(payload)) {
        return payload
      }

      if (Array.isArray(payload?.data)) {
        return payload.data
      }

      if (Array.isArray(payload?.items)) {
        return payload.items
      }

      return []
    },
    resolveUserRoleName(value) {
      const roleMap = {
        0: 'SuperAdmin',
        1: 'CompanyAdmin',
        2: 'Recruiter',
        3: 'Candidate'
      }

      if (typeof value === 'number') {
        return roleMap[value] || `Role ${value}`
      }

      return value || 'N/A'
    },
    resolveStatusMeta(isActive) {
      if (isActive === false) {
        return {
          status: 'Inactive',
          statusClass: 'down'
        }
      }

      return {
        status: 'Active',
        statusClass: 'ok'
      }
    },
    mapStatusToClass(status) {
      const value = String(status || '').toLowerCase()
      if (value.includes('suspend') || value.includes('inactive') || value.includes('reject')) {
        return 'down'
      }
      if (value.includes('warn') || value.includes('attente') || value.includes('pending')) {
        return 'warn'
      }
      return 'ok'
    },
    getStoredSuperAdminEmail() {
      return (localStorage.getItem('superAdminEmail') || sessionStorage.getItem('superAdminEmail') || '')
        .trim()
        .toLowerCase()
    },
    mapUserToSuperAdminEntry(user) {
      const statusMeta = this.resolveStatusMeta(user?.isActive)
      const fullName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || user?.name || 'SuperAdmin'

      return {
        id: String(user?.id || `sa-${Date.now()}`),
        name: fullName,
        firstName: user?.firstName || fullName.split(' ')[0] || '',
        lastName: user?.lastName || fullName.split(' ').slice(1).join(' '),
        email: user?.email || '',
        phone: user?.phone || user?.phoneNumber || '—',
        lastActive: this.formatDate(user?.lastLoginAt || user?.updatedAt || user?.createdAt || new Date()),
        status: statusMeta.status,
        statusClass: statusMeta.statusClass,
        isActive: user?.isActive !== false
      }
    },
    syncSuperAdminsFromUsers() {
      const fromUsers = (this.users || [])
        .filter((user) => String(user.role || '').toLowerCase() === 'superadmin')
        .map((user) => ({
          id: user.id,
          name: user.name,
          firstName: user.firstName || user.name?.split(' ')[0] || '',
          lastName: user.lastName || user.name?.split(' ').slice(1).join(' ') || '',
          email: user.email,
          phone: user.phone || '—',
          lastActive: user.lastActive,
          status: user.status,
          statusClass: user.statusClass,
          isActive: user.statusClass !== 'down'
        }))

      if (fromUsers.length) {
        this.superAdmins = fromUsers
      }

      const targetEmail = this.getStoredSuperAdminEmail()
      const selectedProfile =
        this.superAdmins.find((item) => (item.email || '').toLowerCase() === targetEmail) || this.superAdmins[0]

      if (!selectedProfile) {
        return
      }

      this.superAdminProfileDraft = {
        id: selectedProfile.id,
        firstName: selectedProfile.firstName || '',
        lastName: selectedProfile.lastName || '',
        email: selectedProfile.email || '',
        phone: selectedProfile.phone === '—' ? '' : selectedProfile.phone || ''
      }
    },
    isUserSelected(userId) {
      return this.selectedUserIds.includes(userId)
    },
    toggleUserSelection(userId, checked) {
      if (checked) {
        if (!this.selectedUserIds.includes(userId)) {
          this.selectedUserIds.push(userId)
        }
        return
      }

      this.selectedUserIds = this.selectedUserIds.filter((id) => id !== userId)
    },
    toggleSelectAllUsers(checked) {
      const visibleIds = this.filteredUsers.map((user) => user.id)
      if (!checked) {
        this.selectedUserIds = this.selectedUserIds.filter((id) => !visibleIds.includes(id))
        return
      }

      const merged = new Set([...this.selectedUserIds, ...visibleIds])
      this.selectedUserIds = Array.from(merged)
    },
    deleteSelectedUsers() {
      if (!this.selectedUserIds.length) {
        return
      }

      const selectedSet = new Set(this.selectedUserIds)
      this.users = this.users.filter((user) => !selectedSet.has(user.id))

      if (this.editingUserId && selectedSet.has(this.editingUserId)) {
        this.cancelUserEdit()
      }

      this.selectedUserIds = []
    },
    isCompanySelected(companyId) {
      return this.selectedCompanyIds.includes(companyId)
    },
    toggleCompanySelection(companyId, checked) {
      if (checked) {
        if (!this.selectedCompanyIds.includes(companyId)) {
          this.selectedCompanyIds.push(companyId)
        }
        return
      }

      this.selectedCompanyIds = this.selectedCompanyIds.filter((id) => id !== companyId)
    },
    toggleSelectAllCompanies(checked) {
      const visibleIds = this.filteredCompanyDirectory.map((company) => company.id)
      if (!checked) {
        this.selectedCompanyIds = this.selectedCompanyIds.filter((id) => !visibleIds.includes(id))
        return
      }

      const merged = new Set([...this.selectedCompanyIds, ...visibleIds])
      this.selectedCompanyIds = Array.from(merged)
    },
    deleteSelectedCompanies() {
      if (!this.selectedCompanyIds.length) {
        return
      }

      const selectedSet = new Set(this.selectedCompanyIds)
      this.companies = this.companies.filter((company) => !selectedSet.has(company.id))

      if (this.editingCompanyId && selectedSet.has(this.editingCompanyId)) {
        this.cancelCompanyEdit()
      }

      this.selectedCompanyIds = []
    },
    resetNewSuperAdminDraft() {
      this.newSuperAdminDraft = {
        firstName: '',
        lastName: '',
        email: '',
        password: ''
      }
    },
    resetSuperAdminPasswordDraft() {
      this.superAdminPasswordDraft = {
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }
    },
    async changeSuperAdminPassword() {
      const currentPassword = String(this.superAdminPasswordDraft.currentPassword || '')
      const newPassword = String(this.superAdminPasswordDraft.newPassword || '')
      const confirmPassword = String(this.superAdminPasswordDraft.confirmPassword || '')

      if (!currentPassword || !newPassword || !confirmPassword) {
        this.apiError = 'Veuillez renseigner mot de passe actuel, nouveau mot de passe et confirmation.'
        return
      }

      if (newPassword.length < 8) {
        this.apiError = 'Le nouveau mot de passe doit contenir au moins 8 caractères.'
        return
      }

      if (newPassword !== confirmPassword) {
        this.apiError = 'La confirmation du mot de passe ne correspond pas.'
        return
      }

      if (newPassword === currentPassword) {
        this.apiError = 'Le nouveau mot de passe doit être différent de l\'ancien.'
        return
      }

      this.isChangingSuperAdminPassword = true

      try {
        if (USE_STATIC_DASHBOARD_DATA) {
          this.resetSuperAdminPasswordDraft()
          this.apiError = ''
          return
        }

        if (!this.superAdminProfileDraft.id) {
          throw new Error('Profil super admin introuvable.')
        }

        await authService.changeSuperAdminPassword({
          userId: this.superAdminProfileDraft.id,
          currentPassword,
          newPassword,
          confirmPassword
        })

        this.resetSuperAdminPasswordDraft()
        this.apiError = ''
      } catch (error) {
        this.apiError = error?.message || 'Impossible de changer le mot de passe.'
      } finally {
        this.isChangingSuperAdminPassword = false
      }
    },
    async fetchSuperAdmins() {
      this.isLoadingSuperAdmins = true

      try {
        if (USE_STATIC_DASHBOARD_DATA) {
          this.syncSuperAdminsFromUsers()
          return
        }

        const collection = await authService.listSuperAdmins()
        this.superAdmins = collection.map((user) => this.mapUserToSuperAdminEntry(user))
        this.syncSuperAdminsFromUsers()
      } catch (error) {
        this.apiError = error?.message || 'Erreur lors du chargement des super admins.'
      } finally {
        this.isLoadingSuperAdmins = false
      }
    },
    async saveSuperAdminProfile() {
      const firstName = String(this.superAdminProfileDraft.firstName || '').trim()
      const lastName = String(this.superAdminProfileDraft.lastName || '').trim()
      const email = String(this.superAdminProfileDraft.email || '').trim()

      if (!firstName || !lastName || !email) {
        this.apiError = 'Veuillez renseigner prénom, nom et email du profil SuperAdmin.'
        return
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        this.apiError = 'Le format de l’email SuperAdmin est invalide.'
        return
      }

      this.isSavingSuperAdminProfile = true

      try {
        if (USE_STATIC_DASHBOARD_DATA) {
          const targetId = this.superAdminProfileDraft.id
          const superAdminIndex = this.superAdmins.findIndex((item) => item.id === targetId)

          if (superAdminIndex >= 0) {
            const existing = this.superAdmins[superAdminIndex]
            const nextName = `${firstName} ${lastName}`.trim()
            this.superAdmins.splice(superAdminIndex, 1, {
              ...existing,
              name: nextName,
              firstName,
              lastName,
              email,
              phone: this.superAdminProfileDraft.phone || '—'
            })
          }

          const userIndex = this.users.findIndex((item) => item.id === targetId)
          if (userIndex >= 0) {
            const nextName = `${firstName} ${lastName}`.trim()
            this.users.splice(userIndex, 1, {
              ...this.users[userIndex],
              name: nextName,
              firstName,
              lastName,
              email,
              phone: this.superAdminProfileDraft.phone || '—'
            })
          }
        } else {
          if (!this.superAdminProfileDraft.id) {
            throw new Error('Profil super admin introuvable pour mise à jour.')
          }

          const updated = await authService.updateSuperAdminProfile({
            id: this.superAdminProfileDraft.id,
            firstName,
            lastName,
            email
          })

          const mapped = this.mapUserToSuperAdminEntry(updated)
          const index = this.superAdmins.findIndex((item) => item.id === mapped.id)
          if (index >= 0) {
            this.superAdmins.splice(index, 1, { ...this.superAdmins[index], ...mapped })
          }
        }

        if (localStorage.getItem('superAdminEmail')) {
          localStorage.setItem('superAdminEmail', email)
        }
        if (sessionStorage.getItem('superAdminEmail')) {
          sessionStorage.setItem('superAdminEmail', email)
        }

        this.apiError = ''
      } catch (error) {
        this.apiError = error?.message || 'Impossible de mettre à jour le profil SuperAdmin.'
      } finally {
        this.isSavingSuperAdminProfile = false
      }
    },
    async createSuperAdminFromDraft() {
      const firstName = String(this.newSuperAdminDraft.firstName || '').trim()
      const lastName = String(this.newSuperAdminDraft.lastName || '').trim()
      const email = String(this.newSuperAdminDraft.email || '').trim()
      const password = String(this.newSuperAdminDraft.password || '')

      if (!firstName || !lastName || !email || !password) {
        this.apiError = 'Veuillez renseigner prénom, nom, email et mot de passe pour créer un SuperAdmin.'
        return
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        this.apiError = 'Le format de l’email SuperAdmin est invalide.'
        return
      }

      if (password.length < 8) {
        this.apiError = 'Le mot de passe SuperAdmin doit contenir au moins 8 caractères.'
        return
      }

      this.isCreatingSuperAdmin = true

      try {
        if (USE_STATIC_DASHBOARD_DATA) {
          const fullName = `${firstName} ${lastName}`.trim()
          const newId = this.generateNextUserId()
          const staticEntry = {
            id: newId,
            initials: this.initialsFromName(fullName),
            name: fullName,
            firstName,
            lastName,
            email,
            phone: '—',
            role: 'SuperAdmin',
            companyName: 'NeoLedge',
            department: 'Administration',
            lastActive: this.formatDate(new Date()),
            status: 'Active',
            statusClass: 'ok'
          }

          this.users.unshift(staticEntry)
          this.superAdmins.unshift({
            id: staticEntry.id,
            name: staticEntry.name,
            firstName: staticEntry.firstName,
            lastName: staticEntry.lastName,
            email: staticEntry.email,
            phone: staticEntry.phone,
            lastActive: staticEntry.lastActive,
            status: staticEntry.status,
            statusClass: staticEntry.statusClass,
            isActive: true
          })
        } else {
          const created = await authService.createSuperAdmin({
            firstName,
            lastName,
            email,
            password
          })
          this.superAdmins.unshift(this.mapUserToSuperAdminEntry(created))
        }

        this.resetNewSuperAdminDraft()
        this.apiError = ''
      } catch (error) {
        this.apiError = error?.message || 'Impossible de créer le SuperAdmin.'
      } finally {
        this.isCreatingSuperAdmin = false
      }
    },
    createPlanDraft() {
      const nextId = `plan-custom-${Date.now()}`
      this.subscriptionPlans.unshift({
        id: nextId,
        name: 'Nouveau Plan',
        description: 'Plan en cours de configuration.',
        monthlyPrice: 0,
        annualPrice: 0,
        priceLabel: 'Sur devis',
        annualPriceLabel: 'Sur devis',
        maxUsers: 'Custom',
        maxJobOffers: 'Custom',
        isActive: false,
        isPopular: false,
        features: ['Perk à définir']
      })
      this.openPlanEditor(nextId)
    },
    openPlanDetails(planId) {
      this.selectedPlanId = planId
      this.showPlanDetailsModal = true
    },
    closePlanDetails() {
      this.showPlanDetailsModal = false
      this.selectedPlanId = ''
    },
    openPlanEditor(planId) {
      const plan = this.subscriptionPlans.find((item) => item.id === planId)
      if (!plan) {
        return
      }

      this.planEditorDraft = {
        id: plan.id,
        name: plan.name,
        description: plan.description,
        monthlyPrice: Number(plan.monthlyPrice || 0),
        annualPrice: Number(plan.annualPrice || 0),
        maxUsers: String(plan.maxUsers ?? ''),
        maxJobOffers: String(plan.maxJobOffers ?? ''),
        featuresText: Array.isArray(plan.features) ? plan.features.join('\n') : ''
      }
      this.showPlanEditorModal = true
    },
    closePlanEditor() {
      this.showPlanEditorModal = false
      this.planEditorDraft = {
        id: '',
        name: '',
        description: '',
        monthlyPrice: 0,
        annualPrice: 0,
        maxUsers: '',
        maxJobOffers: '',
        featuresText: ''
      }
    },
    savePlanEditor() {
      const name = String(this.planEditorDraft.name || '').trim()
      const description = String(this.planEditorDraft.description || '').trim()
      const monthlyPrice = Number(this.planEditorDraft.monthlyPrice || 0)
      const annualPrice = Number(this.planEditorDraft.annualPrice || 0)
      const maxUsers = String(this.planEditorDraft.maxUsers || '').trim()
      const maxJobOffers = String(this.planEditorDraft.maxJobOffers || '').trim()
      const features = String(this.planEditorDraft.featuresText || '')
        .split('\n')
        .map((item) => item.trim())
        .filter(Boolean)

      if (!name || !description) {
        this.apiError = 'Nom et description du plan sont requis.'
        return
      }

      const index = this.subscriptionPlans.findIndex((plan) => plan.id === this.planEditorDraft.id)
      if (index < 0) {
        this.apiError = 'Plan introuvable.'
        return
      }

      this.subscriptionPlans.splice(index, 1, {
        ...this.subscriptionPlans[index],
        name,
        description,
        monthlyPrice,
        annualPrice,
        priceLabel: monthlyPrice > 0 ? `${monthlyPrice}€` : 'Sur devis',
        annualPriceLabel: annualPrice > 0 ? `${annualPrice}€` : 'Sur devis',
        maxUsers,
        maxJobOffers,
        features: features.length ? features : ['Perk à définir']
      })

      this.apiError = ''
      this.closePlanEditor()
    },
    togglePlanStatus(planId) {
      const index = this.subscriptionPlans.findIndex((plan) => plan.id === planId)
      if (index < 0) {
        return
      }

      const current = this.subscriptionPlans[index]
      this.subscriptionPlans.splice(index, 1, {
        ...current,
        isActive: !current.isActive
      })
    },
    deleteSubscriptionPlan(planId) {
      this.subscriptionPlans = this.subscriptionPlans.filter((plan) => plan.id !== planId)
      if (this.selectedPlanId === planId) {
        this.closePlanDetails()
      }
    },
    openCreateCompanyModal() {
      this.newCompanyDraft = {
        name: '',
        email: '',
        plan: this.availablePlans[0] || 'Free',
        status: 'Active',
        phone: '',
        website: '',
        city: '',
        address: '',
        logoUrl: '',
        primaryColor: '#40C9A2',
        secondaryColor: '#192532',
        description: '',
        adminEmail: '',
        adminPassword: ''
      }
      this.showCompanyCreate = true
    },
    cancelCreateCompanyModal() {
      this.showCompanyCreate = false
      this.newCompanyDraft = {}
    },
    generateNextCompanyId() {
      const maxNumeric = this.companies.reduce((max, company) => {
        const match = String(company.id || '').match(/(\d+)/)
        if (!match) {
          return max
        }
        return Math.max(max, Number(match[1]))
      }, 0)

      return `CMP-${String(maxNumeric + 1).padStart(3, '0')}`
    },
    createCompanyFromDraft() {
      const name = String(this.newCompanyDraft.name || '').trim()
      const email = String(this.newCompanyDraft.email || '').trim()
      const adminEmail = String(this.newCompanyDraft.adminEmail || '').trim()
      const adminPassword = String(this.newCompanyDraft.adminPassword || '')

      if (!name || !email || !adminEmail || !adminPassword) {
        this.apiError = 'Veuillez renseigner nom, email entreprise et identifiants admin (email + mot de passe).'
        return
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adminEmail)) {
        this.apiError = 'Le format des emails entreprise/admin est invalide.'
        return
      }

      if (adminPassword.length < 8) {
        this.apiError = 'Le mot de passe admin entreprise doit contenir au moins 8 caractères.'
        return
      }

      const status = this.newCompanyDraft.status || 'Active'
      const companyId = this.generateNextCompanyId()

      this.companies.unshift({
        id: companyId,
        initials: this.initialsFromName(name),
        name,
        email,
        plan: this.newCompanyDraft.plan || 'Free',
        usage: 0,
        mrr: '—',
        joinDate: this.formatDate(new Date()),
        status,
        statusClass: this.mapStatusToClass(status),
        phone: this.newCompanyDraft.phone || '—',
        website: this.newCompanyDraft.website || '—',
        city: this.newCompanyDraft.city || '—',
        address: this.newCompanyDraft.address || '—',
        logoUrl: this.newCompanyDraft.logoUrl || '',
        primaryColor: this.newCompanyDraft.primaryColor || '#40C9A2',
        secondaryColor: this.newCompanyDraft.secondaryColor || '#192532',
        description: this.newCompanyDraft.description || '',
        adminEmail,
        adminPassword
      })

      this.apiError = ''
      this.cancelCreateCompanyModal()
    },
    openCompanyEditor(company) {
      this.editingCompanyId = company.id
      this.companyDraft = {
        ...company,
        usage: Number(company.usage || 0)
      }
      this.showCompanyEditor = true
    },
    cancelCompanyEdit() {
      this.showCompanyEditor = false
      this.editingCompanyId = ''
      this.companyDraft = {}
    },
    saveCompanyEdit() {
      if (!this.editingCompanyId) {
        return
      }

      const index = this.companies.findIndex((company) => company.id === this.editingCompanyId)
      if (index < 0) {
        this.cancelCompanyEdit()
        return
      }

      const draft = {
        ...this.companyDraft,
        id: this.editingCompanyId,
        initials: this.initialsFromName(this.companyDraft.name || 'NA'),
        usage: Math.max(0, Math.min(100, Number(this.companyDraft.usage || 0))),
        statusClass: this.mapStatusToClass(this.companyDraft.status)
      }

      this.companies.splice(index, 1, draft)
      this.selectedCompanyIds = this.selectedCompanyIds.filter((id) => id !== this.editingCompanyId)
      this.cancelCompanyEdit()
    },
    openUserEditor(user) {
      const [firstName = '', ...rest] = String(user.name || '').split(' ')
      const lastName = rest.join(' ')

      this.editingUserId = user.id
      this.userDraft = {
        ...user,
        firstName: user.firstName || firstName,
        lastName: user.lastName || lastName
      }
      this.showUserEditor = true
    },
    cancelUserEdit() {
      this.showUserEditor = false
      this.editingUserId = ''
      this.userDraft = {}
    },
    openCreateUserModal() {
      this.newUserDraft = {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        role: 'Recruiter',
        companyName: '',
        phone: '',
        department: '',
        status: 'Active',
        lastActive: new Date().toLocaleDateString('fr-FR')
      }
      this.showUserCreate = true
    },
    cancelCreateUserModal() {
      this.showUserCreate = false
      this.newUserDraft = {}
    },
    generateNextUserId() {
      const maxNumeric = this.users.reduce((max, user) => {
        const match = String(user.id || '').match(/(\d+)/)
        if (!match) {
          return max
        }
        return Math.max(max, Number(match[1]))
      }, 0)

      return `USR-${String(maxNumeric + 1).padStart(3, '0')}`
    },
    createUserFromDraft() {
      const firstName = String(this.newUserDraft.firstName || '').trim()
      const lastName = String(this.newUserDraft.lastName || '').trim()
      const email = String(this.newUserDraft.email || '').trim()
      const password = String(this.newUserDraft.password || '')

      if (!firstName || !lastName || !email || !password) {
        this.apiError = 'Veuillez renseigner prénom, nom, email et mot de passe pour créer un utilisateur.'
        return
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        this.apiError = 'Le format de l’email utilisateur est invalide.'
        return
      }

      if (password.length < 8) {
        this.apiError = 'Le mot de passe utilisateur doit contenir au moins 8 caractères.'
        return
      }

      const fullName = `${firstName} ${lastName}`.trim()
      const status = this.newUserDraft.status || 'Active'

      this.users.unshift({
        id: this.generateNextUserId(),
        initials: this.initialsFromName(fullName),
        name: fullName,
        firstName,
        lastName,
        email,
        password,
        role: this.newUserDraft.role || 'Recruiter',
        companyName: this.newUserDraft.companyName || '—',
        phone: this.newUserDraft.phone || '—',
        department: this.newUserDraft.department || '—',
        lastActive: this.newUserDraft.lastActive || this.formatDate(new Date()),
        status,
        statusClass: this.mapStatusToClass(status)
      })

      this.apiError = ''
      this.cancelCreateUserModal()
    },
    saveUserEdit() {
      if (!this.editingUserId) {
        return
      }

      const index = this.users.findIndex((user) => user.id === this.editingUserId)
      if (index < 0) {
        this.cancelUserEdit()
        return
      }

      const fullName = `${this.userDraft.firstName || ''} ${this.userDraft.lastName || ''}`.trim() || this.userDraft.name

      const draft = {
        ...this.userDraft,
        id: this.editingUserId,
        name: fullName,
        initials: this.initialsFromName(fullName || 'NA'),
        statusClass: this.mapStatusToClass(this.userDraft.status)
      }

      this.users.splice(index, 1, draft)
      this.selectedUserIds = this.selectedUserIds.filter((id) => id !== this.editingUserId)
      this.cancelUserEdit()
    },
    toggleUserStatus(userId) {
      const index = this.users.findIndex((user) => user.id === userId)
      if (index < 0) {
        return
      }

      const current = this.users[index]
      const nextStatus = current.statusClass === 'ok' ? 'Inactive' : 'Active'
      this.users.splice(index, 1, {
        ...current,
        status: nextStatus,
        statusClass: this.mapStatusToClass(nextStatus)
      })
    },
    async fetchFirstAvailableJson(urls) {
      for (const url of urls) {
        try {
          const response = await fetch(url, {
            method: 'GET',
            headers: this.buildAuthHeaders()
          })

          if (!response.ok) {
            continue
          }

          return await response.json()
        } catch (error) {
          continue
        }
      }

      return null
    },
    async loadSectionData(sectionId) {
      if (USE_STATIC_DASHBOARD_DATA) {
        return
      }

      if (this.loadedSections[sectionId]) {
        return
      }

      this.apiError = ''

      if (sectionId === 'inscriptions') {
        await this.fetchRegistrations()
        this.loadedSections.inscriptions = true
        return
      }

      if (sectionId === 'utilisateurs') {
        await this.fetchUsers()
        this.loadedSections.utilisateurs = true
        return
      }

      if (sectionId === 'entreprises') {
        if (!this.companies.length) {
          await this.fetchCompanies()
        }
        this.loadedSections.entreprises = true
        return
      }

      if (sectionId === 'abonnements') {
        this.loadedSections.abonnements = true
        return
      }

      if (sectionId === 'plans') {
        this.loadedSections.plans = true
        return
      }

      if (sectionId === 'logs') {
        await this.fetchLogs()
        this.loadedSections.logs = true
        return
      }

      if (sectionId === 'profile') {
        await this.fetchSuperAdmins()
        this.loadedSections.profile = true
      }
    },
    async fetchSummary() {
      this.isLoadingSummary = true

      try {
        const response = await fetch(`${API_BASE_URL}/admin/summary`, {
          method: 'GET',
          headers: this.buildAuthHeaders()
        })

        if (!response.ok) {
          throw new Error('Impossible de charger le résumé admin.')
        }

        const summary = await response.json()
        this.metrics = [
          { label: 'Utilisateurs Totaux', value: String(summary.totalUsers ?? 0), delta: 0 },
          { label: 'Entreprises Totales', value: String(summary.totalCompanies ?? 0), delta: 0 },
          { label: "Offres d'emploi", value: String(summary.totalJobOffers ?? 0), delta: 0 },
          { label: 'Candidatures', value: String(summary.totalJobApplications ?? 0), delta: 0 }
        ]
      } catch (error) {
        this.apiError = error?.message || 'Erreur lors du chargement des métriques.'
      } finally {
        this.isLoadingSummary = false
      }
    },
    async fetchCompanies() {
      this.isLoadingCompanies = true

      try {
        const response = await fetch(`${API_BASE_URL}/admin/companies?pageNumber=1&pageSize=50`, {
          method: 'GET',
          headers: this.buildAuthHeaders()
        })

        if (!response.ok) {
          throw new Error('Impossible de charger la liste des entreprises.')
        }

        const payload = await response.json()
        const usagePattern = [85, 42, 98, 15, 65, 74, 53]

        this.companies = (payload.data || []).map((company, index) => {
          const isActive = company?.isActive !== false
          const isWarning = isActive && usagePattern[index % usagePattern.length] >= 90

          let status = 'Active'
          let statusClass = 'ok'

          if (!isActive) {
            status = 'Suspended'
            statusClass = 'down'
          } else if (isWarning) {
            status = 'Warning'
            statusClass = 'warn'
          }

          return {
            id: company?.id || '—',
            initials: this.initialsFromName(company?.name || 'NA'),
            name: company?.name || 'Entreprise',
            email: company?.email || '—',
            plan: company?.subscriptionPlanName || 'N/A',
            usage: usagePattern[index % usagePattern.length],
            mrr: company?.monthlyRevenue ? `${company.monthlyRevenue}€` : '—',
            joinDate: this.formatDate(company?.createdAt),
            status,
            statusClass,
            description: company?.description || '',
            logoUrl: company?.logoUrl || '',
            address: company?.address || '',
            city: company?.city || '',
            phone: company?.phone || company?.contactPhone || '',
            website: company?.website || '',
            primaryColor: company?.primaryColor || '#40C9A2',
            secondaryColor: company?.secondaryColor || '#192532'
          }
        })
      } catch (error) {
        this.apiError = error?.message || 'Erreur lors du chargement des entreprises.'
      } finally {
        this.isLoadingCompanies = false
      }
    },
    async fetchUsers() {
      this.isLoadingUsers = true

      try {
        const response = await fetch(`${API_BASE_URL}/admin/users?pageNumber=1&pageSize=100`, {
          method: 'GET',
          headers: this.buildAuthHeaders()
        })

        if (!response.ok) {
          throw new Error('Impossible de charger les utilisateurs globaux.')
        }

        const payload = await response.json()
        const collection = this.extractCollection(payload)

        this.users = collection.map((user) => {
          const statusMeta = this.resolveStatusMeta(user?.isActive)
          const fullName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || user?.name || 'Utilisateur'

          return {
            id: String(user?.id || '—'),
            initials: this.initialsFromName(fullName),
            name: fullName,
            firstName: user?.firstName || '',
            lastName: user?.lastName || '',
            email: user?.email || '—',
            role: this.resolveUserRoleName(user?.userRole ?? user?.role),
            companyName: user?.companyName || user?.company?.name || '—',
            phone: user?.phone || user?.phoneNumber || '—',
            department: user?.department || '—',
            lastActive: this.formatDate(user?.lastLoginAt || user?.updatedAt || user?.createdAt),
            status: statusMeta.status,
            statusClass: statusMeta.statusClass
          }
        })

        this.syncSuperAdminsFromUsers()
      } catch (error) {
        this.apiError = error?.message || 'Erreur lors du chargement des utilisateurs globaux.'
      } finally {
        this.isLoadingUsers = false
      }
    },
    async fetchRegistrations() {
      this.isLoadingRegistrations = true

      try {
        const payload = await this.fetchFirstAvailableJson([
          `${API_BASE_URL}/admin/registration-requests?pageNumber=1&pageSize=100`,
          `${API_BASE_URL}/admin/jobapplications?pageNumber=1&pageSize=100`
        ])

        const collection = this.extractCollection(payload)

        if (!collection.length) {
          if (!this.users.length) {
            await this.fetchUsers()
          }

          this.registrations = this.users
            .filter((user) => String(user.role || '').toLowerCase() !== 'candidate')
            .slice(0, 40)
            .map((user) => ({
              id: user.id,
              name: user.name,
              email: user.email,
              type: user.role,
              date: user.lastActive,
              status: user.status,
              statusClass: user.statusClass
            }))
          return
        }

        this.registrations = collection.map((item) => {
          const inferredName =
            `${item?.firstName || ''} ${item?.lastName || ''}`.trim() ||
            item?.name ||
            item?.candidateName ||
            item?.companyName ||
            'Demande'

          const isApproved = item?.isApproved === true || String(item?.status || '').toLowerCase() === 'approved'
          const isRejected = item?.isRejected === true || String(item?.status || '').toLowerCase() === 'rejected'

          let status = 'En attente'
          let statusClass = 'warn'

          if (isApproved) {
            status = 'Approuvée'
            statusClass = 'ok'
          } else if (isRejected) {
            status = 'Rejetée'
            statusClass = 'down'
          }

          return {
            id: String(item?.id || item?.applicationId || '—'),
            name: inferredName,
            email: item?.email || item?.candidateEmail || '—',
            type: item?.type || item?.applicationType || 'Inscription',
            date: this.formatDate(item?.createdAt || item?.submittedAt),
            status,
            statusClass
          }
        })
      } catch (error) {
        this.apiError = error?.message || "Erreur lors du chargement des demandes d'inscription."
      } finally {
        this.isLoadingRegistrations = false
      }
    },
    buildFallbackLogs() {
      const generatedLogs = []

      if (this.companies.length) {
        generatedLogs.push({
          id: `cmp-${this.companies.length}`,
          timestamp: new Date().toLocaleString('fr-FR'),
          level: 'INFO',
          levelClass: 'ok',
          source: 'admin/companies',
          message: `${this.companies.length} entreprises synchronisées.`
        })
      }

      if (this.users.length) {
        generatedLogs.push({
          id: `usr-${this.users.length}`,
          timestamp: new Date().toLocaleString('fr-FR'),
          level: 'INFO',
          levelClass: 'ok',
          source: 'admin/users',
          message: `${this.users.length} utilisateurs globaux chargés.`
        })
      }

      if (this.registrations.length) {
        generatedLogs.push({
          id: `reg-${this.registrations.length}`,
          timestamp: new Date().toLocaleString('fr-FR'),
          level: 'WARN',
          levelClass: 'warn',
          source: 'admin/inscriptions',
          message: `${this.registrations.length} demandes d'inscription disponibles.`
        })
      }

      if (!generatedLogs.length) {
        generatedLogs.push({
          id: 'empty-logs',
          timestamp: new Date().toLocaleString('fr-FR'),
          level: 'INFO',
          levelClass: 'ok',
          source: 'dashboard',
          message: 'Aucune activité récente à afficher.'
        })
      }

      return generatedLogs
    },
    async fetchLogs() {
      this.isLoadingLogs = true

      try {
        const payload = await this.fetchFirstAvailableJson([
          `${API_BASE_URL}/admin/logs?pageNumber=1&pageSize=100`,
          `${API_BASE_URL}/admin/audit-logs?pageNumber=1&pageSize=100`
        ])
        const collection = this.extractCollection(payload)

        if (!collection.length) {
          if (!this.users.length) {
            await this.fetchUsers()
          }
          if (!this.registrations.length) {
            await this.fetchRegistrations()
          }
          this.logs = this.buildFallbackLogs()
          return
        }

        this.logs = collection.map((entry, index) => {
          const level = String(entry?.level || 'INFO').toUpperCase()
          let levelClass = 'ok'

          if (level.includes('ERROR') || level.includes('CRITICAL')) {
            levelClass = 'down'
          } else if (level.includes('WARN')) {
            levelClass = 'warn'
          }

          return {
            id: String(entry?.id || entry?.logId || index),
            timestamp: this.formatDate(entry?.createdAt || entry?.timestamp),
            level,
            levelClass,
            source: entry?.source || entry?.category || 'system',
            message: entry?.message || 'Événement système'
          }
        })
      } catch (error) {
        this.apiError = error?.message || 'Erreur lors du chargement des logs système.'
        this.logs = this.buildFallbackLogs()
      } finally {
        this.isLoadingLogs = false
      }
    },
    logout() {
      localStorage.removeItem('authToken')
      localStorage.removeItem('refreshToken')
      localStorage.removeItem('tokenExpiration')
      localStorage.removeItem('userRole')
      sessionStorage.removeItem('authToken')
      sessionStorage.removeItem('refreshToken')
      sessionStorage.removeItem('tokenExpiration')
      sessionStorage.removeItem('userRole')
      this.$router.push('/superadmin/connexion')
    }
  }
}
</script>

<style scoped>
.sa-layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 250px 1fr;
  background: var(--sa-bg);
  color: var(--sa-text);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.sa-sidebar {
  background: #eef1f4;
  border-right: 1px solid #e2e6ea;
  padding: 18px 14px;
  display: flex;
  flex-direction: column;
}

.sa-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
}

.sa-logo {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--sa-primary), var(--sa-primary-dark));
  color: #fff;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sa-brand h2 {
  margin: 0;
  font-size: 20px;
}

.sa-brand p {
  margin: 2px 0 0;
  color: #6a7681;
  font-size: 12px;
}

.sa-nav {
  display: grid;
  gap: 6px;
}

.nav-btn {
  border: none;
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
  text-align: left;
  background: transparent;
  color: #48596a;
  min-height: 38px;
  padding: 0 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.nav-btn svg {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
}

.nav-btn.active {
  background: rgba(64, 201, 162, 0.16);
  color: #1f8268;
}

.nav-btn:hover {
  background: rgba(64, 201, 162, 0.1);
}

.logout-btn {
  margin-top: auto;
  border: none;
  background: transparent;
  color: #6a7681;
  font-size: 13px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
  min-height: 38px;
  padding: 0 12px;
  border-radius: 10px;
}

.logout-btn:hover {
  background: rgba(255, 94, 94, 0.285);
}

.sa-main {
  padding: 24px;
  display: grid;
  gap: 16px;
}

.sa-topbar {
  background: #fff;
  border: 1px solid #e5eaef;
  border-radius: 14px;
  padding: 18px;
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  align-items: center;
  min-height: 92px;
}

.title {
  margin: 0;
  font-size: 38px;
  font-family: Georgia, 'Times New Roman', Times, serif;
}

.subtitle {
  margin: 6px 0 0;
  color: #5f6f7f;
}

.api-error {
  margin: 0;
  border: 1px solid #f4c6cc;
  background: #fff2f4;
  color: #b63f4f;
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 13px;
}

.top-actions {
  display: flex;
  gap: 10px;
  flex-wrap: nowrap;
  justify-content: flex-end;
  align-items: center;
  width: 100%;
}

.search {
  width: 365px;
  max-width: 100%;
  min-height: 38px;
  border: 1px solid #dbe2e8;
  border-radius: 10px;
  padding: 0 12px;
}

.ghost-btn,
.primary-btn,
.danger-btn {
  min-height: 38px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  padding: 0 14px;
  cursor: pointer;
}

.ghost-btn {
  border: 1px solid #dbe2e8;
  background: #fff;
  color: #3f5060;
}

.primary-btn {
  border: none;
  background: linear-gradient(135deg, var(--sa-primary), var(--sa-primary-dark));
  color: #fff;
}

.ghost-btn:disabled,
.primary-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.header-action-hidden {
  visibility: hidden;
  pointer-events: none;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.stat-card {
  background: #fff;
  border-radius: 14px;
  border: 1px solid #e5eaef;
  padding: 14px;
}

.stat-card p {
  margin: 0;
  color: #667483;
  font-size: 13px;
}

.stat-card h3 {
  margin: 8px 0 6px;
  font-size: 34px;
}

.stat-card small {
  font-size: 12px;
}

.stat-card small.up {
  color: #238d70;
}

.stat-card small.down {
  color: #c35757;
}

.chart-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 12px;
}

.panel {
  background: #fff;
  border-radius: 14px;
  border: 1px solid #e5eaef;
  padding: 16px;
}

.panel-lg {
  min-height: 310px;
}

.panel-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.panel-head h3 {
  margin: 0;
  font-size: 22px;
  font-family: Georgia, 'Times New Roman', Times, serif;
}

.chip {
  border-radius: 999px;
  border: 1px solid #d0d7de;
  padding: 5px 10px;
  font-size: 12px;
  color: #556677;
}

.line-chart {
  margin-top: 24px;
  height: 220px;
  background: linear-gradient(to bottom, rgba(64, 201, 162, 0.08), transparent 70%);
  border-radius: 12px;
  border: 1px dashed #dde5ec;
  padding: 10px;
}

.line-chart svg {
  width: 100%;
  height: 100%;
}

.line-chart polyline {
  fill: none;
  stroke: #395668;
  stroke-width: 1.6;
}

.donut-wrap {
  width: 210px;
  height: 210px;
  margin: 14px auto;
  position: relative;
}

.donut {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: conic-gradient(#34495e 0 45%, #89cae5 45% 77%, #e16363 77% 95%, #eab33a 95% 100%);
  position: relative;
}

.donut::after {
  content: '';
  position: absolute;
  inset: 32px;
  background: #fff;
  border-radius: 50%;
}

.donut-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.donut-center strong {
  font-size: 42px;
  line-height: 1;
}

.donut-center span {
  font-size: 12px;
  text-transform: uppercase;
  color: #6f7f8f;
  letter-spacing: 0.8px;
}

.legend {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 6px;
}

.legend li {
  display: grid;
  grid-template-columns: 10px 1fr auto;
  align-items: center;
  gap: 8px;
  color: #4e5f6f;
  font-size: 13px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 999px;
}

.company-panel {
  overflow: auto;
}

.company-head p {
  margin: 4px 0 0;
  color: #697988;
  font-size: 12px;
}

.panel-actions {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.company-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 14px;
  min-width: 900px;
}

.company-table th,
.company-table td {
  border-top: 1px solid #ecf1f4;
  padding: 11px 8px;
  text-align: left;
  font-size: 13px;
}

.company-table th {
  color: #697988;
  font-weight: 700;
}

.select-col {
  width: 34px;
  text-align: center;
}

.select-col input[type='checkbox'] {
  width: 14px;
  height: 14px;
  accent-color: #40c9a2;
}

.company-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, #40c9a2, #2d9f80);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

.company-cell p {
  margin: 2px 0 0;
  color: #6e7d8c;
  font-size: 12px;
}

.tag {
  background: #eef2f6;
  border-radius: 999px;
  padding: 4px 10px;
  color: #5f6f7f;
  font-weight: 700;
  font-size: 11px;
}

.usage-col {
  display: grid;
  gap: 4px;
  min-width: 140px;
}

.usage-col span {
  font-size: 12px;
  color: #637281;
}

.usage-track {
  height: 7px;
  border-radius: 99px;
  background: #dce4eb;
  overflow: hidden;
}

.usage-fill {
  height: 100%;
  background: #3f586c;
}

.status {
  font-weight: 700;
  font-size: 12px;
}

.status.ok {
  color: #1f8268;
}

.status.warn {
  color: #9a6400;
}

.status.down {
  color: #be4e4e;
}

.danger-btn {
  border: 1px solid #f3c9c9;
  background: #fff;
  color: #cb6060;
}

.danger-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.action-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.abonnements-shell {
  display: grid;
  gap: 14px;
}

.abonnement-kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.abonnement-kpi {
  border: 1px solid #e5eaef;
  border-radius: 12px;
  padding: 12px;
  display: grid;
  gap: 5px;
}

.abonnement-kpi p {
  margin: 0;
  color: #637281;
  font-size: 12px;
}

.abonnement-kpi strong {
  font-size: 30px;
  line-height: 1.1;
}

.abonnement-kpi small {
  color: #6a7988;
  font-size: 11px;
}

.kpi-soft-yellow {
  background: #f8f6ea;
}

.kpi-soft-blue {
  background: #edf3ff;
}

.kpi-soft-red {
  background: #fff0f1;
}

.kpi-soft-gray {
  background: #f7f9fb;
}

.abonnement-table {
  min-width: 880px;
}

.abonnement-footer-cards {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.plans-shell {
  display: grid;
  gap: 14px;
  position: relative;
}

.plans-header {
  border: 1px solid #4f74d8;
  border-radius: 12px;
  background: #fff;
  padding: 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.plans-header h3 {
  margin: 0;
  font-size: 36px;
  font-family: Georgia, 'Times New Roman', Times, serif;
}

.plans-header p {
  margin: 6px 0 0;
  color: #657686;
  font-size: 13px;
}

.plans-header-actions {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.plans-kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.plans-kpi-card {
  border: 1px solid #4f74d8;
  border-radius: 12px;
  background: #fff;
  padding: 14px;
}

.plans-kpi-card p {
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6a7b8b;
  font-size: 11px;
  font-weight: 700;
}

.plans-kpi-card strong {
  display: block;
  margin-top: 6px;
  font-size: 34px;
}

.plans-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.plan-card {
  border: 1px solid #4f74d8;
  border-radius: 12px;
  background: #fff;
  padding: 16px;
  display: grid;
  gap: 8px;
  position: relative;
}

.plan-popular {
  position: absolute;
  top: -11px;
  left: 50%;
  transform: translateX(-50%);
  background: #2746a2;
  color: #fff;
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 10px;
  font-weight: 800;
}

.plan-head-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.plan-card h4 {
  margin: 2px 0 0;
  font-size: 40px;
  font-family: Georgia, 'Times New Roman', Times, serif;
}

.plan-price {
  margin: 0;
  font-size: 20px;
  font-weight: 700;
}

.plan-price span {
  color: #6d7d8c;
  font-weight: 500;
}

.plan-desc {
  margin: 0;
  color: #5f6f7f;
}

.plan-limits-title {
  margin: 8px 0 0;
  color: #7a8a97;
  font-size: 11px;
  letter-spacing: 1.1px;
  font-weight: 800;
}

.plan-limits {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid #e8edf2;
}

.plan-limits li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #edf2f6;
}

.plan-details-btn {
  margin-top: 8px;
}

.plan-details-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.plan-detail-text {
  margin: 0;
  color: #5d6d7c;
}

.plan-perks-list {
  margin: 0;
  padding-left: 18px;
  display: grid;
  gap: 6px;
  color: #4f6070;
}

.plans-fab {
  position: fixed;
  right: 18px;
  bottom: 18px;
  width: 46px;
  height: 46px;
  border-radius: 999px;
  border: none;
  background: #2746a2;
  color: #fff;
  font-size: 30px;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 12px 22px rgba(39, 70, 162, 0.35);
}

.editor-overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(15, 24, 34, 0.45);
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 10px;
}

.editor-modal {
  width: min(700px, 90vw);
  height: min(760px, 84vh);
  max-height: 84vh;
  background: #fff;
  border: 1px solid #dfe7ed;
  border-radius: 16px;
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(14, 21, 28, 0.28);
}

.editor-modal-company {
  width: min(760px, 90vw);
}

.editor-modal-user {
  width: min(660px, 90vw);
}

.editor-modal-head {
  border-bottom: 1px solid #ecf1f4;
  padding: 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.editor-modal-head h3 {
  margin: 0;
}

.editor-modal-head p {
  margin: 4px 0 0;
  color: #6b7c8b;
  font-size: 12px;
}

.editor-scroll {
  padding: 12px;
  overflow: auto;
  min-height: 0;
}

.editor-section {
  border: 1px solid #e8eef3;
  border-radius: 12px;
  padding: 10px;
}

.editor-section + .editor-section {
  margin-top: 12px;
}

.editor-section h4 {
  margin: 0 0 10px;
  font-size: 14px;
  color: #344759;
}

.editor-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.editor-grid label,
.editor-block {
  display: grid;
  gap: 6px;
}

.editor-grid span,
.editor-block span {
  color: #617384;
  font-size: 12px;
  font-weight: 700;
}

.editor-block {
  margin-top: 12px;
}

.editor-block textarea {
  resize: vertical;
}

.editor-input {
  width: 100%;
  min-height: 38px;
  border: 1px solid #dbe2e8;
  border-radius: 10px;
  padding: 7px 10px;
  font-family: inherit;
  font-size: 13px;
  color: #2b3b4a;
  background: #fff;
}

.editor-input:focus {
  outline: none;
  border-color: #40c9a2;
  box-shadow: 0 0 0 3px rgba(64, 201, 162, 0.18);
}

.editor-readonly {
  min-height: 38px;
  border: 1px solid #dbe2e8;
  border-radius: 10px;
  padding: 8px 10px;
  background: #f6f9fb;
  color: #405264;
  display: flex;
  align-items: center;
  font-size: 13px;
  font-weight: 600;
}

.plan-radio-group {
  border: 1px solid #dbe2e8;
  border-radius: 10px;
  background: #fff;
  padding: 8px 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 14px;
  min-height: 38px;
  align-items: center;
}

.plan-radio-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #405264;
  font-size: 13px;
  font-weight: 600;
}

.editor-actions {
  border-top: 1px solid #ecf1f4;
  padding: 10px 12px;
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  position: sticky;
  bottom: 0;
  background: #fff;
  z-index: 2;
}

.footer-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.mini-card {
  background: #fff;
  border: 1px solid #e5eaef;
  border-radius: 14px;
  padding: 14px;
}

.mini-card h4 {
  margin: 0;
  font-size: 16px;
}

.mini-card p {
  margin: 6px 0 0;
  color: #667787;
  font-size: 13px;
}

.placeholder {
  min-height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.placeholder h3 {
  margin: 0;
  font-size: 24px;
}

.placeholder p {
  margin: 8px 0 0;
  color: #637382;
}

@media (max-width: 1200px) {
  .stat-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .chart-grid {
    grid-template-columns: 1fr;
  }

  .footer-cards {
    grid-template-columns: 1fr;
  }

  .abonnement-kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .abonnement-footer-cards {
    grid-template-columns: 1fr;
  }

  .plans-kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .plans-grid {
    grid-template-columns: 1fr;
  }

  .plan-details-grid {
    grid-template-columns: 1fr;
  }

  .editor-grid {
    grid-template-columns: 1fr;
  }

  .editor-modal {
    width: 100%;
    height: 88vh;
    max-height: 88vh;
  }
}

@media (max-width: 900px) {
  .sa-layout {
    grid-template-columns: 1fr;
  }

  .sa-sidebar {
    position: sticky;
    top: 0;
    z-index: 20;
  }

  .title {
    font-size: 30px;
  }

  .sa-topbar {
    min-height: auto;
  }

  .top-actions {
    flex-wrap: wrap;
    justify-content: flex-start;
  }

  .search {
    width: 100%;
  }
}
</style>
