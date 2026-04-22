<script setup>
import { ref, onMounted, computed } from 'vue'
import contactService from '@/services/contactService.js'

// ===========================
// STATE CONTACT INFO
// ===========================
const contacts = ref([])
const loading = ref(true)
const storeLocation = ref({
  lat: -0.9433866,
  lng: 100.3997373
})
const businessName = ref('Depo Wulan Jaya Bangunan')

// Computed Map URL
const mapEmbedUrl = computed(() => {
  const query = encodeURIComponent(businessName.value + ', Padang, Sumatera Barat')
  return `https://maps.google.com/maps?width=100%25&height=600&hl=id&q=${query}&t=&z=18&ie=UTF8&iwloc=B&output=embed`
})

// Methods for Maps
const openGoogleMaps = () => {
  const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessName.value + ' Padang')}`
  window.open(url, '_blank')
}

const getDirections = () => {
  const url = `https://www.google.com/maps/dir/?api=1&destination=${storeLocation.value.lat},${storeLocation.value.lng}`
  window.open(url, '_blank')
}

const getIconClass = (judul) => {
  const lower = judul.toLowerCase()
  if (lower.includes('alamat') || lower.includes('lokasi') || lower.includes('address')) return 'fas fa-map-marker-alt'
  if (lower.includes('telepon') || lower.includes('phone') || lower.includes('telp')) return 'fas fa-phone-alt'
  if (lower.includes('email') || lower.includes('mail')) return 'fas fa-envelope'
  if (lower.includes('jam') || lower.includes('waktu') || lower.includes('operasional') || lower.includes('hours')) return 'fas fa-clock'
  if (lower.includes('fax')) return 'fas fa-fax'
  if (lower.includes('whatsapp') || lower.includes('wa')) return 'fab fa-whatsapp'
  return 'fas fa-info-circle'
}

// Load contact info
onMounted(async () => {
  try {
    const res = await contactService.getContactInfo()
    contacts.value = res.data.contacts
  } catch (error) {
    console.error("Gagal memuat data kontak:", error)
  } finally {
    loading.value = false
  }
})


// ===========================
// CONTACT FORM STATE & METHOD
// ===========================
const form = ref({
  name: "",
  email: "",
  phone: "",
  message: "",
})

const sending = ref(false)
const showPopup = ref(false)
const popupType = ref('success') // 'success' or 'error'
const popupMessage = ref('')

const sendMessage = async () => {
  sending.value = true
  try {
    const res = await fetch("http://localhost:8000/api/contact/send", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(form.value),
    })

    const data = await res.json()

    if (data.success) {
      popupType.value = 'success'
      popupMessage.value = 'Pesan berhasil dikirim! Kami akan segera menghubungi Anda.'
      showPopup.value = true
      form.value = { name: "", email: "", phone: "", message: "" }
    } else {
      popupType.value = 'error'
      popupMessage.value = 'Gagal mengirim pesan. Periksa kembali form Anda.'
      showPopup.value = true
    }
  } catch (err) {
    console.error(err)
    popupType.value = 'error'
    popupMessage.value = 'Terjadi kesalahan. Silakan coba lagi.'
    showPopup.value = true
  } finally {
    sending.value = false
  }
}

const closePopup = () => {
  showPopup.value = false
}
</script>


