'use client'
import { useEndingApi } from '../../hooks/apiServiceHooks/useEndingApi'
import React, { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Select from '../ui/Select'


const EndingForm = ({ setShowModal, formData, setFormData, isEdit = false, showToast, getEndingData, endingId, onUpdateSuccess }) => {

    const { createEnding, buttonLoading, updateEnding } = useEndingApi()
    const [error, setError] = useState({})
    const validateField = (name, value) => {
        switch (name) {
            case 'optionLabel':
                if (!value || value.trim() === '') {
                    return 'Title is required'
                }
                if (value.length < 3) {
                    return 'Title must be at least 3 characters'
                }
                if (value.length > 50) {
                    return 'Title must be less than 50 characters'
                }
                return ''
            case 'description':
                if (value && value.length > 200) {
                    return 'Description must be less than 200 characters'
                }
                return ''
            case 'isActive':
                if (value === null || value === undefined) {
                    return 'Status is required'
                }
                return ''
            default:
                return ''
        }
    }
    
    const handleChange = (e) => {
        let { name, value } = e.target
        if (name === "isActive") {
            value = value === "active" ? true : false
        }

        setFormData(prev => ({ ...prev, [name]: value }))

        // Validate the field on change
        const fieldError = validateField(name, value)
        setError(prev => ({ ...prev, [name]: fieldError }))
    }
    const validateForm = () => {
        const errors = {}
        errors.title = validateField('title', formData.title)
        errors.description = validateField('description', formData.description)
        errors.isActive = validateField('isActive', formData.isActive)

        setError(errors)
        return !Object.values(errors).some(error => error !== '')
    }

    const handleSubmit = async () => {
        // Validate all fields before submission
        if (!validateForm()) {
            showToast('Please fill the required fields', 'error')
            return
        }

        try {
            const response = isEdit ? await updateEnding(endingId, formData) : await createEnding(formData)
            if (response?.success === false) {
                if (Array.isArray(response?.errors)) {
                    response?.errors?.forEach(error => {
                        setError(prev => ({ ...prev, [error.field]: error.message }))
                    })
                }
                else {
                    showToast(response?.message, 'error')
                }

            } else {
                showToast(isEdit ? 'Ending updated successfully!' : 'Ending created successfully!', 'success')
                setError({})
                setFormData({
                    optionLabel: '',
                    description: '',
                    isActive: false
                })
                setShowModal(false)
                if (isEdit && onUpdateSuccess) {
                    onUpdateSuccess(response.data)
                } else if (getEndingData) {
                    getEndingData(1, '') // Reset to first page after create/update
                }
            }
        } catch (error) {
            showToast(error?.message || 'An error occurred', 'error')
        } finally {

        }
    }

    return (
        <div className="space-y-6">
            {/* Form Fields */}
            <div className="space-y-4">
                <Input
                    label="Title"
                    placeholder="Enter Ending title"
                    name="optionLabel"
                    value={formData.optionLabel || ''}
                    onChange={handleChange}
                    error={error?.optionLabel}
                    required
                />

                <Input
                    label="Description"
                    placeholder="Enter Ending description "
                    name="description"
                    value={formData.description || ''}
                    onChange={handleChange}
                    error={error.description}
                />

                <Select
                    label="Status"
                    value={formData?.isActive ? "active" : "inactive"}
                    name="isActive"
                    options={[
                        { value: 'active', label: 'Active' },
                        { value: 'inactive', label: 'Inactive' },
                    ]}
                    onChange={(e) => handleChange(e)}
                    placeholder="Select status"
                    required
                />
                {error.isActive && <p className='text-red-500 text-sm mt-1'>{error.isActive}</p>}
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                >
                    Cancel
                </button>
                <Button
                    onClick={() => { handleSubmit() }}
                    disabled={Object.values(error).some(err => err !== '')}
                    className="px-6 py-2"
                >
                    {buttonLoading ? "Loading..." : isEdit ? "Update Ending" : "Create Ending"}
                </Button>
            </div>
        </div>
    )
}

export default EndingForm