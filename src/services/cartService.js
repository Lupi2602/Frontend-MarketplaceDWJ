import api from "./api";

export default {
    getCart() {
        return api.get("/api/cart");  // ← Tambahin /api
    },

    addToCart(productId, quantity = 1) {
        return api.post("/api/cart", {  // ← Tambahin /api
            product_id: productId,
            quantity: quantity
        });
    },

    updateCart(id, quantity) {
        return api.put(`/api/cart/${id}`, {  // ← Tambahin /api
            quantity: quantity
        });
    },

    removeCart(id) {
        return api.delete(`/api/cart/${id}`);  // ← Tambahin /api
    }
};