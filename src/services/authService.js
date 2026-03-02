/**
 * Authentication Service
 * Handles all API calls related to authentication
 */

const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.VUE_APP_API_URL) ||
  'http://localhost:5000/api'

const readErrorMessage = async (response, fallbackMessage) => {
  if (response.ok) {
    return ''
  }

  let message = fallbackMessage
  try {
    const payload = await response.json()
    message = payload?.message || payload?.title || message
  } catch (_) {
    // keep fallback message
  }

  return message
}

const authService = {
  /**
   * Register a new candidate
   * @param {Object} candidateData - Candidate registration data
   * @returns {Promise} Response from API
   */
  registerCandidate(candidateData) {
    return fetch(`${API_BASE_URL}/auth/register/candidate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        firstName: candidateData.firstName,
        lastName: candidateData.lastName,
        email: candidateData.email,
        phone: candidateData.phone || null,
        password: candidateData.password,
        userRole: 3 // Candidate role
      })
    }).then(response => {
      if (!response.ok) {
        throw new Error('Candidate registration failed')
      }
      return response.json()
    })
  },

  /**
   * Register a new company
   * @param {Object} companyData - Company registration data
   * @returns {Promise} Response from API
   */
  registerCompany(companyData) {
    return fetch(`${API_BASE_URL}/auth/register/company`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        // Company Info
        name: companyData.companyName,
        email: companyData.companyEmail,
        phone: companyData.phone,
        address: companyData.address,
        city: companyData.city,
        postalCode: companyData.postalCode,
        industry: companyData.industry,
        employeeCount: companyData.employees,
        description: companyData.description,
        // Admin Account
        adminFirstName: companyData.adminFirstName,
        adminLastName: companyData.adminLastName,
        adminEmail: companyData.adminEmail,
        adminPassword: companyData.adminPassword,
        // Optional First Recruiter
        recruiterFirstName: companyData.recruiterFirstName || null,
        recruiterLastName: companyData.recruiterLastName || null,
        recruiterEmail: companyData.recruiterEmail || null,
        recruiterDepartment: companyData.recruiterDepartment || null
      })
    }).then(response => {
      if (!response.ok) {
        throw new Error('Company registration failed')
      }
      return response.json()
    })
  },

  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - User password
   * @param {string} role - User role ('candidate' or 'company')
   * @returns {Promise} Response from API with token
   */
  login(email, password, role) {
    const roleValue = role === 'candidate' ? 3 : 1 // 1 for CompanyAdmin, 3 for Candidate

    return fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        password,
        userRole: roleValue
      })
    }).then(response => {
      if (!response.ok) {
        throw new Error('Login failed')
      }
      return response.json()
    }).then(data => {
      // Store token in localStorage
      if (data.token) {
        localStorage.setItem('authToken', data.token)
        localStorage.setItem('userRole', role)
      }
      return data
    })
  },

  /**
   * Login SuperAdmin user with MFA code
   * @param {Object} payload - Login payload
   * @param {string} payload.email - SuperAdmin email
   * @param {string} payload.password - SuperAdmin password
   * @param {string} payload.otpCode - 2FA code (frontend validation)
   * @param {boolean} payload.rememberMe - Persist session across browser restart
   * @returns {Promise<Object>} API auth response
   */
  async loginSuperAdmin(payload) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: payload.email,
        password: payload.password,
        rememberMe: !!payload.rememberMe
      })
    })

    if (!response.ok) {
      let serverMessage = 'SuperAdmin login failed'
      try {
        const errorPayload = await response.json()
        serverMessage = errorPayload?.message || errorPayload?.title || serverMessage
      } catch (_) {
        // ignore json parse errors and keep fallback message
      }
      throw new Error(serverMessage)
    }

    const data = await response.json()

    const storage = payload.rememberMe ? localStorage : sessionStorage
    const secondaryStorage = payload.rememberMe ? sessionStorage : localStorage

    secondaryStorage.removeItem('authToken')
    secondaryStorage.removeItem('refreshToken')
    secondaryStorage.removeItem('tokenExpiration')
    secondaryStorage.removeItem('userRole')

    storage.setItem('userRole', 'superadmin')
    storage.setItem('superAdminEmail', payload.email)
    if (data.accessToken || data.token) {
      storage.setItem('authToken', data.accessToken || data.token)
    }
    if (data.refreshToken) {
      storage.setItem('refreshToken', data.refreshToken)
    }
    if (data.tokenExpiration) {
      storage.setItem('tokenExpiration', data.tokenExpiration)
    }

    return data
  },

  getAuthHeaders() {
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken')
    const headers = {
      'Content-Type': 'application/json'
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`
    }

    return headers
  },

  async listSuperAdmins() {
    const response = await fetch(`${API_BASE_URL}/admin/users?pageNumber=1&pageSize=300`, {
      method: 'GET',
      headers: this.getAuthHeaders()
    })

    if (!response.ok) {
      const message = await readErrorMessage(response, 'Failed to fetch super admins')
      throw new Error(message)
    }

    const payload = await response.json()
    const collection = Array.isArray(payload) ? payload : Array.isArray(payload?.data) ? payload.data : []

    const normalizeRole = (value) => {
      if (typeof value === 'number') {
        return value === 0 ? 'superadmin' : ''
      }
      return String(value || '').toLowerCase()
    }

    return collection.filter((user) => normalizeRole(user?.userRole ?? user?.role) === 'superadmin')
  },

  async getSuperAdminProfile() {
    const superAdmins = await this.listSuperAdmins()
    const targetEmail =
      (localStorage.getItem('superAdminEmail') || sessionStorage.getItem('superAdminEmail') || '').toLowerCase()

    if (!superAdmins.length) {
      return null
    }

    if (!targetEmail) {
      return superAdmins[0]
    }

    return (
      superAdmins.find((item) => String(item?.email || '').toLowerCase() === targetEmail) || superAdmins[0]
    )
  },

  async updateSuperAdminProfile(profileData) {
    const response = await fetch(`${API_BASE_URL}/admin/users/${profileData.id}`, {
      method: 'PUT',
      headers: this.getAuthHeaders(),
      body: JSON.stringify({
        firstName: profileData.firstName,
        lastName: profileData.lastName,
        email: profileData.email,
        role: 0,
        companyId: null,
        isActive: true
      })
    })

    if (!response.ok) {
      const message = await readErrorMessage(response, 'Failed to update super admin profile')
      throw new Error(message)
    }

    return response.json()
  },

  async createSuperAdmin(profileData) {
    const response = await fetch(`${API_BASE_URL}/admin/users`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify({
        firstName: profileData.firstName,
        lastName: profileData.lastName,
        email: profileData.email,
        password: profileData.password,
        role: 0,
        companyId: null,
        isActive: true
      })
    })

    if (!response.ok) {
      const message = await readErrorMessage(response, 'Failed to create super admin')
      throw new Error(message)
    }

    return response.json()
  },

  async changeSuperAdminPassword(payload) {
    const attempts = [
      {
        url: `${API_BASE_URL}/auth/change-password`,
        body: {
          currentPassword: payload.currentPassword,
          newPassword: payload.newPassword,
          confirmPassword: payload.confirmPassword
        }
      },
      {
        url: `${API_BASE_URL}/auth/change-password/superadmin`,
        body: {
          currentPassword: payload.currentPassword,
          newPassword: payload.newPassword,
          confirmPassword: payload.confirmPassword
        }
      },
      {
        url: `${API_BASE_URL}/admin/users/${payload.userId}/password`,
        body: {
          currentPassword: payload.currentPassword,
          newPassword: payload.newPassword,
          password: payload.newPassword
        }
      }
    ]

    let lastMessage = 'Failed to change super admin password'

    for (const attempt of attempts) {
      try {
        const response = await fetch(attempt.url, {
          method: 'POST',
          headers: this.getAuthHeaders(),
          body: JSON.stringify(attempt.body)
        })

        if (response.ok) {
          try {
            return await response.json()
          } catch (_) {
            return { success: true }
          }
        }

        lastMessage = await readErrorMessage(response, lastMessage)
      } catch (_) {
        // try next endpoint
      }
    }

    throw new Error(lastMessage)
  },

  /**
   * Check if email is available
   * @param {string} email - Email to check
   * @returns {Promise} True if available, false otherwise
   */
  checkEmailAvailability(email) {
    return fetch(`${API_BASE_URL}/auth/check-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email })
    }).then(response => response.json())
  },

  /**
   * Logout user
   */
  logout() {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userRole')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('tokenExpiration')
    sessionStorage.removeItem('authToken')
    sessionStorage.removeItem('userRole')
    sessionStorage.removeItem('refreshToken')
    sessionStorage.removeItem('tokenExpiration')
    localStorage.removeItem('superAdminEmail')
    sessionStorage.removeItem('superAdminEmail')
  },

  /**
   * Get stored auth token
   * @returns {string} Auth token or null
   */
  getToken() {
    return localStorage.getItem('authToken')
  },

  /**
   * Get stored user role
   * @returns {string} User role ('candidate' or 'company') or null
   */
  getUserRole() {
    return localStorage.getItem('userRole')
  },

  /**
   * Check if user is authenticated
   * @returns {boolean} True if authenticated
   */
  isAuthenticated() {
    return !!this.getToken()
  },

  /**
   * Request password reset
   * @param {string} email - User email
   * @returns {Promise} Response from API
   */
  requestPasswordReset(email) {
    return fetch(`${API_BASE_URL}/auth/password-reset/request`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email })
    }).then(response => {
      if (!response.ok) {
        throw new Error('Password reset request failed')
      }
      return response.json()
    })
  },

  /**
   * Reset password with token
   * @param {string} token - Reset token
   * @param {string} newPassword - New password
   * @returns {Promise} Response from API
   */
  resetPassword(token, newPassword) {
    return fetch(`${API_BASE_URL}/auth/password-reset/confirm`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        token,
        newPassword
      })
    }).then(response => {
      if (!response.ok) {
        throw new Error('Password reset failed')
      }
      return response.json()
    })
  },

  /**
   * Verify email token
   * @param {string} token - Email verification token
   * @returns {Promise} Response from API
   */
  verifyEmail(token) {
    return fetch(`${API_BASE_URL}/auth/verify-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ token })
    }).then(response => {
      if (!response.ok) {
        throw new Error('Email verification failed')
      }
      return response.json()
    })
  }
}

export default authService
