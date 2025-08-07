'use client'
import React, { useState, useEffect, useRef } from 'react'
import Button from './Button'

const OtpInput = ({ value, onChange, onComplete, onResend, disabled = false }) => {
    const [otp, setOtp] = useState(['', '', '', '', '', ''])
    const [activeIndex, setActiveIndex] = useState(0)
    const inputRefs = useRef([])
    const [timeLeft, setTimeLeft] = useState(300) // 5 minutes in seconds
    const [isExpired, setIsExpired] = useState(false)
    const [showResend, setShowResend] = useState(false)
    const [resendLoading, setResendLoading] = useState(false)

    useEffect(() => {
        if (value) {
            const otpArray = value.split('').slice(0, 6)
            const newOtp = [...otpArray, ...Array(6 - otpArray.length).fill('')]
            setOtp(newOtp)
        }
    }, [value])

    useEffect(() => {
        // Show resend button after 30 seconds
        const resendTimer = setTimeout(() => {
            setShowResend(true)
        }, 30000)

        if (timeLeft > 0) {
            const timer = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 1) {
                        setIsExpired(true)
                        setShowResend(true)
                        return 0
                    }
                    return prev - 1
                })
            }, 1000)

            return () => {
                clearInterval(timer)
                clearTimeout(resendTimer)
            }
        }
    }, [timeLeft])

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    const handleResend = async () => {
        setResendLoading(true)
        try {
            await onResend?.()
            setTimeLeft(300)
            setIsExpired(false)
            setShowResend(false)
            setOtp(['', '', '', '', '', ''])
            setActiveIndex(0)
            onChange?.('')
        } finally {
            setResendLoading(false)
        }
    }

    const handleChange = (index, value) => {
        if (disabled || isExpired) return

        // Only allow numbers
        if (value && !/^\d+$/.test(value)) return

        const newOtp = [...otp]
        newOtp[index] = value
        setOtp(newOtp)

        // Move to next input if current input is filled
        if (value && index < 5) {
            setActiveIndex(index + 1)
            inputRefs.current[index + 1]?.focus()
        }

        // Move to previous input if current input is empty and backspace is pressed
        if (!value && index > 0) {
            setActiveIndex(index - 1)
            inputRefs.current[index - 1]?.focus()
        }

        const otpString = newOtp.join('')
        onChange?.(otpString)

        // Check if OTP is complete
        if (newOtp.every(digit => digit !== '') && newOtp.length === 6) {
            onComplete?.(otpString)
        }
    }

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            setActiveIndex(index - 1)
            inputRefs.current[index - 1]?.focus()
        }
    }

    const handlePaste = (e) => {
        e.preventDefault()
        const pastedData = e.clipboardData.getData('text/plain').slice(0, 6)
        const pastedArray = pastedData.split('')
        
        const newOtp = [...otp]
        pastedArray.forEach((char, index) => {
            if (index < 6 && /^\d$/.test(char)) {
                newOtp[index] = char
            }
        })
        
        setOtp(newOtp)
        const otpString = newOtp.join('')
        onChange?.(otpString)
        
        if (newOtp.every(digit => digit !== '') && newOtp.length === 6) {
            onComplete?.(otpString)
        }
    }

    return (
        <div className="space-y-4">
            <div className="flex justify-between space-x-2">
                {otp.map((digit, index) => (
                    <input
                        key={index}
                        ref={el => inputRefs.current[index] = el}
                        type="text"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={handlePaste}
                        className={`
                            w-12 h-12 text-center text-lg font-semibold border-2 rounded-lg
                            focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent
                            transition-all duration-200
                            ${activeIndex === index 
                                ? digit ? 'border-green-500 bg-green-50' : 'border-indigo-500 bg-indigo-50' 
                                : digit 
                                    ? 'border-green-500 bg-green-50' 
                                    : 'border-gray-300 bg-white'
                            }
                            ${disabled || isExpired 
                                ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed' 
                                : ''
                            }
                        `}
                        disabled={disabled || isExpired}
                        inputMode="numeric"
                        pattern="[0-9]*"
                    />
                ))}
            </div>
            
            <div className="text-center space-y-2">
                {isExpired ? (
                    <p className="text-red-500 text-sm font-medium">
                        OTP has expired. Please request a new one.
                    </p>
                ) : (
                    <p className="text-gray-600 text-sm">
                        OTP valid for: <span className="font-mono font-semibold text-indigo-600">
                            {formatTime(timeLeft)}
                        </span>
                    </p>
                )}
                
                {showResend && (
                    <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={handleResend}
                        disabled={resendLoading || disabled}
                        className="mt-2"
                    >
                        {resendLoading ? 'Sending...' : 'Resend OTP'}
                    </Button>
                )}
            </div>
        </div>
    )
}

export default OtpInput