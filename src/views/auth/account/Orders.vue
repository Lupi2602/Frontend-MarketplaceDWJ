<template>
  <div class="orders-page-luxury">
    <!-- Background Decoration -->
    <div class="bg-decoration">
      <div class="decoration-circle circle-1"></div>
      <div class="decoration-circle circle-2"></div>
    </div>

    <div class="container-luxury">
      <!-- Page Header -->
      <div class="page-header-luxury">
        <div class="header-content">
          <div class="header-icon">
            <i class="fas fa-shopping-bag"></i>
          </div>
          <div class="header-text">
            <h1>Pesanan Saya</h1>
            <p>Kelola dan pantau semua pesanan Anda</p>
          </div>
        </div>
        <div class="header-decoration">
          <div class="decoration-line"></div>
        </div>
      </div>

      <!-- Tabs Navigation -->
      <div class="tabs-luxury">
        <div class="tabs-container">
          <button
            v-for="tab in tabs"
            :key="tab.key"
            :class="['tab-btn-luxury', { active: activeTab === tab.key }]"
            @click="changeTab(tab.key)"
          >
            <span class="tab-label">{{ tab.label }}</span>
            <span class="tab-indicator"></span>
          </button>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="loading-luxury">
        <div class="luxury-spinner">
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
          <div class="spinner-ring"></div>
        </div>
        <p class="loading-text">Memuat pesanan Anda...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="orders.length === 0" class="empty-state-luxury">
        <div class="empty-icon">
          <i class="fas fa-inbox"></i>
        </div>
        <h3>Tidak Ada Pesanan</h3>
        <p>Belum ada pesanan di tab ini</p>
        <router-link to="/products" class="btn-luxury btn-luxury-primary">
          <span class="btn-content">
            <i class="fas fa-shopping-cart"></i>
            <span>Mulai Belanja</span>
          </span>
        </router-link>
      </div>

      <!-- Orders List -->
      <div v-else class="orders-grid-luxury">
        <div
          v-for="order in orders"
          :key="order.id"
          class="order-card-luxury"
        >
          <!-- Card Header -->
          <div class="card-header">
            <div class="order-info-top">
              <div class="order-number">
                <i class="fas fa-receipt"></i>
                <span class="order-id">#{{ order.id }}</span>
              </div>
              <div class="order-date">
                <i class="fas fa-calendar-alt"></i>
                <span>{{ order.tanggal }}</span>
              </div>
            </div>
          </div>

          <!-- Card Body -->
          <div class="card-body">
            <!-- Status and Item Count -->
            <div class="status-row">
              <div :class="['status-badge-luxury', statusClass(order)]">
                <div class="status-icon">
                  <i :class="getStatusIcon(order)"></i>
                </div>
                <span>{{ statusLabel(order) }}</span>
              </div>
              <div class="item-count-badge">
                <i class="fas fa-box"></i>
                <span>{{ order.jumlah_item }} item</span>
              </div>
            </div>

            <!-- Price Info -->
            <div class="price-section">
              <div class="price-label">
                <i class="fas fa-tag"></i>
                <span>Total Belanja</span>
              </div>
              <div class="price-value">
                {{ formatCurrency(order.total_harga) }}
              </div>
            </div>
          </div>

          <!-- Card Footer -->
          <div class="card-footer">
            <button class="btn-action btn-detail" @click="goDetail(order.id)">
              <i class="fas fa-eye"></i>
              <span>Lihat Detail</span>
            </button>

            <!-- BAYAR -->
            <button
              v-if="order.payment_status === 'belum_bayar'"
              class="btn-action btn-payment"
              @click="goPayment(order.id)"
            >
              <i class="fas fa-wallet"></i>
              <span>Bayar Sekarang</span>
            </button>

            <!-- BATAL -->
            <button
              v-if="order.payment_status === 'belum_bayar' && order.status === 'menunggu_ongkir'"
              class="btn-action btn-cancel"
              @click="cancelOrder(order.id)"
            >
              <i class="fas fa-times-circle"></i>
              <span>Batalkan</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import orderService from '@/services/orderService'

