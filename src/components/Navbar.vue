<template>
  <nav class="navbar-luxury">
    <!-- Top Bar dengan info kontak dan auth -->
    <div class="navbar-topbar">
      <div class="topbar-container">
        <div class="topbar-left">
          <a href="tel:+6281234567890" class="topbar-item">
            <i class="fas fa-phone-alt"></i>
            <span>+62 812-3456-7890</span>
          </a>
          <a href="mailto:info@dwj.com" class="topbar-item">
            <i class="fas fa-envelope"></i>
            <span>info@dwj.com</span>
          </a>
        </div>
        
        <div class="topbar-right">
          <template v-if="!authStore.isAuthenticated">
            <router-link to="/login" class="topbar-auth-link">
              <i class="fas fa-sign-in-alt"></i>
              <span>Login</span>
            </router-link>
            <span class="topbar-divider">|</span>
            <router-link to="/register" class="topbar-auth-link">
              <i class="fas fa-user-plus"></i>
              <span>Register</span>
            </router-link>
          </template>
          
          <template v-else>
            <div class="topbar-user">
              <i class="fas fa-user-circle"></i>
              <span>Welcome, <strong>{{ authStore.user?.name }}</strong></span>
            </div>
            <button @click="showLogoutModal = true" class="topbar-logout">
              <i class="fas fa-sign-out-alt"></i>
              <span>Logout</span>
            </button>
          </template>
        </div>
      </div>
    </div>

    <!-- Main Navigation -->
    <div class="navbar-main">
      <div class="navbar-container">
        <!-- Logo Section -->
        <router-link to="/" class="navbar-brand">
          <div class="brand-logo-container">
<img :src="logo" alt="DWJ Logo" class="brand-logo-img">
          </div>
          <div class="brand-text">
            <span class="brand-name">DWJ</span>
            <span class="brand-tagline">Bangun Rumah Anda Bersama Kami</span>
          </div>
        </router-link>
        
        <!-- Navigation Menu -->
        <ul class="navbar-menu">
          <li class="menu-item">
            <router-link to="/" class="menu-link">
              <span>HOME</span>
              <div class="menu-link-underline"></div>
            </router-link>
          </li>
          <li class="menu-item">
            <router-link to="/products" class="menu-link">
              <span>PRODUCTS</span>
              <div class="menu-link-underline"></div>
            </router-link>
          </li>
          <li class="menu-item">
            <router-link to="/about" class="menu-link">
              <span>ABOUT</span>
              <div class="menu-link-underline"></div>
            </router-link>
          </li>
          <li class="menu-item">
            <router-link to="/contact" class="menu-link">
              <span>CONTACT</span>
              <div class="menu-link-underline"></div>
            </router-link>
          </li>
        </ul>
        
        <!-- Right Actions -->
        <div class="navbar-actions">
          <!-- Account Icon - only when logged in -->
          <router-link 
            v-if="authStore.isAuthenticated" 
            to="/account" 
            class="action-btn"
          >
            <i class="fas fa-user"></i>
          </router-link>
          
          <!-- Cart Icon -->
          <router-link 
            v-if="authStore.isAuthenticated" 
            to="/cart"
            class="action-btn cart-btn"
          >
            <i class="fas fa-shopping-bag"></i>
            <span v-if="cartCount > 0" class="cart-badge">{{ cartCount }}</span>
          </router-link>
          
          <a 
            v-else 
            href="#" 
            @click.prevent="showLoginModal = true"
            class="action-btn cart-btn"
          >
            <i class="fas fa-shopping-bag"></i>
            <span class="cart-badge">0</span>
          </a>
        </div>
      </div>
    </div>

    <!-- Elegant separator line -->
    <div class="navbar-separator"></div>
  </nav>

  <!-- Logout Confirmation Modal -->
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="showLogoutModal" class="modal-overlay" @click="showLogoutModal = false">
        <Transition name="modal-scale">
          <div v-if="showLogoutModal" class="modal-box" @click.stop>
            <div class="modal-icon logout-icon">
              <i class="fas fa-sign-out-alt"></i>
            </div>
            <h3 class="modal-title">Logout Confirmation</h3>
            <p class="modal-message">Are you sure you want to logout from your account?</p>
            <div class="modal-buttons">
              <button @click="showLogoutModal = false" class="modal-btn btn-cancel">
                <i class="fas fa-times"></i>
                <span>Cancel</span>
              </button>
              <button @click="handleLogout" class="modal-btn btn-logout">
                <i class="fas fa-check"></i>
                <span>Yes, Logout</span>
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>

  <!-- Login Required Modal -->
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="showLoginModal" class="modal-overlay" @click="showLoginModal = false">
        <Transition name="modal-scale">
          <div v-if="showLoginModal" class="modal-box" @click.stop>
            <div class="modal-icon login-icon">
              <i class="fas fa-shopping-cart"></i>
            </div>
            <h3 class="modal-title">Login Required</h3>
            <p class="modal-message">Please login to access your shopping cart and enjoy exclusive features!</p>
            <div class="modal-buttons">
              <button @click="showLoginModal = false" class="modal-btn btn-cancel">
                <i class="fas fa-times"></i>
                <span>Cancel</span>
              </button>
              <button @click="redirectToLogin" class="modal-btn btn-login">
                <i class="fas fa-sign-in-alt"></i>
                <span>Login Now</span>
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import cartService from '@/services/cartService'
import logo from '@/assets/images/logo.png'

