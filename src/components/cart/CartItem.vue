<template>
  <div class="cart-item">
    <img :src="item.product.gambar_url" class="cart-item-img" />

    <div class="cart-item-details">
      <h3 class="cart-item-name">{{ item.product.nama }}</h3>
      <p class="item-desc">{{ item.product.deskripsi }}</p>

      <div class="cart-item-price">
        {{ formatCurrency(item.product.harga) }}
      </div>

      <!-- Quantity + Delete -->
      <div class="quantity-control">
        <button
          class="quantity-btn"
          @click="changeQuantity(item.quantity - 1)"
          :disabled="item.quantity <= 1"
        >
          <i class="fas fa-minus"></i>
        </button>

        <span class="quantity-value">{{ item.quantity }}</span>

        <button
          class="quantity-btn"
          @click="changeQuantity(item.quantity + 1)"
        >
          <i class="fas fa-plus"></i>
        </button>

        <button
          class="remove-btn"
@click="removeItem"
        >
          <i class="fas fa-trash"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import cartService from '@/services/cartService'
import Swal from 'sweetalert2'

export default {
  name: "CartItem",

  props: {
    item: { type: Object, required: true }
  },

  methods: {
    async changeQuantity(qty) {
      if (qty < 1) return

      try {
        // 🔥 INI YANG SEBELUMNYA TIDAK ADA
        await cartService.updateCart(this.item.id, qty)

        // refresh parent
        this.$emit("update-quantity")
      } catch (e) {
        Swal.fire('Error', 'Gagal update quantity', 'error')
      }
    },

    async removeItem() {
      const confirm = await Swal.fire({
        title: 'Hapus produk?',
        text: 'Produk akan dihapus dari keranjang',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Hapus',
        cancelButtonText: 'Batal'
      })

      if (!confirm.isConfirmed) return

      try {
        // 🔥 INI JUGA WAJIB
        await cartService.removeCart(this.item.id)

        this.$emit('remove-item')
      } catch (e) {
        Swal.fire('Error', 'Gagal menghapus item', 'error')
      }
    },

    formatCurrency(value) {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
      }).format(value)
    }
  }
}
</script>

<style scoped>
.cart-item {
  display: flex;
  gap: 25px;
  padding: 25px 0;
  border-bottom: 1px solid #eee;
}

.cart-item-img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 10px;
}

.cart-item-details {
  flex: 1;
}

.cart-item-name {
  font-weight: 700;
  color: #333;
  margin: 0;
  font-size: 1.3rem;
}

.item-desc {
  color: #777;
  font-size: 0.9rem;
  margin: 6px 0 10px;
}

.cart-item-price {
  color: #b3a056;
  font-weight: 700;
  font-size: 1.3rem;
  margin-bottom: 14px;
}

.quantity-control {
  display: flex;
  align-items: center;
  gap: 15px;
}

.quantity-btn {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid #ccc;
  background: white;
  cursor: pointer;
  display: flex;
  justify-content: center;
  align-items: center;
}

.quantity-value {
  min-width: 28px;
  text-align: center;
  font-weight: 600;
  color: #333;
}

.remove-btn {
  width: 38px;
  height: 38px;
  border-radius: 10px;
  border: 1px solid #ddd;
  background: #fff5f5;
  cursor: pointer;
  color: #d9534f;
  display: flex;
  align-items: center;
  justify-content: center;
}

.remove-btn:hover {
  background: #ffe4e4;
}
</style>
