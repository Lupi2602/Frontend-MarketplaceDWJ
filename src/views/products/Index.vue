<template>
  <Layout>

    <!-- Page Header -->
    <section class="hero" style="padding: 80px 30px 60px; min-height: auto;">
      <div class="hero-content" style="max-width: 800px;">
        <h1 style="font-size: 3rem; margin-bottom: 15px;">
          Premium <span class="text-gold">Product Catalog</span>
        </h1>
        <p style="font-size: 1.1rem; margin-bottom: 0;">
          Discover our extensive collection of high-quality building materials from trusted international brands
        </p>
      </div>
    </section>

    <!-- Products Section -->
    <section class="section" style="padding-top: 40px;">
      <div class="container">
        <!-- Enhanced Filter Bar -->
        <div class="filter-bar-enhanced">
          <div class="search-box-enhanced">
            <input 
              type="text" 
              v-model="searchQuery"
              @input="filterProducts"
              placeholder="Search products by name, brand, or category..."
              class="search-input-enhanced"
            >
            <i class="fas fa-search search-icon-enhanced"></i>
          </div>
          <div class="filter-controls">
            <select class="filter-select-enhanced" v-model="selectedCategory" @change="filterProducts">
              <option value="">All Categories</option>
              <option v-for="category in categories" :key="category.id" :value="category.id">
                {{ category.nama }}
              </option>
            </select>
            <select class="filter-select-enhanced" v-model="sortBy" @change="sortProducts">
              <option value="newest">Newest First</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
            <select class="filter-select-enhanced" v-model="priceRange" @change="filterProducts">
              <option value="">All Prices</option>
              <option value="0-1000000">Under Rp 1.000.000</option>
              <option value="1000000-5000000">Rp 1.000.000 - 5.000.000</option>
              <option value="5000000-10000000">Rp 5.000.000 - 10.000.000</option>
              <option value="10000000-999999999">Above Rp 10.000.000</option>
            </select>
          </div>
        </div>

        <!-- Loading State -->
        <div v-if="loading" class="loading-state-premium">
          <div class="loading-spinner-premium"></div>
          <p class="loading-text">Loading premium products...</p>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="error-state-premium">
          <div class="error-icon-wrapper">
            <i class="fas fa-exclamation-triangle"></i>
          </div>
          <h3>Error Loading Products</h3>
          <p>{{ error }}</p>
          <button @click="loadProducts" class="btn btn-primary">
            <i class="fas fa-redo"></i> Try Again
          </button>
        </div>

        <!-- Products Grid -->
        <div v-else-if="filteredProducts.length > 0" class="grid grid-4 products-grid-enhanced" id="productsGrid">
          <ProductCard 
            v-for="product in paginatedProducts" 
            :key="product.id" 
            :product="product"
            @add-to-cart="handleAddToCart"
          />
        </div>

        <!-- No Results Message -->
        <div v-else id="noResults" class="no-results-premium">
          <div class="no-results-icon">
            <i class="fas fa-search"></i>
          </div>
          <h3>No Products Found</h3>
          <p>Try adjusting your filters or search terms</p>
          <button @click="clearFilters" class="btn btn-secondary">
            <i class="fas fa-times-circle"></i> Clear Filters
          </button>
        </div>

        <!-- Premium Pagination -->
        <div v-if="filteredProducts.length > 0" class="pagination-premium">
          <button 
            class="btn-pagination-premium" 
            @click="previousPage"
            :disabled="currentPage === 1"
          >
            <i class="fas fa-chevron-left"></i>
          </button>
          
          <div class="pagination-numbers">
            <button 
              v-for="page in visiblePages" 
              :key="page"
              class="btn-page-number"
              :class="{ active: currentPage === page }"
              @click="goToPage(page)"
            >
              {{ page }}
            </button>
          </div>
          
          <button 
            class="btn-pagination-premium" 
            @click="nextPage"
            :disabled="currentPage === totalPages"
          >
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </section>

    <!-- Why Shop With Us -->
    <section class="section" style="background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);">
      <div class="container">
        <div class="section-title">
          <h2>Why Shop <span class="text-gold">With Us</span></h2>
        </div>
        <div class="grid grid-4">
          <div class="feature-card-premium">
            <div class="feature-icon-premium">
              <i class="fas fa-shipping-fast"></i>
            </div>
            <h4>Free Delivery</h4>
            <p>For orders above Rp 5.000.000</p>
          </div>
          <div class="feature-card-premium">
            <div class="feature-icon-premium">
              <i class="fas fa-shield-alt"></i>
            </div>
            <h4>Warranty Protected</h4>
            <p>Up to 5 years warranty coverage</p>
          </div>
          <div class="feature-card-premium">
            <div class="feature-icon-premium">
              <i class="fas fa-tools"></i>
            </div>
            <h4>Expert Installation</h4>
            <p>Professional service included</p>
          </div>
          <div class="feature-card-premium">
            <div class="feature-icon-premium">
              <i class="fas fa-headset"></i>
            </div>
            <h4>24/7 Support</h4>
            <p>Always ready to help you</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Toast Notification -->
    <transition name="toast-slide">
      <div v-if="toast.show" class="toast-notification" :class="toast.type">
        <div class="toast-icon">
          <i :class="toastIcon"></i>
        </div>
        <div class="toast-content">
          <p class="toast-message">{{ toast.message }}</p>
        </div>
        <button @click="closeToast" class="toast-close">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </transition>

    <!-- Add to Cart Confirmation Modal -->
    <transition name="modal-fade">
      <div v-if="showCartModal" class="modal-overlay" @click="closeCartModal">
        <div class="modal-content-premium" @click.stop>
          <button class="modal-close-btn" @click="closeCartModal">
            <i class="fas fa-times"></i>
          </button>
          
          <div class="modal-icon-success">
            <i class="fas fa-check-circle"></i>
          </div>
          
          <h3 class="modal-title">Added to Cart!</h3>
          <p class="modal-subtitle">{{ cartModalProduct }}</p>
          
          <div class="modal-actions">
            <button @click="closeCartModal" class="btn-modal-secondary">
              <i class="fas fa-shopping-bag"></i>
              Continue Shopping
            </button>
            <button @click="goToCart" class="btn-modal-primary">
              <i class="fas fa-shopping-cart"></i>
              View Cart
            </button>
          </div>
        </div>
      </div>
    </transition>

  </Layout>
