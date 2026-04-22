<template>
  <Layout>

    <!-- Enhanced Luxury Hero Section -->
    <section class="hero-luxury">
      <div class="hero-parallax-bg"></div>
      <div class="hero-gradient-overlay"></div>
      <div class="hero-content-wrapper">
        <div class="container">
          <div class="hero-content-luxury">
            <!-- Animated Badge -->
            <div class="luxury-badge">
              <div class="badge-shine"></div>
              <i class="fas fa-award"></i>
              <span>Premium Building Materials Since 2010</span>
            </div>

            <!-- Main Heading with Animation -->
            <h1 class="hero-title-luxury">
              <span class="title-line">Build Your</span>
              <span class="title-highlight">
                <span class="highlight-text">Dream Space</span>
                <svg class="title-underline" viewBox="0 0 300 12">
                  <path d="M5,6 Q150,1 295,6" stroke="#B3A056" stroke-width="3" fill="none"/>
                </svg>
              </span>
            </h1>

            <!-- Subtitle with Typing Effect -->
            <p class="hero-subtitle-luxury">
              Transform your vision into reality with Indonesia's most trusted supplier of 
              <span class="text-shimmer">premium building materials</span>. 
              From imported granite to designer sanitaries, we deliver excellence to every project.
            </p>
            
            <!-- Premium Stats Grid -->
            <div class="stats-luxury-grid">
              <div class="stat-luxury-card">
                <div class="stat-icon-wrapper">
                  <i class="fas fa-history"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">15+</div>
                  <div class="stat-label">Years of Excellence</div>
                </div>
              </div>
              <div class="stat-luxury-card">
                <div class="stat-icon-wrapper">
                  <i class="fas fa-project-diagram"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">100+</div>
                  <div class="stat-label">Projects Delivered</div>
                </div>
              </div>
              <div class="stat-luxury-card">
                <div class="stat-icon-wrapper">
                  <i class="fas fa-gem"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">25+</div>
                  <div class="stat-label">Premium Brands</div>
                </div>
              </div>
              <div class="stat-luxury-card">
                <div class="stat-icon-wrapper">
                  <i class="fas fa-smile"></i>
                </div>
                <div class="stat-content">
                  <div class="stat-number">98%</div>
                  <div class="stat-label">Happy Clients</div>
                </div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="hero-cta-group">
              <router-link to="/products" class="btn-luxury btn-luxury-primary">
                <span class="btn-content">
                  <i class="fas fa-store"></i>
                  <span>Explore Collection</span>
                </span>
                <span class="btn-shine"></span>
              </router-link>
              <a href="/contact" class="btn-luxury btn-luxury-secondary">
                <span class="btn-content">
                  <i class="fas fa-comments"></i>
                  <span>Free Consultation</span>
                </span>
                <span class="btn-shine"></span>
              </a>
            </div>

            <!-- Elegant Scroll Indicator -->
            <div class="scroll-indicator-luxury">
              <div class="scroll-mouse">
                <div class="scroll-wheel"></div>
              </div>
              <span class="scroll-text">Scroll to discover</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Decorative Elements -->
      <div class="hero-decoration">
        <div class="decoration-circle circle-1"></div>
        <div class="decoration-circle circle-2"></div>
        <div class="decoration-circle circle-3"></div>
      </div>
    </section>

    <!-- Premium Brands Showcase -->
    <section class="brands-showcase">
      <div class="brands-bg-pattern"></div>
      <div class="container">
        <div class="section-header-luxury">
          <span class="section-tag">Our Partners</span>
          <h2 class="section-title-luxury">
            Trusted by <span class="text-gold-elegant">Leading Brands</span>
          </h2>
          <p class="section-description">
            We partner with the world's most prestigious building material manufacturers
          </p>
          <div class="title-decoration">
            <span class="decoration-line"></span>
            <i class="fas fa-diamond"></i>
            <span class="decoration-line"></span>
          </div>
        </div>
        
        <div class="brands-carousel-wrapper">
          <div class="brands-carousel">
            <div class="brands-track-luxury">
              <div v-for="(brand, index) in [...brands, ...brands]" :key="index" class="brand-card-luxury">
                <div class="brand-card-inner">
                  <img :src="brand.image" :alt="brand.name">
                  <div class="brand-overlay">
                    <span class="brand-name">{{ brand.name }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products Showcase -->
    <section class="products-showcase">
      <div class="products-bg-luxury"></div>
      <div class="container">
        <div class="section-header-luxury">
          <h2 class="section-title-luxury">
            Best Selling <span class="text-gold-elegant">Products</span>
          </h2>
          <p class="section-description">
            Handpicked premium materials trusted by architects and interior designers
          </p>
          <div class="title-decoration">
            <span class="decoration-line"></span>
            <i class="fas fa-star"></i>
            <span class="decoration-line"></span>
          </div>
        </div>
        
        <!-- Loading State -->
        <div v-if="loading" class="loading-luxury">
          <div class="luxury-spinner">
            <div class="spinner-ring"></div>
            <div class="spinner-ring"></div>
            <div class="spinner-ring"></div>
          </div>
          <p class="loading-text">Loading premium collection...</p>
        </div>
        
        <!-- Error State -->
        <div v-else-if="error" class="error-luxury">
          <div class="error-icon">
            <i class="fas fa-exclamation-triangle"></i>
          </div>
          <p class="error-text">{{ error }}</p>
          <button @click="loadProducts" class="btn-luxury btn-luxury-primary">
            <span class="btn-content">
              <i class="fas fa-redo"></i>
              <span>Try Again</span>
            </span>
          </button>
        </div>
        
        <!-- Products Grid -->
        <div v-else class="products-grid-luxury">
          <ProductCard 
            v-for="product in featuredProducts" 
            :key="product.id" 
            :product="product"
            @add-to-cart="handleAddToCart"
          />
        </div>
        
        <!-- View All Button -->
        <div class="section-cta">
          <router-link to="/products" class="btn-luxury btn-luxury-outline">
            <span class="btn-content">
              <span>Explore Full Collection</span>
              <i class="fas fa-arrow-right"></i>
            </span>
            <span class="btn-shine"></span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="why-choose-luxury">
      <div class="why-choose-bg">
        <div class="bg-pattern-left"></div>
        <div class="bg-pattern-right"></div>
      </div>
      <div class="container">
        <div class="section-header-luxury">
          <span class="section-tag">Our Excellence</span>
          <h2 class="section-title-luxury">
            Why Choose <span class="text-gold-elegant">DWJ</span>
          </h2>
          <p class="section-description">
            Your trusted partner in building material excellence
          </p>
          <div class="title-decoration">
            <span class="decoration-line"></span>
            <i class="fas fa-crown"></i>
            <span class="decoration-line"></span>
          </div>
        </div>

        <div class="features-grid-luxury">
          <!-- Feature Card 1 -->
          <div class="feature-card-luxury">
            <div class="feature-card-glow"></div>
            <div class="feature-icon-luxury">
              <div class="icon-circle">
                <i class="fas fa-certificate"></i>
              </div>
            </div>
            <h3 class="feature-title-luxury">Certified Premium Quality</h3>
            <p class="feature-description">
              All products are certified and sourced directly from trusted international 
              manufacturers with full warranty coverage
            </p>
            <ul class="feature-list-luxury">
              <li>
                <span class="list-icon"><i class="fas fa-check-circle"></i></span>
                <span>ISO Certified Products</span>
              </li>
              <li>
                <span class="list-icon"><i class="fas fa-check-circle"></i></span>
                <span>100% Authentic Materials</span>
              </li>
              <li>
                <span class="list-icon"><i class="fas fa-check-circle"></i></span>
                <span>Quality Guaranteed</span>
              </li>
            </ul>
          </div>

          <!-- Feature Card 2 - Highlighted -->
          <div class="feature-card-luxury feature-card-premium">
            <div class="premium-badge-card">
              <i class="fas fa-star"></i>
              <span>Most Popular</span>
            </div>
            <div class="feature-card-glow premium-glow"></div>
            <div class="feature-icon-luxury premium-icon">
              <div class="icon-circle">
                <i class="fas fa-tools"></i>
              </div>
            </div>
            <h3 class="feature-title-luxury">Free Expert Installation</h3>
            <p class="feature-description">
              Professional installation service by certified technicians included with 
              every purchase, ensuring perfect results
            </p>
            <ul class="feature-list-luxury">
              <li>
                <span class="list-icon"><i class="fas fa-check-circle"></i></span>
                <span>Experienced Team</span>
              </li>
              <li>
                <span class="list-icon"><i class="fas fa-check-circle"></i></span>
                <span>On-Time Completion</span>
              </li>
              <li>
                <span class="list-icon"><i class="fas fa-check-circle"></i></span>
                <span>Post-Installation Support</span>
              </li>
            </ul>
          </div>

          <!-- Feature Card 3 -->
          <div class="feature-card-luxury">
            <div class="feature-card-glow"></div>
            <div class="feature-icon-luxury">
              <div class="icon-circle">
                <i class="fas fa-headset"></i>
              </div>
            </div>
            <h3 class="feature-title-luxury">24/7 Expert Consultation</h3>
            <p class="feature-description">
              Free design consultation and material selection guidance from our experienced 
              team of architects and designers
            </p>
            <ul class="feature-list-luxury">
              <li>
                <span class="list-icon"><i class="fas fa-check-circle"></i></span>
                <span>Free 3D Design</span>
              </li>
              <li>
                <span class="list-icon"><i class="fas fa-check-circle"></i></span>
                <span>Material Comparison</span>
              </li>
              <li>
                <span class="list-icon"><i class="fas fa-check-circle"></i></span>
                <span>Budget Planning</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

  </Layout>
</template>

<script>
import ProductCard from '@/components/product/ProductCard.vue';
import productService from '@/services/productService';

export default {
  name: 'Home',
  components: {
    ProductCard
  },
  data() {
    return {
      products: [],
      loading: true,
      error: null,
      cartCount: 0,
brands: [
  {
    name: 'AER',
    image: new URL('../assets/images/aer.png', import.meta.url).href
  },
  {
    name: 'ARNA',
    image: new URL('../assets/images/arna.jpg', import.meta.url).href
  },
  {
    name: 'Hemmen',
    image: new URL('../assets/images/hemmen.png', import.meta.url).href
  },
  {
    name: 'Nippon Paint',
    image: new URL('../assets/images/nippon.png', import.meta.url).href
  },
  {
    name: 'Propan',
    image: new URL('../assets/images/propan.jpg', import.meta.url).href
  },
  {
    name: 'QNQ',
    image: new URL('../assets/images/qnq.png', import.meta.url).href
  },
  {
    name: 'Rucika',
    image: new URL('../assets/images/rucika.png', import.meta.url).href
  },
  {
    name: 'SES',
    image: new URL('../assets/images/ses.png', import.meta.url).href
  },
  {
    name: 'TACO',
    image: new URL('../assets/images/taco.png', import.meta.url).href
  }
]

    };
  },
  computed: {
    featuredProducts() {
      return this.products.slice(0, 3);
    }
  },
  mounted() {
    this.loadProducts();
    this.loadCartCount();
  },
  methods: {
    async loadProducts() {
      try {
        this.loading = true;
        const response = await productService.getAllProducts();
        this.products = response.data.data || [];
      } catch (error) {
        console.error('Error loading products:', error);
        this.error = 'Failed to load products. Please try again later.';
      } finally {
        this.loading = false;
      }
    },
    loadCartCount() {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      this.cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
    },
    handleAddToCart(product) {
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const existingItem = cart.find(item => item.id === product.id);
      
      if (existingItem) {
        existingItem.qty += 1;
      } else {
        cart.push({
          id: product.id,
          nama: product.nama,
          harga: product.harga,
          gambar_url: product.gambar_url,
          qty: 1
        });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      this.loadCartCount();
      alert(`${product.nama} added to cart!`);
    }
  }
};
</script>

<style scoped>
/* ========================================
   LUXURY HERO SECTION
   ======================================== */

.hero-luxury {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%);
}

.hero-parallax-bg {
  position: absolute;
  inset: 0;

  /* Gambar + overlay gelap + efek emas */
  background-image:
    linear-gradient(
      rgba(0, 0, 0, 0.45),
      rgba(0, 0, 0, 0.45)
    ),
    radial-gradient(circle at 20% 50%, rgba(179, 160, 86, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 50%, rgba(179, 160, 86, 0.12) 0%, transparent 50%),
    url('../assets/images/hero.jpg');

  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  animation: parallaxFloat 20s ease-in-out infinite;
}


@keyframes parallaxFloat {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-20px) scale(1.05); }
}

