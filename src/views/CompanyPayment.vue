<template>
  <div class="payment-container">
    <div class="payment-card">
      <img :src="logoUrl" alt="NovaHire Logo" class="logo" />

      <h1>Paiement de l'abonnement</h1>
      <p class="subtitle">Finalisez l'activation de votre compte entreprise</p>

      <div class="summary-box">
        <p><strong>Entreprise:</strong> {{ companyName }}</p>
        <p><strong>Plan:</strong> {{ planName }}</p>
        <p><strong>Montant:</strong> {{ amountText }}</p>
      </div>

      <button class="btn-pay" @click="confirmPayment" :disabled="isLoading">
        <span v-if="!isLoading">Payer maintenant</span>
        <span v-else><i class="fa fa-spinner fa-spin"></i> Traitement...</span>
      </button>

      <button class="btn-secondary" @click="$router.push('/connexion')">
        Payer plus tard
      </button>

      <p v-if="successMessage" class="success-message">{{ successMessage }}</p>
    </div>
  </div>
</template>

<script>
import logoUrl from '@/assets/Logo_NovaHire.png'

export default {
  name: 'CompanyPayment',
  data() {
    return {
      logoUrl,
      isLoading: false,
      successMessage: ''
    }
  },
  computed: {
    companyName() {
      return this.$route.query.company || 'Entreprise'
    },
    planName() {
      return this.$route.query.plan || 'Plan payant'
    },
    amountText() {
      const amount = this.$route.query.amount
      return amount ? `${amount}€/mois` : 'Selon le plan sélectionné'
    }
  },
  methods: {
    async confirmPayment() {
      this.isLoading = true
      this.successMessage = ''

      await new Promise(resolve => setTimeout(resolve, 1200))

      this.successMessage = 'Paiement validé. Redirection vers votre espace admin...'
      this.isLoading = false

      setTimeout(() => {
        localStorage.setItem('userRole', 'company')
        localStorage.setItem('authToken', 'demo-session-token')
        this.$router.push('/dashboard')
      }, 1200)
    }
  }
}
</script>

<style scoped>
.payment-container {
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #F7C902 0%, #0D1821 100%);
  padding: 20px;
}

.payment-card {
  width: 100%;
  max-width: 520px;
  background: #FFFFFF;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 20px 60px rgba(13, 24, 33, 0.3);
  text-align: center;
}

.logo {
  height: 120px;
  margin-bottom: 16px;
  object-fit: contain;
  filter: drop-shadow(0 4px 8px rgba(247, 201, 2, 0.2));
}

h1 {
  color: #0D1821;
  margin: 0 0 8px 0;
  font-size: 26px;
}

.subtitle {
  color: #666;
  margin: 0 0 20px 0;
}

.summary-box {
  text-align: left;
  border: 2px solid #E0E0E0;
  border-radius: 10px;
  padding: 14px;
  margin-bottom: 18px;
  background: #F9F9F9;
}

.summary-box p {
  margin: 6px 0;
  color: #0D1821;
}

.btn-pay {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: linear-gradient(135deg, #F7C902 0%, #D4A50E 100%);
  color: #0D1821;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
}

.btn-pay:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-secondary {
  width: 100%;
  margin-top: 10px;
  padding: 11px;
  border: 2px solid #E0E0E0;
  border-radius: 8px;
  background: #FFFFFF;
  color: #0D1821;
  font-weight: 600;
  cursor: pointer;
}

.success-message {
  margin-top: 12px;
  color: #155724;
  font-weight: 600;
}
</style>