<template>
  <Layout>
    <!-- HERO -->
    <section class="hero-contact">
      <div class="hero-overlay"></div>
      <div class="hero-content">
        <div class="hero-icon-wrapper">
          <i class="fas fa-comments"></i>
        </div>
        <h1>Hubungi <span class="text-gold">Kami</span></h1>
        <p>Kami siap membantu Anda dengan layanan terbaik dan profesional</p>
        <div class="hero-decorative-line"></div>
      </div>
    </section>

    <section class="section">
      <div class="container">

        <!-- CONTACT INFO -->
        <div v-if="loading" class="loading-container">
          <div class="loading-spinner-luxury"></div>
          <p class="loading-text">Memuat informasi kontak...</p>
        </div>

        <div v-else class="contact-info-grid">
          <div 
            v-for="(contact, index) in contacts" 
            :key="contact.id"
            class="contact-info-card"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="contact-info-icon">
              <i :class="getIconClass(contact.judul)"></i>
            </div>
            <div class="contact-info-content">
              <h3>{{ contact.judul }}</h3>
              <div class="contact-info-description" v-html="contact.deskripsi"></div>
            </div>
            <div class="contact-info-decoration"></div>
          </div>
        </div>

        <!-- MAP + INFO -->
        <div class="map-business-container">
          
          <!-- MAP -->
          <div class="map-wrapper">
            <div class="map-frame">
              <iframe
                width="100%"
                height="100%"
                style="border: 0;"
                loading="lazy"
                allowfullscreen
                :src="mapEmbedUrl">
              </iframe>
            </div>
            <div class="map-overlay-label">
              <i class="fas fa-map-marked-alt"></i>
              <span>Lokasi Kami</span>
            </div>
          </div>

          <!-- BUSINESS INFO -->
          <div class="business-info-section">
            <div class="business-card">
              <div class="business-icon-wrapper">
                <div class="business-icon-circle">
                  <i class="fas fa-store"></i>
                </div>
                <div class="business-icon-pulse"></div>
              </div>
              <h3 class="business-name">{{ businessName }}</h3>
              <p class="business-location">Padang, Sumatera Barat</p>
              <div class="business-coordinates">
                <i class="fas fa-map-pin"></i>
                <span>{{ storeLocation.lat }}, {{ storeLocation.lng }}</span>
              </div>
              <div class="business-divider"></div>
              <p class="business-description">
                Kunjungi showroom kami untuk melihat langsung koleksi lengkap material bangunan berkualitas premium
              </p>
            </div>

            <!-- ACTION BUTTONS -->
            <div class="action-buttons-grid">
              <button @click="openGoogleMaps" class="action-btn action-btn-primary">
                <div class="action-btn-icon">
                  <i class="fas fa-map-marked-alt"></i>
                </div>
                <div class="action-btn-content">
                  <span class="action-btn-title">Buka Maps</span>
                  <span class="action-btn-subtitle">Google Maps</span>
                </div>
              </button>

              <button @click="getDirections" class="action-btn action-btn-secondary">
                <div class="action-btn-icon">
                  <i class="fas fa-directions"></i>
                </div>
                <div class="action-btn-content">
                  <span class="action-btn-title">Petunjuk Arah</span>
                  <span class="action-btn-subtitle">Navigasi GPS</span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <!-- CONTACT FORM -->
        <div class="contact-form-section">
          <div class="form-header">
            <div class="form-header-icon">
              <i class="fas fa-paper-plane"></i>
            </div>
            <h2>Kirim <span class="text-gold">Pesan</span> ke Kami</h2>
            <p>Sampaikan pertanyaan, saran, atau kebutuhan Anda. Tim kami akan merespons dengan cepat</p>
          </div>

          <form @submit.prevent="sendMessage" class="luxury-form">
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">
                  <i class="fas fa-user"></i>
                  Nama Lengkap
                </label>
                <input 
                  v-model="form.name" 
                  type="text" 
                  placeholder="Masukkan nama lengkap Anda" 
                  class="form-input-luxury" 
                  required
                >
              </div>

              <div class="form-group">
                <label class="form-label">
                  <i class="fas fa-envelope"></i>
                  Email
                </label>
                <input 
                  v-model="form.email" 
                  type="email" 
                  placeholder="nama@email.com" 
                  class="form-input-luxury" 
                  required
                >
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">
                <i class="fas fa-phone"></i>
                Nomor Telepon
              </label>
              <input 
                v-model="form.phone" 
                type="text" 
                placeholder="+62 xxx xxxx xxxx" 
                class="form-input-luxury" 
                required
              >
            </div>

            <div class="form-group">
              <label class="form-label">
                <i class="fas fa-comment-dots"></i>
                Pesan Anda
              </label>
              <textarea 
                v-model="form.message" 
                placeholder="Tulis pesan, pertanyaan, atau kebutuhan Anda di sini..." 
                class="form-textarea-luxury" 
                required
              ></textarea>
            </div>

            <button type="submit" class="form-submit-btn" :disabled="sending">
              <span v-if="sending" class="btn-content">
                <div class="btn-spinner"></div>
                Mengirim Pesan...
              </span>
              <span v-else class="btn-content">
                <i class="fas fa-paper-plane"></i>
                Kirim Pesan
              </span>
            </button>
          </form>
        </div>

        <!-- CTA SECTION -->
        <div class="cta-visit-showroom">
          <div class="cta-visit-content">
            <div class="cta-visit-icon">
              <i class="fas fa-store-alt"></i>
            </div>
            <h2>Kunjungi Showroom Kami</h2>
            <p>Lihat langsung ribuan produk material bangunan berkualitas premium dengan harga terbaik</p>
            <div class="cta-visit-features">
              <div class="cta-feature-item">
                <i class="fas fa-check-circle"></i>
                <span>Produk Original</span>
              </div>
              <div class="cta-feature-item">
                <i class="fas fa-check-circle"></i>
                <span>Harga Kompetitif</span>
              </div>
              <div class="cta-feature-item">
                <i class="fas fa-check-circle"></i>
                <span>Konsultasi Gratis</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

    <!-- POPUP NOTIFICATION -->
    <Transition name="popup">
      <div v-if="showPopup" class="popup-overlay" @click="closePopup">
        <div class="popup-container" @click.stop :class="'popup-' + popupType">
          <div class="popup-icon-wrapper">
            <div class="popup-icon-bg"></div>
            <i v-if="popupType === 'success'" class="fas fa-check-circle popup-icon"></i>
            <i v-else class="fas fa-exclamation-circle popup-icon"></i>
          </div>
          
          <h3 class="popup-title">
            {{ popupType === 'success' ? 'Berhasil!' : 'Oops!' }}
          </h3>
          
          <p class="popup-message">{{ popupMessage }}</p>
          
          <button @click="closePopup" class="popup-close-btn">
            <span>Tutup</span>
            <i class="fas fa-times"></i>
          </button>
          
          <div class="popup-decoration"></div>
        </div>
      </div>
    </Transition>
  </Layout>
