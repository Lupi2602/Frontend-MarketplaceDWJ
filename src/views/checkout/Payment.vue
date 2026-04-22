<template>
  <Layout>
    <!-- Hero Section -->
    <section class="payment-hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-icon">
            <i class="fas fa-credit-card"></i>
          </div>
          <h1>
            Payment <span class="text-gold">Confirmation</span>
          </h1>
          <p class="hero-subtitle">Secure checkout for your luxury items</p>
        </div>
      </div>
    </section>

    <!-- Main Payment Section -->
    <section class="payment-section">
      <div class="container">

        <!-- LOADING STATE -->
        <div v-if="loading" class="payment-state-container">
          <div class="loading-spinner">
            <div class="spinner"></div>
          </div>
          <p class="state-text">Loading your order details...</p>
        </div>

        <!-- ERROR STATE -->
        <div v-else-if="error" class="payment-state-container">
          <div class="error-icon">
            <i class="fas fa-exclamation-triangle"></i>
          </div>
          <p class="state-text error">{{ error }}</p>
          <button class="btn-retry" @click="fetchPesanan">
            <i class="fas fa-redo"></i> Try Again
          </button>
        </div>

        <!-- MAIN CONTENT -->
        <div v-else class="payment-content-wrapper">
          
          <!-- Left Side: Order Summary Card -->
          <div class="payment-card">
            <div class="card-header">
              <div class="header-icon">
                <i class="fas fa-receipt"></i>
              </div>
              <h3>Order Summary</h3>
            </div>

            <div class="order-details">
              
              <!-- Order ID -->
              <div class="detail-item highlight-item">
                <div class="detail-label">
                  <i class="fas fa-hashtag"></i>
                  <span>Order ID</span>
                </div>
                <div class="detail-value order-id">#{{ pesanan.id }}</div>
              </div>

              <!-- Shipping Method -->
              <div class="detail-item">
                <div class="detail-label">
                  <i class="fas fa-shipping-fast"></i>
                  <span>Shipping Method</span>
                </div>
                <div class="detail-value">
                  {{
                    pesanan.pengiriman
                      ? formatMetode(pesanan.pengiriman.metode_pengiriman)
                      : '-'
                  }}
                </div>
              </div>

              <div class="divider"></div>

              <!-- Subtotal -->
              <div class="detail-item">
                <div class="detail-label">
                  <span>Subtotal</span>
                </div>
                <div class="detail-value">{{ formatCurrency(subtotal) }}</div>
              </div>

              <!-- Shipping Cost -->
              <div class="detail-item">
                <div class="detail-label">
                  <span>Shipping Cost</span>
                </div>
                <div class="detail-value">
                  <span v-if="ongkir !== null" class="shipping-cost">
                    {{ formatCurrency(ongkir) }}
                  </span>
                  <span v-else class="pending-badge">
                    <i class="fas fa-clock"></i> Calculating...
                  </span>
                </div>
              </div>

              <div class="divider-bold"></div>

              <!-- Total -->
              <div class="detail-item total-item">
                <div class="detail-label">
                  <strong>Total Amount</strong>
                </div>
                <div class="detail-value total-value">
                  <strong>
                    {{ total !== null ? formatCurrency(total) : '-' }}
                  </strong>
                </div>
              </div>

            </div>

            <!-- Status Info Box -->
            <div v-if="!canPay" class="status-box">
              <div class="status-icon" :class="pesanan.payment_status !== 'belum_bayar' ? 'success' : 'pending'">
                <i :class="pesanan.payment_status !== 'belum_bayar' ? 'fas fa-check-circle' : 'fas fa-hourglass-half'"></i>
              </div>
              <div class="status-content">
                <h4 v-if="pesanan.payment_status !== 'belum_bayar'">Payment Completed</h4>
                <h4 v-else>Processing Your Order</h4>
                <p v-if="pesanan.payment_status !== 'belum_bayar'">
                  Your order has been successfully paid
                </p>
                <p v-else>
                  Our team is calculating the shipping cost. You'll be notified once it's ready.
                </p>
              </div>
            </div>

            <!-- Payment Button -->
            <button
              class="btn-payment"
              :class="{ 'disabled': !canPay || paying, 'active': canPay && !paying }"
              :disabled="!canPay || paying"
              @click="payNow"
            >
              <span v-if="paying" class="btn-content">
                <div class="btn-spinner"></div>
                Processing Payment...
              </span>
              <span v-else class="btn-content">
                <i class="fas fa-lock"></i>
                Proceed to Secure Payment
              </span>
            </button>
          </div>

          <!-- Right Side: Payment Info -->
          <div class="payment-info-card">
            <div class="info-header">
              <i class="fas fa-info-circle"></i>
              <h4>Payment Information</h4>
            </div>

            <div class="info-content">
              
              <div class="info-item">
                <div class="info-icon">
                  <i class="fas fa-credit-card"></i>
                </div>
                <div class="info-text">
                  <h5>Multiple Payment Methods</h5>
                  <p>We accept credit cards, bank transfer, and e-wallet payments</p>
                </div>
              </div>

              <div class="info-item">
                <div class="info-icon">
                  <i class="fas fa-lock"></i>
                </div>
                <div class="info-text">
                  <h5>Secure Transaction</h5>
                  <p>Your payment information is encrypted and secure</p>
                </div>
              </div>

              <div class="info-item">
                <div class="info-icon">
                  <i class="fas fa-headset"></i>
                </div>
                <div class="info-text">
                  <h5>24/7 Support</h5>
                  <p>Our customer service team is always ready to help</p>
                </div>
              </div>

              <div class="info-item">
                <div class="info-icon">
                  <i class="fas fa-undo"></i>
                </div>
                <div class="info-text">
                  <h5>Easy Refund Process</h5>
                  <p>Hassle-free refund if you change your mind</p>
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
import api from '@/services/api'

