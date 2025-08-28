import api from '../lib/api'

export const spicemoodService = {
  // Create spicemood
  createSpicemood: async (credentials) => {
    const response = await api.post('/spice-levels', credentials)
    return response.data
  },
  updateSpicemood: async (id, credentials) => {
    const response = await api.put(`/spice-levels/${id}`, credentials)
    return response.data
  },
  deleteSpicemood: async (id) => {
    const response = await api.delete(`/spice-levels/${id}`) 
    return response.data
  },
  // Get all spice-moods with dynamic query params
  getAllSpicemoods: async (query = {}) => {
    const response = await api.get('/spice-levels', { params: query })
    return response.data
  },
  
  // Get single spice-mood by ID
  getSpicemoodById: async (id) => {
    const response = await api.get(`/spice-levels/${id}`)
    return response.data
  },
}
