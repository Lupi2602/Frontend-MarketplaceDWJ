<script setup>
import { ref, onMounted } from 'vue'
import aboutService from '@/services/aboutService.js'

// state
const story = ref(null)
const mission = ref(null)
const team = ref([])

// fetch data on load
onMounted(async () => {
  try {
    const res = await aboutService.getAbout()
    story.value = res.data.story
    mission.value = res.data.mission
    team.value = res.data.team
  } catch (err) {
    console.error("Gagal memuat data About:", err)
  }
})
</script>

<template>
  <Layout>
  <div class="about-page">
    
    <!-- Page Header -->
    <section class="page-header">
      <div class="header-particles"></div>
      <div class="header-overlay"></div>
      <div class="header-content">
        <div class="header-badge">LUXURY REDEFINED</div>
        <h1>About <span class="text-gold-glow">DWJ</span></h1>
        <div class="header-divider"></div>
        <p class="header-subtitle">Where luxury meets excellence, and every product tells a story of craftsmanship and sophistication</p>
      </div>
    </section>

    <!-- Our Story -->
    <section class="section story-section" v-if="story">
      <div class="container">
        <div class="story-grid">
          <div class="story-content" data-aos="fade-right">
            <div class="section-label">OUR JOURNEY</div>
            <h2 class="section-heading">{{ story.judul }}</h2>
            <div class="heading-underline"></div>
            <div class="story-text" v-html="story.isi"></div>
          </div>
          <div class="story-image-wrapper" data-aos="fade-left">
            <div class="image-frame">
              <img
                v-if="story.gambar_url"
                :src="story.gambar_url"
                alt="Story Image"
                class="story-image"
              >
              <div class="image-overlay"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics -->
    <section class="section stats-section">
      <div class="stats-bg"></div>
      <div class="container">
        <div class="grid grid-4">
          <div class="stat-card" data-aos="fade-up" data-aos-delay="0">
            <div class="stat-icon">
              <i class="fas fa-crown"></i>
            </div>
            <h2 class="stat-number">10+</h2>
            <p class="stat-label">Years of Excellence</p>
            <div class="stat-shine"></div>
          </div>
          <div class="stat-card" data-aos="fade-up" data-aos-delay="100">
            <div class="stat-icon">
              <i class="fas fa-users"></i>
            </div>
            <h2 class="stat-number">1.000+</h2>
            <p class="stat-label">Happy Customers</p>
            <div class="stat-shine"></div>
          </div>
          <div class="stat-card" data-aos="fade-up" data-aos-delay="200">
            <div class="stat-icon">
              <i class="fas fa-box-open"></i>
            </div>
            <h2 class="stat-number">100+</h2>
            <p class="stat-label">Premium Products</p>
            <div class="stat-shine"></div>
          </div>
          <div class="stat-card" data-aos="fade-up" data-aos-delay="300">
            <div class="stat-icon">
              <i class="fas fa-star"></i>
            </div>
            <h2 class="stat-number">25+</h2>
            <p class="stat-label">Brands</p>
            <div class="stat-shine"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Core Values -->
    <section class="section values-section">
      <div class="container">
        <div class="section-title" data-aos="fade-up">
          <div class="section-label">WHAT DRIVES US</div>
          <h2>Our Core Values</h2>
          <div class="heading-underline centered"></div>
          <p class="section-subtitle">The principles that guide everything we do</p>
        </div>
        <div class="grid grid-3">
          <div class="value-card" data-aos="zoom-in" data-aos-delay="0">
            <div class="value-icon-wrapper">
              <div class="value-icon">
                <i class="fas fa-gem"></i>
              </div>
              <div class="icon-glow"></div>
            </div>
            <h3 class="value-title">Authenticity</h3>
            <p class="value-description">Every product is 100% authentic, sourced directly from authorized distributors and verified by our expert team.</p>
            <div class="card-corner"></div>
          </div>
          <div class="value-card" data-aos="zoom-in" data-aos-delay="100">
            <div class="value-icon-wrapper">
              <div class="value-icon">
                <i class="fas fa-award"></i>
              </div>
              <div class="icon-glow"></div>
            </div>
            <h3 class="value-title">Excellence</h3>
            <p class="value-description">We maintain the highest standards in product curation, customer service, and delivery experience.</p>
            <div class="card-corner"></div>
          </div>
          <div class="value-card" data-aos="zoom-in" data-aos-delay="200">
            <div class="value-icon-wrapper">
              <div class="value-icon">
                <i class="fas fa-heart"></i>
              </div>
              <div class="icon-glow"></div>
            </div>
            <h3 class="value-title">Customer First</h3>
            <p class="value-description">Your satisfaction is our priority. We go above and beyond to ensure every customer feels valued and special.</p>
            <div class="card-corner"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Mission -->
    <section class="section mission-section" v-if="mission">
      <div class="mission-pattern"></div>
      <div class="container">
        <div class="mission-wrapper" data-aos="fade-up">
          <h2 class="mission-title">{{ mission.judul }}</h2>
          <div class="heading-underline centered light"></div>
          <div class="mission-content" v-html="mission.isi"></div>
        </div>
      </div>
    </section>

    <!-- Meet Our Team -->
    <section class="section team-section">
      <div class="container">
        <div class="section-title" data-aos="fade-up">
          <div class="section-label">THE FACES BEHIND DWJ</div>
          <h2>Meet Our Team</h2>
          <div class="heading-underline centered"></div>
          <p class="section-subtitle">The passionate individuals behind DWJ's success</p>
        </div>
        <div class="grid grid-4 team-grid">
          <div v-for="(t, index) in team" :key="t.id" class="card team-card" data-aos="fade-up" :data-aos-delay="index * 100">
            <div class="team-image-wrapper">
              <img :src="t.foto_url" alt="Team Member" class="card-img" />
              <div class="team-overlay"></div>
            </div>
            <div class="card-body team-card-body">
              <h3 class="card-title">{{ t.nama }}</h3>
              <div class="card-category">{{ t.jabatan }}</div>
              <p class="card-description">{{ t.deskripsi }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="section why-choose-section">
      <div class="container">
        <div class="section-title" data-aos="fade-up">
          <div class="section-label">THE DWJ ADVANTAGE</div>
          <h2>Why Choose DWJ</h2>
          <div class="heading-underline centered"></div>
          <p class="section-subtitle">What sets us apart in the luxury marketplace</p>
        </div>
        <div class="grid grid-2">
          <div class="feature-item" data-aos="fade-right" data-aos-delay="0">
            <div class="feature-item-icon">
              <i class="fas fa-certificate"></i>
            </div>
            <div class="feature-item-content">
              <h3>Authenticity Guarantee</h3>
              <p>Every product comes with a certificate of authenticity and original manufacturer warranty.</p>
            </div>
            <div class="feature-number">01</div>
          </div>
          <div class="feature-item" data-aos="fade-left" data-aos-delay="100">
            <div class="feature-item-icon">
              <i class="fas fa-truck"></i>
            </div>
            <div class="feature-item-content">
              <h3>Premium Delivery</h3>
              <p>White-glove delivery service with signature packaging and full insurance coverage.</p>
            </div>
            <div class="feature-number">02</div>
          </div>
          <div class="feature-item" data-aos="fade-right" data-aos-delay="200">
            <div class="feature-item-icon">
              <i class="fas fa-headset"></i>
            </div>
            <div class="feature-item-content">
              <h3>24/7 Concierge Support</h3>
              <p>Dedicated personal shopping assistance and customer support available around the clock.</p>
            </div>
            <div class="feature-number">03</div>
          </div>
          <div class="feature-item" data-aos="fade-left" data-aos-delay="300">
            <div class="feature-item-icon">
              <i class="fas fa-undo"></i>
            </div>
            <div class="feature-item-content">
              <h3>Easy Returns</h3>
              <p>30-day return policy with free pickup and full refund, no questions asked.</p>
            </div>
            <div class="feature-number">04</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="section cta-section">
      <div class="cta-pattern"></div>
      <div class="container">
        <div class="cta-content" data-aos="zoom-in">
          <div class="cta-icon">
            <i class="fas fa-shopping-bag"></i>
          </div>
          <h2>Ready to Experience Luxury?</h2>
          <p>Join thousands of satisfied customers who trust DWJ for their luxury shopping needs.</p>
          <div class="cta-buttons">
            <router-link to="/products" class="btn btn-primary btn-large">
              <span>Explore Products</span>
              <i class="fas fa-arrow-right"></i>
            </router-link>
            <router-link to="/contact" class="btn btn-secondary btn-large">
              <span>Contact Us</span>
              <i class="fas fa-envelope"></i>
            </router-link>
          </div>
        </div>
      </div>
    </section>

  </div>
    </Layout>
</template>

<style scoped>
.about-page {
  width: 100%;
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

/* Page Header */
.page-header {
  background: linear-gradient(135deg, #1a1a1d 0%, #2a2b2d 50%, #1a1a1d 100%);
  padding: 140px 0 120px;
  text-align: center;
  color: white;
  position: relative;
  overflow: hidden;
}

.header-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(2px 2px at 20% 30%, rgba(179, 160, 86, 0.3), transparent),
    radial-gradient(2px 2px at 60% 70%, rgba(179, 160, 86, 0.2), transparent),
    radial-gradient(1px 1px at 50% 50%, rgba(179, 160, 86, 0.25), transparent),
    radial-gradient(2px 2px at 80% 10%, rgba(179, 160, 86, 0.2), transparent),
    radial-gradient(1px 1px at 90% 60%, rgba(179, 160, 86, 0.3), transparent);
  background-size: 200% 200%;
  animation: particles 20s ease-in-out infinite;
}

@keyframes particles {
  0%, 100% { background-position: 0% 0%; }
  50% { background-position: 100% 100%; }
}

.page-header::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 700px;
  height: 700px;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.15) 0%, transparent 70%);
  border-radius: 50%;
  animation: float 8s ease-in-out infinite;
}

