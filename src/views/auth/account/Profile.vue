<template>
  <div class="profile-section section">
    <div class="container">
      <div class="profile-container">
        <!-- Left Side - Profile Info Card -->
        <div class="profile-sidebar">
          <div class="profile-avatar-section">
            <div class="profile-avatar">
              <i class="fas fa-user"></i>
            </div>
            <h3 class="profile-name">{{ form.name || 'User' }}</h3>
            <p class="profile-email">{{ form.email }}</p>
            <div class="profile-badge">
              <i class="fas fa-shield-check"></i>
              <span>Akun Terverifikasi</span>
            </div>
          </div>
        </div>

        <!-- Right Side - Edit Form -->
        <div class="profile-form-section">
          <div class="profile-header">
            <div>
              <h2 class="profile-title">Edit Profil</h2>
              <p class="profile-subtitle">Kelola informasi profil Anda untuk mengontrol, melindungi dan mengamankan akun</p>
            </div>
            <div class="profile-header-icon">
              <i class="fas fa-user-edit"></i>
            </div>
          </div>

          <form @submit.prevent="update" class="profile-form">
            <div class="form-section">
              <h4 class="form-section-title">
                <i class="fas fa-user-circle"></i>
                Informasi Pribadi
              </h4>
              
              <div class="form-row">
                <div class="form-group">
                  <label>
                    <i class="fas fa-user"></i>
                    Nama Lengkap
                  </label>
                  <input 
                    v-model="form.name" 
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    required
                  >
                </div>

                <div class="form-group">
                  <label>
                    <i class="fas fa-envelope"></i>
                    Email
                  </label>
                  <input 
                    v-model="form.email" 
                    type="email"
                    placeholder="contoh@email.com"
                    required
                  >
                </div>
              </div>

              <div class="form-group">
                <label>
                  <i class="fas fa-phone"></i>
                  Nomor Telepon
                </label>
                <input 
                  v-model="form.no_hp" 
                  type="tel"
                  placeholder="08xxxxxxxxxx"
                >
              </div>

              <div class="form-group">
                <label>
                  <i class="fas fa-map-marker-alt"></i>
                  Alamat Lengkap
                </label>
                <textarea 
                  v-model="form.alamat" 
                  rows="4"
                  placeholder="Masukkan alamat lengkap Anda"
                ></textarea>
              </div>
            </div>

            <div class="form-section">
              <h4 class="form-section-title">
                <i class="fas fa-lock"></i>
                Keamanan
              </h4>
              
              <div class="form-group">
                <label>
                  <i class="fas fa-key"></i>
                  Password Baru
                </label>
                <div class="password-input-wrapper">
                  <input 
                    v-model="form.password" 
                    :type="showPassword ? 'text' : 'password'"
                    placeholder="Kosongkan jika tidak ingin mengubah password"
                  >
                  <button 
                    type="button" 
                    class="toggle-password"
                    @click="showPassword = !showPassword"
                  >
                    <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
                  </button>
                </div>
                <span class="form-hint">
                  <i class="fas fa-info-circle"></i>
                  Password minimal 8 karakter dengan kombinasi huruf dan angka
                </span>
              </div>
            </div>

            <div class="form-actions">
              <button type="button" class="btn btn-secondary btn-action-cancel">
                <i class="fas fa-times"></i>
                Batal
              </button>
              <button type="submit" class="btn btn-primary btn-action-save">
                <i class="fas fa-save"></i>
                Simpan Perubahan
              </button>
            </div>
          </form>

          <!-- Security Info Banner -->
          <div class="security-banner">
            <div class="security-icon">
              <i class="fas fa-shield-alt"></i>
            </div>
            <div class="security-content">
              <h5>Keamanan Akun Terjamin</h5>
              <p>Data pribadi Anda dienkripsi dan dilindungi dengan standar keamanan tinggi.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import profileService from '@/services/profileService'

export default {
  data() {
    return {
      form: {
        name: '',
        email: '',
        no_hp: '',
        alamat: '',
        password: ''
      },
      showPassword: false
    }
  },
  async created() {
    const res = await profileService.getProfile();
    this.form = {
      ...this.form,
      ...res.data.data
    };
  },
  methods: {
    async update() {
      await profileService.updateProfile(this.form);
      alert('Profil berhasil diperbarui!');
    }
  }
};
</script>

<style scoped>
/* Profile Page Enhancements */
.profile-section {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  min-height: 100vh;
}

.profile-container {
  display: grid;
  grid-template-columns: 380px 1fr;
  gap: 35px;
  animation: fadeIn 0.5s ease-in-out;
}

/* Left Sidebar */
.profile-sidebar {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.profile-avatar-section {
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--bg-dark) 100%);
  border-radius: 20px;
  padding: 40px 30px;
  text-align: center;
  color: white;
  box-shadow: 0 10px 40px rgba(0,0,0,0.15);
  position: relative;
  overflow: hidden;
}

.profile-avatar-section::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 250px;
  height: 250px;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.15) 0%, transparent 70%);
  border-radius: 50%;
}