.hero-gradient-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, 
    rgba(0,0,0,0.3) 0%, 
    rgba(0,0,0,0.1) 50%, 
    rgba(0,0,0,0.3) 100%
  );
}

.hero-content-wrapper {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 100px 0;
}

.hero-content-luxury {
  text-align: center;
  max-width: 1000px;
  margin: 0 auto;
}

/* Luxury Badge */
.luxury-badge {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 12px 30px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.15) 0%, rgba(179, 160, 86, 0.05) 100%);
  border: 2px solid rgba(179, 160, 86, 0.3);
  border-radius: 50px;
  margin-bottom: 40px;
  overflow: hidden;
  backdrop-filter: blur(10px);
  animation: badgeFadeIn 1s ease-out;
}

@keyframes badgeFadeIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.badge-shine {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  animation: badgeShine 3s infinite;
}

@keyframes badgeShine {
  to { left: 100%; }
}

.luxury-badge i {
  color: #B3A056;
  font-size: 1.2rem;
  animation: badgeIconPulse 2s ease-in-out infinite;
}

@keyframes badgeIconPulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.luxury-badge span {
  color: #f5f5f5;
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
}

/* Hero Title */
.hero-title-luxury {
  font-size: 4.5rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: 30px;
  color: #ffffff;
  animation: titleFadeIn 1s ease-out 0.3s both;
}

