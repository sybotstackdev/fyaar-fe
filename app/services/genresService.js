import api from '../lib/api'

export const genresService = {
  // Create genres
  createGenres: async (credentials) => {
    const response = await api.post('/genres', credentials)
    return response.data
  },
  updateGenres: async (id, credentials) => {
    const response = await api.put(`/genres/${id}`, credentials)
    return response.data
  },
  deleteGenres: async (id) => {
    const response = await api.delete(`/genres/${id}`)
    return response.data
  },


  // Get all genres with dynamic query params
  getAllGenres: async (query = {}) => {
    const response = await api.get('/genres', { params: query })
    return response.data
  },

  // Get single genre by ID
  getGenreById: async (id) => {
    const response = await api.get(`/genres/${id}`)
    return response.data
  },

  // get genre variant
  GetGenreVariant: async (params) => {
    const response = await api.get(`/variants`, { params: params })
    return response.data
  },

  // get single genre variant
  GetGenreVariantById: async (variantId) => {
    const response = await api.get(`/variants/${variantId}`)
    return response.data
  },


  // create genre variant
  createGenreVariant: async (data) => {
    const response = await api.post(`/variants`, data)
    return response.data
  },

  // update genre variant
  updateGenreVariant: async (variantId, data) => {
    const response = await api.put(`/variants/${variantId}`, data)
    return response.data
  },

  // delete genre variant
  deleteGenreVariant: async (variantId) => {
    const response = await api.delete(`/variants/${variantId}`)
    return response.data
  }

}