export default {
  data() {
    return {
      activeTab: 'menunggu_ongkir',
      orders: [],
      loading: false,

      tabs: [
        { key: 'menunggu_ongkir', label: 'Menunggu Ongkir' },
        { key: 'belum_bayar', label: 'Belum Bayar' },
        { key: 'dikemas', label: 'Dikemas' },
        { key: 'dikirim', label: 'Dikirim' },
        { key: 'selesai', label: 'Selesai' },
        { key: 'dibatalkan', label: 'Dibatalkan' },
      ]
    }
  },

  mounted() {
    this.fetchOrders()
  },

  methods: {
    async changeTab(tab) {
      this.activeTab = tab
      await this.fetchOrders()
    },

    async fetchOrders() {
      this.loading = true
      try {
        const res = await orderService.getMyOrders(this.activeTab)
        this.orders = res.data.data || []
      } catch (e) {
        this.orders = []
      } finally {
        this.loading = false
      }
    },

    goDetail(id) {
      this.$router.push(`/account/orders/${id}`)
    },

    goPayment(id) {
      this.$router.push(`/payment/${id}`)
    },

    async cancelOrder(id) {
      if (!confirm('Apakah Anda yakin ingin membatalkan pesanan ini?')) return

      try {
        await orderService.cancelOrder(id)
        alert('Pesanan berhasil dibatalkan')
        await this.fetchOrders()
      } catch (e) {
        alert(e.response?.data?.message || 'Gagal membatalkan pesanan')
      }
    },

    statusLabel(order) {
      if (order.payment_status === 'belum_bayar') {
        return 'Belum Bayar'
      }

      return {
        menunggu_ongkir: 'Menunggu Ongkir',
        dikemas: 'Dikemas',
        dikirim: 'Dikirim',
        selesai: 'Selesai',
        dibatalkan: 'Dibatalkan',
      }[order.status] || order.status
    },

    statusClass(order) {
      if (order.payment_status === 'belum_bayar') {
        return 'status-info'
      }

      return {
        dikemas: 'status-primary',
        dikirim: 'status-secondary',
        selesai: 'status-gray',
        dibatalkan: 'status-danger',
      }[order.status] || ''
    },

    getStatusIcon(order) {
      if (order.payment_status === 'belum_bayar') {
        return 'fas fa-clock'
      }

      return {
        menunggu_ongkir: 'fas fa-truck',
        dikemas: 'fas fa-box',
        dikirim: 'fas fa-shipping-fast',
        selesai: 'fas fa-check-circle',
        dibatalkan: 'fas fa-times-circle',
      }[order.status] || 'fas fa-info-circle'
    },

    formatCurrency(val) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
      }).format(val || 0)
    }
  }
}
</script>

<style scoped>
/* ========================================
   MAIN CONTAINER
   ======================================== */