</template>

<script>
import ProductCard from '@/components/product/ProductCard.vue';
import productService from '@/services/productService';
import cartService from '@/services/cartService';

export default {
  name: 'ProductIndex',
  components: {
    ProductCard
  },
  data() {
    return {
      products: [],
      filteredProducts: [],
      categories: [],
      loading: true,
      error: null,
      cartCount: 0,

      // Filters
      searchQuery: '',
      selectedCategory: '',
      sortBy: 'newest',
      priceRange: '',

      // Pagination
      currentPage: 1,
      itemsPerPage: 12,

      // Toast Notification
      toast: {
        show: false,
        message: '',
        type: 'success' // success, error, warning, info
      },
      toastTimeout: null,

      // Cart Modal
      showCartModal: false,
      cartModalProduct: ''
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    },
    paginatedProducts() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredProducts.slice(start, end);
    },
    visiblePages() {
      const pages = [];
      const maxVisible = 5;
      let start = Math.max(1, this.currentPage - Math.floor(maxVisible / 2));
      let end = Math.min(this.totalPages, start + maxVisible - 1);
      
      if (end - start + 1 < maxVisible) {
        start = Math.max(1, end - maxVisible + 1);
      }
      
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      return pages;
    },
    toastIcon() {
      const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
      };
      return icons[this.toast.type] || icons.info;
    }
  },
  mounted() {
    this.loadProducts();
    this.loadCartCount();
    this.checkUrlParams();
  },
  methods: {
    async loadProducts() {
      try {
        this.loading = true;
        this.error = null;
        const response = await productService.getAllProducts();

        if (response.data.success) {
          this.products = response.data.data || [];
          this.filteredProducts = [...this.products];
          this.extractCategories();
          this.sortProducts();
        } else {
          throw new Error('Failed to load products');
        }
      } catch (error) {
        console.error('Error loading products:', error);
        this.error = error.response?.data?.message || 'Failed to load products. Please try again later.';
      } finally {
        this.loading = false;
      }
    },

    extractCategories() {
      const categoryMap = new Map();
      this.products.forEach(product => {
        if (product.kategori) {
          categoryMap.set(product.kategori.id, product.kategori);
        }
      });
      this.categories = Array.from(categoryMap.values());
    },

    filterProducts() {
      let filtered = [...this.products];

      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        filtered = filtered.filter(product =>
          product.nama.toLowerCase().includes(query) ||
          product.deskripsi?.toLowerCase().includes(query) ||
          product.kategori?.nama?.toLowerCase().includes(query)
        );
      }

      if (this.selectedCategory) {
        filtered = filtered.filter(product =>
          product.kategori_id === parseInt(this.selectedCategory)
        );
      }

      if (this.priceRange) {
        const [min, max] = this.priceRange.split('-').map(Number);
        filtered = filtered.filter(product =>
          product.harga >= min && product.harga <= max
        );
      }

      this.filteredProducts = filtered;
      this.currentPage = 1;
      this.sortProducts();
    },

    sortProducts() {
      switch (this.sortBy) {
        case 'price-low':
          this.filteredProducts.sort((a, b) => a.harga - b.harga);
          break;
        case 'price-high':
          this.filteredProducts.sort((a, b) => b.harga - a.harga);
          break;
        case 'name':
          this.filteredProducts.sort((a, b) => a.nama.localeCompare(b.nama));
          break;
        case 'newest':
        default:
          this.filteredProducts.sort((a, b) => b.id - a.id);
          break;
      }
    },

    clearFilters() {
      this.searchQuery = '';
      this.selectedCategory = '';
      this.sortBy = 'newest';
      this.priceRange = '';
      this.filterProducts();
      this.showToast('Filters cleared successfully', 'info');
    },

    filterByCategory(categoryName) {
      const category = this.categories.find(cat =>
        cat.nama.toLowerCase().includes(categoryName.toLowerCase())
      );
      if (category) {
        this.selectedCategory = category.id.toString();
        this.filterProducts();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },

    checkUrlParams() {
      const urlParams = new URLSearchParams(window.location.search);
      const category = urlParams.get('category');
      if (category) {
        this.filterByCategory(category);
      }
    },

    goToPage(page) {
      this.currentPage = page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    previousPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },

    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },

    showToast(message, type = 'success') {
      if (this.toastTimeout) {
        clearTimeout(this.toastTimeout);
      }
      
      this.toast.message = message;
      this.toast.type = type;
      this.toast.show = true;
      
      this.toastTimeout = setTimeout(() => {
        this.closeToast();
      }, 4000);
    },

    closeToast() {
      this.toast.show = false;
      if (this.toastTimeout) {
        clearTimeout(this.toastTimeout);
      }
    },

    async loadCartCount() {
      try {
        const res = await cartService.getCart();
        const items = res.data.data || [];
        this.cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
      } catch {
        this.cartCount = 0;
      }
    },

    async handleAddToCart(product) {
      try {
        await cartService.addToCart(product.id, 1);
        await this.loadCartCount();
        
        // Show premium modal
        this.cartModalProduct = product.nama;
        this.showCartModal = true;
        
        // Also show toast for quick feedback
        this.showToast(`${product.nama} added to cart!`, 'success');
      } catch (error) {
        this.showToast('Failed to add to cart. Please try again.', 'error');
      }
    },

    closeCartModal() {
      this.showCartModal = false;
    },

    goToCart() {
      this.showCartModal = false;
      this.$router.push('/cart');
    }
  }
};
</script>
  
