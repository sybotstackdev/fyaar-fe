import axios from 'axios'
import Cookies from 'js-cookie'

// Create axios instance
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
    timeout: 120000,
    headers: {
        'Content-Type': 'application/json',
    },
})

// Flag to prevent multiple refresh attempts
let isRefreshing = false
let failedQueue = []

const processQueue = (error, token = null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error)
        } else {
            prom.resolve(token)
        }
    })
    
    failedQueue = []
}

// Request interceptor
api.interceptors.request.use(
    (config) => {
        // Get token from localStorage or cookies
        const token = Cookies.get('token')

        // Add token to headers if exists
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }

        return config
    },
    (error) => {
        return Promise.reject(error)
    }
)

// Response interceptor
api.interceptors.response.use(
    (response) => {
        return response
    },
    async(error) => {
        const { response, config } = error

        // Handle 401 Unauthorized
        if (response?.status === 401) {
            const originalRequest = config

            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject })
                }).then(token => {
                    originalRequest.headers.Authorization = `Bearer ${token}`
                    return api(originalRequest)
                }).catch(err => {
                    return Promise.reject(err)
                })
            }

            originalRequest._retry = true
            isRefreshing = true

            const refreshToken = Cookies.get("refreshToken")
            
            if (refreshToken) {
                try {
                    const refreshResponse = await axios.post(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api'}/auth/refresh`, {
                        refreshToken: refreshToken
                    })

                    const { token, refreshToken: newRefreshToken } = refreshResponse.data?.data

                    // Update tokens in cookies
                    Cookies.set('token', token, { expires: 7 }) // 7 days
                    if (newRefreshToken) {
                        Cookies.set('refreshToken', newRefreshToken, { expires: 30 }) // 30 days
                    }

                    // Update the failed request with new token
                    originalRequest.headers.Authorization = `Bearer ${token}`

                    // Process queue and retry original request
                    processQueue(null, token)
                    isRefreshing = false

                    return api(originalRequest)
                } catch (refreshError) {
                    // Refresh token failed, clear tokens and redirect to login
                    processQueue(refreshError, null)
                    isRefreshing = false
                    
                    // Clear all tokens
                    Cookies.remove('token')
                    Cookies.remove('refreshToken')
                    
                    // Redirect to login page
                    if (typeof window !== 'undefined') {
                        window.location.href = '/login'
                    }
                    
                    return Promise.reject(refreshError)
                }
            } else {
                // No refresh token available, redirect to login
                isRefreshing = false
                
                // Clear tokens
                Cookies.remove('token')
                Cookies.remove('refreshToken')
                
                // Redirect to login page
                if (typeof window !== 'undefined') {
                    window.location.href = '/login'
                }
                
                return Promise.reject(error)
            }
        }

        // Handle 403 Forbidden
        if (response?.status === 403) {
            console.error('Access forbidden')
            // Optionally redirect to unauthorized page
            if (typeof window !== 'undefined') {
                window.location.href = '/unauthorized'
            }
        }

        // Handle 500 Server Error
        if (response?.status === 500) {
            console.error('Server error')
        }

        return Promise.reject(error)
    }
)

export default api 