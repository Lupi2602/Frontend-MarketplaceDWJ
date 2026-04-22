<template>
  <div class="order-detail-luxury">
    <div class="container-luxury">
      <!-- Header Section -->
      <div class="header-section">
        <div class="header-content">
          <button class="btn-back" @click="$router.go(-1)">
            <i class="fas fa-arrow-left"></i>
            <span>Kembali</span>
          </button>
          <div class="header-title">
            <h1>Detail Pesanan</h1>
            <p class="order-id">Order #{{ $route.params.id }}</p>
          </div>
        </div>
        <div class="header-decoration">
          <div class="decoration-line"></div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="loading-luxury">
        <div class="luxury-spinner">
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
        </div>
        <p class="loading-text">Memuat detail pesanan...</p>
      </div>

      <!-- Content -->
      <div v-else class="order-content">
        <!-- Order Status Card -->
        <div class="card-luxury status-card">
          <div class="card-header-luxury">
            <div class="card-icon status-icon">
              <i class="fas fa-clipboard-check"></i>
            </div>
            <h3>Status Pesanan</h3>
          </div>
          
          <div class="status-content">
            <!-- Status Badge -->
            <div class="status-badge-wrapper">
              <div :class="['status-badge', `status-${order.status}`]">
                <div class="status-badge-shine"></div>
                <i :class="getStatusIcon(order.status)"></i>
                <span>{{ statusLabel(order.status) }}</span>
              </div>
            </div>

            <!-- Order Info Grid -->
            <div class="info-grid">
              <div class="info-item">
                <div class="info-icon">
                  <i class="fas fa-truck"></i>
                </div>
                <div class="info-content">
                  <span class="info-label">Metode Pengiriman</span>
                  <span class="info-value">{{ metodeLabel(order.pengiriman?.metode_pengiriman) }}</span>
                </div>
              </div>

              <!-- Nomor Resi (Khusus Ekspedisi) -->
              <div 
                v-if="order.pengiriman?.metode_pengiriman === 'ekspedisi' && order.pengiriman?.nomor_resi"
                class="info-item tracking-info"
              >
                <div class="info-icon">
                  <i class="fas fa-barcode"></i>
                </div>
                <div class="info-content">
                  <span class="info-label">Nomor Resi</span>
                  <div class="tracking-number">
                    <span class="info-value">{{ order.pengiriman.nomor_resi }}</span>
                    <span v-if="order.pengiriman.kurir" class="courier-badge">
                      {{ order.pengiriman.kurir }}
                    </span>
                  </div>
                </div>
              </div>

              <!-- Alamat Pengiriman -->
              <div class="info-item address-item">
                <div class="info-icon">
                  <i class="fas fa-map-marker-alt"></i>
                </div>
                <div class="info-content">
                  <span class="info-label">Alamat Pengiriman</span>
                  <div class="address-text">{{ order.alamat_pengiriman }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Products Card -->
        <div class="card-luxury products-card">
          <div class="card-header-luxury">
            <div class="card-icon products-icon">
              <i class="fas fa-shopping-bag"></i>
            </div>
            <h3>Produk yang Dipesan</h3>
          </div>

          <div class="products-list">
            <div
              v-for="item in order.detail"
              :key="item.product_id"
              class="product-item"
            >
              <div class="product-info">
                <div class="product-image-placeholder">
                  <i class="fas fa-box"></i>
                </div>
                <div class="product-details">
                  <h4 class="product-name">{{ item.nama }}</h4>
                  <div class="product-meta">
                    <span class="product-qty">
                      <i class="fas fa-times"></i>
                      {{ item.qty }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="product-price">
                {{ formatCurrency(item.subtotal) }}
              </div>
            </div>
          </div>
        </div>

        <!-- Summary Card -->
        <div class="card-luxury summary-card">
          <div class="card-header-luxury">
            <div class="card-icon summary-icon">
              <i class="fas fa-receipt"></i>
            </div>
            <h3>Ringkasan Pembayaran</h3>
          </div>

          <div class="summary-content">
            <div class="summary-row">
              <span class="summary-label">
                <i class="fas fa-box"></i>
                Total Produk
              </span>
              <span class="summary-value">{{ formatCurrency(order.total_harga) }}</span>
            </div>

            <div v-if="order.pengiriman?.ongkir" class="summary-row">
              <span class="summary-label">
                <i class="fas fa-truck"></i>
                Ongkos Kirim
              </span>
              <span class="summary-value">{{ formatCurrency(order.pengiriman.ongkir) }}</span>
            </div>

            <div class="summary-divider"></div>

            <div class="summary-total">
              <span class="total-label">
                <i class="fas fa-money-bill-wave"></i>
                Total Pembayaran
              </span>
              <span class="total-value">{{ formatCurrency(order.total_bayar) }}</span>
            </div>
          </div>
        </div>

        <!-- Payment Button -->
        <div 
          v-if="order.payment_status === 'belum_bayar' && order.pengiriman?.ongkir"
          class="payment-action"
        >
          <button
            class="btn-pay-luxury"
            @click="$router.push(`/payment/${order.id}`)"
          >
            <span class="btn-content">
              <i class="fas fa-wallet"></i>
              <span>Bayar Sekarang</span>
            </span>
            <span class="btn-shine"></span>
          </button>
          <p class="payment-note">
            <i class="fas fa-info-circle"></i>
            Selesaikan pembayaran untuk memproses pesanan Anda
          </p>
        </div>
      </div>
    </div>

    <!-- Background Decoration -->
    <div class="bg-decoration">
      <div class="decoration-circle circle-1"></div>
      <div class="decoration-circle circle-2"></div>
    </div>
  </div>
</template>

<script>
import orderService from '@/services/orderService'

export default {
  data() {
    return {
      order: {},
      loading: false
    }
  },

  mounted() {
    this.fetchDetail()
  },

  methods: {
    async fetchDetail() {
      this.loading = true
      const res = await orderService.getOrderDetail(this.$route.params.id)
      this.order = res.data.data
      console.log('ORDER DETAIL RESPONSE:', res.data.data)
      this.loading = false
    },

    formatCurrency(val) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
      }).format(Number(val ?? 0))
    },

    metodeLabel(val) {
      return {
        antar_toko: 'Diantar Toko',
        ekspedisi: 'Ekspedisi'
      }[val] || '-'
    },

    statusLabel(status) {
      const map = {
        menunggu_ongkir: 'Menunggu Ongkir',
        dikemas: 'Dikemas',
        dikirim: 'Dikirim',
        selesai: 'Selesai',
        dibatalkan: 'Dibatalkan'
      }
      return map[status] || status
    },

    getStatusIcon(status) {
      const icons = {
        menunggu_ongkir: 'fas fa-clock',
        dikemas: 'fas fa-box',
        dikirim: 'fas fa-shipping-fast',
        selesai: 'fas fa-check-circle',
        dibatalkan: 'fas fa-times-circle'
      }
      return icons[status] || 'fas fa-info-circle'
    }
  }
}
</script>