export default {
  name: 'Payment',

  data() {
    return {
      loading: true,
      error: null,
      paying: false,
      pesanan: null,
    }
  },

  computed: {
    // subtotal dari backend
    subtotal() {
      return this.pesanan ? Number(this.pesanan.total_harga) : 0
    },

    // ongkir null-safe
    ongkir() {
      return this.pesanan?.pengiriman?.ongkir ?? null
    },

    // total fix (anti NaN)
    total() {
      if (this.ongkir === null) return null
      return Number(this.subtotal) + Number(this.ongkir)
    },

    /**
     * 🔒 GUARD UTAMA PAYMENT
     * - ongkir sudah ada
     * - belum dibayar
     */
    canPay() {
      return (
        this.total !== null &&
        this.pesanan?.payment_status === 'belum_bayar'
      )
    }
  },

  mounted() {
    this.fetchPesanan()
  },

  methods: {
    async fetchPesanan() {
      this.loading = true
      this.error = null

      try {
        const res = await api.get(`/api/pesanan/${this.$route.params.id}`)
        this.pesanan = res.data.data
      } catch (e) {
        this.error = 'Order not found'
      } finally {
        this.loading = false
      }
    },

    formatCurrency(val) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
      }).format(val || 0)
    },

    formatMetode(val) {
      if (val === 'antar_toko') return 'Diantar Toko'
      if (val === 'ekspedisi') return 'Ekspedisi'
      return '-'
    },

    /**
     * 🔥 PAYMENT ACTION
     * Double guard:
     * - frontend
     * - backend
     */
    async payNow() {
      if (!this.canPay) return
      if (this.pesanan.payment_status !== 'belum_bayar') return

      this.paying = true

      try {
        const res = await api.post(`/api/pay/${this.pesanan.id}`)

        // SNAP MIDTRANS
        window.snap.pay(res.data.snap_token, {
          onSuccess: () => {
            alert('✅ Pembayaran berhasil! Silakan cek pesanan Anda.')

            // arahkan ke tab orders
            this.$router.push('/account/orders')
          },

          onPending: () => {
            alert('⏳ Pembayaran sedang diproses. Silakan cek pesanan Anda.')
            this.$router.push('/account/orders')
          },

          onError: () => {
            alert('❌ Pembayaran gagal. Silakan coba lagi.')
          }
        })

      } catch (e) {
        alert('Payment failed')
      } finally {
        this.paying = false
      }
    }
  }
}
</script>

<style scoped>
/* ========================================
   PAYMENT PAGE - LUXURY DESIGN
   Color Scheme: #48494C, #BBBDBF, #B3A056
   ======================================== */

:root {
  --primary-dark: #48494C;
  --primary-silver: #BBBDBF;
  --primary-gold: #B3A056;
  --gold-light: #d4c380;
  --gold-dark: #8a7840;
  --silver-light: #e8e9ea;
  --dark-light: #65676a;
  --bg-dark: #2a2b2d;
}

/* ========== HERO SECTION ========== */
.payment-hero {
  background: linear-gradient(135deg, var(--bg-dark) 0%, var(--primary-dark) 100%);
  padding: 60px 30px;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.payment-hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.15) 0%, transparent 70%);
  border-radius: 50%;
}