.page-header::after {
  content: '';
  position: absolute;
  bottom: -30%;
  left: -10%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.1) 0%, transparent 70%);
  border-radius: 50%;
  animation: float 10s ease-in-out infinite reverse;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-30px); }
}

.header-content {
  position: relative;
  z-index: 1;
}

.header-badge {
  display: inline-block;
  padding: 8px 24px;
  background: rgba(179, 160, 86, 0.1);
  border: 1px solid rgba(179, 160, 86, 0.3);
  border-radius: 50px;
  color: #B3A056;
  font-size: 0.85rem;
  letter-spacing: 2px;
  font-weight: 600;
  margin-bottom: 30px;
  text-transform: uppercase;
}

.header-content h1 {
  margin-bottom: 25px;
  font-size: 4rem;
  font-weight: 700;
  letter-spacing: -1px;
}

.header-divider {
  width: 100px;
  height: 3px;
  background: linear-gradient(90deg, transparent, #B3A056, transparent);
  margin: 0 auto 30px;
}

.header-subtitle {
  color: #BBBDBF;
  font-size: 1.3rem;
  max-width: 750px;
  margin: 0 auto;
  line-height: 1.8;
  font-weight: 300;
}

/* Section Labels */
.section-label {
  display: inline-block;
  color: #B3A056;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 15px;
  position: relative;
  padding-left: 50px;
}

.section-label::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 2px;
  background: linear-gradient(90deg, #B3A056, transparent);
}

.section-label.light {
  color: #B3A056;
}

.section-label.light::before {
  background: linear-gradient(90deg, #B3A056, transparent);
}

/* Story Section */
.story-section {
  padding: 120px 0;
  background: white;
}

.story-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 80px;
  align-items: center;
}

.section-heading {
  color: #1a1a1d;
  margin-bottom: 20px;
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: -1px;
  line-height: 1.2;
}

.heading-underline {
  width: 80px;
  height: 4px;
  background: linear-gradient(90deg, #B3A056, transparent);
  margin-bottom: 30px;
}

.heading-underline.centered {
  margin-left: auto;
  margin-right: auto;
}

.heading-underline.light {
  background: linear-gradient(90deg, #B3A056, rgba(179, 160, 86, 0.3));
}

.story-text {
  color: #4a4a4a;
  line-height: 1.9;
  font-size: 1.05rem;
  font-weight: 300;
}

.story-text :deep(p) {
  margin-bottom: 20px;
}

.story-image-wrapper {
  position: relative;
}

.image-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}

.image-frame::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border: 2px solid rgba(179, 160, 86, 0.3);
  border-radius: 16px;
  z-index: 2;
  pointer-events: none;
}

.story-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.image-frame:hover .story-image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, transparent 100%);
  opacity: 0;
  transition: opacity 0.6s ease;
}

