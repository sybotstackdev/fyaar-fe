'use client'
import { useVisualPromptApi } from '../../hooks/apiServiceHooks/useVisualPromptApi'
import React, { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import TextArea from '../ui/TextArea'


const VisualPromptForm = ({ setShowModal, formData, setFormData, isEdit = false, showToast, getVisualPromptData, visualPromptId = null }) => {

    const { createVisualPrompt, buttonLoading, updateVisualPrompt, getVisualPromptById } = useVisualPromptApi()
    const [error, setError] = useState({})


    const validateField = (name, value) => {
        switch (name) {
            case 'name':
                if (!value || value.trim() === '') {
                    return 'Visual Prompt Name is required'
                }
                if (value.length < 3) {
                    return 'Visual Prompt Name must be at least 3 characters'
                }
                if (value.length > 50) {
                    return 'Visual Prompt Name must be less than 50 characters'
                }
                return ''
            case 'description':
                if (value === null || value === undefined) {
                    return 'Description is required'
                }
                return ''
            default:
                return ''
        }
    }

    const handleChange = (e) => {
        let { name, value } = e.target

        setFormData(prev => ({ ...prev, [name]: value }))

        // Validate the field on change
        const fieldError = validateField(name, value)
        setError(prev => ({ ...prev, [name]: fieldError }))
    }

    const validateForm = () => {
        const errors = {}
        errors.name = validateField('name', formData.name)
        errors.description = validateField('description', formData.description)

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
            const response = isEdit ? await updateVisualPrompt(visualPromptId, formData) : await createVisualPrompt(formData)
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
                showToast(isEdit ? 'Visual Prompt updated successfully!' : 'Visual Prompt created successfully!', 'success')
                setError({})
                setFormData(prev => ({ ...prev, name: '', description: '' }))
                setShowModal(false)
                getVisualPromptData(response?.data) // Reset to first page after create/update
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
                    label="Visual Prompt Name"
                    placeholder="Visual Prompt name"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleChange}
                    error={error?.name}
                    required
                />

                <TextArea
                    label="Visual Prompt Description"
                    placeholder="Enter Visual Prompt Description"
                    name="description"
                    value={formData.description || ''}
                    onChange={handleChange}
                    error={error.description}
                    required
                />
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
                    {buttonLoading ? "Loading..." : isEdit ? "Update Visual Prompt" : "Create Visual Prompt"}
                </Button>
            </div>
        </div>
    )
}

export default VisualPromptForm