</template>


<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css');

/* ========================================
   HERO SECTION
   ======================================== */
.hero-contact {
  background: linear-gradient(135deg, #2a2b2d 0%, #48494C 50%, #2a2b2d 100%);
  padding: 140px 30px 100px;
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
    radial-gradient(circle at 80% 80%, rgba(179, 160, 86, 0.1) 0%, transparent 50%);
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.hero-icon-wrapper {
  width: 100px;
  height: 100px;
  margin: 0 auto 30px;
  background: rgba(179, 160, 86, 0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  animation: float 3s ease-in-out infinite;
}

.hero-icon-wrapper::before {
  content: '';
  position: absolute;
  top: -5px;
  left: -5px;
  right: -5px;
  bottom: -5px;
  border: 2px solid #B3A056;
  border-radius: 50%;
  opacity: 0.5;
  animation: pulse-ring 2s ease-out infinite;
}

.hero-icon-wrapper i {
  font-size: 3rem;
  color: #B3A056;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes pulse-ring {
  0% { transform: scale(1); opacity: 0.5; }
  100% { transform: scale(1.3); opacity: 0; }
}

.hero-content h1 {
  color: white;
  font-size: 3.5rem;
  margin-bottom: 20px;
  font-weight: 700;
  text-shadow: 2px 2px 8px rgba(0,0,0,0.4);
}

.hero-content p {
  color: #BBBDBF;
  font-size: 1.25rem;
  margin-bottom: 30px;
  line-height: 1.8;
}

.hero-decorative-line {
  width: 100px;
  height: 3px;
  background: linear-gradient(90deg, transparent, #B3A056, transparent);
  margin: 0 auto;
}

/* ========================================
   LOADING STATE
   ======================================== */
.loading-container {
  text-align: center;
  padding: 80px 0;
}

.loading-spinner-luxury {
  width: 60px;
  height: 60px;
  margin: 0 auto 25px;
  border: 4px solid #e8e9ea;
  border-top: 4px solid #B3A056;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.loading-text {
  color: #65676a;
  font-size: 1.1rem;
  font-weight: 500;
}

/* ========================================
   CONTACT INFO CARDS
   ======================================== */
.contact-info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-bottom: 80px;
}

.contact-info-card {
  background: white;
  border-radius: 16px;
  padding: 40px 30px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 25px rgba(0,0,0,0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  animation: fadeInUp 0.6s ease-out backwards;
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

.contact-info-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 40px rgba(0,0,0,0.15);
}

.contact-info-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, rgba(179, 160, 86, 0.05) 100%);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 25px;
  position: relative;
  transition: all 0.4s;
}

.contact-info-card:hover .contact-info-icon {
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  transform: rotateY(360deg);
}

.contact-info-icon i {
  font-size: 2.5rem;
  color: #B3A056;
  transition: color 0.4s;
}

.contact-info-card:hover .contact-info-icon i {
  color: white;
}

.contact-info-content h3 {
  font-size: 1.4rem;
  color: #48494C;
  margin-bottom: 12px;
  font-weight: 600;
}

.contact-info-description {
  color: #65676a;
  line-height: 1.8;
  font-size: 1rem;
}

.contact-info-decoration {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, transparent, #B3A056, transparent);
  transform: scaleX(0);
  transition: transform 0.4s;
}

.contact-info-card:hover .contact-info-decoration {
  transform: scaleX(1);
}

/* ========================================
   MAP & BUSINESS INFO
   ======================================== */
.map-business-container {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 40px;
  margin-bottom: 80px;
}

.map-wrapper {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0,0,0,0.12);
}

.map-frame {
  width: 100%;
  height: 600px;
  background: #e8e9ea;
}

.map-frame iframe {
  width: 100%;
  height: 100%;
}

.map-overlay-label {
  position: absolute;
  top: 25px;
  left: 25px;
  background: rgba(42, 43, 45, 0.95);
  backdrop-filter: blur(10px);
  color: white;
  padding: 15px 25px;
  border-radius: 50px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(0,0,0,0.3);
}

.map-overlay-label i {
  color: #B3A056;
  font-size: 1.2rem;
}

.business-info-section {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.business-card {
  background: linear-gradient(135deg, #48494C 0%, #2a2b2d 100%);
  border-radius: 20px;
  padding: 50px 40px;
  text-align: center;
  color: white;
  position: relative;
  overflow: hidden;
  box-shadow: 0 8px 30px rgba(0,0,0,0.2);
}

.business-card::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.1) 0%, transparent 70%);
  animation: rotate 20s linear infinite;
}

