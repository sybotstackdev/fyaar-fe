'use client'
import { usePlotApi } from '../../hooks/apiServiceHooks/usePlotApi'
import { useGenresApi } from '../../hooks/apiServiceHooks/useGenresApi'
import React, { useState, useEffect } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Select from '../ui/Select'
import TextArea from '../ui/TextArea'


const PlotForm = ({ setShowModal, formData, setFormData, isEdit = false, showToast, getPlotData, plotId }) => {

    const { createPlot, buttonLoading, updatePlot } = usePlotApi()
    const { getAllGenres } = useGenresApi()
    const [error, setError] = useState({})
    const [genres, setGenres] = useState([])
    const [genresLoading, setGenresLoading] = useState(false)

    // Load genres data on component mount
    useEffect(() => {
        const fetchGenres = async () => {
            setGenresLoading(true)
            try {
                const param = { limit: 100, isActive: true }
                const response = await getAllGenres(param)
                if (response?.success && response?.data?.results) {
                    // Transform genres data to Select component format
                    const genresOptions = response.data.results.map(genre => ({
                        value: genre.id.toString(),
                        label: genre.title
                    }))
                    setGenres(genresOptions)
                }
            } catch (error) {
                console.error('Failed to load genres:', error)
            } finally {
                setGenresLoading(false)
            }
        }

        fetchGenres()
    }, [getAllGenres])

    const validateField = (name, value) => {
        switch (name) {
            case 'title':
                if (!value || value.trim() === '') {
                    return 'Plot Title is required'
                }
                if (value.length < 3) {
                    return 'Plot Title must be at least 3 characters'
                }
                if (value.length > 50) {
                    return 'Plot Title must be less than 50 characters'
                }
                return ''
            case 'description':
                if (value === null || value === undefined) {
                    return 'Description is required'
                }
                return ''
            case 'genre':
                if (!value || value.trim() === '') {
                    return 'Genre is required'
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
        errors.genre = validateField('genre', formData.genre)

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
            const response = isEdit ? await updatePlot(plotId, formData) : await createPlot(formData)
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
                showToast(isEdit ? 'Plot updated successfully!' : 'Plot created successfully!', 'success')
                setError({})
                setFormData({})
                setShowModal(false)
                getPlotData(1, '') // Reset to first page after create/update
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
                    label="Plot Title"
                    placeholder="Enter plot title"
                    name="title"
                    value={formData.title || ''}
                    onChange={handleChange}
                    error={error?.title}
                    required
                />

                <TextArea
                    label="Plot Description"
                    placeholder="Enter Plot Description"
                    name="description"
                    value={formData.description || ''}
                    onChange={handleChange}
                    error={error.description}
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
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                >
                    Cancel
                </button>
                <Button
                    onClick={() => { handleSubmit() }}
                    disabled={Object.values(error).some(err => err !== '')}
                    className="px-6 py-2"
                >
                    {buttonLoading ? "Loading..." : isEdit ? "Update Plot" : "Create Plot"}
                </Button>
            </div>
        </div>
    )
}

export default PlotForm