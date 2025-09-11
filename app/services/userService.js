import api from '../lib/api'

export const userService = {
    // Get All User
    getAllUsers: async(query) => {
        const response = await api.get("/users" , {params : query})
        return response.data
    },
    // Get user profile
    getProfile: async () => {
        const response = await api.get('/api/user/me')
        return response.data
    },

    // Update user profile
    updateProfile: async (userData) => {
        const response = await api.put('/api/user/profile', userData)
        return response.data
    },

} 