.image-frame:hover .image-overlay {
  opacity: 1;
}

/* Statistics Section */
.stats-section {
  position: relative;
  padding: 100px 0;
  background: #1a1a1d;
  overflow: hidden;
}

.stats-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(30deg, rgba(179, 160, 86, 0.05) 12%, transparent 12.5%, transparent 87%, rgba(179, 160, 86, 0.05) 87.5%, rgba(179, 160, 86, 0.05)),
    linear-gradient(150deg, rgba(179, 160, 86, 0.05) 12%, transparent 12.5%, transparent 87%, rgba(179, 160, 86, 0.05) 87.5%, rgba(179, 160, 86, 0.05));
  background-size: 80px 140px;
}

.stat-card {
  text-align: center;
  padding: 50px 30px;
  position: relative;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 16px;
  border: 1px solid rgba(179, 160, 86, 0.1);
  transition: all 0.4s ease;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(179, 160, 86, 0.1), transparent);
  transition: left 0.6s ease;
}

.stat-card:hover::before {
  left: 100%;
}

.stat-card:hover {
  transform: translateY(-10px);
  background: rgba(179, 160, 86, 0.05);
  border-color: rgba(179, 160, 86, 0.3);
  box-shadow: 0 20px 50px rgba(179, 160, 86, 0.1);
}

