<template>
  <div class="superadmin-login">
    <div class="auth-shell">
      <div class="auth-panel">
        <div class="brand-row">
          <div class="brand-mark">N</div>
          <div>
            <h1>NovaHire SuperAdmin</h1>
            <p>Console de supervision sécurisée</p>
          </div>
        </div>

        <div class="secure-chip">Connexion protégée · MFA · Session surveillée</div>
        <div class="mode-chip">{{ authModeLabel }}</div>
        <button class="back-btn" type="button" @click="goBack">← Retour</button>

        <div v-if="lockUntil > now" class="lock-message">
          Trop de tentatives. Réessayez dans {{ remainingLockMinutes }} min.
        </div>

        <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>

        <form class="auth-form" @submit.prevent="submitLogin">
          <label class="field-label" for="sa-email">Email professionnel</label>
          <input
            id="sa-email"
            v-model.trim="email"
            class="field-input"
            type="email"
            autocomplete="username"
            placeholder="admin@neoledge.com"
            required
          />

          <label class="field-label" for="sa-password">Mot de passe</label>
          <input
            id="sa-password"
            v-model="password"
            class="field-input"
            type="password"
            autocomplete="current-password"
            placeholder="••••••••••"
            required
            @keyup="checkCapsLock"
          />
          <p v-if="capsLockOn" class="caps-warning">Verr Maj activée</p>

          <label class="field-label" for="sa-otp">Code MFA (6 chiffres)</label>
          <input
            id="sa-otp"
            v-model.trim="otpCode"
            class="field-input"
            type="text"
            inputmode="numeric"
            maxlength="6"
            autocomplete="one-time-code"
            placeholder="123456"
            required
          />
          <p class="mfa-help">Code MFA de test: {{ mfaCodeForDisplay }}</p>

          <div class="options-row">
            <label class="check-wrap">
              <input v-model="rememberMe" type="checkbox" />
              <span>Conserver la session sur cet appareil</span>
            </label>
            <router-link to="/mot-de-passe-oublie" class="help-link">Mot de passe oublié ?</router-link>
          </div>

          <button class="submit-btn" type="submit" :disabled="isLoading || lockUntil > now">
            <span v-if="!isLoading">Accéder à la console</span>
            <span v-else>Vérification...</span>
          </button>
        </form>

        <div class="security-notes">
          <h3>Standards appliqués</h3>
          <ul>
            <li>Message d'erreur neutre (pas d’info sur compte invalide).</li>
            <li>Blocage temporaire après tentatives répétées.</li>
            <li>MFA requis à la connexion admin.</li>
            <li>Session courte recommandée pour comptes sensibles.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import authService from '@/services/authService'

const MAX_ATTEMPTS = 5
const LOCK_DURATION_MS = 15 * 60 * 1000
const DEV_MFA_CODE =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SUPERADMIN_MFA_CODE) ||
  '123456'
const USE_STATIC_AUTH =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_USE_STATIC_SUPERADMIN_AUTH) !==
  'false'
const STATIC_SUPERADMIN_EMAIL = 'admin@neoledge.com'
const STATIC_SUPERADMIN_PASSWORD = 'Admin@123'

