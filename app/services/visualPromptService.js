import api from '../lib/api'

export const visualPromptService = {
  // Create author
  createVisualPrompt: async (credentials) => {
    const response = await api.post('/visual-prompts', credentials)
    return response.data
  },
  updateVisualPrompt: async (id, credentials) => {
    const response = await api.put(`/visual-prompts/${id}`, credentials)
    return response.data
  },
  deleteVisualPrompt: async (id) => {
    const response = await api.delete(`/visual-prompts/${id}`) 
    return response.data
  },
  // Get all authors with dynamic query params
  getAllVisualPrompt: async (query = {}) => {
    const response = await api.get('/visual-prompts', { params: query })
    return response.data
  },
  
  // Get single narrative by ID
  getVisualPromptById: async (id) => {
    const response = await api.get(`/visual-prompts/${id}`)
    return response.data
  },
  // Get single narrative by ID
  getVisualPromptByPlotId: async (id) => {
    const response = await api.get(`/visual-prompts/plot/${id}`)
    return response.data
  },
}
