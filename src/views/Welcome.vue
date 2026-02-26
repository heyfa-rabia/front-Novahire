<template>
  <div class="welcome-page">
    <div class="ambient ambient-top"></div>
    <div class="ambient ambient-bottom"></div>

    <header class="topbar container">
      <img :src="logoUrl" alt="NovaHire" class="brand-logo" />

      <nav class="top-nav" aria-label="Main">
        <a href="#solutions">Solutions</a>
        <a href="#performance">Performance</a>
        <a href="#contact">Contact</a>
      </nav>

      <div class="top-actions">
        <router-link to="/connexion" class="btn btn-ghost">Se connecter</router-link>
        <router-link to="/inscription" class="btn btn-accent">Créer un compte</router-link>
      </div>
    </header>

    <main>
      <section class="hero container">
        <div class="hero-copy">
          <p class="eyebrow">Plateforme NovaHire</p>
          <h1>Votre transformation RH, en un seul espace intelligent</h1>
          <p>
            Centralisez vos offres, automatisez le tri des candidatures et donnez à vos équipes
            un pilotage clair, rapide et orienté résultat.
          </p>

          <div class="hero-cta">
            <router-link to="/connexion" class="btn btn-accent">Commencer</router-link>
            <router-link to="/inscription" class="btn btn-outline">Demander une démo</router-link>
          </div>
        </div>

        <div class="hero-panel">
          <div class="panel-head">
            <span>Performance du recrutement</span>
            <strong>+38%</strong>
          </div>

          <div class="kpi-grid">
            <article>
              <div class="kpi-head">
                <span class="kpi-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 7.5C4 6.11929 5.11929 5 6.5 5H17.5C18.8807 5 20 6.11929 20 7.5V16.5C20 17.8807 18.8807 19 17.5 19H6.5C5.11929 19 4 17.8807 4 16.5V7.5Z" stroke="currentColor" stroke-width="1.7"/>
                    <path d="M7.5 9.5H16.5M7.5 13H12.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
                  </svg>
                </span>
              </div>
              <h3>1200 +</h3>
              <p>Candidatures traitées</p>
            </article>
            <article>
              <div class="kpi-head">
                <span class="kpi-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.7"/>
                    <path d="M12 8V12L15 14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </span>
              </div>
              <h3>72h</h3>
              <p>Temps moyen de présélection</p>
            </article>
            <article>
              <div class="kpi-head">
                <span class="kpi-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 13L9.2 17L19 7.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.3" opacity="0.5"/>
                  </svg>
                </span>
              </div>
              <h3>96%</h3>
              <p>Taux de satisfaction recruteur</p>
            </article>
            <article>
              <div class="kpi-head">
                <span class="kpi-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 4L5 7.5V12.8C5 16.2 7.3 19.3 10.5 20.3L12 20.8L13.5 20.3C16.7 19.3 19 16.2 19 12.8V7.5L12 4Z" stroke="currentColor" stroke-width="1.7"/>
                    <path d="M9.5 12.3L11.2 14L14.8 10.4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                </span>
              </div>
              <h3>24/7</h3>
              <p>Accès cloud sécurisé</p>
            </article>
          </div>
        </div>
      </section>

      <section id="solutions" class="solutions container">
        <div class="section-title">
          <p class="eyebrow">Découvrez nos capacités</p>
          <h2>Des solutions conçues pour accélérer vos recrutements</h2>
        </div>

        <div class="solution-grid">
          <article v-for="item in capabilities" :key="item.title" class="solution-card">
            <p class="mini-tag">{{ item.tag }}</p>
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
          </article>
        </div>
      </section>

      <section id="performance" class="focus container">
        <div class="focus-intro">
          <p class="eyebrow">Une expertise centrée sur votre performance</p>
          <h2>Une expérience de recrutement fluide, collaborative et pilotée par la donnée</h2>
        </div>

        <div class="focus-grid">
          <article v-for="item in highlights" :key="item.title" class="focus-card">
            <h3>{{ item.title }}</h3>
            <p>{{ item.text }}</p>
            <a href="#contact">En savoir plus</a>
          </article>
        </div>
      </section>

      <section id="contact" class="contact-strip container">
        <h2>Parlez à un expert NovaHire</h2>
        <p>
          Nous analysons vos besoins et vous proposons un parcours de recrutement personnalisé,
          sécurisé et prêt à évoluer avec votre organisation.
        </p>

        <form class="contact-form" @submit.prevent="submitCallbackRequest">
          <div class="contact-form-grid">
            <div class="contact-field">
              <label for="fullName">Nom complet</label>
              <input id="fullName" v-model.trim="callbackForm.fullName" type="text" placeholder="Ex: Ali Chniter" required />
            </div>

            <div class="contact-field">
              <label for="company">Entreprise</label>
              <input id="company" v-model.trim="callbackForm.company" type="text" placeholder="Ex: NovaHire" required />
            </div>

            <div class="contact-field">
              <label for="phone">Téléphone</label>
              <input id="phone" v-model.trim="callbackForm.phone" type="tel" placeholder="Ex: +216 12 345 678" required />
            </div>

            <div class="contact-field">
              <label for="email">Adresse e-mail</label>
              <input id="email" v-model.trim="callbackForm.email" type="email" placeholder="Ex: vous@entreprise.com" required />
            </div>
          </div>

          <div class="contact-field contact-field-message">
            <label for="message">Votre besoin (optionnel)</label>
            <textarea
              id="message"
              v-model.trim="callbackForm.message"
              rows="3"
              placeholder="Décrivez brièvement votre besoin de recrutement"
            ></textarea>
          </div>

          <button type="submit" class="btn btn-accent">Être rappelé(e) par un expert</button>
        </form>

        <p v-if="callbackRequested" class="callback-success">
          Merci ! Votre demande a bien été envoyée. Un expert vous contactera rapidement.
        </p>
      </section>
    </main>

    <footer class="neo-footer container">
      

      <section class="footer-grid">
        <article class="footer-col">
          <h3>Neoledge</h3>
          <p>
            NeoLedge, éditeur international de solutions ECM/DMS, accélère votre transformation
            digitale grâce à des outils innovants adaptés aux besoins de chaque secteur.
          </p>
        </article>

        <article class="footer-col footer-links">
          <h3>En savoir plus</h3>
          <ul class="footer-link-list">
            <li>
              <a href="https://www.neoledge.com/en/" target="_blank" rel="noopener noreferrer">
                <span class="link-arrow">→</span> Découvrir ECM Elise
              </a>
            </li>
            <li>
              <a href="https://www.neoledge.com/en/our-expertise/" target="_blank" rel="noopener noreferrer">
                <span class="link-arrow">→</span> Notre expertise
              </a>
            </li>
            <li>
              <a href="https://www.neoledge.com/en/our-resources/" target="_blank" rel="noopener noreferrer">
                <span class="link-arrow">→</span> Ressources
              </a>
            </li>
            <li>
              <a href="https://www.neoledge.com/en/latest-news/" target="_blank" rel="noopener noreferrer">
                <span class="link-arrow">→</span> Dernières actualités
              </a>
            </li>
            <li>
              <a href="https://www.neoledge.com/en/our-blog/" target="_blank" rel="noopener noreferrer">
                <span class="link-arrow">→</span> Blog
              </a>
            </li>
            <li>
              <a href="https://www.neoledge.com/en/events-neoledge/" target="_blank" rel="noopener noreferrer">
                <span class="link-arrow">→</span> Événements
              </a>
            </li>
            <li>
              <a href="https://www.neoledge.com/en/working-at-neoledge/" target="_blank" rel="noopener noreferrer">
                <span class="link-arrow">→</span> Carrières
              </a>
            </li>
          </ul>
        </article>

        <article class="footer-col footer-addresses">
          <h3>Détails des adresses</h3>
          <div class="address-row">
            <div>
              <h4><span class="link-arrow">→</span> EUROPE</h4>
              <p><strong>Lille</strong><br />49 Bd de Strasbourg<br />59042 Lille Cedex</p>
              <p><strong>Paris</strong><br />25 Rue de Liège<br />75008 Paris</p>
            </div>
            <div>
              <h4><span class="link-arrow">→</span> MEA</h4>
              <p><strong>Tunis</strong><br />Immeuble ATRIUM,<br />Rue des Iles Rhodes<br />Les Berges du Lac II<br />1053, Tunis</p>
            </div>
          </div>
        </article>

        <article class="footer-col footer-social">
          <h3>Suivez-nous</h3>
          <div class="social-list">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.url"
              :aria-label="social.name"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ social.short }}
            </a>
          </div>
        </article>
      </section>

      <div class="footer-legal">
        <a href="https://www.neoledge.com/en/privacy-policy/" target="_blank" rel="noopener noreferrer">Politique de confidentialité</a>
        <span>|</span>
        <a href="https://www.neoledge.com/en/legal-notice/" target="_blank" rel="noopener noreferrer">Mentions légales</a>
        <span>|</span>
        <a href="https://www.neoledge.com/en/terms-and-conditions/" target="_blank" rel="noopener noreferrer">Conditions générales</a>
      </div>
    </footer>
  </div>
