<template>
  <div class="register-page">
    <!-- Animated Background -->
    <div class="background-overlay">
      <div class="gradient-orb orb-1"></div>
      <div class="gradient-orb orb-2"></div>
      <div class="gradient-orb orb-3"></div>
    </div>

    <div class="register-layout">
      <!-- Left Side - Brand & Benefits -->
      <div class="brand-section">
        <div class="brand-content">
          <div class="brand-header">
            <div class="brand-icon">
              <div class="icon-circle">
                <i class="fas fa-crown"></i>
              </div>
            </div>
            <h1 class="brand-title">Join Our<br/>Premium Circle</h1>
            <p class="brand-subtitle">Begin your journey to extraordinary luxury</p>
          </div>

          <div class="benefits-grid">
            <div class="benefit-card">
              <div class="benefit-icon">
                <i class="fas fa-gem"></i>
              </div>
              <div class="benefit-text">
                <h3>Exclusive Access</h3>
                <p>First look at limited collections</p>
              </div>
            </div>

            <div class="benefit-card">
              <div class="benefit-icon">
                <i class="fas fa-gift"></i>
              </div>
              <div class="benefit-text">
                <h3>Welcome Rewards</h3>
                <p>Special bonus on first purchase</p>
              </div>
            </div>

            <div class="benefit-card">
              <div class="benefit-icon">
                <i class="fas fa-shipping-fast"></i>
              </div>
              <div class="benefit-text">
                <h3>Priority Delivery</h3>
                <p>Express shipping at no cost</p>
              </div>
            </div>

            <div class="benefit-card">
              <div class="benefit-icon">
                <i class="fas fa-concierge-bell"></i>
              </div>
              <div class="benefit-text">
                <h3>VIP Support</h3>
                <p>24/7 dedicated assistance</p>
              </div>
            </div>
          </div>

          <div class="trust-badges">
            <div class="badge">
              <i class="fas fa-shield-alt"></i>
              <span>Secure & Protected</span>
            </div>
            <div class="badge">
              <i class="fas fa-lock"></i>
              <span>Privacy Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Side - Registration Form -->
      <div class="form-section">
        <div class="form-container">
          <div class="form-header">
            <h2>Create Your Account</h2>
            <p>Fill in your details to unlock exclusive benefits</p>
          </div>

          <form @submit.prevent="handleRegister" class="register-form">
            <!-- Name Field -->
            <div class="form-field" :class="{ 'has-error': errors?.name }">
              <label for="name">
                <i class="fas fa-user"></i>
                Full Name
              </label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                required
                placeholder="Enter your full name"
                :disabled="loading"
              />
              <span v-if="errors?.name" class="field-error">
                <i class="fas fa-exclamation-circle"></i>
                {{ errors.name[0] }}
              </span>
            </div>

            <!-- Email Field -->
            <div class="form-field" :class="{ 'has-error': errors?.email }">
              <label for="email">
                <i class="fas fa-envelope"></i>
                Email Address
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                required
                placeholder="your.email@example.com"
                :disabled="loading"
              />
              <span v-if="errors?.email" class="field-error">
                <i class="fas fa-exclamation-circle"></i>
                {{ errors.email[0] }}
              </span>
            </div>

            <!-- Phone Number Field -->
            <div class="form-field" :class="{ 'has-error': errors?.no_hp }">
              <label for="no_hp">
                <i class="fas fa-phone"></i>
                Phone Number
              </label>
              <input
                id="no_hp"
                v-model="form.no_hp"
                type="text"
                required
                placeholder="08xxxxxxxxxx"
                :disabled="loading"
              />
              <span v-if="errors?.no_hp" class="field-error">
                <i class="fas fa-exclamation-circle"></i>
                {{ errors.no_hp[0] }}
              </span>
            </div>

            <!-- Address Field -->
            <div class="form-field full-width" :class="{ 'has-error': errors?.alamat }">
              <label for="alamat">
                <i class="fas fa-map-marker-alt"></i>
                Complete Address
              </label>
              <textarea
                id="alamat"
                v-model="form.alamat"
                rows="3"
                required
                placeholder="Enter your complete address"
                :disabled="loading"
              ></textarea>
              <span v-if="errors?.alamat" class="field-error">
                <i class="fas fa-exclamation-circle"></i>
                {{ errors.alamat[0] }}
              </span>
            </div>

            <!-- Password Field -->
            <div class="form-field" :class="{ 'has-error': errors?.password }">
              <label for="password">
                <i class="fas fa-lock"></i>
                Password
              </label>
              <div class="password-wrapper">
                <input
                  id="password"
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  required
                  placeholder="Minimum 8 characters"
                  :disabled="loading"
                />
                <button 
                  type="button" 
                  class="password-toggle"
                  @click="showPassword = !showPassword"
                  :disabled="loading"
                >
                  <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                </button>
              </div>
              <span v-if="errors?.password" class="field-error">
                <i class="fas fa-exclamation-circle"></i>
                {{ errors.password[0] }}
              </span>
            </div>

            <!-- Confirm Password Field -->
            <div class="form-field">
              <label for="password_confirmation">
                <i class="fas fa-lock"></i>
                Confirm Password
              </label>
              <div class="password-wrapper">
                <input
                  id="password_confirmation"
                  v-model="form.password_confirmation"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  required
                  placeholder="Re-enter your password"
                  :disabled="loading"
                />
                <button 
                  type="button" 
                  class="password-toggle"
                  @click="showConfirmPassword = !showConfirmPassword"
                  :disabled="loading"
                >
                  <i :class="showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                </button>
              </div>
            </div>

            <!-- Error Message -->
            <div v-if="errors?.message" class="error-banner">
              <i class="fas fa-exclamation-triangle"></i>
              <span>{{ errors.message }}</span>
            </div>

            <!-- Submit Button -->
            <button type="submit" class="submit-button" :disabled="loading">
              <span v-if="!loading">
                <i class="fas fa-user-plus"></i>
                Create Account
              </span>
              <span v-else class="loading-state">
                <i class="fas fa-spinner fa-spin"></i>
                Creating your account...
              </span>
            </button>

            <!-- Login Link -->
            <div class="form-footer">
              <p>
                Already have an account?
                <router-link to="/login" class="login-link">
                  Sign in here
                  <i class="fas fa-arrow-right"></i>
                </router-link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  name: '',
  email: '',
  no_hp: '',
  alamat: '',
  password: '',
  password_confirmation: '',
})

