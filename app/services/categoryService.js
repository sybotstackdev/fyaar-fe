import api from '../lib/api';

const API_URL = '/categories';

export const categoryService = {
    createCategory: async (data) => {
        const response = await api.post(API_URL, data)
        return response.data
    },

    getAllCategories: async (params) => {
        const response = await api.get(API_URL, { params })
        return response.data
    },

    getSingleCategory: async (id) => {
        const response = await api.get(`${API_URL}/${id}`)
        return response.data
    },

    updateCategory: async (id, data) => {
        const response = await api.put(`${API_URL}/${id}`, data)
        return response.data
    },

    deleteCategory: async (id) => {
        const response = await api.delete(`${API_URL}/${id}`)
        return response.data
    },

    reorderCategories: async (data) => {
        const response = await api.post(`${API_URL}/order`, data)
        return response.data
    },

    addBookToCategory: async (categoryId, bookId) => {
        const response = await api.post(`${API_URL}/${categoryId}/books`, { bookId })
        return response.data
    },

    removeBookFromCategory: async (categoryId, bookIds) => {
        const response = await api.delete(`${API_URL}/${categoryId}/books`, { data: { bookIds } })
        return response.data
    }
};
