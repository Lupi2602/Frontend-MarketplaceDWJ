<template>
  <div class="app-layout">
    <Navbar />
    
    <main class="main-content">
      <slot /> <!-- Content dari halaman akan masuk di sini -->
    </main>
    
    <Footer />
  </div>
</template>

<script setup>
import Navbar from './Navbar.vue'
import Footer from './Footer.vue'
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}
</style>