<template>
  <Layout>
    <!-- HERO -->
    <section class="cart-hero">
      <div class="hero-overlay"></div>
      <div class="container">
        <div class="hero-content">
          <div class="hero-icon">
            <i class="fas fa-shopping-bag"></i>
          </div>
          <h1>
            Your <span class="text-gold">Exclusive Cart</span>
          </h1>
          <p>Curated selection of premium building materials</p>
        </div>
      </div>
    </section>

    <!-- CONTENT -->
    <section class="cart-section">
      <div class="container">

        <!-- LOADING -->
        <div v-if="loading" class="loading-container">
          <div class="loading-spinner">
            <div class="spinner-ring"></div>
            <div class="spinner-ring"></div>
            <div class="spinner-ring"></div>
          </div>
          <p>Preparing your premium selection...</p>
        </div>

        <!-- ERROR -->
        <div v-else-if="error" class="error-container">
          <div class="error-icon">
            <i class="fas fa-exclamation-triangle"></i>
          </div>
          <h3>Unable to Load Cart</h3>
          <p>{{ error }}</p>
        </div>

        <!-- EMPTY -->
        <div v-else-if="!cartItems.length" class="empty-state">
          <div class="empty-icon">
            <i class="fas fa-shopping-cart"></i>
          </div>
          <h3>Your Cart Awaits</h3>
          <p>Start building your dream project with our premium materials</p>
          <router-link to="/products" class="btn btn-primary">
            <i class="fas fa-gem"></i>
            <span>Explore Collection</span>
          </router-link>
        </div>

        <!-- CART -->
        <div v-else class="cart-container">

          <!-- ITEMS -->
          <div class="cart-items-section">
            <div class="section-header">
              <h2>
                <i class="fas fa-box-open"></i>
                Selected Items
              </h2>
              <span class="item-count">{{ totalItems }} {{ totalItems === 1 ? 'Item' : 'Items' }}</span>
            </div>
            
            <div class="cart-items-list">
              <CartItem
                v-for="item in cartItems"
                :key="item.id"
                :item="item"
                @update-quantity="fetchCart"
                @remove-item="fetchCart"
              />
            </div>
          </div>

          <!-- SUMMARY -->
          <div class="cart-summary-section">
            <div class="cart-summary">
              
              <div class="summary-header">
                <i class="fas fa-file-invoice-dollar"></i>
                <h3>Order Summary</h3>
              </div>

              <div class="summary-divider"></div>

              <div class="summary-details">
                <div class="summary-row">
                  <span class="summary-label">
                    <i class="fas fa-shopping-basket"></i>
                    Subtotal ({{ totalItems }} items)
                  </span>
                  <span class="summary-value">{{ formatCurrency(subtotal) }}</span>
                </div>
              </div>

              <div class="summary-divider"></div>

              <div class="summary-total">
                <span class="total-label">Total Amount</span>
                <span class="total-value">{{ formatCurrency(subtotal) }}</span>
              </div>

              <button
                class="btn btn-primary btn-full btn-large"
                @click="openCheckoutPopup"
              >
                <i class="fas fa-lock"></i>
                <span>Secure Checkout</span>
              </button>

              <router-link to="/products" class="btn btn-secondary btn-full">
                <i class="fas fa-arrow-left"></i>
                <span>Continue Shopping</span>
              </router-link>

              <div class="security-badges">
                <div class="badge-item">
                  <i class="fas fa-shield-alt"></i>
                  <span>Secure Payment</span>
                </div>
                <div class="badge-item">
                  <i class="fas fa-truck"></i>
                  <span>Fast Delivery</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  </Layout>
</template>

<script>
import Swal from 'sweetalert2'
import api from '@/services/api'
import cartService from '@/services/cartService'
import CartItem from '@/components/cart/CartItem.vue'