.stat-icon {
  width: 70px;
  height: 70px;
  margin: 0 auto 25px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.2), rgba(179, 160, 86, 0.05));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(179, 160, 86, 0.3);
}

.stat-icon i {
  font-size: 2rem;
  color: #B3A056;
}

.stat-number {
  color: #B3A056;
  font-size: 3.8rem;
  margin-bottom: 15px;
  font-weight: 700;
  text-shadow: 0 0 30px rgba(179, 160, 86, 0.3);
}

.stat-label {
  color: #BBBDBF;
  font-size: 1.1rem;
  font-weight: 400;
  letter-spacing: 0.5px;
}

.stat-shine {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.05), transparent);
  transform: translateX(-100%);
}

.stat-card:hover .stat-shine {
  animation: shine 0.8s ease;
}

@keyframes shine {
  to { transform: translateX(100%); }
}

/* Values Section */
.values-section {
  padding: 120px 0;
  background: linear-gradient(180deg, #fafafa 0%, #ffffff 100%);
}

.section-title {
  text-align: center;
  margin-bottom: 70px;
}

.section-title h2 {
  color: #1a1a1d;
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 20px;
  letter-spacing: -1px;
}

.section-subtitle {
  color: #65676a;
  font-size: 1.2rem;
  margin-top: 20px;
  font-weight: 300;
}

.value-card {
  background: white;
  border-radius: 20px;
  padding: 50px 35px;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0,0,0,0.06);
  transition: all 0.5s ease;
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(179, 160, 86, 0.1);
}

.value-card::before {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  background: linear-gradient(135deg, #B3A056, transparent, #B3A056);
  border-radius: 20px;
  opacity: 0;
  transition: opacity 0.5s ease;
  z-index: 0;
}

.value-card:hover::before {
  opacity: 0.3;
}

.value-card:hover {
  transform: translateY(-15px);
  box-shadow: 0 25px 60px rgba(179, 160, 86, 0.15);
}

.value-icon-wrapper {
  position: relative;
  width: 100px;
  height: 100px;
  margin: 0 auto 30px;
}

.value-icon {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.15), rgba(179, 160, 86, 0.05));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(179, 160, 86, 0.2);
  transition: all 0.5s ease;
  position: relative;
  z-index: 1;
}

.icon-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120px;
  height: 120px;
  background: radial-gradient(circle, rgba(179, 160, 86, 0.3), transparent);
  border-radius: 50%;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.value-card:hover .icon-glow {
  opacity: 1;
}

.value-card:hover .value-icon {
  transform: rotate(360deg);
  background: linear-gradient(135deg, #B3A056, rgba(179, 160, 86, 0.6));
  border-color: #B3A056;
}

.value-icon i {
  font-size: 2.8rem;
  color: #B3A056;
  transition: color 0.5s ease;
}

.value-card:hover .value-icon i {
  color: white;
}

.value-title {
  color: #1a1a1d;
  margin-bottom: 18px;
  font-size: 1.6rem;
  font-weight: 600;
  position: relative;
  z-index: 1;
}

.value-description {
  color: #65676a;
  line-height: 1.8;
  font-size: 0.98rem;
  position: relative;
  z-index: 1;
}

.card-corner {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  border-top: 2px solid rgba(179, 160, 86, 0.2);
  border-right: 2px solid rgba(179, 160, 86, 0.2);
  transition: all 0.5s ease;
}

.value-card:hover .card-corner {
  width: 60px;
  height: 60px;
  border-color: #B3A056;
}

/* Mission Section */
.mission-section {
  background: linear-gradient(135deg, #1a1a1d 0%, #2a2b2d 100%);
  color: white;
  padding: 120px 0;
  position: relative;
  overflow: hidden;
}

.mission-pattern {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(circle at 20% 50%, rgba(179, 160, 86, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 80% 50%, rgba(179, 160, 86, 0.05) 0%, transparent 50%);
}

.mission-wrapper {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 1;
}

.mission-icon {
  width: 90px;
  height: 90px;
  margin: 0 auto 30px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.2), rgba(179, 160, 86, 0.05));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(179, 160, 86, 0.3);
}

.mission-icon i {
  font-size: 2.5rem;
  color: #B3A056;
}

.mission-title {
  color: #B3A056;
  margin-bottom: 20px;
  font-size: 3rem;
  font-weight: 700;
  letter-spacing: -1px;
}

.mission-content {
  color: #BBBDBF;
  font-size: 1.2rem;
  line-height: 2;
  font-weight: 300;
}

.mission-content :deep(p) {
  margin-bottom: 25px;
}

/* Team Section */
.team-section {
  background: white;
  padding: 120px 0;
}

.team-grid {
  margin-top: 50px;
}

.team-card {
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.08);
  transition: all 0.5s ease;
  border: 1px solid rgba(179, 160, 86, 0.1);
}

