<template>
  <!-- Conteneur principal de la page d'inscription -->
  <div class="auth-container">
    <!-- Carte d'authentification -->
    <div class="auth-card">
      <!-- Titre de la page -->
      <h1 class="auth-title">Créer un compte</h1>
      
      <!-- Sous-titre -->
      <p class="auth-subtitle">Inscrivez-vous gratuitement</p>
      
      <!-- Message de succès (affiché si successMessage existe) -->
      <div v-if="successMessage" class="message success-message">
        {{ successMessage }}
      </div>
      
      <!-- Message d'erreur (affiché si errorMessage existe) -->
      <div v-if="errorMessage" class="message error-message">
        {{ errorMessage }}
      </div>
      
      <!-- Formulaire d'inscription -->
      <form @submit.prevent="handleRegister" class="auth-form">
        <!-- Champ Nom de l'entreprise -->
        <div class="form-group">
          <input 
            type="text" 
            v-model="companyName" 
            placeholder="Nom de l'entreprise" 
            class="form-input"
            required
          />
        </div>
        
        <!-- Champ Email -->
        <div class="form-group">
          <input 
            type="email" 
            v-model="email" 
            placeholder="Email" 
            class="form-input"
            required
          />
        </div>
        
        <!-- Champ Mot de passe -->
        <div class="form-group">
          <input 
            type="password" 
            v-model="password" 
            placeholder="Mot de passe" 
            class="form-input"
            required
          />
        </div>
        
        <!-- Champ Confirmation du mot de passe -->
        <div class="form-group">
          <input 
            type="password" 
            v-model="confirmPassword" 
            placeholder="Confirmer mot de passe" 
            class="form-input"
            required
          />
        </div>
        
        <!-- Bouton de soumission -->
        <button type="submit" class="btn-submit">
          S'inscrire
        </button>
      </form>
      
      <!-- Lien vers la page de connexion -->
      <div class="auth-footer">
        <p>Vous avez déjà un compte ?</p>
        <router-link to="/connexion" class="auth-link">
          Connexion
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Register',
  data() {
    return {
      // Données du formulaire
      companyName: '',
      email: '',
      password: '',
      confirmPassword: '',
      // Messages d'état
      successMessage: '',
      errorMessage: ''
    }
  },
  methods: {
    // Méthode appelée lors de la soumission du formulaire
    handleRegister() {
      // Réinitialisation des messages
      this.successMessage = ''
      this.errorMessage = ''
      
      // Validation: tous les champs doivent être remplis
      if (!this.companyName || !this.email || !this.password || !this.confirmPassword) {
        this.errorMessage = 'Veuillez remplir tous les champs'
        return
      }
      
      // Validation de l'email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.email)) {
        this.errorMessage = 'Veuillez entrer une adresse email valide'
        return
      }
      
      // Validation: le mot de passe doit contenir au moins 6 caractères
      if (this.password.length < 6) {
        this.errorMessage = 'Le mot de passe doit contenir au moins 6 caractères'
        return
      }
      
      // Validation: les mots de passe doivent correspondre
      if (this.password !== this.confirmPassword) {
        this.errorMessage = 'Les mots de passe ne correspondent pas'
        return
      }
      
      // Simulation d'inscription (à remplacer par un appel API)
      setTimeout(() => {
        // Succès
        this.successMessage = 'Inscription réussie ! Vous pouvez maintenant vous connecter.'
        
        // Réinitialisation du formulaire
        this.companyName = ''
        this.email = ''
        this.password = ''
        this.confirmPassword = ''
        
        // Redirection vers la page de connexion après 2 secondes
        setTimeout(() => {
          this.$router.push('/connexion')
        }, 2000)
      }, 500)
    }
  }
}
</script>

<style scoped>
/* Styles spécifiques au composant Register */
/* Voir le fichier style.css pour les styles communs */
</style>
