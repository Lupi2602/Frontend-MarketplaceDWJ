<template>
  <div class="product-card-modern">
    <!-- Image Container -->
    <div class="product-image-wrapper">
      <img 
        :src="product.gambar_url || placeholderImage" 
        :alt="product.nama" 
        class="product-image"
        @error="handleImageError"
      >
      <div v-if="product.badge" class="product-badge" :style="{ background: badgeColor }">
        {{ product.badge }}
      </div>
      
      <!-- Quick Actions Overlay -->
      <div class="product-quick-actions">
        <router-link 
          :to="{ name: 'ProductDetail', params: { id: product.id } }" 
          class="quick-action-btn"
          title="Quick View"
        >
          <i class="fas fa-eye"></i>
        </router-link>
        <button 
          class="quick-action-btn"
          @click="addToCart"
          :disabled="product.stok <= 0"
          title="Add to Cart"
        >
          <i class="fas fa-shopping-cart"></i>
        </button>
      </div>
    </div>

    <!-- Content -->
    <div class="product-content">
      <div class="product-category">{{ product.kategori?.nama || 'UNCATEGORIZED' }}</div>
      <h3 class="product-title">{{ product.nama }}</h3>
      <p class="product-description">{{ truncateDescription(product.deskripsi) }}</p>
      
      <!-- Footer dengan Price & Button -->
      <div class="product-footer">
        <div class="product-price">
          <span class="price-amount">{{ formatPrice(product.harga) }}</span>
          <span v-if="product.unit" class="price-unit">{{ product.unit }}</span>
        </div>
        <router-link 
          :to="{ name: 'ProductDetail', params: { id: product.id } }" 
          class="btn-details"
        >
          Details <i class="fas fa-arrow-right"></i>
        </router-link>
      </div>

      <div v-if="product.stok <= 0" class="stock-status out-of-stock">
        <i class="fas fa-times-circle"></i> Out of Stock
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductCard',
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      placeholderImage: 'https://via.placeholder.com/600x400/48494C/B3A056?text=No+Image'
    };
  },
  computed: {
    badgeColor() {
      const badges = {
        'NEW': '#28a745',
        'HOT': '#dc3545',
        'BEST SELLER': '#28a745',
        'LUXURY': '#B3A056'
      };
      return badges[this.product.badge] || '#B3A056';
    }
  },
  methods: {
    formatPrice(price) {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
      }).format(price);
    },
    truncateDescription(text) {
      if (!text) return 'No description available';
      return text.length > 100 ? text.substring(0, 100) + '...' : text;
    },
    handleImageError(e) {
      e.target.src = this.placeholderImage;
    },
    addToCart() {
      this.$emit('add-to-cart', this.product);
    }
  }
};
</script>

<style scoped>
.product-card-modern {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  height: 100%;
}

.product-card-modern:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.16);
}

/* Image Section */
.product-image-wrapper {
  position: relative;
  width: 100%;
  height: 280px;
  overflow: hidden;
  background: #f5f5f5;
}

.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s;
}

.product-card-modern:hover .product-image {
  transform: scale(1.08);
}

.product-badge {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 6px 14px;
  border-radius: 20px;
  color: white;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  z-index: 2;
}

/* Quick Actions Overlay */
.product-quick-actions {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  gap: 12px;
  opacity: 0;
  transition: opacity 0.3s;
  z-index: 3;
}

.product-card-modern:hover .product-quick-actions {
  opacity: 1;
}

.quick-action-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: white;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  color: #48494C;
  cursor: pointer;
  transition: all 0.3s;
  text-decoration: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.quick-action-btn:hover {
  background: #B3A056;
  color: white;
  transform: scale(1.1);
}

.quick-action-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Content Section */
.product-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.product-category {
  color: #B3A056;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 8px;
}

.product-title {
  font-size: 1.15rem;
  font-weight: 600;
  color: #48494C;
  margin-bottom: 10px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-clamp: 2;
  overflow: hidden;
}

.product-description {
  color: #65676a;
  font-size: 0.9rem;
  line-height: 1.6;
  margin-bottom: 16px;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  line-clamp: 3;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Footer dengan Price & Button */
.product-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 16px;
  border-top: 1px solid #e8e9ea;
  margin-top: auto;
}

.product-price {
  display: flex;
  flex-direction: column;
}

.price-amount {
  font-size: 1.4rem;
  font-weight: 700;
  color: #B3A056;
  line-height: 1;
}

.price-unit {
  font-size: 0.8rem;
  color: #65676a;
  margin-top: 4px;
}

.btn-details {
  padding: 10px 20px;
  background: linear-gradient(135deg, #48494C 0%, #2a2b2d 100%);
  color: white;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-details:hover {
  background: linear-gradient(135deg, #B3A056 0%, #8a7840 100%);
  transform: translateX(3px);
}

.btn-details i {
  font-size: 0.85rem;
  transition: transform 0.3s;
}

.btn-details:hover i {
  transform: translateX(3px);
}

/* Stock Status */
.stock-status {
  margin-top: 12px;
  padding: 8px;
  text-align: center;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 600;
}

.out-of-stock {
  background: #f8d7da;
  color: #721c24;
}

/* Responsive */
@media (max-width: 768px) {
  .product-image-wrapper {
    height: 220px;
  }

  .product-title {
    font-size: 1rem;
  }

  .price-amount {
    font-size: 1.2rem;
  }

  .btn-details {
    padding: 8px 16px;
    font-size: 0.85rem;
  }
}
</style>