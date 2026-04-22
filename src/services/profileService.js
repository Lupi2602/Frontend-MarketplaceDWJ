import api from './api';

export default {
  getProfile() {
    return api.get('/api/profile');
  },

  updateProfile(data) {
    return api.put('/api/profile', data);
  }
};