@keyframes titleFadeIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.title-line {
  display: block;
  font-weight: 300;
  letter-spacing: 2px;
}

.title-highlight {
  position: relative;
  display: inline-block;
  margin-top: 10px;
}

.highlight-text {
  background: linear-gradient(135deg, #B3A056 0%, #D4C078 50%, #B3A056 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  background-size: 200% auto;
  animation: goldShimmer 3s linear infinite;
}

@keyframes goldShimmer {
  to { background-position: 200% center; }
}

.title-underline {
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 100%;
  height: 12px;
  animation: drawLine 1.5s ease-out 1s both;
}

@keyframes drawLine {
  from { stroke-dasharray: 0 300; }
  to { stroke-dasharray: 300 0; }
}

/* Subtitle */
.hero-subtitle-luxury {
  font-size: 1.3rem;
  line-height: 1.8;
  color: #c7c7c7;
  max-width: 800px;
  margin: 0 auto 50px;
  font-weight: 300;
  animation: subtitleFadeIn 1s ease-out 0.6s both;
}

@keyframes subtitleFadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.text-shimmer {
  color: #B3A056;
  font-weight: 600;
  position: relative;
  display: inline-block;
}

/* Stats Grid */
.stats-luxury-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  margin: 60px 0;
  animation: statsSlideIn 1s ease-out 0.9s both;
}

