<template>
  <Layout>
    <!-- Premium Loading State -->
    <div v-if="loading" class="loading-state-premium">
      <div class="loading-content">
        <div class="loading-spinner-luxury"></div>
        <p class="loading-text">Loading product details...</p>
      </div>
    </div>

    <!-- Premium Error State -->
    <div v-else-if="error" class="error-state-premium">
      <div class="error-content">
        <div class="error-icon-wrapper">
          <i class="fas fa-exclamation-triangle"></i>
        </div>
        <h3>{{ error }}</h3>
        <p>We couldn't load the product details. Please try again.</p>
        <div class="error-actions">
          <router-link to="/products" class="btn btn-primary">
            <i class="fas fa-arrow-left"></i> Back to Products
          </router-link>
          <button @click="loadProduct" class="btn btn-secondary">
            <i class="fas fa-redo"></i> Try Again
          </button>
        </div>
      </div>
    </div>

    <!-- Product Detail Section -->
    <section v-else class="product-detail-section">
      <div class="container">
        <!-- Enhanced Breadcrumb -->
        <div class="breadcrumb-premium">
          <router-link to="/"><i class="fas fa-home"></i> Home</router-link>
          <i class="fas fa-chevron-right"></i>
          <router-link to="/products">Products</router-link>
          <i class="fas fa-chevron-right"></i>
          <router-link v-if="product.kategori" :to="`/products?category=${product.kategori.id}`">
            {{ product.kategori.nama }}
          </router-link>
          <i class="fas fa-chevron-right"></i>
          <span>{{ product.nama }}</span>
        </div>

        <!-- Product Detail Container -->
        <div class="product-detail-container-premium">
          <!-- Enhanced Product Gallery -->
          <div class="product-gallery-premium">
            <div class="main-image-container-premium">
              <img 
                :src="currentImage" 
                :alt="product.nama" 
                class="main-image-premium" 
                @error="handleImageError"
              >
              <div class="product-badges-premium">
                <div v-if="product.stok > 0" class="badge-stock in-stock">
                  <i class="fas fa-check-circle"></i> IN STOCK
                </div>
                <div v-else class="badge-stock out-stock">
                  <i class="fas fa-times-circle"></i> OUT OF STOCK
                </div>
              </div>
              <button class="zoom-button-premium" @click="toggleFullscreen">
                <i class="fas fa-search-plus"></i>
              </button>
            </div>
            <div v-if="productImages.length > 1" class="thumbnail-gallery-premium">
              <div 
                v-for="(image, index) in productImages" 
                :key="index"
                class="thumbnail-premium"
                :class="{ active: currentImage === image }"
                @click="changeImage(image)"
              >
                <img :src="image" :alt="`${product.nama} ${index + 1}`">
                <div class="thumbnail-overlay"></div>
              </div>
            </div>
          </div>

          <!-- Enhanced Product Info -->
          <div class="product-info-premium">
            <div class="product-category-premium">
              <i class="fas fa-tag"></i> {{ product.kategori?.nama || 'UNCATEGORIZED' }}
            </div>
            <h1 class="product-title-premium">{{ product.nama }}</h1>
            
            <div class="product-rating-premium">
              <div class="stars-premium">
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star"></i>
                <i class="fas fa-star-half-alt"></i>
              </div>
              <span class="rating-text">4.8</span>
              <span class="divider">•</span>
              <span class="reviews-count">{{ reviews.length }} Reviews</span>
              <span class="divider">•</span>
              <span class="sold-count">{{ product.sold || 0 }} Sold</span>
            </div>

            <div class="price-section-premium">
              <div class="product-price-premium">{{ formatPrice(product.harga) }}</div>
              <p class="price-note-premium">
                <i class="fas fa-info-circle"></i> Price includes consultation service
              </p>
            </div>

            <p class="product-description-premium">
              {{ product.deskripsi || 'No detailed description available for this product.' }}
            </p>

            <!-- Enhanced Quick Specs -->
            <div class="quick-specs-premium">
              <h4><i class="fas fa-clipboard-list"></i> Quick Specifications</h4>
              <div class="specs-grid-premium">
                <div class="spec-item">
                  <i class="fas fa-barcode"></i>
                  <div>
                    <span class="spec-label">Product ID</span>
                    <span class="spec-value">DWJ-{{ String(product.id).padStart(6, '0') }}</span>
                  </div>
                </div>
                <div class="spec-item">
                  <i class="fas fa-folder-open"></i>
                  <div>
                    <span class="spec-label">Category</span>
                    <span class="spec-value">{{ product.kategori?.nama || 'N/A' }}</span>
                  </div>
                </div>
                <div class="spec-item">
                  <i class="fas fa-cubes"></i>
                  <div>
                    <span class="spec-label">Stock Available</span>
                    <span class="spec-value" :class="stockBadgeClass">{{ product.stok }} units</span>
                  </div>
                </div>
                <div class="spec-item">
                  <i class="fas fa-tag"></i>
                  <div>
                    <span class="spec-label">Price per Unit</span>
                    <span class="spec-value">{{ formatPrice(product.harga) }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Enhanced Stock Info -->
            <div class="stock-banner-premium" :class="product.stok > 0 ? 'available' : 'unavailable'">
              <i :class="product.stok > 0 ? 'fas fa-check-circle' : 'fas fa-times-circle'"></i>
              <span>{{ product.stok > 0 ? 'In Stock - Ready to Ship' : 'Out of Stock' }}</span>
            </div>

            <!-- Enhanced Quantity Selector -->
            <div v-if="product.stok > 0" class="quantity-section-premium">
              <label>Quantity:</label>
              <div class="quantity-controls-premium">
                <button class="qty-btn-premium" @click="decreaseQty">
                  <i class="fas fa-minus"></i>
                </button>
                <input type="number" class="qty-input-premium" v-model.number="quantity" min="1" :max="product.stok" readonly>
                <button class="qty-btn-premium" @click="increaseQty">
                  <i class="fas fa-plus"></i>
                </button>
              </div>
              <span class="max-stock-info">Max: {{ product.stok }} units</span>
            </div>

            <!-- Enhanced Action Buttons -->
            <div class="action-buttons-premium">
              <button 
                class="btn-action-premium btn-add-cart-premium" 
                @click="addToCart"
                :disabled="product.stok <= 0"
              >
                <i class="fas fa-shopping-cart"></i> 
                <span>Add to Cart</span>
              </button>
              <button 
                class="btn-action-premium btn-buy-now-premium" 
                @click="buyNow"
                :disabled="product.stok <= 0"
              >
                <i class="fas fa-bolt"></i> 
                <span>Buy Now</span>
              </button>
              <button class="btn-wishlist-premium" @click="toggleWishlist" :class="{ active: isInWishlist }">
                <i :class="isInWishlist ? 'fas fa-heart' : 'far fa-heart'"></i>
              </button>
            </div>

            <!-- Enhanced Product Meta -->
            <div class="product-meta-premium">
              <div class="meta-item-premium">
                <i class="fas fa-barcode"></i>
                <strong>SKU:</strong>
                <span>DWJ-{{ String(product.id).padStart(6, '0') }}</span>
              </div>
              <div class="meta-item-premium">
                <i class="fas fa-folder-open"></i>
                <strong>Category:</strong>
                <router-link v-if="product.kategori" :to="`/products?category=${product.kategori.id}`">
                  {{ product.kategori.nama }}
                </router-link>
                <span v-else>Uncategorized</span>
              </div>

            </div>

            <!-- Trust Badges -->
            <div class="trust-badges-premium">
              <div class="trust-badge">
                <i class="fas fa-shield-alt"></i>
                <span>Warranty Protected</span>
              </div>
              <div class="trust-badge">
                <i class="fas fa-truck"></i>
                <span>Fast Shipping</span>
              </div>
              <div class="trust-badge">
                <i class="fas fa-undo-alt"></i>
                <span>30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Enhanced Tabs Section -->
        <div class="tabs-container-premium">
          <div class="tabs-nav-premium">
            <button 
              v-for="tab in tabs" 
              :key="tab.id"
              class="tab-btn-premium" 
              :class="{ active: activeTab === tab.id }"
              @click="switchTab(tab.id)"
            >
              <i :class="tab.icon"></i>
              <span>{{ tab.label }}</span>
            </button>
          </div>

          <!-- Description Tab -->
          <div v-show="activeTab === 'description'" class="tab-content-premium">
            <h3 class="tab-heading">Product Description</h3>
            <p class="tab-text">
              {{ product.deskripsi || 'Detailed description not available for this product.' }}
            </p>
            <h4 class="tab-subheading">Product Features</h4>
            <ul class="feature-list-premium">
              <li><i class="fas fa-check-circle"></i> High-quality materials</li>
              <li><i class="fas fa-check-circle"></i> Professional installation available</li>
              <li><i class="fas fa-check-circle"></i> Warranty included</li>
              <li><i class="fas fa-check-circle"></i> Fast delivery service</li>
            </ul>
          </div>

          <!-- Specifications Tab -->
          <div v-show="activeTab === 'specifications'" class="tab-content-premium">
            <h3 class="tab-heading">Complete Specifications</h3>
            <table class="specs-table-premium">
              <tbody>
                <tr>
                  <td><i class="fas fa-barcode"></i> Product ID</td>
                  <td>DWJ-{{ String(product.id).padStart(6, '0') }}</td>
                </tr>
                <tr>
                  <td><i class="fas fa-box"></i> Product Name</td>
                  <td>{{ product.nama }}</td>
                </tr>
                <tr>
                  <td><i class="fas fa-folder-open"></i> Category</td>
                  <td>{{ product.kategori?.nama || 'N/A' }}</td>
                </tr>
                <tr>
                  <td><i class="fas fa-tag"></i> Price</td>
                  <td class="price-cell">{{ formatPrice(product.harga) }}</td>
                </tr>
                <tr>
                  <td><i class="fas fa-cubes"></i> Stock Available</td>
                  <td>{{ product.stok }} units</td>
                </tr>
                <tr>
                  <td><i class="fas fa-info-circle"></i> Status</td>
                  <td>
                    <span :class="stockBadgeClass">
                      {{ product.stok > 0 ? 'Available' : 'Out of Stock' }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>


        </div>

        <!-- Enhanced Related Products -->
        <div v-if="relatedProducts.length > 0" class="related-products-premium">
          <div class="section-title-premium">
            <h2>You May Also <span class="text-gold">Like</span></h2>
            <p class="section-subtitle-premium">Similar products in this category</p>
          </div>
          <div class="grid grid-4">
            <ProductCard 
              v-for="relatedProduct in relatedProducts" 
              :key="relatedProduct.id" 
              :product="relatedProduct"
              @add-to-cart="handleAddToCart"
            />
          </div>
        </div>
      </div>
    </section>

    <!-- Toast Notification -->
    <transition name="toast-slide">
      <div v-if="toast.show" class="toast-notification-premium" :class="toast.type">
        <div class="toast-icon-premium">
          <i :class="toastIcon"></i>
        </div>
        <div class="toast-content-premium">
          <p class="toast-message-premium">{{ toast.message }}</p>
        </div>
        <button @click="closeToast" class="toast-close-premium">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </transition>

    <!-- Add to Cart Success Modal -->
    <transition name="modal-fade">
      <div v-if="showCartModal" class="modal-overlay-premium" @click="closeCartModal">
        <div class="modal-content-luxury" @click.stop>
          <button class="modal-close-btn-premium" @click="closeCartModal">
            <i class="fas fa-times"></i>
          </button>
          
          <div class="modal-icon-success-premium">
            <i class="fas fa-check-circle"></i>
          </div>
          
          <h3 class="modal-title-premium">Added to Cart!</h3>
          <p class="modal-subtitle-premium">{{ cartModalProduct }}</p>
          
          <div class="modal-product-preview">
            <img :src="product.gambar_url || placeholderImage" :alt="product.nama" class="modal-product-image">
            <div class="modal-product-info">
              <p class="modal-product-name">{{ product.nama }}</p>
              <p class="modal-product-quantity">Quantity: {{ cartModalQuantity }}</p>
              <p class="modal-product-price">{{ formatPrice(product.harga * cartModalQuantity) }}</p>
            </div>
          </div>
          
          <div class="modal-actions-premium">
            <button @click="closeCartModal" class="btn-modal-secondary-premium">
              <i class="fas fa-shopping-bag"></i>
              Continue Shopping
            </button>
            <button @click="goToCart" class="btn-modal-primary-premium">
              <i class="fas fa-shopping-cart"></i>
              View Cart
            </button>
          </div>
        </div>
      </div>
    </transition>

    <!-- Wishlist Modal -->
    <transition name="modal-fade">
      <div v-if="showWishlistModal" class="modal-overlay-premium" @click="closeWishlistModal">
        <div class="modal-content-luxury" @click.stop>
          <button class="modal-close-btn-premium" @click="closeWishlistModal">
            <i class="fas fa-times"></i>
          </button>
          
          <div :class="wishlistModalType === 'added' ? 'modal-icon-success-premium' : 'modal-icon-info-premium'">
            <i :class="wishlistModalType === 'added' ? 'fas fa-heart' : 'fas fa-heart-broken'"></i>
          </div>
          
          <h3 class="modal-title-premium">
            {{ wishlistModalType === 'added' ? 'Added to Wishlist!' : 'Removed from Wishlist' }}
          </h3>
          <p class="modal-subtitle-premium">{{ product.nama }}</p>
          
          <div class="modal-actions-premium">
            <button @click="closeWishlistModal" class="btn-modal-primary-premium">
              <i class="fas fa-check"></i>
              Got it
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
  name: 'ProductDetail',
  components: {
    ProductCard
  },
  props: {
    id: {
      type: [String, Number],
      required: true
    }
  },
  data() {
    return {
      product: {},
      relatedProducts: [],
      loading: true,
      error: null,
      quantity: 1,
      cartCount: 0,
      currentImage: '',
      activeTab: 'description',
      isInWishlist: false,
      
      tabs: [
        { id: 'description', label: 'Description', icon: 'fas fa-align-left' },
        { id: 'specifications', label: 'Specifications', icon: 'fas fa-list-ul' },
      ],
      
      reviews: [
        {
          id: 1,
          name: 'Budi Santoso',
          rating: 5,
          date: '2024-11-15',
          comment: 'Excellent product! High quality and fast delivery. Highly recommended!'
        },
        {
          id: 2,
          name: 'Siti Nurhaliza',
          rating: 5,
          date: '2024-11-10',
          comment: 'Very satisfied with this purchase. The product matches the description perfectly.'
        }
      ],
      
      placeholderImage: 'https://via.placeholder.com/800x600/48494C/B3A056?text=No+Image',
      
      // Toast
      toast: {
        show: false,
        message: '',
        type: 'success'
      },
      toastTimeout: null,
      
      // Modals
      showCartModal: false,
      cartModalProduct: '',
      cartModalQuantity: 0,
      showWishlistModal: false,
      wishlistModalType: 'added'
    };
  },
  computed: {
    productImages() {
      const images = [];
      if (this.product.gambar_url) {
        images.push(this.product.gambar_url);
      }
      while (images.length < 4) {
        images.push(this.product.gambar_url || this.placeholderImage);
      }
      return images;
    },
    
    stockBadgeClass() {
      if (this.product.stok === 0) return 'stock-badge stock-out';
      if (this.product.stok <= 10) return 'stock-badge stock-low';
      return 'stock-badge stock-good';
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
  watch: {
    id: {
      immediate: true,
      handler() {
        this.loadProduct();
      }
    }
  },
  mounted() {
    this.loadCartCount();
    this.checkWishlist();
  },
  methods: {
    async loadProduct() {
      try {
        this.loading = true;
        this.error = null;
        
        const response = await productService.getProductById(this.id);
        
        if (response.data.success) {
          this.product = response.data.data;
          this.currentImage = this.product.gambar_url || this.placeholderImage;
          await this.loadRelatedProducts();
        } else {
          throw new Error('Product not found');
        }
      } catch (error) {
        console.error('Error loading product:', error);
        if (error.response?.status === 404) {
          this.error = 'Product not found';
        } else {
          this.error = 'Failed to load product details. Please try again later.';
        }
      } finally {
        this.loading = false;
      }
    },
    
    async loadRelatedProducts() {
      try {
        const response = await productService.getAllProducts();
        if (response.data.success) {
          const allProducts = response.data.data;
          this.relatedProducts = allProducts
            .filter(p => p.id !== this.product.id && p.kategori_id === this.product.kategori_id)
            .slice(0, 4);
        }
      } catch (error) {
        console.error('Error loading related products:', error);
      }
    },
    
    changeImage(image) {
      this.currentImage = image;
    },
    
    handleImageError(e) {
      e.target.src = this.placeholderImage;
    },
    
    toggleFullscreen() {
      const imageElement = document.querySelector('.main-image-premium');
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        imageElement.requestFullscreen();
      }
    },
    
    increaseQty() {
      if (this.quantity < this.product.stok) {
        this.quantity++;
      }
    },
    
    decreaseQty() {
      if (this.quantity > 1) {
        this.quantity--;
      }
    },
    
    buyNow() {
      if (this.product.stok <= 0) {
        this.showToast('Sorry, this product is out of stock', 'error');
        return;
      }
      
      this.addToCart();
      setTimeout(() => {
        this.$router.push('/cart');
      }, 1000);
    },
    
    toggleWishlist() {
      const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
      const index = wishlist.findIndex(item => item.id === this.product.id);
      
      if (index > -1) {
        wishlist.splice(index, 1);
        this.isInWishlist = false;
        this.wishlistModalType = 'removed';
        this.showToast('Removed from wishlist', 'info');
      } else {
        wishlist.push({
          id: this.product.id,
          nama: this.product.nama,
          harga: this.product.harga,
          gambar_url: this.product.gambar_url
        });
        this.isInWishlist = true;
        this.wishlistModalType = 'added';
        this.showToast('Added to wishlist', 'success');
      }
      
      localStorage.setItem('wishlist', JSON.stringify(wishlist));
      this.showWishlistModal = true;
    },
    
    checkWishlist() {
      const wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
      this.isInWishlist = wishlist.some(item => item.id === parseInt(this.id));
    },
    
    switchTab(tabId) {
      this.activeTab = tabId;
      this.$nextTick(() => {
        const tabsContainer = document.querySelector('.tabs-container-premium');
        if (tabsContainer) {
          tabsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    },
    
    shareProduct(platform) {
      const url = window.location.href;
      const text = `Check out ${this.product.nama} at DWJ Building Materials`;
      
      let shareUrl = '';
      switch (platform) {
        case 'facebook':
          shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
          break;
        case 'twitter':
          shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
          break;
        case 'whatsapp':
          shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
          break;
        case 'pinterest':
          shareUrl = `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(text)}`;
          break;
      }
      
      if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
      }
    },
    
    formatPrice(price) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
      }).format(price);
    },
    
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString('id-ID', options);
    },
    
    getInitials(name) {
      return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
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

    async addToCart() {
      try {
        await cartService.addToCart(this.product.id, this.quantity);
        await this.loadCartCount();
        
        this.cartModalProduct = this.product.nama;
        this.cartModalQuantity = this.quantity;
        this.showCartModal = true;
        this.showToast(`${this.product.nama} added to cart!`, 'success');
        
        this.quantity = 1;
      } catch {
        this.showToast('Failed to add to cart. Please try again.', 'error');
      }
    },

    async handleAddToCart(product) {
      try {
        await cartService.addToCart(product.id, 1);
        await this.loadCartCount();
        this.showToast(`${product.nama} added to cart!`, 'success');
      } catch {
        this.showToast('Failed to add to cart.', 'error');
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
    
    closeCartModal() {
      this.showCartModal = false;
    },
    
    closeWishlistModal() {
      this.showWishlistModal = false;
    },
    
    goToCart() {
      this.showCartModal = false;
      this.$router.push('/cart');
    }
  }
};  
</script>

<style scoped>
/* ========== PREMIUM LOADING STATE ========== */
.loading-state-premium {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
}

.loading-content {
  text-align: center;
}

.loading-spinner-luxury {
  display: inline-block;
  width: 60px;
  height: 60px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid var(--primary-gold);
  border-radius: 50%;
  animation: spin-luxury 1s cubic-bezier(0.68, -0.55, 0.265, 1.55) infinite;
}

@keyframes spin-luxury {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loading-text {
  margin-top: 25px;
  color: var(--dark-light);
  font-size: 1.1rem;
  font-weight: 500;
}

/* ========== PREMIUM ERROR STATE ========== */
.error-state-premium {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
}

.error-content {
  text-align: center;
  padding: 40px;
  max-width: 500px;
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
  animation: error-pulse 2s ease-in-out infinite;
}

@keyframes error-pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

.error-icon-wrapper i {
  font-size: 3rem;
  color: white;
}

.error-content h3 {
  color: var(--primary-dark);
  margin-bottom: 15px;
  font-size: 1.8rem;
}

.error-content p {
  color: var(--dark-light);
  margin-bottom: 30px;
  font-size: 1.05rem;
}

.error-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
}

/* ========== PRODUCT DETAIL SECTION ========== */
.product-detail-section {
  padding: 60px 0;
  background: #fafafa;
}

/* ========== ENHANCED BREADCRUMB ========== */
.breadcrumb-premium {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 50px;
  padding: 20px 25px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.05);
  font-size: 0.95rem;
}

.breadcrumb-premium a {
  color: var(--primary-gold);
  text-decoration: none;
  transition: all 0.3s;
  font-weight: 500;
}

.breadcrumb-premium a:hover {
  color: var(--gold-dark);
  transform: translateX(2px);
}

.breadcrumb-premium i {
  color: var(--primary-silver);
  font-size: 0.7rem;
}

.breadcrumb-premium span {
  color: var(--primary-dark);
  font-weight: 600;
}

/* ========== PRODUCT DETAIL CONTAINER ========== */
.product-detail-container-premium {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  margin-bottom: 80px;
}

/* ========== ENHANCED PRODUCT GALLERY ========== */
.product-gallery-premium {
  position: sticky;
  top: 120px;
  height: fit-content;
}

.main-image-container-premium {
  position: relative;
  background: white;
  border-radius: 24px;
  overflow: hidden;
  margin-bottom: 25px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  border: 3px solid #f8f9fa;
}

.main-image-premium {
  width: 100%;
  height: 550px;
  object-fit: cover;
  transition: transform 0.3s;
}

.main-image-container-premium:hover .main-image-premium {
  transform: scale(1.05);
}

.product-badges-premium {
  position: absolute;
  top: 25px;
  left: 25px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  z-index: 2;
}

.badge-stock {
  padding: 12px 20px;
  border-radius: 30px;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  gap: 8px;
}

.badge-stock.in-stock {
  background: rgba(40, 167, 69, 0.95);
  color: white;
}

.badge-stock.out-stock {
  background: rgba(220, 53, 69, 0.95);
  color: white;
}

.zoom-button-premium {
  position: absolute;
  bottom: 25px;
  right: 25px;
  width: 55px;
  height: 55px;
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
  color: white;
  font-size: 1.2rem;
  box-shadow: 0 6px 20px rgba(179, 160, 86, 0.4);
}

.zoom-button-premium:hover {
  transform: scale(1.15);
  box-shadow: 0 8px 30px rgba(179, 160, 86, 0.6);
}

.thumbnail-gallery-premium {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
}

.thumbnail-premium {
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  border: 3px solid #f8f9fa;
  transition: all 0.3s;
  position: relative;
}

.thumbnail-premium:hover {
  border-color: var(--primary-gold);
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.thumbnail-premium.active {
  border-color: var(--primary-gold);
  box-shadow: 0 6px 20px rgba(179, 160, 86, 0.4);
}

.thumbnail-premium img {
  width: 100%;
  height: 110px;
  object-fit: cover;
  transition: transform 0.3s;
}

.thumbnail-premium:hover img {
  transform: scale(1.1);
}

.thumbnail-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(179, 160, 86, 0);
  transition: background 0.3s;
}

.thumbnail-premium:hover .thumbnail-overlay {
  background: rgba(179, 160, 86, 0.2);
}

/* ========== ENHANCED PRODUCT INFO ========== */
.product-info-premium {
  padding: 20px 0;
}

.product-category-premium {
  color: var(--primary-gold);
  font-size: 0.95rem;
  text-transform: uppercase;
  font-weight: 700;
  letter-spacing: 1.5px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.product-title-premium {
  font-size: 3rem;
  color: var(--primary-dark);
  margin-bottom: 25px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.5px;
}

.product-rating-premium {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 30px;
  padding-bottom: 30px;
  border-bottom: 2px solid #e8e9ea;
}

.stars-premium {
  color: var(--primary-gold);
  font-size: 1.2rem;
  display: flex;
  gap: 3px;
}

.rating-text {
  color: var(--primary-dark);
  font-size: 1rem;
  font-weight: 600;
}

.divider {
  color: var(--primary-silver);
}

.reviews-count,
.sold-count {
  color: var(--dark-light);
  font-size: 0.95rem;
}

.price-section-premium {
  margin-bottom: 30px;
}

.product-price-premium {
  font-size: 3.5rem;
  color: var(--primary-gold);
  font-weight: 900;
  margin-bottom: 12px;
  line-height: 1;
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.price-note-premium {
  color: var(--dark-light);
  font-size: 0.95rem;
  display: flex;
  align-items: center;
  gap: 8px;
}

.product-description-premium {
  color: var(--dark-light);
  font-size: 1.05rem;
  line-height: 1.9;
  margin-bottom: 40px;
}

/* ========== ENHANCED QUICK SPECS ========== */
.quick-specs-premium {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  padding: 30px;
  border-radius: 20px;
  margin-bottom: 35px;
  border: 2px solid #e8e9ea;
}

.quick-specs-premium h4 {
  color: var(--primary-dark);
  margin-bottom: 25px;
  font-size: 1.3rem;
  display: flex;
  align-items: center;
  gap: 10px;
}

.specs-grid-premium {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.spec-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px;
  background: white;
  border-radius: 12px;
  border: 1px solid #e8e9ea;
  transition: all 0.3s;
}

.spec-item:hover {
  border-color: var(--primary-gold);
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.spec-item i {
  font-size: 1.5rem;
  color: var(--primary-gold);
}

.spec-item div {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.spec-label {
  font-size: 0.85rem;
  color: var(--dark-light);
  font-weight: 500;
}

.spec-value {
  font-size: 1rem;
  color: var(--primary-dark);
  font-weight: 700;
}

.stock-badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 700;
}

.stock-good {
  background: #d4edda;
  color: #155724;
}

.stock-low {
  background: #fff3cd;
  color: #856404;
}

.stock-out {
  background: #f8d7da;
  color: #721c24;
}

/* ========== ENHANCED STOCK BANNER ========== */
.stock-banner-premium {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 35px;
  padding: 18px 25px;
  border-radius: 14px;
  font-weight: 600;
  font-size: 1.05rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.stock-banner-premium.available {
  background: linear-gradient(135deg, #d4edda 0%, #c3e6cb 100%);
  color: #155724;
}

.stock-banner-premium.unavailable {
  background: linear-gradient(135deg, #f8d7da 0%, #f5c6cb 100%);
  color: #721c24;
}

.stock-banner-premium i {
  font-size: 1.3rem;
}

/* ========== ENHANCED QUANTITY SELECTOR ========== */
.quantity-section-premium {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 35px;
  flex-wrap: wrap;
}

.quantity-section-premium label {
  font-weight: 700;
  color: var(--primary-dark);
  font-size: 1.1rem;
}

.quantity-controls-premium {
  display: flex;
  align-items: center;
  border: 3px solid var(--primary-gold);
  border-radius: 50px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(179, 160, 86, 0.2);
}

.qty-btn-premium {
  width: 50px;
  height: 50px;
  border: none;
  background: white;
  color: var(--primary-gold);
  cursor: pointer;
  font-size: 1.2rem;
  font-weight: 700;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-btn-premium:hover {
  background: var(--primary-gold);
  color: white;
}

.qty-input-premium {
  width: 70px;
  height: 50px;
  border: none;
  text-align: center;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--primary-dark);
  background: white;
}

.max-stock-info {
  color: var(--dark-light);
  font-size: 0.9rem;
  font-weight: 500;
}

/* ========== ENHANCED ACTION BUTTONS ========== */
.action-buttons-premium {
  display: flex;
  gap: 15px;
  margin-bottom: 35px;
}

.btn-action-premium {
  flex: 1;
  padding: 20px 40px;
  font-size: 1.1rem;
  font-weight: 700;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn-add-cart-premium {
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  color: white;
  box-shadow: 0 6px 20px rgba(179, 160, 86, 0.4);
}

.btn-add-cart-premium:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(179, 160, 86, 0.6);
}

.btn-buy-now-premium {
  background: linear-gradient(135deg, var(--primary-dark) 0%, var(--bg-dark) 100%);
  color: white;
  box-shadow: 0 6px 20px rgba(72, 73, 76, 0.4);
}

.btn-buy-now-premium:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(72, 73, 76, 0.6);
}

.btn-action-premium:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.btn-wishlist-premium {
  width: 70px;
  height: 70px;
  border-radius: 14px;
  border: 3px solid var(--primary-gold);
  background: white;
  color: var(--primary-gold);
  cursor: pointer;
  font-size: 1.5rem;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-wishlist-premium:hover {
  background: var(--primary-gold);
  color: white;
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(179, 160, 86, 0.4);
}

.btn-wishlist-premium.active {
  background: var(--primary-gold);
  color: white;
}

/* ========== ENHANCED PRODUCT META ========== */
.product-meta-premium {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 30px 0;
  border-top: 2px solid #e8e9ea;
  margin-bottom: 30px;
}

.meta-item-premium {
  display: flex;
  align-items: center;
  gap: 15px;
  color: var(--dark-light);
  font-size: 1rem;
}

.meta-item-premium i {
  color: var(--primary-gold);
  font-size: 1.2rem;
  width: 25px;
  text-align: center;
}

.meta-item-premium strong {
  color: var(--primary-dark);
  min-width: 100px;
  font-weight: 700;
}

.meta-item-premium a {
  color: var(--primary-gold);
  text-decoration: none;
  transition: color 0.3s;
  font-weight: 600;
}

.meta-item-premium a:hover {
  color: var(--gold-dark);
}

.social-share-premium {
  display: flex;
  gap: 12px;
}

.share-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  transition: all 0.3s;
  text-decoration: none;
}

.share-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.share-btn.facebook {
  background: #1877f2;
}

.share-btn.twitter {
  background: #1da1f2;
}

.share-btn.whatsapp {
  background: #25d366;
}

.share-btn.pinterest {
  background: #e60023;
}

/* ========== TRUST BADGES ========== */
.trust-badges-premium {
  display: flex;
  gap: 15px;
  padding: 25px;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  border-radius: 16px;
  border: 2px solid #e8e9ea;
}

.trust-badge {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 15px;
  text-align: center;
}

.trust-badge i {
  font-size: 2rem;
  color: var(--primary-gold);
}

.trust-badge span {
  font-size: 0.85rem;
  color: var(--primary-dark);
  font-weight: 600;
}

/* ========== ENHANCED TABS ========== */
.tabs-container-premium {
  margin-top: 80px;
  background: white;
  border-radius: 24px;
  padding: 40px;
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.08);
}

.tabs-nav-premium {
  display: flex;
  gap: 10px;
  border-bottom: 3px solid #e8e9ea;
  margin-bottom: 40px;
  overflow-x: auto;
}

.tab-btn-premium {
  padding: 20px 30px;
  background: none;
  border: none;
  color: var(--dark-light);
  font-weight: 600;
  font-size: 1.05rem;
  cursor: pointer;
  transition: all 0.3s;
  border-bottom: 3px solid transparent;
  margin-bottom: -3px;
  display: flex;
  align-items: center;
  gap: 10px;
  white-space: nowrap;
}

.tab-btn-premium:hover {
  color: var(--primary-gold);
}

.tab-btn-premium.active {
  color: var(--primary-gold);
  border-bottom-color: var(--primary-gold);
  background: rgba(179, 160, 86, 0.05);
  border-radius: 12px 12px 0 0;
}

.tab-content-premium {
  animation: fadeInUp 0.4s;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.tab-heading {
  color: var(--primary-dark);
  margin-bottom: 25px;
  font-size: 1.8rem;
  font-weight: 700;
}

.tab-subheading {
  color: var(--primary-dark);
  margin: 35px 0 20px;
  font-size: 1.3rem;
  font-weight: 700;
}

.tab-text {
  color: var(--dark-light);
  line-height: 1.9;
  margin-bottom: 25px;
  font-size: 1.05rem;
}

.feature-list-premium {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 15px;
}

.feature-list-premium li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px 20px;
  background: #f8f9fa;
  border-radius: 12px;
  color: var(--primary-dark);
  font-weight: 500;
  transition: all 0.3s;
}

.feature-list-premium li:hover {
  background: rgba(179, 160, 86, 0.1);
  transform: translateX(5px);
}

.feature-list-premium i {
  color: var(--primary-gold);
  font-size: 1.2rem;
}

/* ========== ENHANCED SPECS TABLE ========== */
.specs-table-premium {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 12px;
}

.specs-table-premium tr {
  background: #f8f9fa;
  transition: all 0.3s;
}

.specs-table-premium tr:hover {
  background: rgba(179, 160, 86, 0.1);
  transform: translateX(5px);
}

.specs-table-premium td {
  padding: 20px 25px;
  color: var(--primary-dark);
}

.specs-table-premium td:first-child {
  font-weight: 700;
  width: 40%;
  border-radius: 12px 0 0 12px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.specs-table-premium td:last-child {
  border-radius: 0 12px 12px 0;
}

.specs-table-premium i {
  color: var(--primary-gold);
  font-size: 1.1rem;
}

.price-cell {
  color: var(--primary-gold);
  font-weight: 700;
  font-size: 1.1rem;
}

/* ========== ENHANCED REVIEWS ========== */
.empty-state-premium {
  text-align: center;
  padding: 80px 20px;
  color: var(--dark-light);
}

.empty-state-premium i {
  font-size: 5rem;
  color: var(--primary-silver);
  margin-bottom: 25px;
  opacity: 0.5;
}

.empty-state-premium h4 {
  color: var(--primary-dark);
  margin-bottom: 12px;
  font-size: 1.5rem;
}

/* ========== RELATED PRODUCTS ========== */
.related-products-premium {
  margin-top: 80px;
}

.section-title-premium {
  text-align: center;
  margin-bottom: 60px;
}

.section-title-premium h2 {
  font-size: 2.5rem;
  color: var(--primary-dark);
  margin-bottom: 15px;
  font-weight: 700;
}

.section-subtitle-premium {
  color: var(--dark-light);
  font-size: 1.1rem;
}

/* ========== TOAST NOTIFICATION ========== */
.toast-notification-premium {
  position: fixed;
  top: 100px;
  right: 30px;
  min-width: 370px;
  background: white;
  border-radius: 16px;
  padding: 22px 25px;
  box-shadow: 0 12px 45px rgba(0, 0, 0, 0.25);
  display: flex;
  align-items: center;
  gap: 18px;
  z-index: 9999;
  border-left: 5px solid var(--primary-gold);
}

.toast-notification-premium.success {
  border-left-color: #28a745;
}

.toast-notification-premium.error {
  border-left-color: #dc3545;
}

.toast-notification-premium.warning {
  border-left-color: #ffc107;
}

.toast-notification-premium.info {
  border-left-color: #17a2b8;
}

.toast-icon-premium {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  flex-shrink: 0;
}

.toast-notification-premium.success .toast-icon-premium {
  background: rgba(40, 167, 69, 0.15);
  color: #28a745;
}

.toast-notification-premium.error .toast-icon-premium {
  background: rgba(220, 53, 69, 0.15);
  color: #dc3545;
}

.toast-notification-premium.warning .toast-icon-premium {
  background: rgba(255, 193, 7, 0.15);
  color: #ffc107;
}

.toast-notification-premium.info .toast-icon-premium {
  background: rgba(23, 162, 184, 0.15);
  color: #17a2b8;
}

.toast-content-premium {
  flex: 1;
}

.toast-message-premium {
  color: var(--primary-dark);
  font-weight: 600;
  margin: 0;
  font-size: 1rem;
  line-height: 1.5;
}

.toast-close-premium {
  background: none;
  border: none;
  color: var(--dark-light);
  cursor: pointer;
  font-size: 1.3rem;
  padding: 5px;
  transition: all 0.3s;
  flex-shrink: 0;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.toast-close-premium:hover {
  color: var(--primary-dark);
  background: rgba(0, 0, 0, 0.05);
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
    transform: translateX(450px);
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
    transform: translateX(450px);
    opacity: 0;
  }
}

/* ========== PREMIUM MODALS ========== */
.modal-overlay-premium {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(42, 43, 45, 0.9);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 20px;
}

.modal-content-luxury {
  background: white;
  border-radius: 28px;
  padding: 55px 45px;
  max-width: 550px;
  width: 100%;
  position: relative;
  box-shadow: 0 30px 90px rgba(0, 0, 0, 0.4);
  text-align: center;
}

.modal-close-btn-premium {
  position: absolute;
  top: 22px;
  right: 22px;
  width: 42px;
  height: 42px;
  border: none;
  background: rgba(0, 0, 0, 0.05);
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--dark-light);
  font-size: 1.3rem;
  transition: all 0.3s;
}

.modal-close-btn-premium:hover {
  background: rgba(0, 0, 0, 0.1);
  transform: rotate(90deg);
}

.modal-icon-success-premium {
  width: 110px;
  height: 110px;
  background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 35px;
  box-shadow: 0 12px 45px rgba(40, 167, 69, 0.4);
  animation: modal-icon-bounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.modal-icon-info-premium {
  width: 110px;
  height: 110px;
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 35px;
  box-shadow: 0 12px 45px rgba(179, 160, 86, 0.4);
  animation: modal-icon-bounce 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

@keyframes modal-icon-bounce {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.15);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.modal-icon-success-premium i,
.modal-icon-info-premium i {
  font-size: 3.5rem;
  color: white;
}

.modal-title-premium {
  font-size: 2.2rem;
  color: var(--primary-dark);
  margin-bottom: 15px;
  font-weight: 800;
}

.modal-subtitle-premium {
  color: var(--dark-light);
  font-size: 1.15rem;
  margin-bottom: 35px;
  line-height: 1.6;
}

.modal-product-preview {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 25px;
  background: #f8f9fa;
  border-radius: 16px;
  margin-bottom: 35px;
  text-align: left;
}

.modal-product-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 12px;
  border: 2px solid var(--primary-gold);
}

.modal-product-info {
  flex: 1;
}

.modal-product-name {
  font-weight: 700;
  color: var(--primary-dark);
  margin-bottom: 8px;
  font-size: 1.05rem;
}

.modal-product-quantity {
  color: var(--dark-light);
  font-size: 0.95rem;
  margin-bottom: 5px;
}

.modal-product-price {
  color: var(--primary-gold);
  font-weight: 700;
  font-size: 1.1rem;
}

.modal-actions-premium {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.btn-modal-secondary-premium,
.btn-modal-primary-premium {
  padding: 17px 35px;
  border-radius: 14px;
  font-weight: 700;
  font-size: 1.05rem;
  cursor: pointer;
  transition: all 0.3s;
  border: none;
  display: flex;
  align-items: center;
  gap: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn-modal-secondary-premium {
  background: #f8f9fa;
  color: var(--primary-dark);
  border: 2px solid #e8e9ea;
  flex: 1;
}

.btn-modal-secondary-premium:hover {
  background: white;
  border-color: var(--primary-gold);
  color: var(--primary-gold);
  transform: translateY(-3px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.btn-modal-primary-premium {
  background: linear-gradient(135deg, var(--primary-gold) 0%, var(--gold-dark) 100%);
  color: white;
  box-shadow: 0 6px 20px rgba(179, 160, 86, 0.4);
  flex: 1;
}

.btn-modal-primary-premium:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(179, 160, 86, 0.6);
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

.modal-fade-enter-active .modal-content-luxury {
  animation: modal-scale-in 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.modal-fade-leave-active .modal-content-luxury {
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
  .product-detail-container-premium {
    grid-template-columns: 1fr;
    gap: 50px;
  }
  
  .product-gallery-premium {
    position: static;
  }
  
  .grid-4 {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 968px) {
  .product-title-premium {
    font-size: 2.2rem;
  }
  
  .product-price-premium {
    font-size: 2.8rem;
  }
  
  .action-buttons-premium {
    flex-direction: column;
  }
  
  .btn-action-premium {
    width: 100%;
  }
  
  .specs-grid-premium {
    grid-template-columns: 1fr;
  }
  

  
  .tabs-nav-premium {
    overflow-x: auto;
  }
  
  .tab-btn-premium {
    padding: 18px 25px;
  }
  
  .grid-4 {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .toast-notification-premium {
    min-width: 320px;
    right: 20px;
  }
}

@media (max-width: 640px) {
  .thumbnail-gallery-premium {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .main-image-premium {
    height: 400px;
  }
  
  .product-title-premium {
    font-size: 1.8rem;
  }
  
  .product-price-premium {
    font-size: 2.2rem;
  }
  
  .quantity-section-premium {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .trust-badges-premium {
    flex-direction: column;
  }
  
  .tabs-container-premium {
    padding: 25px 20px;
  }
  
  .modal-content-luxury {
    padding: 40px 30px;
  }
  
  .modal-product-preview {
    flex-direction: column;
    text-align: center;
  }
  
  .modal-actions-premium {
    flex-direction: column;
  }
  
  .btn-modal-secondary-premium,
  .btn-modal-primary-premium {
    width: 100%;
    justify-content: center;
  }
  
  .grid-4 {
    grid-template-columns: 1fr;
  }
  
  .toast-notification-premium {
    min-width: calc(100vw - 40px);
    left: 20px;
    right: 20px;
  }
}
</style>