<style scoped>
/* ========================================
   MAIN CONTAINER
   ======================================== */

.order-detail-luxury {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8f8f8 0%, #ffffff 100%);
  padding: 60px 0 100px;
  position: relative;
  overflow: hidden;
}

.container-luxury {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
  position: relative;
  z-index: 2;
}

/* ========================================
   HEADER SECTION
   ======================================== */

.header-section {
  margin-bottom: 50px;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 30px;
  margin-bottom: 20px;
}

.btn-back {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  background: #ffffff;
  border: 2px solid rgba(179, 160, 86, 0.2);
  border-radius: 50px;
  color: #2d2d2d;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-back:hover {
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  color: #ffffff;
  border-color: #B3A056;
  transform: translateX(-5px);
}

.btn-back i {
  font-size: 1rem;
}

.header-title h1 {
  font-size: 2.5rem;
  font-weight: 800;
  color: #2d2d2d;
  margin: 0 0 8px 0;
  background: linear-gradient(135deg, #2d2d2d 0%, #4a4a4a 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.order-id {
  font-size: 1rem;
  color: #65676a;
  margin: 0;
  font-weight: 500;
}

.header-decoration {
  position: relative;
  height: 3px;
  background: linear-gradient(90deg, #B3A056 0%, transparent 100%);
  border-radius: 2px;
  overflow: hidden;
}

.decoration-line {
  position: absolute;
  top: 0;
  left: 0;
  width: 50%;
  height: 100%;
  background: linear-gradient(90deg, transparent, #B3A056, transparent);
  animation: decorationSlide 2s infinite;
}

@keyframes decorationSlide {
  from { left: -50%; }
  to { left: 100%; }
}

/* ========================================
   LOADING STATE
   ======================================== */

.loading-luxury {
  text-align: center;
  padding: 100px 20px;
}

.luxury-spinner {
  display: inline-block;
  position: relative;
  width: 80px;
  height: 80px;
  margin-bottom: 30px;
}

.spinner-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 4px solid transparent;
  border-top-color: #B3A056;
  border-radius: 50%;
  animation: spinnerRotate 1.5s cubic-bezier(0.5, 0, 0.5, 1) infinite;
}

.spinner-ring:nth-child(1) {
  animation-delay: -0.45s;
  border-top-color: #B3A056;
}

.spinner-ring:nth-child(2) {
  animation-delay: -0.3s;
  border-top-color: rgba(179, 160, 86, 0.6);
}

.spinner-ring:nth-child(3) {
  animation-delay: -0.15s;
  border-top-color: rgba(179, 160, 86, 0.3);
}

@keyframes spinnerRotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-text {
  color: #65676a;
  font-size: 1.1rem;
  font-weight: 500;
}

/* ========================================
   CARD STYLING
   ======================================== */

.order-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.card-luxury {
  background: #ffffff;
  border-radius: 24px;
  padding: 40px;
  border: 1px solid rgba(0,0,0,0.06);
  box-shadow: 0 4px 20px rgba(0,0,0,0.04);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.card-luxury::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(179, 160, 86, 0.03), transparent);
  transition: left 0.6s;
}

.card-luxury:hover::before {
  left: 100%;
}

.card-luxury:hover {
  border-color: rgba(179, 160, 86, 0.15);
  box-shadow: 0 8px 30px rgba(0,0,0,0.08);
  transform: translateY(-5px);
}

.card-header-luxury {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid rgba(179, 160, 86, 0.1);
}

.card-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, rgba(179, 160, 86, 0.05) 100%);
  color: #B3A056;
  transition: all 0.3s;
}