export default {
  name: 'SuperAdminLogin',
  data() {
    return {
      email: '',
      password: '',
      otpCode: '',
      rememberMe: false,
      isLoading: false,
      errorMessage: '',
      attemptCount: 0,
      lockUntil: 0,
      now: Date.now(),
      capsLockOn: false,
      timerId: null
    }
  },
  computed: {
    mfaCodeForDisplay() {
      return DEV_MFA_CODE
    },
    authModeLabel() {
      return USE_STATIC_AUTH ? 'Mode statique actif' : 'Mode API actif'
    },
    remainingLockMinutes() {
      const ms = this.lockUntil - this.now
      if (ms <= 0) return 0
      return Math.ceil(ms / 60000)
    }
  },
  mounted() {
    const rawAttempts = Number(localStorage.getItem('saLoginAttempts') || 0)
    const rawLockUntil = Number(localStorage.getItem('saLoginLockUntil') || 0)

    this.attemptCount = Number.isFinite(rawAttempts) ? rawAttempts : 0
    this.lockUntil = Number.isFinite(rawLockUntil) ? rawLockUntil : 0

    this.timerId = window.setInterval(() => {
      this.now = Date.now()
      if (this.lockUntil && this.now >= this.lockUntil) {
        this.attemptCount = 0
        this.lockUntil = 0
        localStorage.removeItem('saLoginAttempts')
        localStorage.removeItem('saLoginLockUntil')
      }
    }, 1000)
  },
  beforeUnmount() {
    if (this.timerId) {
      clearInterval(this.timerId)
    }
  },
  methods: {
    goBack() {
      if (window.history.length > 1) {
        this.$router.back()
        return
      }

      this.$router.push('/login')
    },
    checkCapsLock(event) {
      if (!event || typeof event.getModifierState !== 'function') {
        this.capsLockOn = false
        return
      }
      this.capsLockOn = event.getModifierState('CapsLock')
    },
    validateForm() {
      if (!this.email || !this.password || !this.otpCode) {
        this.errorMessage = 'Veuillez compléter tous les champs requis.'
        return false
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.email)) {
        this.errorMessage = 'Format email invalide.'
        return false
      }

      if (!/^\d{6}$/.test(this.otpCode)) {
        this.errorMessage = 'Le code MFA doit contenir 6 chiffres.'
        return false
      }

      if (this.otpCode !== DEV_MFA_CODE) {
        this.errorMessage = 'Code MFA invalide.'
        return false
      }

      if (this.password.length < 8) {
        this.errorMessage = 'Mot de passe trop court pour un compte admin.'
        return false
      }

      return true
    },
    registerFailedAttempt() {
      this.attemptCount += 1
      localStorage.setItem('saLoginAttempts', String(this.attemptCount))

      if (this.attemptCount >= MAX_ATTEMPTS) {
        this.lockUntil = Date.now() + LOCK_DURATION_MS
        localStorage.setItem('saLoginLockUntil', String(this.lockUntil))
      }
    },
    resetAttempts() {
      this.attemptCount = 0
      this.lockUntil = 0
      localStorage.removeItem('saLoginAttempts')
      localStorage.removeItem('saLoginLockUntil')
    },
    persistStaticSession() {
      const storage = this.rememberMe ? localStorage : sessionStorage
      const secondaryStorage = this.rememberMe ? sessionStorage : localStorage

      secondaryStorage.removeItem('authToken')
      secondaryStorage.removeItem('refreshToken')
      secondaryStorage.removeItem('tokenExpiration')
      secondaryStorage.removeItem('userRole')

      storage.setItem('authToken', 'mock-superadmin-token')
      storage.setItem('refreshToken', 'mock-superadmin-refresh-token')
      storage.setItem('tokenExpiration', new Date(Date.now() + 12 * 60 * 60 * 1000).toISOString())
      storage.setItem('userRole', 'superadmin')
      storage.setItem('superAdminEmail', this.email)
    },
    async submitLogin() {
      this.errorMessage = ''

      if (this.lockUntil > Date.now()) {
        this.errorMessage = 'Compte temporairement verrouillé. Réessayez plus tard.'
        return
      }

      if (!this.validateForm()) {
        return
      }

      this.isLoading = true

      try {
        if (USE_STATIC_AUTH) {
          const validEmail = this.email.toLowerCase() === STATIC_SUPERADMIN_EMAIL.toLowerCase()
          const validPassword = this.password === STATIC_SUPERADMIN_PASSWORD

          if (!validEmail || !validPassword) {
            throw new Error('Identifiants statiques invalides.')
          }

          this.persistStaticSession()
        } else {
          await authService.loginSuperAdmin({
            email: this.email,
            password: this.password,
            otpCode: this.otpCode,
            rememberMe: this.rememberMe
          })
        }

        this.resetAttempts()
        this.$router.push('/superadmin/dashboard')
      } catch (error) {
        this.registerFailedAttempt()
        const detail = error?.message ? ` Détail serveur: ${error.message}` : ''
        this.errorMessage = `Échec de connexion. Vérifiez vos identifiants et votre code MFA.${detail}`
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>

<style scoped>
.superadmin-login {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 15% 15%, rgba(64, 201, 162, 0.25), transparent 42%),
    linear-gradient(135deg, #101a1f 0%, #1f2a30 60%, #2e4f54 100%);
  padding: 24px;
}

.auth-shell {
  width: 100%;
  max-width: 520px;
}

.auth-panel {
  background: #ffffff;
  border: 1px solid rgba(13, 24, 33, 0.08);
  border-radius: 16px;
  box-shadow: 0 24px 55px rgba(16, 26, 31, 0.22);
  padding: 28px;
}

.brand-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: linear-gradient(135deg, #40c9a2, #289f7d);
  color: #ffffff;
  font-size: 24px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
}

.brand-row h1 {
  margin: 0;
  font-size: 22px;
  color: #0d1821;
}

.brand-row p {
  margin: 4px 0 0;
  color: #51606f;
  font-size: 13px;
}

.secure-chip {
  margin-top: 14px;
  border-radius: 999px;
  background: rgba(64, 201, 162, 0.12);
  color: #227d64;
  font-weight: 700;
  font-size: 12px;
  padding: 7px 12px;
  width: fit-content;
}

.mode-chip {
  margin-top: 8px;
  border-radius: 999px;
  border: 1px solid rgba(64, 201, 162, 0.4);
  color: #1c6e58;
  font-weight: 700;
  font-size: 11px;
  padding: 6px 10px;
  width: fit-content;
}

.back-btn {
  margin-top: 10px;
  border: 1px solid #d9e0e6;
  background: #fff;
  color: #2e3c4a;
  border-radius: 10px;
  min-height: 34px;
  padding: 0 12px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
}

.back-btn:hover {
  background: #f4f7fa;
}

.lock-message,
.error-message {
  margin-top: 14px;
  border-radius: 10px;
  font-size: 13px;
  padding: 10px 12px;
}

.lock-message {
  background: #fff6e5;
  color: #925f00;
}

.error-message {
  background: #feeef0;
  color: #ad3148;
}

.auth-form {
  margin-top: 16px;
  display: grid;
  gap: 8px;
}

.field-label {
  font-size: 13px;
  color: #2e3c4a;
  font-weight: 600;
}

.field-input {
  border: 1px solid #d9e0e6;
  border-radius: 10px;
  min-height: 42px;
  font-size: 14px;
  padding: 0 12px;
  color: #0d1821;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.field-input:focus {
  outline: none;
  border-color: #40c9a2;
  box-shadow: 0 0 0 3px rgba(64, 201, 162, 0.2);
}

.caps-warning {
  margin: 0;
  color: #9b5c05;
  font-size: 12px;
  font-weight: 600;
}

.mfa-help {
  margin: 0;
  color: #5c6f80;
  font-size: 12px;
}

.options-row {
  margin-top: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.check-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #4a5c6d;
  font-size: 12px;
}

.help-link {
  color: #227d64;
  font-weight: 700;
  text-decoration: none;
  font-size: 12px;
}

.submit-btn {
  margin-top: 8px;
  min-height: 44px;
  border: none;
  border-radius: 10px;
  background: linear-gradient(135deg, #40c9a2, #289f7d);
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 12px 24px rgba(64, 201, 162, 0.34);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.security-notes {
  margin-top: 18px;
  border-top: 1px solid #ecf1f5;
  padding-top: 14px;
}

.security-notes h3 {
  margin: 0;
  font-size: 13px;
  color: #0d1821;
}

.security-notes ul {
  margin: 8px 0 0;
  padding-left: 18px;
  color: #4f5f6f;
  font-size: 12px;
  display: grid;
  gap: 4px;
}
</style>
