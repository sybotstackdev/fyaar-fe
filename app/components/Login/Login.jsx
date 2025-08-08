'use client'
import React, { useState } from 'react'
import Button from '../ui/Button'
import Input from '../ui/Input'
import OtpInput from '../ui/OtpInput'
import { useApi } from '../../hooks/apiServiceHooks/useApi'
import { useRouter } from 'next/navigation'
import Toast from '../ui/Toast'
import Cookies from 'js-cookie'

const Login = () => {
    const router = useRouter()
    const { login, loading, error, sendLoginOtp, verifyLoginOtp } = useApi()
    const [showToast, setShowToast] = useState(false)
    const [toastMessage, setToastMessage] = useState('')
    const [toastType, setToastType] = useState('success')
    const [showOtp, setShowOtp] = useState(false)
    const [formData, setFormData] = useState({
        email: '',
        otp: ''
    })
    
    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }))
    }

    const handleOtpChange = (otpValue) => {
        setFormData(prev => ({
            ...prev,
            otp: otpValue
        }))
    }

    const handleOtpComplete = (otpValue) => {
        setFormData(prev => ({
            ...prev,
            otp: otpValue
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            if (showOtp) {
                const response = await verifyLoginOtp(formData.email, formData.otp)
                if (response?.success) {
                    const { token, refreshToken ,user} = response?.data
                    if(user?.role !== "admin"){
                        setToastMessage('You are not authorized to login')
                        setToastType('error')
                        setShowToast(true)
                        return
                    }
                    Cookies.set('token', token)
                    Cookies.set('refreshToken', refreshToken)
                    router.push('/dashboard/home')
                    setToastMessage('Welcome to Fyaar')
                    setShowToast(true)
                } else {
                    setToastMessage(response?.message)
                    setToastType('error')
                    setShowToast(true)
                }
                return
            }
            const response = await sendLoginOtp(formData.email)
            if (response?.success) {
                setShowOtp(true)
                setToastMessage('OTP sent successfully! Please check your email.')
                setToastType('success')
                setShowToast(true)
            } else {
                setToastMessage(response?.message)
                setToastType('error')
                setShowToast(true)
            }

        } catch (err) {
            console.error('Login failed:', err)
        }
    }
    
    const disableButton = () => {
        if (showOtp) {
            return loading || formData.otp.length !== 6
        }
        return loading || !formData.email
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

                                {showOtp && (
                                    <div className="space-y-2">
                                        <label className="block mb-2 text-sm font-medium text-gray-900 ">
                                            Enter OTP
                                        </label>
                                        <OtpInput
                                            value={formData.otp}
                                            onChange={handleOtpChange}
                                            onComplete={handleOtpComplete}
                                            onResend={async () => {
                                                const response = await sendLoginOtp(formData.email)
                                                if (response?.success) {
                                                    setToastMessage('OTP resent successfully! Please check your email.')
                                                    setToastType('success')
                                                    setShowToast(true)
                                                } else {
                                                    setToastMessage(response?.message)
                                                    setToastType('error')
                                                    setShowToast(true)
                                                }
                                            }}
                                            disabled={loading}
                                        />
                                    </div>
                                )}

                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="md"
                                    className="w-full"
                                    disabled={disableButton()}
                                >
                                    {loading ? 'Sending OTP...' : showOtp ? 'Verify OTP' : 'Send OTP'}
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