<style scoped>
/* ========== ENHANCED FILTER BAR ========== */
.filter-bar-enhanced {
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.08);
  margin-bottom: 50px;
  border: 1px solid rgba(179, 160, 86, 0.1);
}

.search-box-enhanced {
  position: relative;
  margin-bottom: 20px;
}

.search-input-enhanced {
  width: 100%;
  padding: 18px 55px 18px 25px;
  border: 2px solid #e8e9ea;
  border-radius: 50px;
  font-size: 1rem;
  transition: all 0.3s;
  background: white;
}

.search-input-enhanced:focus {
  outline: none;
  border-color: var(--primary-gold);
  box-shadow: 0 0 0 4px rgba(179, 160, 86, 0.1);
}

.search-icon-enhanced {
  position: absolute;
  right: 25px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--primary-gold);
  font-size: 1.2rem;
  pointer-events: none;
}

.filter-controls {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.filter-select-enhanced {
  flex: 1;
  min-width: 200px;
  padding: 15px 20px;
  border: 2px solid #e8e9ea;
  border-radius: 12px;
  font-size: 0.95rem;
  background: white;
  color: var(--primary-dark);
  cursor: pointer;
  transition: all 0.3s;
}

.filter-select-enhanced:hover {
  border-color: var(--primary-gold);
}

.filter-select-enhanced:focus {
  outline: none;
  border-color: var(--primary-gold);
  box-shadow: 0 0 0 4px rgba(179, 160, 86, 0.1);
}

/* ========== PREMIUM LOADING STATE ========== */
.loading-state-premium {
  text-align: center;
  padding: 100px 20px;
}

.loading-spinner-premium {
  display: inline-block;
  width: 60px;
  height: 60px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid var(--primary-gold);
  border-radius: 50%;
  animation: spin-premium 1s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;
}

@keyframes spin-premium {
  0% { 
    transform: rotate(0deg);
  }
  100% { 
    transform: rotate(360deg);
  }
}

.loading-text {
  margin-top: 25px;
  color: var(--dark-light);
  font-size: 1.1rem;
  font-weight: 500;
}

/* ========== PREMIUM ERROR STATE ========== */
.error-state-premium {
  text-align: center;
  padding: 100px 20px;
}

.error-icon-wrapper {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #dc3545 0%, #c82333 100%);
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30px;
  box-shadow: 0 10px 40px rgba(220, 53, 69, 0.3);
}

.error-icon-wrapper i {
  font-size: 3rem;
  color: white;
}

.error-state-premium h3 {
  color: var(--primary-dark);
  margin-bottom: 15px;
  font-size: 1.8rem;
}

.error-state-premium p {
  color: var(--dark-light);
  margin-bottom: 30px;
  font-size: 1.05rem;
}

/* ========== PREMIUM NO RESULTS ========== */
.no-results-premium {
  text-align: center;
  padding: 100px 20px;
}

.no-results-icon {
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30px;
}

.no-results-icon i {
  font-size: 3.5rem;
  color: var(--primary-silver);
  opacity: 0.5;
}

.no-results-premium h3 {
  color: var(--primary-dark);
  margin-bottom: 15px;
  font-size: 1.8rem;
}

.no-results-premium p {
  color: var(--dark-light);
  margin-bottom: 30px;
  font-size: 1.05rem;
}

/* ========== ENHANCED PRODUCTS GRID ========== */
.products-grid-enhanced {
  animation: fadeInUp 0.6s ease-out;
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

/* ========== PREMIUM PAGINATION ========== */
.pagination-premium {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-top: 60px;
}

.btn-pagination-premium {
  width: 50px;
  height: 50px;
  border: 2px solid var(--primary-gold);
  background: white;
  color: var(--primary-gold);
  border-radius: 12px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-pagination-premium:hover:not(:disabled) {
  background: var(--primary-gold);
  color: white;
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(179, 160, 86, 0.4);
}

.btn-pagination-premium:disabled {
  opacity: 0.3;
  cursor: not-allowed;
  border-color: var(--primary-silver);
  color: var(--primary-silver);
}

.pagination-numbers {
  display: flex;
  gap: 10px;
}

.btn-page-number {
  width: 50px;
  height: 50px;
  border: 2px solid #e8e9ea;
  background: white;
  color: var(--primary-dark);
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-page-number:hover {
  border-color: var(--primary-gold);
  color: var(--primary-gold);
  transform: translateY(-3px);
}

.btn-page-number.active {
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  color: white;
  border-color: var(--primary-gold);
  box-shadow: 0 6px 20px rgba(179, 160, 86, 0.4);
}

/* ========== PREMIUM FEATURE CARDS ========== */
.feature-card-premium {
  background: white;
  border-radius: 16px;
  padding: 40px 30px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  overflow: hidden;
}

.feature-card-premium::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--primary-gold) 0%, var(--gold-light) 100%);
  transform: scaleX(0);
  transition: transform 0.4s;
}

.feature-card-premium:hover::before {
  transform: scaleX(1);
}

.feature-card-premium:hover {
  transform: translateY(-15px);
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.15);
}