</template>

<script>
import logoUrl from '@/assets/Logo_NovaHire.png'

export default {
  name: 'Welcome',
  data() {
    return {
      logoUrl,
      capabilities: [
        {
          tag: 'Workflow intelligent',
          title: 'Pilotage intelligent des candidatures',
          text: 'Filtrez, classez et priorisez automatiquement les profils selon vos critères métier.'
        },
        {
          tag: 'Collaboration',
          title: 'Validation fluide entre RH et managers',
          text: 'Partagez les profils, centralisez les retours et réduisez les cycles de décision.'
        },
        {
          tag: 'Analytique',
          title: 'Tableaux de bord temps réel',
          text: 'Suivez vos KPI de recrutement pour détecter rapidement les leviers de performance.'
        }
      ],
      highlights: [
        {
          title: 'IA pour présélection et matching',
          text: 'Gagnez du temps en identifiant immédiatement les profils les plus pertinents.'
        },
        {
          title: 'Cloud sécurisé et gouvernance des données',
          text: 'Protégez vos informations sensibles avec une architecture fiable et évolutive.'
        }
      ],
      socials: [
        { name: 'X', short: 'X', url: 'https://x.com/neoledgegroup' },
        { name: 'LinkedIn', short: 'in', url: 'https://www.linkedin.com/company/neoledge/' },
        { name: 'Facebook', short: 'f', url: 'https://www.facebook.com/neoledgegroup' },
        { name: 'YouTube', short: '▶', url: 'https://www.youtube.com/@neoledge' }
      ],
      callbackForm: {
        fullName: '',
        company: '',
        phone: '',
        email: '',
        message: ''
      },
      callbackRequested: false
    }
  },
  methods: {
    submitCallbackRequest() {
      this.callbackRequested = true
      this.callbackForm = {
        fullName: '',
        company: '',
        phone: '',
        email: '',
        message: ''
      }
    }
  }
}
</script>