const router = useRouter()
const authStore = useAuthStore()
const cartCount = ref(0)
const showLogoutModal = ref(false)
const showLoginModal = ref(false)

const loadCartCount = async () => {
  if (!authStore.isAuthenticated) {
    cartCount.value = 0
    return
  }
  
  try {
    const res = await cartService.getCart()
    const items = res.data.data || []
    cartCount.value = items.reduce((sum, item) => sum + item.quantity, 0)
  } catch (error) {
    console.error('Error loading cart:', error)
    cartCount.value = 0
  }
}

const handleLogout = async () => {
  await authStore.logout()
  cartCount.value = 0
  showLogoutModal.value = false
  router.push('/')
}

const redirectToLogin = () => {
  showLoginModal.value = false
  router.push({ name: 'Login', query: { redirect: '/cart' } })
}

onMounted(async () => {
  await authStore.checkAuth()
  await loadCartCount()
})
</script>

<style scoped>
/* ========================================
   LUXURY NAVBAR STYLES
   ======================================== */

.navbar-luxury {
  position: sticky;
  top: 0;
  z-index: 9999;
  background: linear-gradient(135deg, #48494C 0%, #2a2b2d 100%);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
}

/* ========== TOP BAR ========== */
.navbar-topbar {
  background: rgba(42, 43, 45, 0.95);
  border-bottom: 1px solid rgba(179, 160, 86, 0.2);
  backdrop-filter: blur(10px);
}

.topbar-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 10px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.topbar-left,
.topbar-right {
  display: flex;
  align-items: center;
  gap: 25px;
}

.topbar-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #BBBDBF;
  text-decoration: none;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  padding: 4px 0;
}

.topbar-item:hover {
  color: #B3A056;
}

.topbar-item i {
  font-size: 0.85rem;
}

.topbar-auth-link {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #BBBDBF;
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 500;
  transition: all 0.3s ease;
  padding: 4px 12px;
  border-radius: 4px;
}

.topbar-auth-link:hover {
  color: #B3A056;
  background: rgba(179, 160, 86, 0.1);
}

.topbar-divider {
  color: rgba(187, 189, 191, 0.3);
  font-size: 0.875rem;
}

.topbar-user {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #B3A056;
  font-size: 0.875rem;
}

.topbar-user i {
  font-size: 1rem;
}

.topbar-user strong {
  font-weight: 600;
}

.topbar-logout {
  display: flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: #BBBDBF;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 4px 12px;
  border-radius: 4px;
}

.topbar-logout:hover {
  color: #B3A056;
  background: rgba(179, 160, 86, 0.1);
}

/* ========== MAIN NAVBAR ========== */
.navbar-main {
  padding: 18px 0;
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 50px;
}

