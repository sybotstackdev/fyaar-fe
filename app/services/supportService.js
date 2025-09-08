import api from '../lib/api'

export const supportService = {
    getContacts: async (query = {}) => {
        const response = await api.get('/web/contact', { params: query })
        return response.data
    },
    getContactsByStatus: async (status, query = {}) => {
        const response = await api.get(`/web/contact/status/${status}`, { params: query })
        return response.data
    },
    getContactById: async (id) => {
        const response = await api.get(`/web/contact/${id}`)
        return response.data
    },
    updateContactStatus: async (id, body) => {
        const response = await api.put(`/web/contact/${id}/status`, body)
        return response.data
    },
    deleteContact: async (id) => {
        const response = await api.delete(`/web/contact/${id}`)
        return response.data
    },
    getContactStats: async () => {
        const response = await api.get('/web/contact/stats')
        return response.data
    }
}