.payment-hero::after {
  content: '';
  position: absolute;
  bottom: -50%;
  left: -10%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.hero-content {
  position: relative;
  z-index: 1;
}

.hero-icon {
  width: 80px;
  height: 80px;
  background: rgba(179, 160, 86, 0.2);
  border: 3px solid var(--primary-gold);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 2rem;
  color: var(--primary-gold);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(179, 160, 86, 0.4);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 0 0 15px rgba(179, 160, 86, 0);
  }
}

.hero-content h1 {
  color: white;
  font-size: 2.5rem;
  margin-bottom: 10px;
  font-weight: 700;
  letter-spacing: 1px;
}

.text-gold {
  color: var(--primary-gold);
}

.hero-subtitle {
  color: var(--primary-silver);
  font-size: 1.1rem;
  margin: 0;
}

/* ========== PAYMENT SECTION ========== */
.payment-section {
  padding: 60px 30px;
  background: #fafafa;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

/* ========== LOADING & ERROR STATES ========== */
.payment-state-container {
  text-align: center;
  padding: 80px 20px;
}

.loading-spinner {
  margin-bottom: 30px;
}

.spinner {
  width: 60px;
  height: 60px;
  border: 4px solid var(--silver-light);
  border-top: 4px solid var(--primary-gold);
  border-radius: 50%;
  margin: 0 auto;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.state-text {
  font-size: 1.2rem;
  color: var(--primary-dark);
  margin: 0;
}

.state-text.error {
  color: #dc3545;
}

.error-icon {
  width: 80px;
  height: 80px;
  background: rgba(220, 53, 69, 0.1);
  border: 3px solid #dc3545;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 2rem;
  color: #dc3545;
}

.btn-retry {
  margin-top: 25px;
  padding: 12px 35px;
  background: var(--primary-dark);
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.btn-retry:hover {
  background: var(--primary-gold);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(179, 160, 86, 0.3);
}

/* ========== PAYMENT CONTENT WRAPPER ========== */
.payment-content-wrapper {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

/* ========== PAYMENT CARD (LEFT SIDE) ========== */
.payment-card {
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(179, 160, 86, 0.1);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 35px;
  padding-bottom: 20px;
  border-bottom: 2px solid var(--silver-light);
}

.header-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-light) 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
  box-shadow: 0 4px 15px rgba(179, 160, 86, 0.3);
}

.card-header h3 {
  font-size: 1.8rem;
  color: var(--primary-dark);
  margin: 0;
  font-weight: 700;
}

/* ========== ORDER DETAILS ========== */
.order-details {
  margin-bottom: 30px;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 0;
}

.detail-item.highlight-item {
  background: linear-gradient(90deg, rgba(179, 160, 86, 0.08) 0%, transparent 100%);
  padding: 20px;
  margin: -10px -20px 10px;
  border-radius: 12px;
  border-left: 4px solid var(--primary-gold);
}

.detail-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1rem;
  color: var(--dark-light);
}

.detail-label i {
  color: var(--primary-gold);
  font-size: 1.1rem;
  width: 20px;
}

.detail-value {
  font-size: 1.05rem;
  color: var(--primary-dark);
  font-weight: 600;
  text-align: right;
}

.order-id {
  color: var(--primary-gold);
  font-weight: 700;
  font-size: 1.2rem;
  letter-spacing: 1px;
}

.shipping-cost {
  color: var(--primary-gold);
  font-weight: 700;
}

.pending-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(255, 193, 7, 0.15);
  color: #f39c12;
  border-radius: 25px;
  font-size: 0.9rem;
  font-weight: 600;
}

.pending-badge i {
  animation: spin 2s linear infinite;
}

.divider {
  height: 1px;
  background: var(--silver-light);
  margin: 10px 0;
}

.divider-bold {
  height: 2px;
  background: linear-gradient(90deg, var(--primary-gold) 0%, var(--gold-light) 100%);
  margin: 20px 0;
}

.total-item {
  padding: 25px 0 0 0;
}

.total-item .detail-label strong {
  font-size: 1.3rem;
  color: var(--primary-dark);
}

.total-value {
  font-size: 1.8rem !important;
  color: var(--primary-gold) !important;
  font-weight: 800 !important;
}

/* ========== STATUS BOX ========== */
.status-box {
  display: flex;
  gap: 20px;
  padding: 25px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.05) 0%, rgba(187, 189, 191, 0.05) 100%);
  border-radius: 15px;
  border: 2px solid rgba(179, 160, 86, 0.2);
  margin-bottom: 30px;
}

