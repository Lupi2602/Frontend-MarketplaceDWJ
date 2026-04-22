import api from './api'

export default {
  getMyOrders(tab) {
    return api.get('/api/pesanan', {
      params: {
        tab: tab
      }
    })
  },

  getOrderDetail(id) {
    return api.get(`/api/pesanan/${id}`)
  },

  cancelOrder(id) {
    return api.patch(`/api/pesanan/${id}/cancel`)
  }
}
