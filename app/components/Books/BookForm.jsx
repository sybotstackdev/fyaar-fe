'use client'
import { useBooksApi } from '../../hooks/apiServiceHooks/useBooksApi'
import React, { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Select from '../ui/Select'
import TextArea from '../ui/TextArea'

const BookForm = ({ setShowModal, formData, setFormData, isEdit = false, showToast, getBookData, bookId }) => {
    const { createBook, buttonLoading, updateBook } = useBooksApi()
    const [error, setError] = useState({})

    const validateField = (name, value) => {
        switch (name) {
            case 'title':
                if (!value || value.trim() === '') {
                    return 'Title is required'
                }
                if (value.length < 3) {
                    return 'Title must be at least 3 characters'
                }
                if (value.length > 200) {
                    return 'Title must be less than 200 characters'
                }
                return ''
            case 'description':
                if (!value || value.trim() === '') {
                    return 'Description is required'
                }
                if (value.length < 10) {
                    return 'Description must be at least 10 characters'
                }
                if (value.length > 1000) {
                    return 'Description must be less than 1000 characters'
                }
                return ''
            case 'status':
                if (!value || value.trim() === '') {
                    return 'Status is required'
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
        errors.title = validateField('title', formData.title)
        errors.description = validateField('description', formData.description)
        errors.status = validateField('status', formData.status)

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
            const response = isEdit ? await updateBook(bookId, formData) : await createBook(formData)
            if (response?.success === false) {
                if (Array.isArray(response?.errors)) {
                    response?.errors?.forEach(error => {
                        setError(prev => ({ ...prev, [error.field]: error.message }))
                    })
                } else {
                    showToast(response?.message, 'error')
                }
            } else {
                showToast(isEdit ? 'Book updated successfully!' : 'Book created successfully!', 'success')
                setError({})
                setFormData({})
                setShowModal(false)
                if (getBookData) {
                    getBookData() // Refresh the book data
                }
            }
        } catch (error) {
            showToast(error?.message || 'An error occurred', 'error')
        }
    }

    return (
        <div className="space-y-6">
            {/* Form Fields */}
            <div className="space-y-4">
                {/* Title */}
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">
                        Title *
                    </label>
                    <Input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title || ''}
                        onChange={handleChange}
                        placeholder="Enter book title"
                        className={error.title ? 'border-red-500' : ''}
                    />
                    {error.title && (
                        <p className="mt-1 text-sm text-red-600">{error.title}</p>
                    )}
                </div>

                {/* Description */}
                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                        Description *
                    </label>
                    <TextArea
                        id="description"
                        name="description"
                        value={formData.description || ''}
                        onChange={handleChange}
                        placeholder="Enter book description"
                        rows={4}
                        className={error.description ? 'border-red-500' : ''}
                    />
                    {error.description && (
                        <p className="mt-1 text-sm text-red-600">{error.description}</p>
                    )}
                </div>

                {/* Status */}
                <div>
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                        Status *
                    </label>
                    <Select
                        id="status"
                        name="status"
                        value={formData.status || ''}
                        onChange={handleChange}
                        className={error.status ? 'border-red-500' : ''}
                    >
                        <option value="">Select status</option>
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                        <option value="archived">Archived</option>
                    </Select>
                    {error.status && (
                        <p className="mt-1 text-sm text-red-600">{error.status}</p>
                    )}
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
                <Button
                    onClick={() => setShowModal(false)}
                    variant="outline"
                    disabled={buttonLoading}
                >
                    Cancel
                </Button>
                <Button
                    onClick={handleSubmit}
                    variant="primary"
                    disabled={buttonLoading}
                >
                    {buttonLoading ? 'Saving...' : (isEdit ? 'Update Book' : 'Create Book')}
                </Button>
            </div>
        </div>
    )
}

export default BookForm
