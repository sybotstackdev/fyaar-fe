import { useCallback } from 'react'
import { authService } from '../../services'
import useApiCall from '../../lib/apicall'

export const useApi = () => {
    const { apiCall, loading, error } = useApiCall()
    
    const login = useCallback((credentials) => apiCall(authService.login, credentials), [apiCall])
    const register = useCallback((userData) => apiCall(authService.register, userData), [apiCall])
    const logout = useCallback(() => apiCall(authService.logout), [apiCall])
    const refreshToken = useCallback(() => apiCall(authService.refreshToken), [apiCall])
    const verifyToken = useCallback(() => apiCall(authService.verifyToken), [apiCall])
    const forgotPassword = useCallback((email) => apiCall(authService.forgotPassword, email), [apiCall])
    const resetPassword = useCallback((token, newPassword) => apiCall(authService.resetPassword, token, newPassword), [apiCall])
    const changePassword = useCallback((currentPassword, newPassword) => apiCall(authService.changePassword, currentPassword, newPassword), [apiCall])
    const sendLoginOtp = useCallback((email) => apiCall(authService.sendLoginOtp, email), [apiCall])
    const verifyLoginOtp = useCallback((email, otp) => apiCall(authService.verifyLoginOtp, email, otp), [apiCall])

    return {
        loading,
        error,
        login,
        register,
        logout,
        refreshToken,
        verifyToken,
        forgotPassword,
        resetPassword,
        changePassword,
        sendLoginOtp,
        verifyLoginOtp,
    }
} 