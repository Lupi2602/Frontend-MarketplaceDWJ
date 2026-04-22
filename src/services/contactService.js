import api from './api'

export default {
  getContactInfo() {
    return api.get('/api/contact-info')
  }
}