/* ========== BRAND / LOGO ========== */
.navbar-brand {
  display: flex;
  align-items: center;
  gap: 15px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.navbar-brand:hover {
  transform: translateY(-2px);
}

.brand-logo-container {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 15px rgba(179, 160, 86, 0.3);
  position: relative;
  overflow: hidden;
}

.brand-logo-container::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transform: rotate(45deg);
  animation: shimmer 3s infinite;
}

@keyframes shimmer {
  0% {
    transform: translateX(-100%) translateY(-100%) rotate(45deg);
  }
  100% {
    transform: translateX(100%) translateY(100%) rotate(45deg);
  }
}

.brand-logo-img {
  width: 35px;
  height: 35px;
  object-fit: contain;
  filter: brightness(0) invert(1);
  position: relative;
  z-index: 1;
}

.brand-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.brand-name {
  font-size: 1.75rem;
  font-weight: 700;
  color: #B3A056;
  letter-spacing: 3px;
  line-height: 1;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.brand-tagline {
  font-size: 0.7rem;
  color: #BBBDBF;
  letter-spacing: 2px;
  text-transform: uppercase;
  font-weight: 400;
}

/* ========== NAVIGATION MENU ========== */
.navbar-menu {
  display: flex;
  list-style: none;
  gap: 45px;
  margin: 0;
  padding: 0;
  flex: 1;
  justify-content: center;
}

.menu-item {
  position: relative;
}

.menu-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #ffffff;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  letter-spacing: 1.5px;
  transition: all 0.3s ease;
  padding: 8px 0;
  position: relative;
}

.menu-link span {
  position: relative;
  z-index: 1;
}

.menu-link-underline {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #B3A056 0%, #d4c380 100%);
  transition: width 0.4s ease;
  box-shadow: 0 2px 8px rgba(179, 160, 86, 0.4);
}

.menu-link:hover {
  color: #B3A056;
}

.menu-link:hover .menu-link-underline {
  width: 100%;
}

.menu-link.router-link-active,
.menu-link.router-link-exact-active {
  color: #B3A056;
}

.menu-link.router-link-active .menu-link-underline,
.menu-link.router-link-exact-active .menu-link-underline {
  width: 100%;
}

/* ========== ACTION BUTTONS ========== */
.navbar-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.action-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: rgba(179, 160, 86, 0.1);
  border: 1px solid rgba(179, 160, 86, 0.3);
  color: #B3A056;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  position: relative;
  backdrop-filter: blur(5px);
}

.action-btn:hover {
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  color: #ffffff;
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(179, 160, 86, 0.4);
  border-color: #B3A056;
}

.action-btn i {
  font-size: 1.1rem;
}

.cart-btn {
  position: relative;
}

.cart-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  color: #ffffff;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  font-size: 0.7rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(179, 160, 86, 0.5);
  border: 2px solid #48494C;
}

/* ========== ELEGANT SEPARATOR ========== */
.navbar-separator {
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(179, 160, 86, 0.3) 20%,
    rgba(179, 160, 86, 0.6) 50%,
    rgba(179, 160, 86, 0.3) 80%,
    transparent 100%
  );
  box-shadow: 0 1px 3px rgba(179, 160, 86, 0.2);
}

/* ========================================
   ELEGANT MODAL STYLES
   ======================================== */

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999;
  padding: 20px;
}

.modal-box {
  background: linear-gradient(135deg, #2a2b2d 0%, #48494C 100%);
  border-radius: 20px;
  padding: 45px 40px;
  max-width: 480px;
  width: 100%;
  box-shadow: 0 25px 70px rgba(0, 0, 0, 0.6),
              0 0 0 1px rgba(179, 160, 86, 0.3);
  text-align: center;
  position: relative;
  overflow: hidden;
}

.modal-box::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: linear-gradient(90deg, #B3A056 0%, #d4c380 50%, #B3A056 100%);
}

.modal-box::after {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.1) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.modal-icon {
  width: 90px;
  height: 90px;
  margin: 0 auto 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  position: relative;
  z-index: 1;
  animation: modalIconPulse 2s ease-in-out infinite;
}

.logout-icon {
  background: linear-gradient(135deg, rgba(255, 107, 107, 0.2) 0%, rgba(238, 90, 82, 0.2) 100%);
  border: 3px solid rgba(255, 107, 107, 0.6);
  color: #ff6b6b;
  box-shadow: 0 0 30px rgba(255, 107, 107, 0.3);
}

.login-icon {
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.2) 0%, rgba(138, 120, 64, 0.2) 100%);
  border: 3px solid rgba(179, 160, 86, 0.6);
  color: #B3A056;
  box-shadow: 0 0 30px rgba(179, 160, 86, 0.3);
}

