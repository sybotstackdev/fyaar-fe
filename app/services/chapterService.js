import api from '../lib/api'

export const chapterService = {
  // Create author
  createChapter: async (credentials) => {
    const response = await api.post('/chapters', credentials)
    return response.data
  },
  updateChapter: async (id, credentials) => {
    const response = await api.put(`/chapters/${id}`, credentials)
    return response.data
  },
  deleteChapter: async (id) => {
    const response = await api.delete(`/chapters/${id}`) 
    return response.data
  },
  // Get all authors with dynamic query params
  getAllChapter: async (query = {}) => {
    const response = await api.get('/chapters', { params: query })
    return response.data
  },
  
  // Get single narrative by ID
  getChapterById: async (id) => {
    const response = await api.get(`/chapters/${id}`)
    return response.data
  },
  // Get single narrative by ID
  getChapterByPlotId: async (id) => {
    const response = await api.get(`/chapters/plot/${id}`)
    return response.data
  },
}
