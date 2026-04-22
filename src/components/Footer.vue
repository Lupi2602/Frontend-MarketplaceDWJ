<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <!-- Company Info -->
        <div class="footer-section">
          <h3>DWJ</h3>
          <p>Your premier destination for premium building materials. Quality products for modern architecture and construction excellence.</p>
          <div class="social-links">
            <a href="#" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
            <a href="#" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
            <a href="#" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
          </div>
        </div>

        <!-- Product Categories -->
        <div class="footer-section">
          <h3>Product Categories</h3>
          <ul>
            <li><router-link to="/products?category=granite">Granite & Marble</router-link></li>
            <li><router-link to="/products?category=sanitary">Sanitary & Fixtures</router-link></li>
            <li><router-link to="/products?category=paint">Paints & Coatings</router-link></li>
            <li><router-link to="/products?category=tiles">Tiles & Ceramics</router-link></li>
            <li><router-link to="/products">View All Products</router-link></li>
          </ul>
        </div>

        <!-- Customer Service -->
        <div class="footer-section">
          <h3>Customer Service</h3>
          <ul>
            <li><router-link to="/account">My Account</router-link></li>
            <li><router-link to="/contact">Free Consultation</router-link></li>
            <li><router-link to="/about">About Us</router-link></li>
            <li><a href="#">Installation Service</a></li>
            <li><a href="#">Warranty & Returns</a></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="footer-section">
          <h3>Contact Info</h3>
          <ul>
            <li><i class="fas fa-map-marker-alt"></i> Jl. By Pass No.KM 7, Pisang, Kec. Pauh, Kota Padang, Sumatera Barat 25161</li>
            <li><i class="fas fa-phone"></i> +62 812-3456-7890</li>
            <li><i class="fas fa-envelope"></i> depowulanjaya@gmai.com</li>
            <li><i class="fas fa-clock"></i> Mon - Sat: 08:00 - 18:00</li>
          </ul>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <p>&copy; 2024 DWJ Building Materials. All rights reserved. | Premium Quality Guaranteed</p>
      </div>
    </div>
  </footer>
</template>

<script setup>
// No logic needed for footer
</script>

<style scoped>
/* Style sudah ada di style.css global */
</style>