.feature-icon-premium {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, rgba(179, 160, 86, 0.1) 0%, rgba(179, 160, 86, 0.05) 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 25px;
  font-size: 2.2rem;
  color: var(--primary-gold);
  transition: all 0.4s;
}

.feature-card-premium:hover .feature-icon-premium {
  transform: rotateY(360deg) scale(1.1);
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  color: white;
  box-shadow: 0 8px 25px rgba(179, 160, 86, 0.4);
}

.feature-card-premium h4 {
  color: var(--primary-dark);
  margin-bottom: 12px;
  font-size: 1.3rem;
}

.feature-card-premium p {
  color: var(--dark-light);
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
}

/* ========== TOAST NOTIFICATION ========== */
.toast-notification {
  position: fixed;
  top: 100px;
  right: 30px;
  min-width: 350px;
  background: white;
  border-radius: 16px;
  padding: 20px 25px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  gap: 15px;
  z-index: 9999;
  border-left: 4px solid var(--primary-gold);
}

.toast-notification.success {
  border-left-color: #28a745;
}

.toast-notification.error {
  border-left-color: #dc3545;
}

.toast-notification.warning {
  border-left-color: #ffc107;
}

.toast-notification.info {
  border-left-color: #17a2b8;
}

.toast-icon {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
}