const loading = ref(false)
const errors = ref(null)
const showPassword = ref(false)
const showConfirmPassword = ref(false)

const handleRegister = async () => {
  loading.value = true
  errors.value = null

  const result = await authStore.register(form.value)

  loading.value = false

  if (result.success) {
    router.push('/')
  } else {
    errors.value = result.errors
  }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap');

.register-page {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
}

/* Animated Background */
.background-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}

.gradient-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.4;
  animation: float 20s infinite ease-in-out;
}

.orb-1 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, #c9a961, transparent);
  top: -100px;
  left: -100px;
  animation-delay: 0s;
}

.orb-2 {
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, #8b7355, transparent);
  bottom: -150px;
  right: -150px;
  animation-delay: 5s;
}

.orb-3 {
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, #d4af37, transparent);
  top: 50%;
  left: 50%;
  animation-delay: 10s;
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(50px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-50px, 50px) scale(0.9);
  }
}

/* Main Layout */
.register-layout {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 1600px;
  margin: 0 auto;
}

/* Brand Section */
.brand-section {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
  position: relative;
}

.brand-content {
  max-width: 500px;
  color: white;
}

.brand-header {
  margin-bottom: 50px;
  animation: fadeInUp 0.8s ease-out;
}

.brand-icon {
  margin-bottom: 30px;
}

.icon-circle {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #c9a961, #d4af37);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  color: #0f0c29;
  box-shadow: 0 10px 40px rgba(201, 169, 97, 0.3);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 10px 40px rgba(201, 169, 97, 0.3);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 15px 50px rgba(201, 169, 97, 0.5);
  }
}

.brand-title {
  font-family: 'Cormorant Garamond', serif;
  font-size: 56px;
  font-weight: 600;
  line-height: 1.2;
  margin-bottom: 15px;
  background: linear-gradient(135deg, #ffffff, #c9a961);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.brand-subtitle {
  font-family: 'Montserrat', sans-serif;
  font-size: 16px;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.8);
  letter-spacing: 0.5px;
}

/* Benefits Grid */
.benefits-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 40px;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.benefit-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 15px;
  padding: 20px;
  display: flex;
  gap: 15px;
  transition: all 0.3s ease;
}

.benefit-card:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(201, 169, 97, 0.3);
  transform: translateY(-5px);
}

.benefit-icon {
  width: 45px;
  height: 45px;
  border-radius: 10px;
  background: linear-gradient(135deg, rgba(201, 169, 97, 0.2), rgba(212, 175, 55, 0.2));
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #c9a961;
  flex-shrink: 0;
}

