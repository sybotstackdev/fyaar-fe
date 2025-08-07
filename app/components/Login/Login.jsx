'use client'
import React, { useState } from 'react'
import Button from '../ui/Button'
import Input from '../ui/Input'
import { useApi } from '../../hooks/apiServiceHooks/useApi'
import { useRouter } from 'next/navigation'
import Toast from '../ui/Toast'
import Cookies from 'js-cookie'

const Login = () => {
    const router = useRouter()
    const { login, loading, error } = useApi()
    const [showToast, setShowToast] = useState(false)
    const [toastMessage, setToastMessage] = useState('')
    const [toastType, setToastType] = useState('success')
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        acceptTerms: false
    })

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            const response = await login({
                email: formData.email,
                password: formData.password
            })
            if (response?.success) {
                const token = response.data?.token
                const refreshToken = response.data?.refreshToken
                if (token) {
                    Cookies.set('token', token)
                    Cookies.set('refreshToken', refreshToken)
                }

                router.push('/dashboard/home')
            } else {
                setToastMessage(response?.message)
                setToastType('error')
                setShowToast(true)
            }

        } catch (err) {
            console.error('Login failed:', err)
        }
    }

    return (
        <div>
            <section className="bg-gray-50 dark:bg-gray-900">
                <div className="flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
                    <a href="#" className="flex items-center mb-6 text-2xl font-semibold text-gray-900 dark:text-white">
                        Fyaar
                    </a>
                    <div className="w-full bg-white rounded-lg shadow dark:border md:mt-0 sm:max-w-md xl:p-0 dark:bg-gray-800 dark:border-gray-700">
                        <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
                            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white">
                                Login
                            </h1>

                            {error && (
                                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                                    {error}
                                </div>
                            )}

                            <form className="space-y-4 md:space-y-6" onSubmit={handleSubmit}>
                                <Input
                                    label="Your email"
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="name@company.com"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                />

                                <Input
                                    label="Password"
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    required
                                />

                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="md"
                                    className="w-full"
                                    disabled={loading}
                                >
                                    {loading ? 'Logging in...' : 'Login'}
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
            {showToast && (
                <Toast message={toastMessage} type={toastType} onClose={() => setShowToast(false)} />
            )}
        </div>
    )
}

export default Login