<style scoped>
.welcome-page {
  position: relative;
  min-height: 100vh;
  background:
    radial-gradient(circle at 8% 8%, rgba(247, 201, 2, 0.14), transparent 35%),
    radial-gradient(circle at 92% 15%, rgba(255, 255, 255, 0.08), transparent 28%),
    linear-gradient(160deg, #031326 0%, #06284b 48%, #042447 100%);
  color: #fff;
  overflow: hidden;
  padding: 24px 18px 30px;
}

.container {
  width: min(1200px, 100%);
  margin: 0 auto;
}

.ambient {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  filter: blur(2px);
}

.ambient-top {
  width: 380px;
  height: 380px;
  top: -140px;
  right: -120px;
  background: rgba(247, 201, 2, 0.2);
}

.ambient-bottom {
  width: 300px;
  height: 300px;
  left: -110px;
  bottom: 26%;
  background: rgba(255, 255, 255, 0.08);
}

.topbar {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: rgba(4, 22, 39, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 14px;
  padding: 10px 14px;
  backdrop-filter: blur(8px);
}

.brand-logo {
  height: 46px;
  object-fit: contain;
}

.top-nav {
  display: flex;
  gap: 24px;
}

.top-nav a {
  color: rgba(255, 255, 255, 0.88);
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
}

.top-nav a:hover,
.focus-card a:hover,
.footer-links a:hover,
.footer-legal a:hover {
  color: #f7c902;
}

.top-actions {
  display: flex;
  gap: 10px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  padding: 11px 18px;
  text-decoration: none;
  font-weight: 700;
  transition: all 0.22s ease;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-accent {
  background: #f7c902;
  color: #071526;
}

.btn-accent:hover {
  background: #ffdf5d;
}

.btn-ghost {
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.05);
}

.btn-outline {
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.34);
  background: rgba(255, 255, 255, 0.03);
}

.hero {
  position: relative;
  z-index: 1;
  margin-top: 34px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 20px;
  align-items: stretch;
}

.hero-copy,
.hero-panel {
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 18px;
  background: rgba(3, 24, 44, 0.62);
  backdrop-filter: blur(8px);
  padding: 34px 30px;
}

.eyebrow {
  color: #f4d86f;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  font-size: 12px;
  font-weight: 700;
  margin: 0 0 14px;
}

.hero-copy h1 {
  margin: 0;
  font-size: clamp(31px, 4.6vw, 58px);
  line-height: 1.08;
  max-width: 14ch;
}

.hero-copy p {
  margin: 18px 0 0;
  color: rgba(255, 255, 255, 0.87);
  line-height: 1.7;
  max-width: 58ch;
}

.hero-cta {
  margin-top: 24px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.panel-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}

.panel-head span {
  color: rgba(255, 255, 255, 0.82);
}

.panel-head strong {
  font-size: 40px;
  color: #f7c902;
  line-height: 1;
}

.kpi-grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.kpi-grid article {
  position: relative;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  padding: 18px 20px 16px;
}

.kpi-head {
  position: absolute;
  top: 20px;
  right: 20px;
}

.kpi-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #f7c902;
  background: rgba(247, 201, 2, 0.1);
  border: 1px solid rgba(247, 201, 2, 0.5);
}

