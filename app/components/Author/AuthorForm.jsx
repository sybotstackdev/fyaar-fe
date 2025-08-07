'use client'
import { useAuthorsApi } from '../../hooks/apiServiceHooks/useAuthorsApi'
import React, { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Select from '../ui/Select'
import TextArea from '../ui/TextArea'


const AuthorForm = ({ setShowModal, formData, setFormData, isEdit = false, showToast, getAuthorData,authorId }) => {

    const { createAuthor, buttonLoading, updateAuthor } = useAuthorsApi()
    const [error, setError] = useState({})
    const validateField = (name, value) => {
        switch (name) {
            case 'authorName':
                if (!value || value.trim() === '') {
                    return 'Author Name is required'
                }
                if (value.length < 3) {
                    return 'Author Name must be at least 3 characters'
                }
                if (value.length > 50) {
                    return 'Author Name must be less than 50 characters'
                }
                return ''
            case 'penName':
                if (value && value.length > 200) {
                    return 'Pen Name must be less than 200 characters'
                }
                return ''
            case 'writingStyle':
                if (value === null || value === undefined) {
                    return 'Writing Style is required'
                }
            case 'designStyle':
                if (value === null || value === undefined) {
                    return 'Design Style is required'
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
        errors.authorName = validateField('authorName', formData.authorName)
        errors.penName = validateField('penName', formData.penName)
        errors.writingStyle = validateField('writingStyle', formData.writingStyle)
        errors.designStyle = validateField('designStyle', formData.designStyle)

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
            const response = isEdit ? await updateAuthor(authorId, formData) : await createAuthor(formData)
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
                 showToast(isEdit ? 'Author updated successfully!' : 'Author created successfully!', 'success')
                 setError({})
                 setFormData({})
                 setShowModal(false)
                 getAuthorData(1, '') // Reset to first page after create/update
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
                    label="Author Name"
                    placeholder="Enter author name"
                    name="authorName"
                    value={formData.authorName || ''}
                    onChange={handleChange}
                    error={error?.authorName}
                    required
                />

                <Input
                    label="Pen Name"
                    placeholder="Enter pen name"
                    name="penName"
                    value={formData.penName || ''}
                    onChange={handleChange}
                    error={error.penName}
                />
                <TextArea 
                label="Writing Style"
                placeholder="Enter writing style"
                name="writingStyle"
                value={formData.writingStyle || ''}
                onChange={handleChange}
                error={error.writingStyle}
                required
                />
                <TextArea 
                label="Design Style"
                placeholder="Enter writing style"
                name="designStyle"
                value={formData.designStyle || ''}
                onChange={handleChange}
                error={error.designStyle}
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
                    {buttonLoading ? "Loading..." : isEdit ? "Update Author" : "Create Author"}
                </Button>
            </div>
        </div>
    )
}

export default AuthorForm