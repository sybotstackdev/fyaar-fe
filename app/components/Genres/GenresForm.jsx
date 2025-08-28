'use client'
import { useGenresApi } from '../../hooks/apiServiceHooks/useGenresApi'
import React, { useState, useMemo } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Select from '../ui/Select'
import TextArea from '../ui/TextArea'


const GenresForm = ({ setShowModal, formData, setFormData, isEdit = false, showToast, getGenresData, genresId }) => {

    const { createGenre, buttonLoading, updateGenre } = useGenresApi()
    const [error, setError] = useState({})
    const hasErrors = useMemo(() => {
        return Object.values(error).some(err => {
            if (typeof err === 'object' && err !== null) {
                return Object.values(err).some(e => e !== '');
            }
            return err !== '';
        });
    }, [error]);
    const validateField = (name, value) => {
        switch (name) {
            case 'title':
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
                if (!value) {
                    return 'Description is required'
                }
                return ''
            case 'descriptionVariant.name':
                if (value && value.length < 1) {
                    return 'Variant name must be at least 1 characters';
                }
                return '';
            case 'descriptionVariant.description':
                if (value && value.length < 1) {
                    return 'Variant description must be at least 1 characters';
                }
                return '';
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
        let { name, value } = e.target;
        if (name === "isActive") {
            value = value === "active" ? true : false;
        }

        if (name.includes('.')) {
            const [outerKey, innerKey] = name.split('.');
            setFormData((prev) => ({
                ...prev,
                [outerKey]: {
                    ...prev[outerKey],
                    [innerKey]: value,
                },
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }

        // Validate the field on change
        const fieldError = validateField(name, value);
        if (name.includes('.')) {
            const [outerKey, innerKey] = name.split('.');
            setError((prev) => ({
                ...prev,
                [outerKey]: {
                    ...prev[outerKey],
                    [innerKey]: fieldError,
                },
            }));
        } else {
            setError((prev) => ({ ...prev, [name]: fieldError }));
        }
    };
    const validateForm = () => {
        const errors = {}
        errors.title = validateField('title', formData.title)
        errors.description = validateField('description', formData.description)
        errors.isActive = validateField('isActive', formData.isActive)
        errors.descriptionVariant = {
            name: validateField('descriptionVariant.name', formData.descriptionVariant?.name),
            description: validateField('descriptionVariant.description', formData.descriptionVariant?.description)
        };


        setError(errors)
        return !Object.values(errors).some(error => {
            if (typeof error === 'object' && error !== null) {
                return Object.values(error).some(e => e !== '');
            }
            return error !== '';
        });
    }

    const handleSubmit = async () => {
        // Validate all fields before submission
        if (!validateForm()) {
            showToast('Please fill the required fields', 'error')
            return
        }

        try {
            const response = isEdit ? await updateGenre(genresId, formData) : await createGenre(formData)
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
                showToast(isEdit ? 'Genre updated successfully!' : 'Genre created successfully!', 'success')
                setError({})
                setFormData({})
                setShowModal(false)
                getGenresData(1, '') // Reset to first page after create/update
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
                    placeholder="Enter genre title"
                    name="title"
                    value={formData.title || ''}
                    onChange={handleChange}
                    error={error?.title}
                    required
                />

                <Input
                    label="Description"
                    placeholder="Enter genre description"
                    name="description"
                    value={formData.description || ''}
                    onChange={handleChange}
                    error={error.description}
                />

                <Input
                    label="Description Variant Name"
                    placeholder="Enter genre description variant name"
                    name="descriptionVariant.name"
                    value={formData.descriptionVariant?.name || ''}
                    onChange={handleChange}
                    error={error.descriptionVariant?.name}
                />

                <TextArea
                    label="Description Variant Description"
                    placeholder="Enter genre description variant description"
                    name="descriptionVariant.description"
                    value={formData.descriptionVariant?.description || ''}
                    onChange={handleChange}
                    error={error.descriptionVariant?.description}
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
                    disabled={hasErrors}
                    className="px-6 py-2"
                >
                    {buttonLoading ? "Loading..." : isEdit ? "Update Genre" : "Create Genre"}
                </Button>
            </div>
        </div>
    )
}

export default GenresForm