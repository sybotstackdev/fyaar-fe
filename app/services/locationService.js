import api from '../lib/api'

export const locationService = {
  // Create narrative
  createLocation: async (credentials) => {
    const response = await api.post('/locations', credentials)
    return response.data
  },
  updateLocation: async (id, credentials) => {
    const response = await api.put(`/locations/${id}`, credentials)
    return response.data
  },
  deleteLocation: async (id) => {
    const response = await api.delete(`/locations/${id}`) 
    return response.data
  },
  // Get all narratives with dynamic query params
  getAllLocations: async (query = {}) => {
    const response = await api.get('/locations', { params: query })
    return response.data
  },
  
  // Get single narrative by ID
  getLocationById: async (id) => {
    const response = await api.get(`/locations/${id}`)
    return response.data
  },
}