export default {
  components: { CartItem },

  data() {
    return {
      cartItems: [],
      loading: false,
      error: null,
    }
  },

  computed: {
    totalItems() {
      return this.cartItems.reduce((sum, i) => sum + i.quantity, 0)
    },
    subtotal() {
      return this.cartItems.reduce(
        (sum, i) => sum + i.product.harga * i.quantity,
        0
      )
    },
    user() {
      return this.$pinia.state.value.auth.user
    }
  },

  mounted() {
    this.fetchCart()
  },

  methods: {
    async fetchCart() {
      this.loading = true
      try {
        const res = await cartService.getCart()

        this.cartItems = res.data.data.map(item => ({
          ...item,
          product: {
            ...item.product,
            gambar_url: `${import.meta.env.VITE_API_BASE_URL}/storage/${item.product.gambar}`
          }
        }))
      } catch (e) {
        this.error = 'Failed to load cart'
      } finally {
        this.loading = false
      }
    },

    formatCurrency(val) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
      }).format(val)
    },

    async openCheckoutPopup() {
      const u = this.user

      const { value: form } = await Swal.fire({
        title: '<i class="fas fa-shopping-bag" style="color: #B3A056; margin-right: 10px;"></i>Complete Your Order',
        width: 650,
        showCancelButton: true,
        confirmButtonText: '<i class="fas fa-check-circle"></i> Confirm Order',
        cancelButtonText: '<i class="fas fa-times"></i> Cancel',
        customClass: {
          popup: 'premium-popup',
          title: 'premium-title',
          confirmButton: 'premium-confirm-btn',
          cancelButton: 'premium-cancel-btn',
          htmlContainer: 'premium-content'
        },
        background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
        html: `
          <style>
            .premium-popup {
              border-radius: 20px !important;
              box-shadow: 0 20px 60px rgba(0,0,0,0.3) !important;
              border: 2px solid #B3A056;
            }
            .premium-title {
              color: #2a2b2d !important;
              font-size: 1.8rem !important;
              font-weight: 700 !important;
              padding: 20px 0 !important;
              border-bottom: 2px solid #B3A056;
              margin-bottom: 30px !important;
            }
            .premium-content {
              padding: 20px 40px !important;
            }
            .form-group {
              margin-bottom: 25px;
              text-align: left;
            }
            .form-label {
              display: block;
              color: #2a2b2d;
              font-weight: 600;
              margin-bottom: 8px;
              font-size: 0.95rem;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .form-label i {
              color: #B3A056;
              margin-right: 8px;
              width: 20px;
            }
            .premium-input, .premium-textarea, .premium-select {
              width: 100% !important;
              padding: 15px 20px !important;
              border: 2px solid #e0e0e0 !important;
              border-radius: 12px !important;
              font-size: 1rem !important;
              transition: all 0.3s !important;
              background: white !important;
              box-sizing: border-box !important;
              margin: 0 !important;
            }
            .premium-input:focus, .premium-textarea:focus, .premium-select:focus {
              outline: none !important;
              border-color: #B3A056 !important;
              box-shadow: 0 0 0 3px rgba(179, 160, 86, 0.1) !important;
              background: #fffef8 !important;
            }
            .premium-textarea {
              min-height: 100px !important;
              resize: vertical !important;
              font-family: inherit !important;
            }
            .premium-select {
              cursor: pointer !important;
              appearance: none !important;
              background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23B3A056' d='M6 9L1 4h10z'/%3E%3C/svg%3E") !important;
              background-repeat: no-repeat !important;
              background-position: right 20px center !important;
              padding-right: 50px !important;
            }
            .premium-confirm-btn {
              background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%) !important;
              border: none !important;
              padding: 15px 40px !important;
              border-radius: 12px !important;
              font-weight: 600 !important;
              font-size: 1.05rem !important;
              text-transform: uppercase !important;
              letter-spacing: 0.5px !important;
              box-shadow: 0 8px 25px rgba(179, 160, 86, 0.4) !important;
              transition: all 0.3s !important;
            }
            .premium-confirm-btn:hover {
              transform: translateY(-2px) !important;
              box-shadow: 0 12px 35px rgba(179, 160, 86, 0.6) !important;
            }
            .premium-cancel-btn {
              background: transparent !important;
              border: 2px solid #dc3545 !important;
              color: #dc3545 !important;
              padding: 15px 40px !important;
              border-radius: 12px !important;
              font-weight: 600 !important;
              font-size: 1.05rem !important;
              text-transform: uppercase !important;
              letter-spacing: 0.5px !important;
              transition: all 0.3s !important;
            }
            .premium-cancel-btn:hover {
              background: #dc3545 !important;
              color: white !important;
            }
            .swal2-validation-message {
              background: #fff3cd !important;
              border: 2px solid #ffc107 !important;
              border-radius: 10px !important;
              color: #856404 !important;
              font-weight: 600 !important;
              padding: 15px !important;
            }
          </style>
          <div class="form-group">
            <label class="form-label">
              <i class="fas fa-user"></i>
              Recipient Name
            </label>
            <input id="nama" class="premium-input" placeholder="Enter full name" value="${u?.name ?? ''}">
          </div>
          <div class="form-group">
            <label class="form-label">
              <i class="fas fa-phone"></i>
              Phone Number
            </label>
            <input id="no_hp" class="premium-input" placeholder="Enter phone number" value="${u?.no_hp ?? ''}">
          </div>
          <div class="form-group">
            <label class="form-label">
              <i class="fas fa-map-marker-alt"></i>
              Complete Address
            </label>
            <textarea id="alamat" class="premium-textarea" placeholder="Enter complete delivery address">${u?.alamat ?? ''}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">
              <i class="fas fa-shipping-fast"></i>
              Delivery Method
            </label>
            <select id="metode" class="premium-select">
              <option value="">Select delivery method</option>
              <option value="antar_toko">Diantar Toko</option>
              <option value="ekspedisi">Ekspedisi</option>
            </select>
          </div>
        `,
        preConfirm: () => {
          const nama = document.getElementById('nama').value
          const no_hp = document.getElementById('no_hp').value
          const alamat = document.getElementById('alamat').value
          const metode = document.getElementById('metode').value

          if (!nama || !no_hp || !alamat || !metode) {
            Swal.showValidationMessage('Please complete all required fields')
            return false
          }

          return { nama, no_hp, alamat, metode }
        }
      })

      if (!form) return

      await this.submitCheckout(form)
    },

    async submitCheckout(form) {
      try {
        // update profile user
        await api.put('/api/profile', {
          name: form.nama,
          no_hp: form.no_hp,
          alamat: form.alamat
        })

        // checkout
        const res = await api.post('/api/checkout', {
          alamat_pengiriman: `
Nama: ${form.nama}
No HP: ${form.no_hp}
Alamat: ${form.alamat}
          `,
          metode_pengiriman: form.metode
        })

        this.$router.push(`/payment/${res.data.data.pesanan_id}`)
      } catch (e) {
        Swal.fire({
          title: 'Order Failed',
          text: 'Unable to process your order. Please try again.',
          icon: 'error',
          confirmButtonText: 'Understood',
          customClass: {
            popup: 'premium-popup',
            confirmButton: 'premium-confirm-btn'
          },
          background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)'
        })
      }
    }
  }
}
</script>

