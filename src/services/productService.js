import api from './api';

export default {
  // Get all products
  getAllProducts() {
    return api.get('/api/produk');  // ← Tambahin /api
  },

  // Get product by ID
  getProductById(id) {
    return api.get(`/api/produk/${id}`);  // ← Tambahin /api
  },

  // Filter products (nanti bisa ditambahkan di backend)
  filterProducts(params) {
    return api.get('/api/produk', { params });  // ← Tambahin /api
  }
};