import api from '../lib/api'

const locationsService = {
  // Get all locations with pagination
  getAllLocations: async (params = {}) => {
    const response = await api.get('/locations', { params })
    return response.data
  },

  // Get single location by ID
  getLocationById: async (id) => {
    const response = await api.get(`/locations/${id}`)
    return response.data
  },

  // Create new location
  createLocation: async (data) => {
    const response = await api.post('/locations', data)
    return response.data
  },

  // Update location
  updateLocation: async (id, data) => {
    const response = await api.put(`/locations/${id}`, data)
    return response.data
  },

  // Delete location
  deleteLocation: async (id) => {
    const response = await api.delete(`/locations/${id}`)
    return response.data
  },

  // Get locations by category
  getLocationsByCategory: async (category) => {
    const response = await api.get(`/locations/category/${category}`)
    return response.data
  },

  // Search locations
  searchLocations: async (query) => {
    const response = await api.get('/locations/search', { params: { q: query } })
    return response.data
  }
}

export default locationsService 