<style scoped>
/* Hero Section */
.cart-hero {
  background: linear-gradient(135deg, #1a1b1d 0%, #2a2b2d 50%, #3a3b3d 100%);
  padding: 100px 30px 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 20% 50%, rgba(179, 160, 86, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 50%, rgba(179, 160, 86, 0.1) 0%, transparent 50%);
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 800px;
  margin: 0 auto;
}

.hero-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 30px;
  background: linear-gradient(135deg, #B3A056 0%, #d4c380 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 15px 50px rgba(179, 160, 86, 0.4);
  animation: float 3s ease-in-out infinite;
}

.hero-icon i {
  font-size: 3rem;
  color: white;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.hero-content h1 {
  font-size: 3.5rem;
  color: white;
  margin-bottom: 20px;
  font-weight: 800;
  letter-spacing: -1px;
}

.text-gold {
  background: linear-gradient(135deg, #B3A056 0%, #d4c380 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: none;
}

.hero-content p {
  font-size: 1.2rem;
  color: #BBBDBF;
  font-weight: 300;
  letter-spacing: 0.5px;
}

/* Main Section */
.cart-section {
  padding: 60px 0 100px;
  background: #f8f9fa;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 30px;
}

/* Loading State */
.loading-container {
  text-align: center;
  padding: 100px 20px;
}

.loading-spinner {
  position: relative;
  width: 80px;
  height: 80px;
  margin: 0 auto 30px;
}

.spinner-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 4px solid transparent;
  border-top-color: #B3A056;
  border-radius: 50%;
  animation: spin 1.5s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;
}

.spinner-ring:nth-child(2) {
  width: 70%;
  height: 70%;
  top: 15%;
  left: 15%;
  border-top-color: #d4c380;
  animation-delay: 0.3s;
}

.spinner-ring:nth-child(3) {
  width: 40%;
  height: 40%;
  top: 30%;
  left: 30%;
  border-top-color: #8a7840;
  animation-delay: 0.6s;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-container p {
  color: #48494C;
  font-size: 1.1rem;
  font-weight: 500;
}

/* Error State */
.error-container {
  text-align: center;
  padding: 100px 20px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
}

.error-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 30px;
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 30px rgba(220, 53, 69, 0.3);
}

.error-icon i {
  font-size: 3rem;
  color: white;
}

.error-container h3 {
  color: #48494C;
  font-size: 2rem;
  margin-bottom: 15px;
  font-weight: 700;
}

.error-container p {
  color: #65676a;
  font-size: 1.1rem;
}

/* Empty State */
.empty-state {
  text-align: center;
  padding: 100px 40px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
}

.empty-icon {
  width: 120px;
  height: 120px;
  margin: 0 auto 40px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px dashed #BBBDBF;
}

.empty-icon i {
  font-size: 4rem;
  color: #BBBDBF;
}

.empty-state h3 {
  color: #48494C;
  font-size: 2.2rem;
  margin-bottom: 15px;
  font-weight: 700;
}

.empty-state p {
  color: #65676a;
  font-size: 1.15rem;
  margin-bottom: 40px;
  line-height: 1.6;
}

/* Cart Container */
.cart-container {
  display: grid;
  grid-template-columns: 1.8fr 1fr;
  gap: 40px;
  margin-top: 0;
}

/* Cart Items Section */
.cart-items-section {
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 5px 30px rgba(0,0,0,0.08);
  border: 1px solid rgba(179, 160, 86, 0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 35px;
  padding-bottom: 25px;
  border-bottom: 2px solid #B3A056;
}

.section-header h2 {
  color: #2a2b2d;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 15px;
  font-size: 1.8rem;
  font-weight: 700;
}

.section-header i {
  color: #B3A056;
  font-size: 1.6rem;
}

.item-count {
  background: linear-gradient(135deg, #B3A056 0%, #d4c380 100%);
  color: white;
  padding: 8px 20px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
}

.cart-items-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Cart Summary */
.cart-summary-section {
  position: sticky;
  top: 30px;
  height: fit-content;
}

.cart-summary {
  background: linear-gradient(145deg, #2a2b2d 0%, #1a1b1d 100%);
  border-radius: 20px;
  padding: 40px;
  color: white;
  box-shadow: 0 15px 60px rgba(0,0,0,0.4);
  border: 1px solid rgba(179, 160, 86, 0.3);
}

.summary-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
}

.summary-header i {
  font-size: 2rem;
  color: #B3A056;
}

.summary-header h3 {
  color: white;
  font-size: 1.8rem;
  margin: 0;
  font-weight: 700;
}

.summary-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(179, 160, 86, 0.5) 50%, transparent 100%);
  margin: 25px 0;
}

.summary-details {
  margin: 30px 0;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 0;
  color: #BBBDBF;
  font-size: 1.05rem;
}

.summary-label {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 500;
}

.summary-label i {
  color: #B3A056;
  font-size: 1.1rem;
}

.summary-value {
  font-weight: 600;
  color: white;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px 0;
  margin: 25px 0;
  border-top: 2px solid rgba(179, 160, 86, 0.3);
  border-bottom: 2px solid rgba(179, 160, 86, 0.3);
}

.total-label {
  font-size: 1.3rem;
  font-weight: 700;
  color: #B3A056;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.total-value {
  font-size: 2rem;
  font-weight: 800;
  background: linear-gradient(135deg, #B3A056 0%, #d4c380 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 16px 40px;
  text-decoration: none;
  border-radius: 14px;
  font-weight: 600;
  font-size: 1.05rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: none;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn i {
  font-size: 1.1rem;
}

.btn-primary {
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  color: white;
  box-shadow: 0 10px 30px rgba(179, 160, 86, 0.4);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(179, 160, 86, 0.6);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.btn-secondary {
  background: transparent;
  color: #B3A056;
  border: 2px solid #B3A056;
}

.btn-secondary:hover {
  background: rgba(179, 160, 86, 0.15);
  transform: translateY(-2px);
}

.btn-full {
  width: 100%;
  margin-bottom: 15px;
}

.btn-large {
  padding: 20px 45px;
  font-size: 1.15rem;
}

/* Security Badges */
.security-badges {
  margin-top: 35px;
  padding-top: 30px;
  border-top: 1px solid rgba(255,255,255,0.15);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.badge-item {
  background: rgba(255,255,255,0.05);
  padding: 20px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  transition: all 0.3s;
  border: 1px solid rgba(179, 160, 86, 0.2);
}

.badge-item:hover {
  background: rgba(179, 160, 86, 0.15);
  transform: translateY(-3px);
  border-color: rgba(179, 160, 86, 0.4);
}

.badge-item i {
  font-size: 2rem;
  color: #B3A056;
}

.badge-item span {
  font-size: 0.85rem;
  color: #BBBDBF;
  text-align: center;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Responsive */
@media (max-width: 1200px) {
  .cart-container {
    grid-template-columns: 1.5fr 1fr;
  }
}

@media (max-width: 968px) {
  .cart-container {
    grid-template-columns: 1fr;
  }

  .cart-summary-section {
    position: static;
  }
}

@media (max-width: 640px) {
  .hero-content h1 {
    font-size: 2.2rem;
  }

  .hero-icon {
    width: 80px;
    height: 80px;
  }

  .hero-icon i {
    font-size: 2.5rem;
  }

  .cart-items-section,
  .cart-summary {
    padding: 25px;
  }

  .section-header {
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }

  .security-badges {
    grid-template-columns: 1fr;
  }
}
</style>