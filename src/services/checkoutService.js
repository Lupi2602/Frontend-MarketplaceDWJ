import api from './api';

export default {
  checkout(data) {
    return api.post('/api/checkout', data);
  },

  buyNow(data) {
    return api.post('/api/buy-now', data);
  }
};
