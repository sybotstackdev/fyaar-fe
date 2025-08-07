import api from '../lib/api'

export const authService = {
    // Login user
    login: async (credentials) => {
        const response = await api.post('/auth/login', credentials)
        return response.data
    },

    // Register user
    register: async (userData) => {
        const response = await api.post('/auth/register', userData)
        return response.data
    },

    // Logout user
    logout: async () => {
        const response = await api.post('/auth/logout')
        return response.data
    },

    // Refresh token
    refreshToken: async () => {
        const response = await api.post('/auth/refresh')
        return response.data
    },

    // Verify token
    verifyToken: async () => {
        const response = await api.get('/auth/verify-token')
        return response.data
    },

    // Forgot password
    forgotPassword: async (email) => {
        const response = await api.post('/auth/forgot-password', { email })
        return response.data
    },

    // Reset password
    resetPassword: async (token, newPassword) => {
        const response = await api.post('/auth/reset-password', { token, newPassword })
        return response.data
    },

    // Change password
    changePassword: async (currentPassword, newPassword) => {
        const response = await api.post('/auth/change-password', { currentPassword, newPassword })
        return response.data
    },
    sendLoginOtp: async (email) => {
        const response = await api.post('/auth/send-login-otp', { email })
        return response.data
    },
    
    verifyLoginOtp: async (email, otp) => {
        const response = await api.post('/auth/login-otp', { email, otp })
        return response.data
    },


} 