import api from '../lib/api'

export const plotService = {
  // Create author
  createPlot: async (credentials) => {
    const response = await api.post('/plots', credentials)
    return response.data
  },
  updatePlot: async (id, credentials) => {
    const response = await api.put(`/plots/${id}`, credentials)
    return response.data
  },
  deletePlot: async (id) => {
    const response = await api.delete(`/plots/${id}`) 
    return response.data
  },
  // Get all authors with dynamic query params
  getAllPlot: async (query = {}) => {
    const response = await api.get('/plots', { params: query })
    return response.data
  },
  
  // Get single narrative by ID
  getPlotById: async (id) => {
    const response = await api.get(`/plots/${id}`)
    return response.data
  },
}