@keyframes statsSlideIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stat-luxury-card {
  background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(179, 160, 86, 0.2);
  border-radius: 20px;
  padding: 30px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;
}

.stat-luxury-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(179, 160, 86, 0.1), transparent);
  transition: left 0.6s;
}

.stat-luxury-card:hover::before {
  left: 100%;
}

.stat-luxury-card:hover {
  transform: translateY(-10px);
  border-color: #B3A056;
  box-shadow: 0 20px 40px rgba(179, 160, 86, 0.2);
}

.stat-icon-wrapper {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.8rem;
  color: #1a1a1a;
  box-shadow: 0 10px 30px rgba(179, 160, 86, 0.3);
  transition: transform 0.4s;
}

.stat-luxury-card:hover .stat-icon-wrapper {
  transform: scale(1.1) rotate(360deg);
}

.stat-content {
  text-align: center;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  color: #B3A056;
  line-height: 1;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 0.95rem;
  color: #c7c7c7;
  font-weight: 400;
}

/* CTA Buttons */
.hero-cta-group {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin: 50px 0;
  animation: ctaFadeIn 1s ease-out 1.2s both;
}

@keyframes ctaFadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.btn-luxury {
  position: relative;
  padding: 18px 40px;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  border: 2px solid transparent;
}

.btn-content {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 12px;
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

.btn-luxury:hover .btn-shine {
  left: 100%;
}

.btn-luxury-primary {
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  color: #1a1a1a;
  box-shadow: 0 10px 30px rgba(179, 160, 86, 0.3);
}

.btn-luxury-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(179, 160, 86, 0.4);
}

