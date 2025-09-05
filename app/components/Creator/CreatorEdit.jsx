'use client'
import React, { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Select from '../ui/Select'
import TextArea from '../ui/TextArea'
import { WebUsersService } from '@/app/services/webUserServices'

const CreatorEditForm = ({
    setShowModal,
    formData,
    setFormData,
    isEdit = false,
    showToast,
    getCreatorData,
    creatorId
}) => {
    const [error, setError] = useState({})

    const validateField = (name, value) => {
        switch (name) {
            case 'fullName':
                if (!value?.trim()) return 'Full name is required'
                if (value.length < 2) return 'Full name must be at least 2 characters'
                return ''
            case 'email':
                if (!value?.trim()) return 'Email is required'
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format'
                return ''
            case 'phone':
                if (!value?.trim()) return 'Phone is required'
                if (!/^\d{10}$/.test(value)) return 'Phone must be 10 digits'
                return ''
            default:
                return ''
        }
    }

    const handleChange = (e) => {
        let { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        const fieldError = validateField(name, value)
        setError(prev => ({ ...prev, [name]: fieldError }))
    }

    const validateForm = () => {
        const errors = {}
        errors.fullName = validateField('fullName', formData.fullName)
        errors.email = validateField('email', formData.email)
        errors.phone = validateField('phone', formData.phone)
        setError(errors)
        return !Object.values(errors).some(err => err !== '')
    }

    const handleSubmit = async () => {
        if (!validateForm()) {
            showToast?.('Please fix the errors before submitting', 'error')
            return
        }

        const res = await WebUsersService.updateUser(formData?._id, formData)

        if (res?.success == true) {
            // Just simulate success
            showToast?.(isEdit ? 'Creator updated successfully!' : 'Creator created successfully!', 'success')
            setError({})
            setFormData({})
            setShowModal(false)

            // Refresh list (dummy)
            getCreatorData?.(1, '')
        } else {
            // Just simulate success
            showToast?.('Failed to update the user', 'error')
            setError({})
            setFormData({})
            setShowModal(false)

            // Refresh list (dummy)
            getCreatorData?.(1, '')
        }
    }

    return (
        <div className="flex flex-col h-full">
            {/* ✅ Scrollable content */}
            <div className="flex-1 overflow-y-auto pr-2 space-y-6">
                <div className="space-y-4">
                    <Input
                        label="Full Name"
                        placeholder="Enter full name"
                        name="fullName"
                        value={formData.fullName || ''}
                        onChange={handleChange}
                        error={error?.fullName}
                        required
                    />
                    <Input
                        label="Pen Name"
                        placeholder="Enter pen name (optional)"
                        name="penName"
                        value={formData.penName || ''}
                        onChange={handleChange}
                    />
                    <Input
                        label="Email"
                        placeholder="Enter email"
                        name="email"
                        type="email"
                        value={formData.email || ''}
                        onChange={handleChange}
                        error={error?.email}
                        required
                    />
                    <Input
                        label="Phone"
                        placeholder="Enter phone number"
                        name="phone"
                        value={formData.phone || ''}
                        onChange={handleChange}
                        error={error?.phone}
                        required
                    />
                    <Select
                        label="Age Group"
                        name="ageGroup"
                        value={formData.ageGroup || ''}
                        onChange={handleChange}
                        options={[
                            { value: '18–24', label: '18–24' },
                            { value: '25–34', label: '25–34' },
                            { value: '35–44', label: '35–44' },
                            { value: '45+', label: '45+' }
                        ]}
                    />
                    <TextArea
                        label="Motivation"
                        placeholder="Tell us why you write..."
                        name="motivation"
                        value={formData.motivation || ''}
                        onChange={handleChange}
                    />
                </div>
            </div>

            {/* Actions fixed at bottom */}
            <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200 bg-white">
                <button
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                    Cancel
                </button>
                <Button
                    onClick={handleSubmit}
                    disabled={Object.values(error).some(err => err !== '')}
                    className="px-6 py-2"
                >
                    {isEdit ? 'Update Creator' : 'Create Creator'}
                </Button>
            </div>
        </div>
    )
}

export default CreatorEditForm