.kpi-icon svg {
  width: 20px;
  height: 20px;
}

.kpi-grid h3 {
  margin: 52px 0 0;
  font-size: clamp(44px, 3.6vw, 52px);
  line-height: 1;
  color: #f7c902;
}

.kpi-grid p {
  margin: 10px 0 0;
  color: rgba(255, 255, 255, 0.85);
  line-height: 1.35;
  font-size: 14px;
  font-weight: 600;
}

.solutions,
.focus,
.contact-strip {
  position: relative;
  z-index: 1;
  margin-top: 40px;
}

.section-title h2,
.focus-intro h2,
.contact-strip h2 {
  margin: 0;
  font-size: clamp(28px, 3.8vw, 44px);
  line-height: 1.14;
  max-width: 22ch;
}

.newsletter-block h2 {
  margin: 0;
  font-size: clamp(22px, 2.4vw, 30px);
  line-height: 1.2;
}

.solution-grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 15px;
}

.solution-card,
.focus-card {
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 16px;
  padding: 22px;
  background: rgba(4, 24, 44, 0.62);
}

.mini-tag {
  margin: 0;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.7px;
  color: #f4d86f;
  font-weight: 700;
}

.solution-card h3,
.focus-card h3,
.footer-col h3 {
  margin: 10px 0 0;
  font-size: 22px;
}

.solution-card p,
.focus-card p,
.contact-strip p,
.footer-col p,
.newsletter-consent span {
  margin: 10px 0 0;
  color: rgba(255, 255, 255, 0.84);
  line-height: 1.65;
}