.benefit-text h3 {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: white;
  margin-bottom: 5px;
}

.benefit-text p {
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  font-weight: 300;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.4;
}

/* Trust Badges */
.trust-badges {
  display: flex;
  gap: 20px;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.badge {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.7);
}

.badge i {
  color: #c9a961;
  font-size: 16px;
}

/* Form Section */
.form-section {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(20px);
  border-left: 1px solid rgba(255, 255, 255, 0.1);
}

.form-container {
  width: 100%;
  max-width: 520px;
  background: rgba(255, 255, 255, 0.98);
  border-radius: 25px;
  padding: 50px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  animation: fadeInRight 0.8s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.form-header {
  margin-bottom: 35px;
  text-align: center;
}

.form-header h2 {
  font-family: 'Cormorant Garamond', serif;
  font-size: 36px;
  font-weight: 600;
  color: #1a1a2e;
  margin-bottom: 10px;
}

.form-header p {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #666;
}

/* Form Fields */
.register-form {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-field.full-width {
  grid-column: 1 / -1;
}

.form-field label {
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
  letter-spacing: 0.3px;
}

.form-field label i {
  color: #c9a961;
  font-size: 14px;
}

.form-field input,
.form-field textarea {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #333;
  background: white;
  transition: all 0.3s ease;
}

.form-field input:focus,
.form-field textarea:focus {
  outline: none;
  border-color: #c9a961;
  box-shadow: 0 0 0 4px rgba(201, 169, 97, 0.1);
}

.form-field input:disabled,
.form-field textarea:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
  opacity: 0.6;
}

.form-field textarea {
  resize: vertical;
  min-height: 90px;
}

.form-field.has-error input,
.form-field.has-error textarea {
  border-color: #e74c3c;
}

/* Password Wrapper */
.password-wrapper {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
  padding: 8px;
  font-size: 16px;
  transition: color 0.3s ease;
}

.password-toggle:hover {
  color: #c9a961;
}

.password-toggle:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

/* Error Styles */
.field-error {
  font-family: 'Montserrat', sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: #e74c3c;
  display: flex;
  align-items: center;
  gap: 6px;
  animation: shake 0.3s ease;
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.error-banner {
  grid-column: 1 / -1;
  background: linear-gradient(135deg, #e74c3c, #c0392b);
  color: white;
  padding: 14px 18px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  font-weight: 500;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.error-banner i {
  font-size: 18px;
}

/* Submit Button */
.submit-button {
  grid-column: 1 / -1;
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #c9a961, #d4af37);
  color: white;
  border: none;
  border-radius: 12px;
  font-family: 'Montserrat', sans-serif;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 25px rgba(201, 169, 97, 0.3);
  margin-top: 10px;
}

.submit-button:hover:not(:disabled) {
  background: linear-gradient(135deg, #d4af37, #c9a961);
  transform: translateY(-2px);
  box-shadow: 0 15px 35px rgba(201, 169, 97, 0.4);
}

.submit-button:active:not(:disabled) {
  transform: translateY(0);
}

.submit-button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.submit-button i {
  margin-right: 8px;
}

.loading-state i {
  margin-right: 10px;
}

/* Form Footer */
.form-footer {
  grid-column: 1 / -1;
  text-align: center;
  margin-top: 15px;
  padding-top: 20px;
  border-top: 1px solid #e0e0e0;
}

.form-footer p {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #666;
}

.login-link {
  color: #c9a961;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.login-link:hover {
  color: #d4af37;
  gap: 10px;
}

.login-link i {
  font-size: 12px;
  transition: transform 0.3s ease;
}

.login-link:hover i {
  transform: translateX(3px);
}

/* Responsive Design */
@media (max-width: 1200px) {
  .register-layout {
    grid-template-columns: 1fr;
  }

  .brand-section {
    display: none;
  }

  .form-section {
    border-left: none;
  }
}

@media (max-width: 768px) {
  .form-container {
    padding: 35px 25px;
  }

  .register-form {
    grid-template-columns: 1fr;
  }

  .form-field {
    grid-column: 1 / -1 !important;
  }

  .form-header h2 {
    font-size: 28px;
  }

  .brand-title {
    font-size: 42px;
  }

  .benefits-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .form-section {
    padding: 20px;
  }

  .form-container {
    padding: 30px 20px;
    border-radius: 20px;
  }

  .form-header h2 {
    font-size: 24px;
  }
}
</style>