<template>
  <div class="luxury-login-wrapper">
    <!-- Animated Background -->
    <div class="animated-bg">
      <div class="gradient-orb orb-1"></div>
      <div class="gradient-orb orb-2"></div>
      <div class="gradient-orb orb-3"></div>
    </div>

    <div class="login-content">
      <!-- Left Side - Branding & Features -->
      <div class="brand-section">
        <div class="brand-content">
          <div class="logo-container">
            <div class="logo-ring"></div>
            <span class="logo-text">DWJ</span>
          </div>
          
          <h1 class="brand-title">Welcome to Excellence</h1>
          <p class="brand-subtitle">Where luxury meets convenience. Access your exclusive world of premium shopping.</p>
          
          <div class="features-grid">
            <div class="feature-item">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <div class="feature-text">
                <h3>Curated Collections</h3>
                <p>Handpicked luxury items</p>
              </div>
            </div>
            
            <div class="feature-item">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                  <line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
              </div>
              <div class="feature-text">
                <h3>Secure Payments</h3>
                <p>Bank-level encryption</p>
              </div>
            </div>
            
            <div class="feature-item">
              <div class="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <div class="feature-text">
                <h3>Nationwide Coverage</h3>
                <p>Across Indonesia</p>
              </div>
            </div>
          </div>

          <div class="trust-badges">
            <div class="badge">🔒 SSL Secured</div>
            <div class="badge">✓ Verified Platform</div>
            <div class="badge">⭐ Premium Service</div>
          </div>
        </div>
      </div>

      <!-- Right Side - Login Form -->
      <div class="form-section">
        <div class="form-container">
          <div class="form-header">
            <h2>Sign In</h2>
            <p>Enter your credentials to continue</p>
          </div>

          <div class="login-form" @keyup.enter="handleLogin">
            <div class="input-group">
              <label for="email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
                Email Address
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                placeholder="your.email@example.com"
                :class="{ 'input-error': errors?.email }"
              />
              <span v-if="errors?.email" class="error-text">{{ errors.email[0] }}</span>
            </div>

            <div class="input-group">
              <label for="password">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                Password
              </label>
              <div class="password-wrapper">
                <input
                  id="password"
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  required
                  placeholder="Enter your password"
                  :class="{ 'input-error': errors?.password }"
                />
                <button 
                  type="button" 
                  class="toggle-password"
                  @click="showPassword = !showPassword"
                >
                  <svg v-if="!showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                  <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                </button>
              </div>
              <span v-if="errors?.password" class="error-text">{{ errors.password[0] }}</span>
            </div>

            <div class="form-options">
              <label class="remember-checkbox">
                <input v-model="form.remember" type="checkbox" />
                <span class="checkbox-custom"></span>
                <span class="checkbox-label">Keep me signed in</span>
              </label>
              <a href="#" class="forgot-link" @click.prevent>Forgot password?</a>
            </div>

            <button type="button" @click="handleLogin" :disabled="loading" class="submit-btn">
              <span v-if="!loading">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/>
                  <polyline points="10 17 15 12 10 7"/>
                  <line x1="15" y1="12" x2="3" y2="12"/>
                </svg>
                Sign In to Your Account
              </span>
              <span v-else class="loading-spinner">
                <div class="spinner"></div>
                Authenticating...
              </span>
            </button>

            <p v-if="errors?.message" class="error-message">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              {{ errors.message }}
            </p>


            <div class="register-prompt">
              <p>New to DWJ?</p>
              <router-link to="/register" class="register-link">Create your account</router-link>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = ref({
  email: '',
  password: '',
  remember: false,
})

const loading = ref(false)
const errors = ref(null)
const showPassword = ref(false)

const handleLogin = async () => {
  loading.value = true
  errors.value = null

  const result = await authStore.login(form.value)

  loading.value = false

  if (result.success) {
    const redirect = route.query.redirect || '/'
    router.push(redirect)
  } else {
    errors.value = result.errors
  }
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.luxury-login-wrapper {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
}

/* Animated Background */
.animated-bg {
  position: absolute;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.gradient-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
  animation: float 20s infinite ease-in-out;
}

.orb-1 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #c9a962 0%, transparent 70%);
  top: -200px;
  left: -200px;
  animation-delay: 0s;
}

.orb-2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, #8b7355 0%, transparent 70%);
  bottom: -150px;
  right: -150px;
  animation-delay: 7s;
}

.orb-3 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, #d4af37 0%, transparent 70%);
  top: 50%;
  left: 50%;
  animation-delay: 14s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(100px, -100px) scale(1.1); }
  66% { transform: translate(-100px, 100px) scale(0.9); }
}

/* Main Content */
.login-content {
  position: relative;
  z-index: 1;
  display: flex;
  min-height: 100vh;
}

/* Brand Section */
.brand-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
  color: white;
}

.brand-content {
  max-width: 550px;
}