.toast-notification.success .toast-icon {
  background: rgba(40, 167, 69, 0.1);
  color: #28a745;
}

.toast-notification.error .toast-icon {
  background: rgba(220, 53, 69, 0.1);
  color: #dc3545;
}

.toast-notification.warning .toast-icon {
  background: rgba(255, 193, 7, 0.1);
  color: #ffc107;
}

.toast-notification.info .toast-icon {
  background: rgba(23, 162, 184, 0.1);
  color: #17a2b8;
}

.toast-content {
  flex: 1;
}

.toast-message {
  color: var(--primary-dark);
  font-weight: 500;
  margin: 0;
  font-size: 0.95rem;
}

.toast-close {
  background: none;
  border: none;
  color: var(--dark-light);
  cursor: pointer;
  font-size: 1.2rem;
  padding: 5px;
  transition: all 0.3s;
  flex-shrink: 0;
}

.toast-close:hover {
  color: var(--primary-dark);
  transform: rotate(90deg);
}

/* Toast Animations */
.toast-slide-enter-active {
  animation: toast-slide-in 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.toast-slide-leave-active {
  animation: toast-slide-out 0.3s ease-in;
}

@keyframes toast-slide-in {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes toast-slide-out {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(400px);
    opacity: 0;
  }
}

/* ========== PREMIUM MODAL ========== */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(42, 43, 45, 0.85);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 20px;
}

