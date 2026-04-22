<template>
<Layout>
  <div class="account-wrapper">
    <div class="account-sidebar">
      <div class="sidebar-header">
        <div class="profile-circle">
          <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </div>
        <h3 class="sidebar-title">Dashboard</h3>
      </div>

      <div class="nav-section">
        <router-link
          to="/account"
          exact-active-class="active"
        >
          <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
          <span>Akun Saya</span>
          <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </router-link>

        <router-link
          to="/account/orders"
          exact-active-class="active"
        >
          <svg class="nav-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <span>Pesanan Saya</span>
          <svg class="arrow-icon" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </router-link>
      </div>

    </div>

    <div class="account-content">
      <router-view />
    </div>
  </div>
  </Layout>
</template>

<script>
export default {}
</script>

<style scoped>
.account-wrapper {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 32px;
  padding: 48px;
  max-width: 1400px;
  margin: 0 auto;
}

.account-sidebar {
  background: linear-gradient(145deg, #ffffff 0%, #fafafa 100%);
  border-radius: 20px;
  padding: 0;
  display: flex;
  flex-direction: column;
  height: fit-content;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(179, 160, 86, 0.1);
  position: sticky;
  top: 24px;
  overflow: hidden;
}

.sidebar-header {
  padding: 32px 24px 24px;
  text-align: center;
  background: linear-gradient(135deg, #b3a056 0%, #d4c577 100%);
  position: relative;
}

.sidebar-header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40px;
  background: linear-gradient(to bottom, transparent, rgba(255, 255, 255, 0.1));
}

.profile-circle {
  width: 64px;
  height: 64px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  color: #b3a056;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.sidebar-title {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  color: white;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.nav-section {
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.account-sidebar a {
  padding: 16px 20px;
  border-radius: 14px;
  text-decoration: none;
  color: #2c2c2c;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  gap: 14px;
  position: relative;
  overflow: hidden;
  font-size: 15px;
}

.account-sidebar a::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 4px;
  background: #b3a056;
  transform: scaleY(0);
  transition: transform 0.3s ease;
}

.nav-icon {
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.arrow-icon {
  margin-left: auto;
  opacity: 0;
  transform: translateX(-8px);
  transition: all 0.3s ease;
  color: #b3a056;
}

.account-sidebar a:hover {
  background: rgba(179, 160, 86, 0.08);
  transform: translateX(4px);
  color: #b3a056;
}

.account-sidebar a:hover .nav-icon {
  transform: scale(1.1);
}

.account-sidebar a:hover .arrow-icon {
  opacity: 1;
  transform: translateX(0);
}

.account-sidebar a.active {
  background: linear-gradient(135deg, #b3a056 0%, #d4c577 100%);
  color: white;
  box-shadow: 0 4px 16px rgba(179, 160, 86, 0.3);
}

.account-sidebar a.active::before {
  transform: scaleY(1);
}

.account-sidebar a.active .arrow-icon {
  opacity: 1;
  transform: translateX(0);
  color: white;
}

.sidebar-footer {
  padding: 20px;
  margin-top: auto;
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}

.premium-badge {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: linear-gradient(135deg, #f8f6f0 0%, #fefdfb 100%);
  border-radius: 12px;
  border: 1px solid rgba(179, 160, 86, 0.2);
  color: #b3a056;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.3px;
}

.premium-badge svg {
  fill: #b3a056;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.account-content {
  min-height: 400px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(0, 0, 0, 0.05);
}

@media (max-width: 968px) {
  .account-wrapper {
    grid-template-columns: 1fr;
    padding: 24px;
    gap: 24px;
  }

  .account-sidebar {
    position: static;
  }
}
</style>