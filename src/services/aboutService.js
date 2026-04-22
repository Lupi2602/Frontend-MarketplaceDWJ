import api from './api'

const aboutService = {
  getAbout() {
    return api.get('/api/about')
  }
}

export default aboutService