.team-card:hover {
  transform: translateY(-15px);
  box-shadow: 0 20px 60px rgba(179, 160, 86, 0.15);
}

.team-image-wrapper {
  position: relative;
  overflow: hidden;
  aspect-ratio: 1;
}

.team-image-wrapper img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.team-card:hover .team-image-wrapper img {
  transform: scale(1.1);
}

.team-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(179, 160, 86, 0.8) 100%);
  opacity: 0;
  transition: opacity 0.5s ease;
}

.team-card:hover .team-overlay {
  opacity: 1;
}

.team-card-body {
  text-align: center;
  padding: 30px 25px;
  background: white;
}

.card-title {
  color: #1a1a1d;
  font-size: 1.3rem;
  font-weight: 600;
  margin-bottom: 8px;
}

.card-category {
  color: #B3A056;
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 15px;
}

.card-description {
  color: #65676a;
  font-size: 0.9rem;
  line-height: 1.6;
}

/* Why Choose Section */
.why-choose-section {
  background: linear-gradient(180deg, #fafafa 0%, #ffffff 100%);
  padding: 120px 0;
}

.feature-item {
  display: flex;
  gap: 25px;
  padding: 40px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.06);
  transition: all 0.5s ease;
  position: relative;
  overflow: hidden;
  border: 1px solid rgba(179, 160, 86, 0.1);
}

.feature-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(179, 160, 86, 0.05), transparent);
  transition: left 0.6s ease;
}

.feature-item:hover::before {
  left: 100%;
}

.feature-item:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 60px rgba(179, 160, 86, 0.15);
  border-color: rgba(179, 160, 86, 0.3);
}

.feature-item-icon {
  flex-shrink: 0;
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.15), rgba(179, 160, 86, 0.05));
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(179, 160, 86, 0.2);
  transition: all 0.5s ease;
  position: relative;
  z-index: 1;
}

.feature-item:hover .feature-item-icon {
  background: linear-gradient(135deg, #B3A056, rgba(179, 160, 86, 0.7));
  border-color: #B3A056;
  transform: rotate(360deg);
}

.feature-item-icon i {
  font-size: 2rem;
  color: #B3A056;
  transition: color 0.5s ease;
}

.feature-item:hover .feature-item-icon i {
  color: white;
}

.feature-item-content {
  flex: 1;
  position: relative;
  z-index: 1;
}

.feature-item-content h3 {
  color: #1a1a1d;
  margin-bottom: 12px;
  font-size: 1.3rem;
  font-weight: 600;
}

.feature-item-content p {
  color: #65676a;
  line-height: 1.8;
  margin: 0;
  font-size: 0.98rem;
}

.feature-number {
  position: absolute;
  top: 20px;
  right: 20px;
  font-size: 4rem;
  font-weight: 700;
  color: rgba(179, 160, 86, 0.08);
  line-height: 1;
  transition: all 0.5s ease;
}

.feature-item:hover .feature-number {
  color: rgba(179, 160, 86, 0.15);
  transform: scale(1.1);
}

/* CTA Section */
.cta-section {
  background: linear-gradient(135deg, #1a1a1d 0%, #2a2b2d 100%);
  position: relative;
  overflow: hidden;
  padding: 120px 0;
}

.cta-pattern {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(circle at 30% 40%, rgba(179, 160, 86, 0.08) 0%, transparent 50%),
    radial-gradient(circle at 70% 60%, rgba(179, 160, 86, 0.08) 0%, transparent 50%);
}

.cta-content {
  text-align: center;
  color: white;
  position: relative;
  z-index: 1;
}

.cta-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 30px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.2), rgba(179, 160, 86, 0.05));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid rgba(179, 160, 86, 0.3);
  animation: pulse 3s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 0 0 rgba(179, 160, 86, 0.4);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 0 0 20px rgba(179, 160, 86, 0);
  }
}

