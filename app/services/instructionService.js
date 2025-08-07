import api from '../lib/api'

export const instructionService = {
  // Create author
  createInstruction: async (credentials) => {
    const response = await api.post('/instructions', credentials)
    return response.data
  },
  updateInstruction: async (id, credentials) => {
    const response = await api.put(`/instructions/${id}`, credentials)
    return response.data
  },
  deleteInstruction: async (id) => {
    const response = await api.delete(`/instructions/${id}`) 
    return response.data
  },
  // Get all authors with dynamic query params
  getAllInstruction: async (query = {}) => {
    const response = await api.get('/instructions', { params: query })
    return response.data
  },
  
  // Get single narrative by ID
  getInstructionById: async (id) => {
    const response = await api.get(`/instructions/${id}`)
    return response.data
  },
}