.orders-page-luxury {
  min-height: 100vh;
  background: linear-gradient(180deg, #f8f8f8 0%, #ffffff 100%);
  padding: 60px 0 100px;
  position: relative;
  overflow: hidden;
}

.container-luxury {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  position: relative;
  z-index: 2;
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
   PAGE HEADER
   ======================================== */

.page-header-luxury {
  margin-bottom: 50px;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 25px;
  margin-bottom: 20px;
}

.header-icon {
  width: 70px;
  height: 70px;
  border-radius: 20px;
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: #ffffff;
  box-shadow: 0 10px 30px rgba(179, 160, 86, 0.3);
  animation: headerIconFloat 3s ease-in-out infinite;
}

@keyframes headerIconFloat {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.header-text h1 {
  font-size: 2.8rem;
  font-weight: 800;
  color: #2d2d2d;
  margin: 0 0 8px 0;
  background: linear-gradient(135deg, #2d2d2d 0%, #4a4a4a 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-text p {
  font-size: 1.1rem;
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
   TABS NAVIGATION
   ======================================== */

.tabs-luxury {
  margin-bottom: 50px;
  position: relative;
}

.tabs-container {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  background: #ffffff;
  padding: 20px;
  border-radius: 20px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.04);
  border: 1px solid rgba(0,0,0,0.06);
}

.tab-btn-luxury {
  position: relative;
  padding: 14px 28px;
  border: 2px solid rgba(179, 160, 86, 0.2);
  border-radius: 50px;
  background: transparent;
  color: #65676a;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  white-space: nowrap;
}

.tab-label {
  position: relative;
  z-index: 2;
}

.tab-indicator {
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 3px;
  background: #B3A056;
  transform: translateX(-50%);
  transition: width 0.3s;
}

.tab-btn-luxury:hover {
  background: rgba(179, 160, 86, 0.05);
  border-color: rgba(179, 160, 86, 0.4);
  color: #2d2d2d;
  transform: translateY(-2px);
}

.tab-btn-luxury.active {
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  color: #ffffff;
  border-color: #B3A056;
  box-shadow: 0 8px 20px rgba(179, 160, 86, 0.3);
  transform: translateY(-2px);
}

.tab-btn-luxury.active .tab-indicator {
  width: 100%;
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
   EMPTY STATE
   ======================================== */

.empty-state-luxury {
  text-align: center;
  padding: 100px 20px;
  background: #ffffff;
  border-radius: 24px;
  border: 1px solid rgba(0,0,0,0.06);
  box-shadow: 0 4px 20px rgba(0,0,0,0.04);
}

.empty-icon {
  width: 120px;
  height: 120px;
  margin: 0 auto 30px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, rgba(179, 160, 86, 0.05) 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.5rem;
  color: #B3A056;
}

.empty-state-luxury h3 {
  font-size: 1.8rem;
  font-weight: 700;
  color: #2d2d2d;
  margin: 0 0 15px 0;
}

.empty-state-luxury p {
  font-size: 1.1rem;
  color: #65676a;
  margin: 0 0 30px 0;
}

.btn-luxury {
  position: relative;
  padding: 16px 36px;
  border: none;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.btn-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-luxury-primary {
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  color: #ffffff;
  box-shadow: 0 10px 30px rgba(179, 160, 86, 0.3);
}

.btn-luxury-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(179, 160, 86, 0.4);
}

/* ========================================
   ORDERS GRID
   ======================================== */

.orders-grid-luxury {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(380px, 1fr));
  gap: 30px;
}

/* ========================================
   ORDER CARD
   ======================================== */

.order-card-luxury {
  background: #ffffff;
  border-radius: 24px;
  border: 1px solid rgba(0,0,0,0.06);
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 20px rgba(0,0,0,0.04);
  position: relative;
}

.order-card-luxury::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #B3A056 0%, #8B7A3E 100%);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s;
}

.order-card-luxury:hover::before {
  transform: scaleX(1);
}

.order-card-luxury:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 35px rgba(0,0,0,0.1);
  border-color: rgba(179, 160, 86, 0.2);
}

/* Card Header */
.card-header {
  padding: 25px 25px 20px;
  background: linear-gradient(135deg, rgba(248, 248, 248, 0.8) 0%, rgba(255, 255, 255, 0.8) 100%);
  border-bottom: 1px solid rgba(0,0,0,0.06);
}

.order-info-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-number {
  display: flex;
  align-items: center;
  gap: 10px;
}

.order-number i {
  color: #B3A056;
  font-size: 1.2rem;
}

.order-id {
  font-size: 1.2rem;
  font-weight: 800;
  color: #2d2d2d;
  letter-spacing: 0.5px;
}

.order-date {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: #65676a;
  font-weight: 500;
}

.order-date i {
  color: #B3A056;
  font-size: 1rem;
}

/* Card Body */
.card-body {
  padding: 25px;
}

.status-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  gap: 15px;
  flex-wrap: wrap;
}

.status-badge-luxury {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  transition: all 0.3s;
}

.status-badge-luxury:hover {
  transform: scale(1.05);
}

.status-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  font-size: 0.9rem;
}