.btn-luxury-secondary {
  background: transparent;
  color: #f5f5f5;
  border-color: rgba(179, 160, 86, 0.5);
}

.btn-luxury-secondary:hover {
  background: rgba(179, 160, 86, 0.1);
  border-color: #B3A056;
  transform: translateY(-3px);
}

/* Scroll Indicator */
.scroll-indicator-luxury {
  margin-top: 80px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  animation: scrollFadeIn 1s ease-out 1.5s both;
}

@keyframes scrollFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.scroll-mouse {
  width: 30px;
  height: 50px;
  border: 2px solid rgba(179, 160, 86, 0.5);
  border-radius: 20px;
  position: relative;
  animation: scrollBounce 2s infinite;
}

@keyframes scrollBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(10px); }
}

.scroll-wheel {
  width: 4px;
  height: 10px;
  background: #B3A056;
  border-radius: 2px;
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  animation: scrollWheel 2s infinite;
}

@keyframes scrollWheel {
  0% { top: 8px; opacity: 1; }
  100% { top: 30px; opacity: 0; }
}

.scroll-text {
  color: #c7c7c7;
  font-size: 0.9rem;
  font-weight: 300;
  letter-spacing: 2px;
  text-transform: uppercase;
}

/* Decorative Elements */
.hero-decoration {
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
  background: radial-gradient(circle, rgba(179, 160, 86, 0.1) 0%, transparent 70%);
  animation: circleFloat 20s ease-in-out infinite;
}

.circle-1 {
  width: 400px;
  height: 400px;
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.circle-2 {
  width: 300px;
  height: 300px;
  bottom: 15%;
  right: 10%;
  animation-delay: 7s;
}

.circle-3 {
  width: 500px;
  height: 500px;
  top: 50%;
  left: 50%;
  animation-delay: 14s;
}

@keyframes circleFloat {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.3;
  }
  33% {
    transform: translate(30px, -30px) scale(1.1);
    opacity: 0.5;
  }
  66% {
    transform: translate(-30px, 30px) scale(0.9);
    opacity: 0.4;
  }
}

/* ========================================
   BRANDS SHOWCASE SECTION
   ======================================== */

.brands-showcase {
  position: relative;
  padding: 100px 0;
  background: linear-gradient(180deg, #f8f8f8 0%, #ffffff 100%);
  overflow: hidden;
}

.brands-bg-pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    repeating-linear-gradient(45deg, transparent, transparent 50px, rgba(179, 160, 86, 0.02) 50px, rgba(179, 160, 86, 0.02) 51px);
  pointer-events: none;
}

/* Section Header Luxury */
.section-header-luxury {
  text-align: center;
  max-width: 800px;
  margin: 0 auto 80px;
}

.section-tag {
  display: inline-block;
  padding: 8px 24px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, rgba(179, 160, 86, 0.05) 100%);
  border: 1px solid rgba(179, 160, 86, 0.3);
  border-radius: 50px;
  color: #B3A056;
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 20px;
}

.section-title-luxury {
  font-size: 3.5rem;
  font-weight: 800;
  color: #2d2d2d;
  margin-bottom: 20px;
  line-height: 1.2;
}

