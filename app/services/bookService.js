import api from '../lib/api';

const API_URL = '/books';

export const bookService = {
    createBook: async (data) => {
        const response = await api.post(API_URL, data)
        return response.data
    },

    uploadCover: async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.post(`${API_URL}/upload-cover`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data
    },

    getAllBooks: async (params) => {
        const response = await api.get(API_URL, { params })
        return response.data
    },

    getChaptersByBook: async (bookId, params) => {
        const response = await api.get(`${API_URL}/${bookId}/chapters`, { params })
        return response.data
    },

    getSingleBook: async (id) => {
        const response = await api.get(`${API_URL}/${id}`)
        return response.data
    },

    updateBook: async (id, data) => {
        const response = await api.put(`${API_URL}/${id}`, data)
        return response.data
    },

    deleteBook: async (id) => {
        const response = await api.delete(`${API_URL}/${id}`)
        return response.data
    },
    updateBookTitle: async(id) => {
        const response = await api.put(`${API_URL}/${id}/generate-title`)
        return response.data
    },
    updateBookDescription: async(id) => {
        const response = await api.put(`${API_URL}/${id}/generate-description`)
        return response.data
    },
    updateBookCover: async (id, file) => {
        const formData = new FormData();
        formData.append('file', file);
        const response = await api.patch(`${API_URL}/${id}/cover`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return response.data
    }
};
