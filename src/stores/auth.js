import { defineStore } from 'pinia'
import api from '@/services/api'
import profileService from '@/services/profileService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
    isAuthenticated: false,
    loading: false,
    errors: null,
  }),

  getters: {
    getUser: (state) => state.user,
    isLoggedIn: (state) => !!state.token,
  },

  actions: {
    // Get CSRF Cookie
    async getCsrfCookie() {
      await api.get('/sanctum/csrf-cookie')
    },

    // Check if user is authenticated
    async checkAuth() {
      try {
        const response = await api.get('/api/check')
        this.isAuthenticated = response.data.authenticated
        this.user = response.data.user
        return response.data.authenticated
      } catch (error) {
        this.isAuthenticated = false
        this.user = null
        return false
      }
    },

    // Register
    async register(credentials) {
      this.loading = true
      this.errors = null

      try {
        await this.getCsrfCookie()

        const response = await api.post('/api/register', credentials)

        this.user = response.data.user
        this.isAuthenticated = true

        return { success: true, data: response.data }
      } catch (error) {
        this.errors = error.response?.data?.errors || { message: 'Registration failed' }
        return { success: false, errors: this.errors }
      } finally {
        this.loading = false
      }
    },

    // Login
    async login(credentials) {
      this.loading = true
      this.errors = null

      try {
        await this.getCsrfCookie()

        const response = await api.post('/api/login', credentials)

        this.user = response.data.user
        this.isAuthenticated = true

        return { success: true, data: response.data }
      } catch (error) {
        this.errors = error.response?.data?.errors || { message: 'Login failed' }
        return { success: false, errors: this.errors }
      } finally {
        this.loading = false
      }
    },

    // Logout
    async logout() {
      try {
        await api.post('/api/logout')
      } catch (error) {
        console.error('Logout error:', error)
      }

      this.user = null
      this.isAuthenticated = false
      this.token = null
      localStorage.removeItem('token')
    },

    // Fetch authenticated user
    async fetchUser() {
      try {
        const res = await profileService.getProfile()
        this.user = res.data.data
        this.isAuthenticated = true
      } catch (error) {
        this.user = null
        this.isAuthenticated = false
      }
    },
  },
})