@keyframes rotate {
  to { transform: rotate(360deg); }
}

.business-icon-wrapper {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 0 auto 30px;
}

.business-icon-circle {
  width: 100px;
  height: 100px;
  background: rgba(179, 160, 86, 0.2);
  border: 3px solid #B3A056;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;
}

.business-icon-circle i {
  font-size: 3rem;
  color: #B3A056;
}

.business-icon-pulse {
  position: absolute;
  top: 0;
  left: 0;
  width: 100px;
  height: 100px;
  border: 2px solid #B3A056;
  border-radius: 50%;
  animation: pulse-expand 2s ease-out infinite;
}

@keyframes pulse-expand {
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

.business-name {
  font-size: 2rem;
  color: #B3A056;
  margin-bottom: 12px;
  font-weight: 700;
  position: relative;
  z-index: 1;
}

.business-location {
  color: #BBBDBF;
  font-size: 1.1rem;
  margin-bottom: 8px;
}

.business-coordinates {
  color: #888;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 25px;
}

.business-divider {
  width: 60px;
  height: 2px;
  background: #B3A056;
  margin: 25px auto;
}

.business-description {
  color: #BBBDBF;
  line-height: 1.8;
  font-size: 1rem;
}

/* ACTION BUTTONS */
.action-buttons-grid {
  display: grid;
  gap: 20px;
}

.action-btn {
  background: white;
  border: none;
  border-radius: 16px;
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 20px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  position: relative;
  overflow: hidden;
}

.action-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  opacity: 0;
  transition: opacity 0.4s;
}

