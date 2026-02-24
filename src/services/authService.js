/**
 * Authentication Service
 * Handles all API calls related to authentication
 */

const API_BASE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.VUE_APP_API_URL) ||
  'http://localhost:5000/api'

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
