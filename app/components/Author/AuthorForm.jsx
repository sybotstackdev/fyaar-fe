'use client'
import { useAuthorsApi } from '../../hooks/apiServiceHooks/useAuthorsApi'
import { useGenresApi } from '../../hooks/apiServiceHooks/useGenresApi'
import React, { useState, useEffect } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Select from '../ui/Select'
import TextArea from '../ui/TextArea'


const AuthorForm = ({ setShowModal, formData, setFormData, isEdit = false, showToast, onSuccess, authorId }) => {

    const { createAuthor, buttonLoading, updateAuthor } = useAuthorsApi()
    const { getAllGenres, loading: genresLoading } = useGenresApi();
    const [genres, setGenres] = useState([]);
    const [error, setError] = useState({})
    
    useEffect(() => {
        const fetchGenres = async () => {
            const param = { limit: 100, isActive: true }
            const response = await getAllGenres(param)
            if (response?.success && response?.data?.results) {
                // Transform genres data to Select component format
                const genresOptions = response.data?.results?.map(genre => ({
                    value: genre.id.toString(),
                    label: genre.title
                }))
                setGenres(genresOptions)
            }
        };
        fetchGenres();
    }, []);

    const validateField = (name, value) => {
        switch (name) {
            case 'authorName':
                if (!value || value.trim() === '') return 'Author Name is required'
                if (value.length < 3) return 'Author Name must be at least 3 characters'
                if (value.length > 50) return 'Author Name must be less than 50 characters'
                return ''
            case 'writingStyle':
                if (!value || value.trim() === '') return 'Writing Style is required'
                return ''
            case 'designStyle':
                if (!value || value.trim() === '') return 'Design Style is required'
                return ''
            case 'genre':
                if (!value) return 'Genre is required'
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
        errors.writingStyle = validateField('writingStyle', formData.writingStyle)
        errors.designStyle = validateField('designStyle', formData.designStyle)
        errors.genre = validateField('genre', formData.genre);

        setError(errors)
        return !Object.values(errors).some(error => error !== '')
    }

    const handleSubmit = async () => {
        // Validate all fields before submission
        if (!validateForm()) {
            showToast('Please fill all required fields', 'error')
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
                onSuccess(response.data); // Use the callback to update state in parent
                setError({})
                setFormData({})
                setShowModal(false)
            }
        } catch (error) {
            showToast(error?.message || 'An error occurred', 'error')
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
                    placeholder="Enter design style"
                    name="designStyle"
                    value={formData.designStyle || ''}
                    onChange={handleChange}
                    error={error.designStyle}
                    required
                />
                <Select
                    label="Genres"
                    placeholder={genresLoading ? "Loading genres..." : "Select Genres"}
                    name="genre"
                    value={formData.genre || ''}
                    onChange={handleChange}
                    error={error.genre}
                    options={genres}
                    disabled={genresLoading}
                    required
                />
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
                <button
                    onClick={() => setShowModal(false)}
                    type="button"
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                >
                    Cancel
                </button>
                <Button
                    onClick={handleSubmit}
                    disabled={Object.values(error).some(err => err !== '') || buttonLoading}
                    className="px-6 py-2"
                >
                    {buttonLoading ? "Loading..." : isEdit ? "Update Author" : "Create Author"}
                </Button>
            </div>
        </div>
    )
}

export default AuthorForm