.status-icon {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  flex-shrink: 0;
}

.status-icon.success {
  background: rgba(40, 167, 69, 0.15);
  color: #28a745;
  border: 3px solid #28a745;
}

.status-icon.pending {
  background: rgba(255, 193, 7, 0.15);
  color: #ffc107;
  border: 3px solid #ffc107;
}

.status-content h4 {
  font-size: 1.2rem;
  color: var(--primary-dark);
  margin: 0 0 8px 0;
  font-weight: 700;
}

.status-content p {
  font-size: 0.95rem;
  color: var(--dark-light);
  margin: 0;
  line-height: 1.6;
}

/* ========== PAYMENT BUTTON ========== */
.btn-payment {
  width: 100%;
  padding: 20px;
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--bg-dark) 100%);
  color: white;
  border: none;
  border-radius: 15px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.4s;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  position: relative;
  overflow: hidden;
}

.btn-payment::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-light) 100%);
  transition: left 0.4s;
  z-index: 0;
}

.btn-payment.active:hover::before {
  left: 0;
}

.btn-content {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.btn-payment.active:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(179, 160, 86, 0.4);
}

.btn-payment.disabled {
  background: var(--primary-silver);
  cursor: not-allowed;
  opacity: 0.6;
}

.btn-payment.disabled:hover {
  transform: none;
  box-shadow: none;
}

.btn-spinner {
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top: 3px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* ========== SECURITY BADGE ========== */
.security-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
  padding: 15px;
  background: rgba(40, 167, 69, 0.05);
  border-radius: 10px;
  color: #28a745;
  font-size: 0.9rem;
  font-weight: 600;
}

.security-badge i {
  font-size: 1.2rem;
}

/* ========== PAYMENT INFO CARD (RIGHT SIDE) ========== */
.payment-info-card {
  background: white;
  border-radius: 20px;
  padding: 35px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(179, 160, 86, 0.1);
  height: fit-content;
  position: sticky;
  top: 20px;
}

.info-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid var(--silver-light);
}

.info-header i {
  font-size: 1.5rem;
  color: var(--primary-gold);
}

.info-header h4 {
  font-size: 1.3rem;
  color: var(--primary-dark);
  margin: 0;
  font-weight: 700;
}

.info-content {
  margin-bottom: 30px;
}

.info-item {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
}

.info-item:last-child {
  margin-bottom: 0;
}

.info-icon {
  width: 45px;
  height: 45px;
  background: rgba(179, 160, 86, 0.1);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  color: var(--primary-gold);
  flex-shrink: 0;
}

.info-text h5 {
  font-size: 1rem;
  color: var(--primary-dark);
  margin: 0 0 5px 0;
  font-weight: 700;
}

.info-text p {
  font-size: 0.9rem;
  color: var(--dark-light);
  margin: 0;
  line-height: 1.5;
}

/* ========== PAYMENT PARTNERS ========== */
.payment-partners {
  padding-top: 25px;
  border-top: 2px solid var(--silver-light);
}

.partners-title {
  font-size: 0.85rem;
  color: var(--dark-light);
  text-align: center;
  margin-bottom: 15px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.partners-logos {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.partner-logo {
  background: var(--silver-light);
  padding: 12px;
  border-radius: 8px;
  text-align: center;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--dark-light);
  transition: all 0.3s;
}

.partner-logo:hover {
  background: rgba(179, 160, 86, 0.15);
  color: var(--primary-gold);
  transform: translateY(-2px);
}

/* ========== RESPONSIVE DESIGN ========== */
@media (max-width: 968px) {
  .payment-content-wrapper {
    grid-template-columns: 1fr;
  }

  .payment-info-card {
    position: static;
  }

  .hero-content h1 {
    font-size: 2rem;
  }

  .payment-card,
  .payment-info-card {
    padding: 30px 25px;
  }
}

@media (max-width: 640px) {
  .payment-section {
    padding: 40px 15px;
  }

  .payment-hero {
    padding: 40px 15px;
  }

  .hero-content h1 {
    font-size: 1.8rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }

  .payment-card,
  .payment-info-card {
    padding: 25px 20px;
  }

  .card-header h3 {
    font-size: 1.5rem;
  }

  .detail-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .detail-value {
    text-align: left;
  }

  .status-box {
    flex-direction: column;
    text-align: center;
  }

  .status-icon {
    margin: 0 auto;
  }

  .partners-logos {
    grid-template-columns: repeat(2, 1fr);
  }

  .btn-payment {
    font-size: 1rem;
    padding: 18px;
  }
}
</style>