<template>
  <div class="auth-container">
    <div class="auth-card">
      <!-- Header -->
      <div class="auth-header">
        <img :src="logoUrl" alt="NovaHire Logo" class="logo">
        <p class="auth-motto">Plateforme de Gestion des Offres d'Emploi</p>
      </div>

      <!-- Back to Login -->
      <button @click="$router.push('/connexion')" class="btn-back">
        <i class="fa fa-arrow-left"></i> Retour à la connexion
      </button>

      <!-- Content -->
      <div class="content-section">
        <h2 class="main-title">
          <i class="fa fa-user-plus"></i> Rejoignez NovaHire
        </h2>
        <p class="subtitle">Choisissez votre type de compte</p>

        <!-- Role Cards -->
        <div class="role-cards-container">
          <!-- Candidate Card -->
          <router-link to="/inscription/candidat" class="role-card candidate-card">
            <div class="card-icon">
              <i class="fa fa-user-circle"></i>
            </div>
            <h3 class="card-title">Pour les Candidats</h3>
            <p class="card-description">
              Créez votre profil et explorez les offres d'emploi
            </p>
            <ul class="card-features">
              <li><i class="fa fa-check"></i> Rechercher des offres</li>
              <li><i class="fa fa-check"></i> Postuler en 1 clic</li>
              <li><i class="fa fa-check"></i> Gérer vos candidatures</li>
            </ul>
            <span class="cta-text">S'inscrire comme Candidat <i class="fa fa-arrow-right"></i></span>
          </router-link>

          <!-- Company Card -->
          <router-link to="/inscription/entreprise" class="role-card company-card">
            <div class="card-icon">
              <i class="fa fa-building"></i>
            </div>
            <h3 class="card-title">Pour les Entreprises</h3>
            <p class="card-description">
              Publiez vos offres et gérez vos recrutements
            </p>
            <ul class="card-features">
              <li><i class="fa fa-check"></i> Publier des offres</li>
              <li><i class="fa fa-check"></i> Gérer l'équipe RH</li>
              <li><i class="fa fa-check"></i> Analyser les candidatures</li>
            </ul>
            <span class="cta-text">S'inscrire comme Entreprise <i class="fa fa-arrow-right"></i></span>
          </router-link>
        </div>

        <!-- Or Divider -->
        <div class="or-divider">
          <span>ou</span>
        </div>

        <!-- Login Link -->
        <div class="login-section">
          <p>Vous possédez déjà un compte?</p>
          <router-link to="/connexion" class="btn-login">
            <i class="fa fa-sign-in"></i> Se connecter
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import logoUrl from '@/assets/Logo_NovaHire.jpeg'

export default {
  name: 'Register',
  data() {
    return {
      logoUrl
    }
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #F7C902 0%, #0D1821 100%);
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-attachment: fixed;
}

.auth-card {
  background: #FFFFFF;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(13, 24, 33, 0.3);
  padding: 50px;
  max-width: 650px;
  width: 100%;
  animation: slideUp 0.5s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.auth-header {
  text-align: center;
  margin-bottom: 30px;
}

.logo {
  height: 140px;
  margin-bottom: 18px;
  object-fit: contain;
  filter: drop-shadow(0 4px 8px rgba(247, 201, 2, 0.2));
}

.auth-motto {
  color: #666;
  margin: 8px 0 0 0;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn-back {
  background: none;
  border: none;
  color: #F7C902;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: color 0.3s;
}

.btn-back:hover {
  color: #0D1821;
}

.content-section {
  animation: fadeIn 0.5s ease-out 0.2s both;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.main-title {
  color: #0D1821;
  margin: 0 0 8px 0;
  font-size: 26px;
  font-weight: 700;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.subtitle {
  color: #666;
  margin: 0 0 35px 0;
  text-align: center;
  font-size: 14px;
}

.role-cards-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
  margin-bottom: 30px;
}

.role-card {
  display: block;
  padding: 30px;
  border: 2px solid #E0E0E0;
  border-radius: 12px;
  text-align: center;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s ease;
  background: #F9F9F9;
  position: relative;
  overflow: hidden;
}

.role-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.candidate-card::before {
  background: linear-gradient(90deg, #F7C902, #D4A50E);
}

.company-card::before {
  background: linear-gradient(90deg, #0D1821, #2C3E50);
}

.role-card:hover {
  border-color: transparent;
  transform: translateY(-8px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.role-card:hover::before {
  opacity: 1;
}

.candidate-card:hover {
  background: linear-gradient(135deg, rgba(247, 201, 2, 0.05) 0%, rgba(247, 201, 2, 0.02) 100%);
}

.company-card:hover {
  background: linear-gradient(135deg, rgba(13, 24, 33, 0.05) 0%, rgba(13, 24, 33, 0.02) 100%);
}

.card-icon {
  font-size: 48px;
  margin-bottom: 15px;
  display: flex;
  justify-content: center;
}

.candidate-card .card-icon {
  color: #F7C902;
}

.company-card .card-icon {
  color: #0D1821;
}

.card-title {
  color: #0D1821;
  margin: 0 0 10px 0;
  font-size: 18px;
  font-weight: 700;
}

.card-description {
  color: #666;
  margin: 0 0 20px 0;
  font-size: 13px;
  line-height: 1.5;
}

.card-features {
  list-style: none;
  margin: 0 0 20px 0;
  padding: 0;
  text-align: left;
}

.card-features li {
  color: #666;
  font-size: 12px;
  padding: 6px 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.candidate-card .card-features i {
  color: #F7C902;
}

.company-card .card-features i {
  color: #0D1821;
}

.cta-text {
  display: inline-block;
  padding: 10px 16px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.3s;
  text-decoration: none;
}

.candidate-card:hover .cta-text {
  background: rgba(247, 201, 2, 0.15);
  color: #F7C902;
}

.company-card:hover .cta-text {
  background: rgba(13, 24, 33, 0.15);
  color: #0D1821;
}

.or-divider {
  position: relative;
  margin: 30px 0;
  text-align: center;
}

.or-divider::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 0;
  right: 0;
  height: 1px;
  background: #E0E0E0;
}

.or-divider span {
  background: #FFFFFF;
  color: #999;
  padding: 0 12px;
  font-size: 13px;
  font-weight: 500;
  position: relative;
}

.login-section {
  text-align: center;
}

.login-section p {
  color: #666;
  margin: 0 0 12px 0;
  font-size: 13px;
}

.btn-login {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 24px;
  background: linear-gradient(135deg, #F7C902 0%, #D4A50E 100%);
  color: #0D1821;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.3s;
  border: none;
  cursor: pointer;
}

.btn-login:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(247, 201, 2, 0.4);
}

@media (max-width: 768px) {
  .auth-card {
    padding: 30px;
  }

  .role-cards-container {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .main-title {
    font-size: 22px;
  }

}

@media (max-width: 600px) {
  .auth-card {
    padding: 20px;
  }

  .auth-header {
    margin-bottom: 20px;
  }

  .logo {
    height: 90px;
  }

  .main-title {
    font-size: 18px;
  }

  .role-card {
    padding: 20px;
  }

  .card-icon {
    font-size: 36px;
  }

  .card-title {
    font-size: 16px;
  }
}
</style>