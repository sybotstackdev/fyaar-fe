import api from '../lib/api'

export const tagService = {
  // Create tag
  createTag: async (credentials) => {
    const response = await api.post('/tags', credentials)
    return response.data
  },
  updateTag: async (id, credentials) => {
    const response = await api.put(`/tags/${id}`, credentials)
    return response.data
  },
  deleteTag: async (id) => {
    const response = await api.delete(`/tags/${id}`) 
    return response.data
  },
  // Get all tags with dynamic query params
  getAllTags: async (query = {}) => {
    const response = await api.get('/tags', { params: query })
    return response.data
  },
  
  // Get single tag by ID
  getTagById: async (id) => {
    const response = await api.get(`/tags/${id}`)
    return response.data
  },
}
