import api from '../lib/api'

export const endingService = {
  // Create ending
  createEnding: async (credentials) => {
    const response = await api.post('/endings', credentials)
    return response.data
  },
  updateEnding: async (id, credentials) => {
    const response = await api.put(`/endings/${id}`, credentials)
    return response.data
  },
  deleteEnding: async (id) => {
    const response = await api.delete(`/endings/${id}`) 
    return response.data
  },
  // Get all endings with dynamic query params
  getAllEndings: async (query = {}) => {
    const response = await api.get('/endings', { params: query })
    return response.data
  },
  
  // Get single ending by ID
  getEndingById: async (id) => {
    const response = await api.get(`/endings/${id}`)
    return response.data
  },
}