/* Status Colors */
.status-info {
  background: linear-gradient(135deg, #17a2b8 0%, #138496 100%);
  color: #ffffff;
}

.status-primary {
  background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
  color: #ffffff;
}

.status-secondary {
  background: linear-gradient(135deg, #6c757d 0%, #545b62 100%);
  color: #ffffff;
}

.status-gray {
  background: linear-gradient(135deg, #e9ecef 0%, #dee2e6 100%);
  color: #495057;
}

.status-danger {
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  color: #ffffff;
}

.item-count-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: rgba(179, 160, 86, 0.1);
  border-radius: 50px;
  font-size: 0.9rem;
  color: #B3A056;
  font-weight: 600;
  border: 1px solid rgba(179, 160, 86, 0.2);
}

.item-count-badge i {
  font-size: 0.95rem;
}

/* Price Section */
.price-section {
  padding: 20px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.05) 0%, rgba(179, 160, 86, 0.02) 100%);
  border-radius: 16px;
  border: 1px solid rgba(179, 160, 86, 0.1);
}

.price-label {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: #65676a;
  font-weight: 600;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.price-label i {
  color: #B3A056;
  font-size: 1rem;
}

.price-value {
  font-size: 1.8rem;
  font-weight: 900;
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Card Footer */
.card-footer {
  padding: 20px 25px 25px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  background: linear-gradient(180deg, rgba(248, 248, 248, 0.3) 0%, rgba(255, 255, 255, 0.3) 100%);
  border-top: 1px solid rgba(0,0,0,0.04);
}

.btn-action {
  flex: 1;
  min-width: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 20px;
  border-radius: 50px;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  border: 2px solid;
}

.btn-action::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transform: translate(-50%, -50%);
  transition: width 0.5s, height 0.5s;
}

.btn-action:hover::before {
  width: 300px;
  height: 300px;
}

.btn-action span,
.btn-action i {
  position: relative;
  z-index: 2;
}

.btn-action i {
  font-size: 1rem;
}

/* Button Variants */
.btn-detail {
  background: transparent;
  color: #B3A056;
  border-color: rgba(179, 160, 86, 0.4);
}

.btn-detail:hover {
  background: rgba(179, 160, 86, 0.1);
  border-color: #B3A056;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(179, 160, 86, 0.2);
}

.btn-payment {
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  color: #ffffff;
  border-color: #B3A056;
  box-shadow: 0 6px 20px rgba(179, 160, 86, 0.3);
}

.btn-payment:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(179, 160, 86, 0.4);
}

.btn-cancel {
  background: transparent;
  color: #dc3545;
  border-color: rgba(220, 53, 69, 0.4);
}

.btn-cancel:hover {
  background: rgba(220, 53, 69, 0.1);
  border-color: #dc3545;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(220, 53, 69, 0.2);
}

/* ========================================
   RESPONSIVE DESIGN
   ======================================== */

@media (max-width: 1200px) {
  .orders-grid-luxury {
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  }
}

@media (max-width: 768px) {
  .orders-page-luxury {
    padding: 40px 0 80px;
  }

  .container-luxury {
    padding: 0 15px;
  }

  .header-content {
    gap: 15px;
  }

  .header-icon {
    width: 60px;
    height: 60px;
    font-size: 1.6rem;
  }

  .header-text h1 {
    font-size: 2rem;
  }

  .header-text p {
    font-size: 0.95rem;
  }

  .tabs-container {
    padding: 15px;
    gap: 8px;
  }

  .tab-btn-luxury {
    padding: 12px 20px;
    font-size: 0.85rem;
  }

  .orders-grid-luxury {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .card-header,
  .card-body,
  .card-footer {
    padding: 20px;
  }

  .status-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .card-footer {
    flex-direction: column;
  }

  .btn-action {
    width: 100%;
  }

  .price-value {
    font-size: 1.5rem;
  }
}

@media (max-width: 480px) {
  .header-text h1 {
    font-size: 1.6rem;
  }

  .header-icon {
    width: 50px;
    height: 50px;
    font-size: 1.4rem;
  }

  .order-id {
    font-size: 1.1rem;
  }

  .price-value {
    font-size: 1.3rem;
  }

  .btn-action {
    padding: 12px 18px;
    font-size: 0.9rem;
  }
}
</style>