.action-btn:hover::before {
  opacity: 1;
}

.action-btn:hover {
  transform: translateX(10px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.15);
}

.action-btn-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
  transition: all 0.4s;
}

.action-btn:hover .action-btn-icon {
  background: white;
}

.action-btn-icon i {
  font-size: 1.8rem;
  color: white;
  transition: color 0.4s;
}

.action-btn:hover .action-btn-icon i {
  color: #B3A056;
}

.action-btn-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  position: relative;
  z-index: 1;
}

.action-btn-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #48494C;
  transition: color 0.4s;
}

.action-btn:hover .action-btn-title {
  color: white;
}

.action-btn-subtitle {
  font-size: 0.9rem;
  color: #65676a;
  transition: color 0.4s;
}

.action-btn:hover .action-btn-subtitle {
  color: #BBBDBF;
}

/* ========================================
   CONTACT FORM
   ======================================== */
.contact-form-section {
  background: white;
  border-radius: 24px;
  padding: 60px;
  box-shadow: 0 8px 40px rgba(0,0,0,0.08);
  margin-bottom: 80px;
  position: relative;
  overflow: hidden;
}

.contact-form-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: linear-gradient(90deg, #B3A056 0%, #d4c380 50%, #B3A056 100%);
}

.form-header {
  text-align: center;
  margin-bottom: 50px;
}

.form-header-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, rgba(179, 160, 86, 0.05) 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 25px;
}

.form-header-icon i {
  font-size: 2.2rem;
  color: #B3A056;
}

.form-header h2 {
  font-size: 2.5rem;
  color: #48494C;
  margin-bottom: 15px;
  font-weight: 700;
}

.form-header p {
  color: #65676a;
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.8;
}

.luxury-form {
  max-width: 800px;
  margin: 0 auto;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 25px;
}

.form-group {
  margin-bottom: 25px;
}

.form-label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #48494C;
  font-weight: 600;
  font-size: 1rem;
  margin-bottom: 12px;
}

.form-label i {
  color: #B3A056;
  font-size: 1.1rem;
}

.form-input-luxury,
.form-textarea-luxury {
  width: 100%;
  padding: 18px 22px;
  border: 2px solid #e8e9ea;
  border-radius: 12px;
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.3s;
  background: #fafafa;
}

.form-input-luxury:focus,
.form-textarea-luxury:focus {
  outline: none;
  border-color: #B3A056;
  background: white;
  box-shadow: 0 0 0 4px rgba(179, 160, 86, 0.1);
}

.form-textarea-luxury {
  min-height: 160px;
  resize: vertical;
  font-family: inherit;
}

.form-submit-btn {
  width: 100%;
  padding: 20px;
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.4s;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 8px 25px rgba(179, 160, 86, 0.4);
  position: relative;
  overflow: hidden;
}

.form-submit-btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.6s, height 0.6s;
}

.form-submit-btn:hover::before {
  width: 300px;
  height: 300px;
}

.form-submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(179, 160, 86, 0.6);
}

.form-submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-content {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  position: relative;
  z-index: 1;
}