.text-gold-elegant {
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.section-description {
  font-size: 1.2rem;
  color: #65676a;
  line-height: 1.8;
  margin-bottom: 30px;
}

.title-decoration {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 30px;
}

.decoration-line {
  width: 80px;
  height: 2px;
  background: linear-gradient(90deg, transparent, #B3A056, transparent);
}

.title-decoration i {
  color: #B3A056;
  font-size: 1.2rem;
}

/* Brands Carousel */
.brands-carousel-wrapper {
  position: relative;
  overflow: hidden;
  margin: 0 -20px;
}

.brands-carousel {
  overflow: hidden;
}

.brands-track-luxury {
  display: flex;
  gap: 30px;
  animation: brandScroll 40s linear infinite;
}

@keyframes brandScroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.brands-track-luxury:hover {
  animation-play-state: paused;
}

.brand-card-luxury {
  flex-shrink: 0;
  width: 220px;
}

.brand-card-inner {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 120px;       /* tinggi seragam */
}

.brand-card-inner::before {
  content: '';
  position: absolute;
  top: -100%;
  left: 0;
  right: 0;
  height: 100%;
  background: linear-gradient(180deg, rgba(179, 160, 86, 0.05) 0%, transparent 100%);
  transition: top 0.4s;
}

.brand-card-inner:hover::before {
  top: 0;
}

.brand-card-inner:hover {
  transform: translateY(-10px);
  border-color: rgba(179, 160, 86, 0.3);
  box-shadow: 0 20px 40px rgba(0,0,0,0.08);
}

.brand-card-inner img {
  max-width: 160px;
  max-height: 70px;
  object-fit: contain;
}

.brand-card-inner:hover img {
  filter: grayscale(0%) opacity(1);
}

.brand-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 15px;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  opacity: 0;
  transition: opacity 0.4s;
}

.brand-card-inner:hover .brand-overlay {
  opacity: 1;
}

.brand-name {
  color: #ffffff;
  font-size: 0.9rem;
  font-weight: 600;
  text-align: center;
  display: block;
}

/* ========================================
   PRODUCTS SHOWCASE SECTION
   ======================================== */

.products-showcase {
  position: relative;
  padding: 120px 0;
  background: #ffffff;
  overflow: hidden;
}

.products-bg-luxury {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: 
    radial-gradient(circle at 10% 20%, rgba(179, 160, 86, 0.03) 0%, transparent 50%),
    radial-gradient(circle at 90% 80%, rgba(179, 160, 86, 0.03) 0%, transparent 50%);
  pointer-events: none;
}

/* Loading State */
.loading-luxury {
  text-align: center;
  padding: 100px 20px;
}

.luxury-spinner {
  display: inline-block;
  position: relative;
  width: 100px;
  height: 100px;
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

/* Error State */
.error-luxury {
  text-align: center;
  padding: 100px 20px;
}

.error-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 30px;
  background: linear-gradient(135deg, rgba(220, 53, 69, 0.1) 0%, rgba(220, 53, 69, 0.05) 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #dc3545;
}

.error-text {
  color: #65676a;
  font-size: 1.1rem;
  margin-bottom: 30px;
}

/* Products Grid */
.products-grid-luxury {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  margin-bottom: 60px;
}

.section-cta {
  text-align: center;
  margin-top: 60px;
}

.btn-luxury-outline {
  background: transparent;
  color: #2d2d2d;
  border: 2px solid rgba(179, 160, 86, 0.3);
}

.btn-luxury-outline:hover {
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  color: #1a1a1a;
  border-color: #B3A056;
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(179, 160, 86, 0.3);
}

/* ========================================
   WHY CHOOSE SECTION
   ======================================== */

.why-choose-luxury {
  position: relative;
  padding: 120px 0;
  background: linear-gradient(180deg, #f8f8f8 0%, #ffffff 100%);
  overflow: hidden;
}

.why-choose-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.bg-pattern-left,
.bg-pattern-right {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  opacity: 0.5;
}

.bg-pattern-left {
  top: -200px;
  left: -200px;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.05) 0%, transparent 70%);
}

.bg-pattern-right {
  bottom: -200px;
  right: -200px;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.05) 0%, transparent 70%);
}

/* Features Grid */
.features-grid-luxury {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.feature-card-luxury {
  position: relative;
  background: #ffffff;
  border-radius: 30px;
  padding: 50px 40px;
  border: 1px solid rgba(0,0,0,0.08);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

.feature-card-glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.1) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.5s;
}

.feature-card-luxury:hover .feature-card-glow {
  opacity: 1;
}

.feature-card-luxury:hover {
  transform: translateY(-15px);
  border-color: rgba(179, 160, 86, 0.3);
  box-shadow: 0 30px 60px rgba(0,0,0,0.12);
}

