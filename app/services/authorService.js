import api from '../lib/api'

export const authorService = {
  // Create author
  createAuthor: async (credentials) => {
    const response = await api.post('/authors', credentials)
    return response.data
  },
  updateAuthor: async (id, credentials) => {
    const response = await api.put(`/authors/${id}`, credentials)
    return response.data
  },
  deleteAuthor: async (id) => {
    const response = await api.delete(`/authors/${id}`) 
    return response.data
  },
  // Get all authors with dynamic query params
  getAllAuthor: async (query = {}) => {
    const response = await api.get('/authors', { params: query })
    return response.data
  },
  
  // Get single narrative by ID
  getAuthorById: async (id) => {
    const response = await api.get(`/authors/${id}`)
    return response.data
  },
}
