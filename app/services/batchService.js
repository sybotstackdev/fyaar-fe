import api from '../lib/api';

const API_URL = '/batches';

export const batchService = {
    createBatch: async (data) => {
        const response = await api.post(API_URL, data)
        return response.data
    },

    getAllBatches: async (params) => {
        const response = await api.get(API_URL, { params })
        return response.data
    },

    getSingleBatch: async (id) => {
        const response = await api.get(`${API_URL}/${id}`)
        return response.data
    },

    deleteBatch: async (id) => {
        const response = await api.delete(`${API_URL}/${id}`)
        return response.data
    },

    regenerateBatch: async(id) => {
        const response = await api.put(`${API_URL}/${id}`)
        return response.data
    }
};