@keyframes modalIconPulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.modal-title {
  font-size: 2rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 18px;
  letter-spacing: 1px;
  position: relative;
  z-index: 1;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.3);
}

.modal-message {
  font-size: 1.05rem;
  color: #BBBDBF;
  margin-bottom: 40px;
  line-height: 1.7;
  position: relative;
  z-index: 1;
}

.modal-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  position: relative;
  z-index: 1;
}

.modal-btn {
  padding: 15px 32px;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 10px;
  letter-spacing: 0.5px;
  position: relative;
  overflow: hidden;
}

.modal-btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  transform: translate(-50%, -50%);
  transition: width 0.4s ease, height 0.4s ease;
}

.modal-btn:hover::before {
  width: 300%;
  height: 300%;
}

.modal-btn span,
.modal-btn i {
  position: relative;
  z-index: 1;
}

.btn-cancel {
  background: rgba(187, 189, 191, 0.2);
  color: #BBBDBF;
  border: 2px solid rgba(187, 189, 191, 0.4);
}

.btn-cancel:hover {
  background: rgba(187, 189, 191, 0.35);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
  border-color: rgba(187, 189, 191, 0.6);
}

.btn-logout {
  background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%);
  color: #ffffff;
  box-shadow: 0 6px 25px rgba(255, 107, 107, 0.4);
}

.btn-logout:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 35px rgba(255, 107, 107, 0.6);
}

.btn-login {
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  color: #ffffff;
  box-shadow: 0 6px 25px rgba(179, 160, 86, 0.4);
}

.btn-login:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 35px rgba(179, 160, 86, 0.6);
}

/* Modal Animations */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all 0.3s ease;
}

.modal-scale-enter-from {
  transform: scale(0.7);
  opacity: 0;
}

.modal-scale-leave-to {
  transform: scale(0.9);
  opacity: 0;
}

/* ========== RESPONSIVE ========== */
@media (max-width: 1200px) {
  .navbar-menu {
    gap: 30px;
  }
  
  .menu-link {
    font-size: 0.9rem;
  }
}

@media (max-width: 968px) {
  .topbar-container {
    padding: 10px 25px;
  }
  
  .navbar-container {
    padding: 0 25px;
    gap: 30px;
  }
  
  .navbar-menu {
    gap: 25px;
  }
  
  .brand-name {
    font-size: 1.5rem;
  }
  
  .topbar-item span,
  .topbar-auth-link span {
    display: none;
  }
}

@media (max-width: 768px) {
  .navbar-topbar {
    display: none;
  }
  
  .navbar-menu {
    display: none;
  }
  
  .navbar-container {
    justify-content: space-between;
  }
  
  .brand-tagline {
    display: none;
  }
  
  .modal-box {
    padding: 35px 25px;
  }
  
  .modal-title {
    font-size: 1.5rem;
  }
  
  .modal-message {
    font-size: 0.95rem;
  }
  
  .modal-buttons {
    flex-direction: column;
  }
  
  .modal-btn {
    width: 100%;
    justify-content: center;
  }
}
.navbar-container {
  width: 100%;
  padding-left: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}


/* Logo kiri */
.navbar-brand {
  flex-shrink: 0;
}

/* Menu benar-benar center layar */
.navbar-menu {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 45px;
  list-style: none;
  margin: 0;
  padding: 0;
}

/* Action kanan */
.navbar-actions {
  margin-left: auto;
}

</style>