.card-luxury:hover .card-icon {
  transform: scale(1.1) rotate(10deg);
}

.card-header-luxury h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d2d2d;
  margin: 0;
}

/* ========================================
   STATUS CARD
   ======================================== */

.status-content {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.status-badge-wrapper {
  display: flex;
  justify-content: center;
  padding: 20px 0;
}

.status-badge {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 16px 40px;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.15);
  transition: all 0.3s;
}

.status-badge:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(0,0,0,0.2);
}

.status-badge-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  animation: statusShine 3s infinite;
}

@keyframes statusShine {
  to { left: 100%; }
}

.status-badge i {
  font-size: 1.3rem;
}

/* Status Colors */
.status-menunggu_ongkir {
  background: linear-gradient(135deg, #ffc107 0%, #ff9800 100%);
  color: #1a1a1a;
}

.status-dikemas {
  background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);
  color: #ffffff;
}

.status-dikirim {
  background: linear-gradient(135deg, #9c27b0 0%, #7b1fa2 100%);
  color: #ffffff;
}

.status-selesai {
  background: linear-gradient(135deg, #4caf50 0%, #388e3c 100%);
  color: #ffffff;
}

.status-dibatalkan {
  background: linear-gradient(135deg, #f44336 0%, #d32f2f 100%);
  color: #ffffff;
}

/* Info Grid */
.info-grid {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 20px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.03) 0%, rgba(179, 160, 86, 0.01) 100%);
  border-radius: 16px;
  border: 1px solid rgba(179, 160, 86, 0.1);
  transition: all 0.3s;
}

.info-item:hover {
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.08) 0%, rgba(179, 160, 86, 0.03) 100%);
  border-color: rgba(179, 160, 86, 0.2);
  transform: translateX(5px);
}

.info-icon {
  width: 45px;
  height: 45px;
  border-radius: 12px;
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  color: #ffffff;
  flex-shrink: 0;
  box-shadow: 0 5px 15px rgba(179, 160, 86, 0.3);
}

.info-content {
  flex: 1;
}

.info-label {
  display: block;
  font-size: 0.85rem;
  color: #65676a;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.info-value {
  display: block;
  font-size: 1.1rem;
  color: #2d2d2d;
  font-weight: 600;
}

.tracking-number {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.courier-badge {
  display: inline-block;
  padding: 4px 12px;
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 700;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.address-text {
  font-size: 1rem;
  color: #2d2d2d;
  line-height: 1.6;
  white-space: pre-wrap;
  font-weight: 500;
}

/* ========================================
   PRODUCTS CARD
   ======================================== */

.products-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.product-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  background: linear-gradient(135deg, rgba(248, 248, 248, 0.8) 0%, rgba(255, 255, 255, 0.8) 100%);
  border-radius: 16px;
  border: 1px solid rgba(0,0,0,0.05);
  transition: all 0.3s;
}

.product-item:hover {
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.05) 0%, rgba(179, 160, 86, 0.02) 100%);
  border-color: rgba(179, 160, 86, 0.2);
  transform: translateX(5px);
}

.product-info {
  display: flex;
  align-items: center;
  gap: 20px;
  flex: 1;
}

.product-image-placeholder {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, rgba(179, 160, 86, 0.05) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #B3A056;
  flex-shrink: 0;
}

.product-details {
  flex: 1;
}

.product-name {
  font-size: 1.1rem;
  font-weight: 700;
  color: #2d2d2d;
  margin: 0 0 8px 0;
}

.product-meta {
  display: flex;
  align-items: center;
  gap: 15px;
}