.logo-container {
  position: relative;
  width: 100px;
  height: 100px;
  margin-bottom: 40px;
}

.logo-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 3px solid #c9a962;
  border-radius: 50%;
  animation: rotate 10s linear infinite;
}

.logo-ring::before {
  content: '';
  position: absolute;
  width: 70%;
  height: 70%;
  border: 2px solid #d4af37;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.logo-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #c9a962;
}

.brand-title {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 20px;
  line-height: 1.2;
  background: linear-gradient(135deg, #ffffff 0%, #c9a962 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.brand-subtitle {
  font-size: 18px;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 50px;
}

.features-grid {
  display: flex;
  flex-direction: column;
  gap: 30px;
  margin-bottom: 50px;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.feature-icon {
  width: 50px;
  height: 50px;
  background: rgba(201, 169, 98, 0.15);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid rgba(201, 169, 98, 0.3);
}

.feature-icon svg {
  width: 24px;
  height: 24px;
  color: #c9a962;
}

.feature-text h3 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 5px;
  color: white;
}

.feature-text p {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
}

.trust-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

.badge {
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  font-size: 13px;
  backdrop-filter: blur(10px);
}

/* Form Section */
.form-section {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(20px);
}

.form-container {
  width: 100%;
  max-width: 480px;
}

.form-header {
  margin-bottom: 40px;
  text-align: center;
}

.form-header h2 {
  font-size: 36px;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 10px;
}

.form-header p {
  font-size: 16px;
  color: #666;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.input-group label svg {
  width: 16px;
  height: 16px;
  color: #c9a962;
}

.input-group input[type="email"],
.input-group input[type="password"],
.input-group input[type="text"] {
  width: 100%;
  padding: 14px 18px;
  border: 2px solid #e5e5e5;
  border-radius: 12px;
  font-size: 15px;
  transition: all 0.3s ease;
  background: white;
}

.input-group input:focus {
  outline: none;
  border-color: #c9a962;
  box-shadow: 0 0 0 4px rgba(201, 169, 98, 0.1);
}

.input-group input.input-error {
  border-color: #ef4444;
}

.password-wrapper {
  position: relative;
}

.toggle-password {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  transition: color 0.2s;
}

.toggle-password:hover {
  color: #c9a962;
}

.toggle-password svg {
  width: 20px;
  height: 20px;
}

.error-text {
  font-size: 13px;
  color: #ef4444;
  margin-top: 4px;
}

.form-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 8px 0;
}

.remember-checkbox {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
}

.remember-checkbox input[type="checkbox"] {
  display: none;
}

.checkbox-custom {
  width: 20px;
  height: 20px;
  border: 2px solid #d1d5db;
  border-radius: 6px;
  position: relative;
  transition: all 0.2s;
}

.remember-checkbox input:checked + .checkbox-custom {
  background: #c9a962;
  border-color: #c9a962;
}

.remember-checkbox input:checked + .checkbox-custom::after {
  content: '';
  position: absolute;
  left: 6px;
  top: 2px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.checkbox-label {
  font-size: 14px;
  color: #666;
}

.forgot-link {
  font-size: 14px;
  color: #c9a962;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
  cursor: pointer;
}

.forgot-link:hover {
  color: #a68b4f;
}

.submit-btn {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #c9a962 0%, #a68b4f 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 4px 15px rgba(201, 169, 98, 0.3);
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(201, 169, 98, 0.4);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.submit-btn svg {
  width: 20px;
  height: 20px;
}

.loading-spinner {
  display: flex;
  align-items: center;
  gap: 12px;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-message {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 10px;
  color: #dc2626;
  font-size: 14px;
}

.error-message svg {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 30px 0;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #e5e5e5;
}

.divider span {
  padding: 0 15px;
  color: #999;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.social-buttons {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.social-btn {
  padding: 12px;
  border: 2px solid #e5e5e5;
  border-radius: 10px;
  background: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #333;
  transition: all 0.2s;
}

.social-btn:hover {
  border-color: #c9a962;
  background: #fafafa;
}

.social-btn svg {
  width: 20px;
  height: 20px;
}

.social-btn.apple {
  color: #000;
}

.register-prompt {
  text-align: center;
  padding-top: 30px;
  border-top: 1px solid #e5e5e5;
}

.register-prompt p {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.register-link {
  font-size: 15px;
  color: #c9a962;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s;
}

.register-link:hover {
  color: #a68b4f;
  text-decoration: underline;
}

/* Responsive */
@media (max-width: 1024px) {
  .login-content {
    flex-direction: column;
  }

  .brand-section,
  .form-section {
    padding: 40px 30px;
  }

  .brand-title {
    font-size: 36px;
  }
}

@media (max-width: 640px) {
  .brand-section {
    display: none;
  }

  .form-section {
    padding: 30px 20px;
  }

  .form-header h2 {
    font-size: 28px;
  }

  .social-buttons {
    grid-template-columns: 1fr;
  }
}
</style>