/* Premium Feature Card */
.feature-card-premium {
  background: linear-gradient(135deg, #2d2d2d 0%, #1a1a1a 100%);
  border-color: #B3A056;
  transform: scale(1.05);
}

.feature-card-premium:hover {
  transform: scale(1.05) translateY(-15px);
}

.premium-badge-card {
  position: absolute;
  top: 20px;
  right: 20px;
  padding: 8px 20px;
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  border-radius: 50px;
  color: #1a1a1a;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 5px 15px rgba(179, 160, 86, 0.3);
}

.premium-badge-card i {
  font-size: 0.9rem;
}

.premium-glow {
  background: radial-gradient(circle, rgba(179, 160, 86, 0.2) 0%, transparent 70%);
}

/* Feature Icon */
.feature-icon-luxury {
  margin-bottom: 30px;
}

.icon-circle {
  width: 90px;
  height: 90px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, rgba(179, 160, 86, 0.05) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  font-size: 2.5rem;
  color: #B3A056;
  transition: all 0.4s;
  border: 2px solid rgba(179, 160, 86, 0.2);
}

.feature-card-luxury:hover .icon-circle {
  transform: scale(1.1) rotate(10deg);
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  color: #1a1a1a;
  box-shadow: 0 10px 30px rgba(179, 160, 86, 0.3);
}

.premium-icon .icon-circle {
  background: linear-gradient(135deg, #B3A056 0%, #8B7A3E 100%);
  color: #1a1a1a;
  border-color: #B3A056;
}

.feature-card-premium:hover .icon-circle {
  transform: scale(1.1) rotate(-10deg);
}

/* Feature Content */
.feature-title-luxury {
  font-size: 1.6rem;
  font-weight: 700;
  color: #2d2d2d;
  margin-bottom: 15px;
  line-height: 1.3;
}

.feature-card-premium .feature-title-luxury {
  color: #ffffff;
}

.feature-description {
  font-size: 1rem;
  color: #65676a;
  line-height: 1.7;
  margin-bottom: 25px;
}

.feature-card-premium .feature-description {
  color: rgba(255,255,255,0.8);
}

/* Feature List */
.feature-list-luxury {
  list-style: none;
  padding: 0;
  margin: 0;
}

.feature-list-luxury li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid rgba(0,0,0,0.05);
  font-size: 0.95rem;
  color: #2d2d2d;
  transition: all 0.3s;
}

.feature-card-premium .feature-list-luxury li {
  border-top-color: rgba(255,255,255,0.1);
  color: #ffffff;
}

.feature-list-luxury li:first-child {
  border-top: none;
  padding-top: 0;
}

.feature-list-luxury li:hover {
  padding-left: 10px;
  color: #B3A056;
}

.list-icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #B3A056;
  font-size: 1rem;
}

/* ========================================
   RESPONSIVE DESIGN
   ======================================== */

@media (max-width: 1200px) {
  .hero-title-luxury {
    font-size: 3.5rem;
  }
  
  .stats-luxury-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .section-title-luxury {
    font-size: 3rem;
  }
}

@media (max-width: 768px) {
  .hero-title-luxury {
    font-size: 2.5rem;
  }
  
  .hero-subtitle-luxury {
    font-size: 1.1rem;
  }
  
  .stats-luxury-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .hero-cta-group {
    flex-direction: column;
  }
  
  .btn-luxury {
    width: 100%;
    justify-content: center;
  }
  
  .section-title-luxury {
    font-size: 2.2rem;
  }
  
  .products-grid-luxury,
  .features-grid-luxury {
    grid-template-columns: 1fr;
  }
  
  .feature-card-premium {
    transform: scale(1);
  }
  
  .brands-track-luxury {
    gap: 15px;
  }
  
  .brand-card-luxury {
    width: 160px;
  }
}

@media (max-width: 480px) {
  .hero-luxury {
    min-height: auto;
    padding: 60px 0;
  }
  
  .hero-title-luxury {
    font-size: 2rem;
  }
  
  .luxury-badge {
    padding: 10px 20px;
    font-size: 0.8rem;
  }
  
  .stat-number {
    font-size: 2rem;
  }
  
  .section-title-luxury {
    font-size: 1.8rem;
  }
  
  .feature-card-luxury {
    padding: 30px 25px;
  }
}
</style>