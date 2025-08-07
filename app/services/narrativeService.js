import api from '../lib/api'

export const narrativeService = {
  // Create narrative
  createNarrative: async (credentials) => {
    const response = await api.post('/narratives', credentials)
    return response.data
  },
  updateNarrative: async (id, credentials) => {
    const response = await api.put(`/narratives/${id}`, credentials)
    return response.data
  },
  deleteNarrative: async (id) => {
    const response = await api.delete(`/narratives/${id}`) 
    return response.data
  },
  // Get all narratives with dynamic query params
  getAllNarratives: async (query = {}) => {
    const response = await api.get('/narratives', { params: query })
    return response.data
  },
  
  // Get single narrative by ID
  getNarrativeById: async (id) => {
    const response = await api.get(`/narratives/${id}`)
    return response.data
  },
}
