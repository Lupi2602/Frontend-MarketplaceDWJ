import api from './api';

export default {
  pay(pesananId) {
    return api.post(`/api/pay/${pesananId}`);
  }
};