.modal-content-premium {
  background: white;
  border-radius: 24px;
  padding: 50px 40px;
  max-width: 500px;
  width: 100%;
  position: relative;
  box-shadow: 0 25px 80px rgba(0, 0, 0, 0.3);
  text-align: center;
}

.modal-close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  border: none;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dark-light);
  font-size: 1.2rem;
  transition: all 0.3s;
}

.modal-close-btn:hover {
  background: rgba(0, 0, 0, 0.1);
  transform: rotate(90deg);
}

.modal-icon-success {
  width: 100px;
  height: 100px;
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 30px;
  box-shadow: 0 10px 40px rgba(40, 167, 69, 0.3);
  animation: modal-icon-bounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes modal-icon-bounce {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.modal-icon-success i {
  font-size: 3rem;
  color: white;
}

.modal-title {
  font-size: 2rem;
  color: var(--primary-dark);
  margin-bottom: 15px;
  font-weight: 700;
}

.modal-subtitle {
  color: var(--dark-light);
  font-size: 1.1rem;
  margin-bottom: 35px;
  line-height: 1.6;
}

.modal-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.btn-modal-secondary,
.btn-modal-primary {
  padding: 15px 30px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-modal-secondary {
  background: #f8f9fa;
  color: var(--primary-dark);
  border: 2px solid #e8e9ea;
}

.btn-modal-secondary:hover {
  background: white;
  border-color: var(--primary-gold);
  color: var(--primary-gold);
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
}

.btn-modal-primary {
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(179, 160, 86, 0.4);
}

.btn-modal-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(179, 160, 86, 0.6);
}

/* Modal Animations */
.modal-fade-enter-active {
  animation: modal-fade-in 0.3s ease-out;
}

.modal-fade-leave-active {
  animation: modal-fade-out 0.2s ease-in;
}

@keyframes modal-fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes modal-fade-out {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}

.modal-fade-enter-active .modal-content-premium {
  animation: modal-scale-in 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.modal-fade-leave-active .modal-content-premium {
  animation: modal-scale-out 0.2s ease-in;
}

@keyframes modal-scale-in {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes modal-scale-out {
  from {
    transform: scale(1);
    opacity: 1;
  }
  to {
    transform: scale(0.8);
    opacity: 0;
  }
}

/* ========== RESPONSIVE DESIGN ========== */
@media (max-width: 1200px) {
  .grid-4 {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 968px) {
  .filter-controls {
    flex-direction: column;
  }
  
  .filter-select-enhanced {
    min-width: 100%;
  }
  
  .grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .pagination-premium {
    gap: 8px;
  }
  
  .btn-pagination-premium,
  .btn-page-number {
    width: 45px;
    height: 45px;
  }
  
  .toast-notification {
    min-width: 300px;
    right: 20px;
  }
}

@media (max-width: 640px) {
  .filter-bar-enhanced {
    padding: 20px;
  }
  
  .search-input-enhanced {
    padding: 15px 50px 15px 20px;
  }
  
  .grid-4 {
    grid-template-columns: 1fr;
  }
  
  .pagination-numbers {
    gap: 5px;
  }
  
  .btn-pagination-premium,
  .btn-page-number {
    width: 40px;
    height: 40px;
    font-size: 0.9rem;
  }
  
  .toast-notification {
    min-width: calc(100vw - 40px);
    right: 20px;
    left: 20px;
  }
  
  .modal-content-premium {
    padding: 40px 30px;
  }
  
  .modal-actions {
    flex-direction: column;
  }
  
  .btn-modal-secondary,
  .btn-modal-primary {
    width: 100%;
    justify-content: center;
  }
  
  .feature-card-premium {
    padding: 30px 20px;
  }
}
</style>