.focus-grid {
  margin-top: 22px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.focus-card a {
  display: inline-block;
  margin-top: 16px;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-weight: 700;
}

.contact-strip {
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 18px;
  background: linear-gradient(110deg, rgba(3, 22, 38, 0.88), rgba(7, 39, 68, 0.9));
  padding: 30px;
}

.contact-strip p {
  max-width: 75ch;
}

.contact-strip .btn {
  margin-top: 18px;
}

.contact-form {
  margin-top: 22px;
}

.contact-form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.contact-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.contact-field label {
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
}

.contact-field input,
.contact-field textarea {
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  padding: 10px 12px;
  font-size: 14px;
  font-family: inherit;
}

.contact-field input::placeholder,
.contact-field textarea::placeholder {
  color: rgba(255, 255, 255, 0.62);
}

.contact-field input:focus,
.contact-field textarea:focus {
  outline: none;
  border-color: #f7c902;
  background: rgba(255, 255, 255, 0.12);
}

.contact-field-message {
  margin-top: 12px;
}

.contact-field textarea {
  resize: vertical;
  min-height: 84px;
}

.callback-success {
  margin-top: 14px;
  color: #d8f7d9;
  font-size: 14px;
  font-weight: 600;
}

.neo-footer {
  position: relative;
  z-index: 1;
  margin-top: 54px;
  background: #032750;
  border: none;
  border-radius: 12px;
  padding: 32px 30px 16px;
  font-size: 14px;
}

.newsletter-block {
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
  padding-bottom: 24px;
}

.newsletter-form {
  width: min(520px, 100%);
  margin: 16px auto 0;
  display: grid;
  gap: 8px;
}

.newsletter-form label {
  font-weight: 600;
  font-size: 12px;
}

.newsletter-form input[type='email'] {
  border: none;
  border-radius: 10px;
  padding: 10px 12px;
}

.newsletter-consent {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.newsletter-consent input {
  accent-color: #f7c902;
}

.newsletter-form button {
  justify-self: center;
  border: none;
  border-radius: 10px;
  background: #f7c902;
  color: #071526;
  font-weight: 700;
  padding: 8px 16px;
  font-size: 13px;
  cursor: pointer;
}

.footer-grid {
  padding-top: 26px;
  display: grid;
  grid-template-columns: 1.1fr 1fr 1.35fr 0.9fr;
  gap: 28px;
}

.footer-links,
.footer-addresses,
.footer-social {
  border-left: 1px solid rgba(255, 255, 255, 0.2);
  padding-left: 36px;
}

.footer-col h3 {
  font-size: 23px;
  margin: 0 0 26px;
  line-height: 1;
  letter-spacing: -0.3px;
}

.footer-col p {
  color: rgba(255, 255, 255, 0.95);
  line-height: 1.5;
  margin: 0;
}

.footer-link-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.footer-link-list li + li {
  margin-top: 10px;
}

.footer-links a {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: rgba(255, 255, 255, 0.95);
  text-decoration: none;
  margin-bottom: 0;
  font-size: 15px;
}

.link-arrow {
  color: #f7c902;
  font-weight: 700;
  font-size: 22px;
  line-height: 1;
}

.address-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 34px;
}

.address-row h4 {
  margin: 0 0 10px;
  color: #ffffff;
  text-transform: uppercase;
  font-size: 15px;
  letter-spacing: 0.7px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.address-row p + p {
  margin-top: 16px;
}

.address-row strong {
  color: #fff;
  font-size: 16px;
}

.social-list {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.social-list a {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: #ffffff;
  color: #032750;
  text-decoration: none;
  font-weight: 800;
  font-size: 24px;
}

.social-list a:hover {
  transform: translateY(-2px);
  background: #f7c902;
  color: #032750;
}

.footer-legal {
  margin-top: 22px;
  border-radius: 10px;
  background: rgba(5, 20, 35, 0.9);
  padding: 13px;
  text-align: center;
}

.footer-legal a {
  color: rgba(255, 255, 255, 0.88);
  text-decoration: none;
}

.footer-legal span {
  margin: 0 8px;
}

@media (max-width: 1080px) {
  .hero,
  .solution-grid,
  .focus-grid,
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }

  .footer-social {
    border-left: none;
    padding-left: 0;
  }
}

@media (max-width: 760px) {
  .topbar {
    flex-wrap: wrap;
    justify-content: center;
  }

  .top-nav {
    order: 3;
  }

  .hero,
  .solution-grid,
  .focus-grid,
  .footer-grid,
  .address-row {
    grid-template-columns: 1fr;
  }

  .contact-form-grid {
    grid-template-columns: 1fr;
  }

  .hero-copy,
  .hero-panel,
  .contact-strip,
  .neo-footer {
    padding: 22px 16px;
  }

  .footer-links,
  .footer-addresses,
  .footer-social {
    border-left: none;
    padding-left: 0;
    border-top: 1px solid rgba(255, 255, 255, 0.14);
    padding-top: 16px;
  }

  .footer-col h3 {
    font-size: 30px;
    margin-bottom: 18px;
  }

  .footer-links a {
    font-size: 16px;
  }

  .newsletter-consent {
    align-items: flex-start;
    justify-content: flex-start;
    text-align: left;
  }

  .footer-legal {
    display: grid;
    gap: 4px;
  }

  .footer-legal span {
    display: none;
  }
}
</style>