.profile-avatar {
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 3.5rem;
  color: white;
  box-shadow: 0 8px 30px rgba(179, 160, 86, 0.4);
  border: 5px solid rgba(255, 255, 255, 0.2);
  position: relative;
  z-index: 1;
}

.profile-name {
  font-size: 1.6rem;
  font-weight: 700;
  margin-bottom: 8px;
  color: white;
  position: relative;
  z-index: 1;
}

.profile-email {
  color: var(--primary-silver);
  font-size: 0.95rem;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
}

.profile-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(179, 160, 86, 0.2);
  border: 1px solid var(--primary-gold);
  padding: 8px 18px;
  border-radius: 25px;
  font-size: 0.85rem;
  color: var(--primary-gold);
  font-weight: 600;
  position: relative;
  z-index: 1;
}

.profile-badge i {
  font-size: 1rem;
}

/* Profile Stats */
.profile-stats {
  background: white;
  border-radius: 16px;
  padding: 25px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.profile-stat-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: #fafafa;
  border-radius: 12px;
  transition: all 0.3s;
  border-left: 4px solid var(--primary-gold);
}

.profile-stat-item:hover {
  background: rgba(179, 160, 86, 0.05);
  transform: translateX(5px);
}

.profile-stat-item i {
  width: 45px;
  height: 45px;
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.3rem;
}

.profile-stat-content {
  flex: 1;
}

.profile-stat-number {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--primary-dark);
  line-height: 1;
  margin-bottom: 5px;
}

.profile-stat-label {
  font-size: 0.85rem;
  color: var(--dark-light);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Quick Links */
.profile-quick-links {
  background: white;
  border-radius: 16px;
  padding: 15px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.profile-quick-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 18px;
  color: var(--primary-dark);
  text-decoration: none;
  border-radius: 10px;
  transition: all 0.3s;
  font-weight: 500;
}

.profile-quick-link:hover {
  background: rgba(179, 160, 86, 0.1);
  color: var(--primary-gold);
  transform: translateX(8px);
}

.profile-quick-link i {
  font-size: 1.1rem;
  width: 24px;
  color: var(--primary-gold);
}

/* Form Section */
.profile-form-section {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.profile-header {
  background: white;
  border-radius: 20px;
  padding: 35px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-left: 5px solid var(--primary-gold);
}

.profile-title {
  font-size: 2rem;
  color: var(--primary-dark);
  margin-bottom: 8px;
  font-weight: 700;
}

.profile-subtitle {
  color: var(--dark-light);
  font-size: 0.95rem;
  line-height: 1.6;
  max-width: 600px;
}

.profile-header-icon {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
  box-shadow: 0 8px 25px rgba(179, 160, 86, 0.3);
}

/* Form Styles */
.profile-form {
  background: white;
  border-radius: 20px;
  padding: 40px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
}

.form-section {
  margin-bottom: 40px;
  padding-bottom: 40px;
  border-bottom: 2px solid #f0f0f0;
}

.form-section:last-of-type {
  border-bottom: none;
  margin-bottom: 30px;
  padding-bottom: 0;
}

.form-section-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.3rem;
  color: var(--primary-dark);
  margin-bottom: 25px;
  font-weight: 700;
}

.form-section-title i {
  color: var(--primary-gold);
  font-size: 1.4rem;
}

/* Form Actions */
.form-actions {
  display: flex;
  gap: 15px;
  justify-content: flex-end;
  padding-top: 25px;
  border-top: 2px solid #f0f0f0;
}

.btn-action-cancel,
.btn-action-save {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 35px;
}

.btn-action-cancel {
  background: #6c757d;
  color: white;
}

.btn-action-cancel:hover {
  background: #5a6268;
}

/* Security Banner */
.security-banner {
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, rgba(179, 160, 86, 0.05) 100%);
  border: 2px solid rgba(179, 160, 86, 0.2);
  border-radius: 16px;
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.security-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: white;
  flex-shrink: 0;
}

.security-content h5 {
  font-size: 1.1rem;
  color: var(--primary-dark);
  margin-bottom: 5px;
  font-weight: 700;
}

.security-content p {
  color: var(--dark-light);
  font-size: 0.9rem;
  line-height: 1.6;
  margin: 0;
}

/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media (max-width: 1200px) {
  .profile-container {
    grid-template-columns: 320px 1fr;
    gap: 25px;
  }
}

@media (max-width: 968px) {
  .profile-container {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .profile-sidebar {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 20px;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .btn-action-cancel,
  .btn-action-save {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .profile-avatar-section {
    padding: 30px 20px;
  }
  
  .profile-avatar {
    width: 100px;
    height: 100px;
    font-size: 3rem;
  }
  
  .profile-header {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }
  
  .profile-title {
    font-size: 1.6rem;
  }
  
  .profile-form {
    padding: 25px 20px;
  }
  
  .security-banner {
    flex-direction: column;
    text-align: center;
  }
  
  .profile-sidebar {
    grid-template-columns: 1fr;
  }
}
</style>