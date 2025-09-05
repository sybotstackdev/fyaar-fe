import api from '../lib/api';

export const WebUsersService = {
    getWebUsers: async (payload) => {
        const response = await api.get(`/web/users?page=${payload.page}&limit=${payload.limit}&search=${payload.search}`)
        return response.data
    },
    getSingleUser: async (id) => {
        const response = await api.get(`/web/users/${id}`)
        return response.data
    },
    updateUser: async (userid , payload) => {
        const response = await api.put(`/web/users/${userid}` , payload)
        return response.data
    },
    deleteWebUser: async(userid) => {
        const response = await api.delete(`/web/users/${userid}`)
        return response.data
    }
};