.btn-spinner {
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top: 3px solid white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

/* ========================================
   CTA VISIT SHOWROOM
   ======================================== */
.cta-visit-showroom {
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  border-radius: 24px;
  padding: 80px 60px;
  text-align: center;
  position: relative;
  overflow: hidden;
  box-shadow: 0 12px 50px rgba(179, 160, 86, 0.3);
}

.cta-visit-showroom::before {
  content: '';
  position: absolute;
  top: -100px;
  right: -100px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.cta-visit-content {
  position: relative;
  z-index: 1;
}

.cta-visit-icon {
  width: 100px;
  height: 100px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 30px;
}

.cta-visit-icon i {
  font-size: 3rem;
  color: white;
}

.cta-visit-showroom h2 {
  color: white;
  font-size: 2.8rem;
  margin-bottom: 20px;
  font-weight: 700;
}

.cta-visit-showroom p {
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.2rem;
  max-width: 700px;
  margin: 0 auto 40px;
  line-height: 1.8;
}

.cta-visit-features {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
}

.cta-feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  color: white;
  font-size: 1.1rem;
  font-weight: 600;
}

.cta-feature-item i {
  font-size: 1.5rem;
}

/* ========================================
   POPUP NOTIFICATION
   ======================================== */
.popup-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
}

.popup-container {
  background: white;
  border-radius: 24px;
  padding: 50px 40px;
  max-width: 500px;
  width: 100%;
  text-align: center;
  position: relative;
  box-shadow: 0 20px 60px rgba(0,0,0,0.3);
  animation: popupEnter 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

@keyframes popupEnter {
  from {
    opacity: 0;
    transform: scale(0.8) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

.popup-icon-wrapper {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 0 auto 30px;
}

.popup-icon-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  animation: pulse-bg 2s ease-out infinite;
}

.popup-success .popup-icon-bg {
  background: rgba(34, 197, 94, 0.2);
}

.popup-error .popup-icon-bg {
  background: rgba(239, 68, 68, 0.2);
}

@keyframes pulse-bg {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
}

.popup-icon {
  font-size: 4rem;
  position: relative;
  z-index: 1;
  animation: iconBounce 0.6s ease-out;
}

@keyframes iconBounce {
  0% {
    transform: scale(0);
  }
  50% {
    transform: scale(1.2);
  }
  100% {
    transform: scale(1);
  }
}

.popup-success .popup-icon {
  color: #22c55e;
}

.popup-error .popup-icon {
  color: #ef4444;
}

.popup-title {
  font-size: 2rem;
  color: #48494C;
  margin-bottom: 15px;
  font-weight: 700;
}

.popup-message {
  color: #65676a;
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 35px;
}

.popup-close-btn {
  width: 100%;
  padding: 18px;
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  transition: all 0.3s;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.popup-close-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(179, 160, 86, 0.4);
}

.popup-decoration {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: linear-gradient(90deg, #B3A056 0%, #d4c380 50%, #B3A056 100%);
  border-radius: 0 0 24px 24px;
}

/* Popup Transition */
.popup-enter-active,
.popup-leave-active {
  transition: opacity 0.3s ease;
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
}

/* ========================================
   RESPONSIVE
   ======================================== */
@media (max-width: 1200px) {
  .map-business-container {
    grid-template-columns: 1fr;
  }
  
  .contact-info-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 968px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }
  
  .contact-info-grid {
    grid-template-columns: 1fr;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .contact-form-section {
    padding: 40px 30px;
  }
  
  .cta-visit-showroom {
    padding: 60px 40px;
  }
  
  .cta-visit-features {
    flex-direction: column;
    gap: 20px;
  }
}

@media (max-width: 640px) {
  .hero-contact {
    padding: 100px 20px 80px;
  }
  
  .hero-content h1 {
    font-size: 2rem;
  }
  
  .hero-content p {
    font-size: 1rem;
  }
  
  .contact-form-section {
    padding: 30px 20px;
  }
  
  .form-header h2 {
    font-size: 1.8rem;
  }
  
  .cta-visit-showroom {
    padding: 40px 25px;
  }
  
  .cta-visit-showroom h2 {
    font-size: 2rem;
  }
  
  .popup-container {
    padding: 40px 30px;
  }
}
</style>