.cta-icon i {
  font-size: 2.5rem;
  color: #B3A056;
}

.cta-content h2 {
  color: white;
  font-size: 3rem;
  margin-bottom: 20px;
  font-weight: 700;
  letter-spacing: -1px;
}

.cta-content p {
  color: #BBBDBF;
  font-size: 1.2rem;
  margin-bottom: 50px;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  font-weight: 300;
  line-height: 1.8;
}

.cta-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn {
  padding: 16px 40px;
  border-radius: 50px;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  transition: all 0.4s ease;
  font-size: 1rem;
  letter-spacing: 0.5px;
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  transform: translate(-50%, -50%);
  transition: width 0.6s ease, height 0.6s ease;
}

.btn:hover::before {
  width: 300px;
  height: 300px;
}

.btn span {
  position: relative;
  z-index: 1;
}

.btn i {
  position: relative;
  z-index: 1;
  transition: transform 0.4s ease;
}

.btn:hover i {
  transform: translateX(5px);
}

.btn-primary {
  background: linear-gradient(135deg, #B3A056, #8B7B3F);
  color: white;
  border: 2px solid transparent;
}

.btn-primary:hover {
  background: linear-gradient(135deg, #C5B068, #B3A056);
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(179, 160, 86, 0.4);
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid rgba(179, 160, 86, 0.5);
}

.btn-secondary:hover {
  background: rgba(179, 160, 86, 0.1);
  border-color: #B3A056;
  transform: translateY(-3px);
  box-shadow: 0 15px 40px rgba(179, 160, 86, 0.2);
}

.btn-large {
  padding: 18px 45px;
  font-size: 1.05rem;
}

/* Grid System */
.grid {
  display: grid;
  gap: 40px;
}

.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}

.grid-3 {
  grid-template-columns: repeat(3, 1fr);
}

.grid-4 {
  grid-template-columns: repeat(4, 1fr);
}

/* Section Spacing */
.section {
  padding: 100px 0;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Text Utilities */
.text-gold-glow {
  color: #B3A056;
  text-shadow: 0 0 30px rgba(179, 160, 86, 0.5);
}

/* Responsive Design */
@media (max-width: 968px) {
  .header-content h1 {
    font-size: 3rem;
  }
  
  .header-subtitle {
    font-size: 1.1rem;
  }
  
  .story-grid {
    grid-template-columns: 1fr;
    gap: 50px;
  }
  
  .grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .grid-3 {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .grid-2 {
    grid-template-columns: 1fr;
  }
  
  .section-heading {
    font-size: 2.2rem;
  }
  
  .mission-title {
    font-size: 2.2rem;
  }
  
  .cta-content h2 {
    font-size: 2.2rem;
  }

  .section-title h2 {
    font-size: 2.2rem;
  }

  .section {
    padding: 80px 0;
  }
}

@media (max-width: 640px) {
  .page-header {
    padding: 100px 0 80px;
  }

  .header-content h1 {
    font-size: 2.2rem;
  }
  
  .header-subtitle {
    font-size: 1rem;
  }
  
  .grid-4,
  .grid-3 {
    grid-template-columns: 1fr;
  }
  
  .stat-number {
    font-size: 3rem;
  }
  
  .section-heading {
    font-size: 1.8rem;
  }
  
  .mission-title {
    font-size: 1.8rem;
  }
  
  .mission-content {
    font-size: 1rem;
  }
  
  .cta-content h2 {
    font-size: 1.8rem;
  }

  .section-title h2 {
    font-size: 1.8rem;
  }
  
  .cta-buttons {
    flex-direction: column;
    width: 100%;
  }

  .btn {
    width: 100%;
    justify-content: center;
  }
  
  .feature-item {
    flex-direction: column;
    text-align: center;
    padding: 30px 25px;
  }

  .feature-item-icon {
    margin: 0 auto;
  }

  .feature-number {
    font-size: 3rem;
  }

  .value-card {
    padding: 40px 25px;
  }

  .section {
    padding: 60px 0;
  }

  .section-label {
    font-size: 0.75rem;
    padding-left: 40px;
  }

  .section-label::before {
    width: 30px;
  }
}
</style>