.product-qty {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  background: rgba(179, 160, 86, 0.1);
  border-radius: 20px;
  font-size: 0.9rem;
  color: #B3A056;
  font-weight: 600;
}

.product-qty i {
  font-size: 0.7rem;
}

.product-price {
  font-size: 1.2rem;
  font-weight: 800;
  color: #B3A056;
  margin-left: 20px;
}

/* ========================================
   SUMMARY CARD
   ======================================== */

.summary-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: linear-gradient(135deg, rgba(248, 248, 248, 0.5) 0%, rgba(255, 255, 255, 0.5) 100%);
  border-radius: 12px;
}

.summary-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1rem;
  color: #65676a;
  font-weight: 600;
}

.summary-label i {
  color: #B3A056;
  font-size: 1.1rem;
}

.summary-value {
  font-size: 1.1rem;
  color: #2d2d2d;
  font-weight: 700;
}

.summary-divider {
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(179, 160, 86, 0.3), transparent);
  margin: 10px 0;
}

.summary-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 25px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, rgba(179, 160, 86, 0.05) 100%);
  border-radius: 16px;
  border: 2px solid rgba(179, 160, 86, 0.2);
}

.total-label {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.2rem;
  color: #2d2d2d;
  font-weight: 800;
}

.total-label i {
  font-size: 1.4rem;
  color: #B3A056;
}

.total-value {
  font-size: 1.8rem;
  font-weight: 900;
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ========================================
   PAYMENT ACTION
   ======================================== */

.payment-action {
  margin-top: 20px;
  text-align: center;
}

.btn-pay-luxury {
  position: relative;
  width: 100%;
  padding: 20px 40px;
  border: none;
  border-radius: 50px;
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  color: #ffffff;
  font-size: 1.2rem;
  font-weight: 700;
  cursor: pointer;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(179, 160, 86, 0.3);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.btn-content i {
  font-size: 1.3rem;
}

.btn-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
  transition: left 0.6s;
}

.btn-pay-luxury:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(179, 160, 86, 0.4);
}

.btn-pay-luxury:hover .btn-shine {
  left: 100%;
}

.btn-pay-luxury:active {
  transform: translateY(-1px);
}

.payment-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 15px;
  color: #65676a;
  font-size: 0.95rem;
  font-weight: 500;
}

.payment-note i {
  color: #B3A056;
}

/* ========================================
   BACKGROUND DECORATION
   ======================================== */

.bg-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
}

.decoration-circle {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.05) 0%, transparent 70%);
  animation: circleFloat 20s ease-in-out infinite;
}

.circle-1 {
  width: 400px;
  height: 400px;
  top: 10%;
  right: -100px;
  animation-delay: 0s;
}

.circle-2 {
  width: 300px;
  height: 300px;
  bottom: 10%;
  left: -100px;
  animation-delay: 10s;
}

@keyframes circleFloat {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.3;
  }
  50% {
    transform: translate(30px, -30px) scale(1.1);
    opacity: 0.5;
  }
}

/* ========================================
   RESPONSIVE DESIGN
   ======================================== */

@media (max-width: 768px) {
  .order-detail-luxury {
    padding: 40px 0 80px;
  }

  .header-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .header-title h1 {
    font-size: 2rem;
  }

  .btn-back {
    padding: 10px 20px;
    font-size: 0.9rem;
  }

  .card-luxury {
    padding: 25px;
    border-radius: 20px;
  }

  .card-header-luxury {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .card-icon {
    width: 45px;
    height: 45px;
    font-size: 1.3rem;
  }

  .card-header-luxury h3 {
    font-size: 1.3rem;
  }

  .status-badge {
    padding: 14px 30px;
    font-size: 1rem;
  }

  .info-item {
    flex-direction: column;
    align-items: flex-start;
    padding: 15px;
  }

  .product-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .product-price {
    margin-left: 0;
    align-self: flex-end;
  }

  .summary-row,
  .summary-total {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .summary-value,
  .total-value {
    align-self: flex-end;
  }

  .total-value {
    font-size: 1.5rem;
  }

  .btn-pay-luxury {
    padding: 18px 30px;
    font-size: 1.1rem;
  }
}

@media (max-width: 480px) {
  .container-luxury {
    padding: 0 15px;
  }

  .header-title h1 {
    font-size: 1.6rem;
  }

  .card-luxury {
    padding: 20px;
  }

  .status-badge {
    padding: 12px 24px;
    font-size: 0.9rem;
  }

  .product-info {
    gap: 12px;
  }

  .product-image-placeholder {
    width: 50px;
    height: 50px;
  }

  .product-name {
    font-size: 1rem;
  }

  .product-price {
    font-size: 1.1rem;
  }
}
</style>