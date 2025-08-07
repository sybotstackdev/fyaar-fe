'use client'
import { useSpicemoodApi } from '../../hooks/apiServiceHooks/useSpicemoodApi'
import React, { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Select from '../ui/Select'
import MultiSelect from '../ui/MultiSelect'


const SpiceMoodForm = ({ setShowModal, formData, setFormData, isEdit = false, showToast, getSpicemoodsData, spicemoodId }) => {

    const { createSpicemood, buttonLoading, updateSpicemood } = useSpicemoodApi()
    const [error, setError] = useState({})
    const validateField = (name, value) => {
        switch (name) {
            case 'comboName':
                if (!value || value.trim() === '') {
                    return 'comboName is required'
                }
                if (value.length < 3) {
                    return 'comboName must be at least 3 characters'
                }
                if (value.length > 50) {
                    return 'comboName must be less than 50 characters'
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
            const response = isEdit ? await updateSpicemood(spicemoodId, formData) : await createSpicemood(formData)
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
                getSpicemoodsData(1, '') // Reset to first page after create/update
            }
        } catch (error) {
            showToast(error?.message || 'An error occurred', 'error')
        } finally {

        }
    }
    const allMoodSpiceBlendOptions = [
        { value: 'Purely emotional', label: 'Purely emotional' },
        { value: 'Blushes', label: 'Blushes' },
        { value: 'Longing looks', label: 'Longing looks' },
        { value: 'Soft build-up', label: 'Soft build-up' },
        { value: 'No spice', label: 'No spice' },
        { value: 'Just a hug', label: 'Just a hug' },

        { value: 'Gentle romance', label: 'Gentle romance' },
        { value: 'Emotional closeness', label: 'Emotional closeness' },
        { value: 'A kiss', label: 'A kiss' },
        { value: 'Slow burn', label: 'Slow burn' },
        { value: 'Suggestive', label: 'Suggestive' },
        { value: 'Restrained', label: 'Restrained' },

        { value: 'Realistic heat', label: 'Realistic heat' },
        { value: 'Stumbles', label: 'Stumbles' },
        { value: 'Awkwardness', label: 'Awkwardness' },
        { value: 'Vulnerability', label: 'Vulnerability' },
        { value: 'Mild sex scenes', label: 'Mild sex scenes' },

        { value: 'Intense passion', label: 'Intense passion' },
        { value: 'Open desire', label: 'Open desire' },
        { value: 'Emotionally driven sex', label: 'Emotionally driven sex' },
        { value: 'Rawness', label: 'Rawness' },

        { value: 'Fully unfiltered desire', label: 'Fully unfiltered desire' },
        { value: 'Explicit', label: 'Explicit' },
        { value: 'Dominant/submissive energy', label: 'Dominant/submissive energy' },
        { value: 'Still tasteful', label: 'Still tasteful' }
    ];

    return (
        <div className="space-y-6">
            {/* Form Fields */}
            <div className="space-y-4">
                <Input
                    label="Combo Name"
                    placeholder="Enter Combo Name"
                    name="comboName"
                    value={formData.comboName || ''}
                    onChange={handleChange}
                    error={error?.comboName}
                    required
                />

                <Input
                    label="Description"
                    placeholder="Enter Description "
                    name="description"
                    value={formData.description || ''}
                    onChange={handleChange}
                    error={error.description}
                />
                <MultiSelect
                    options={allMoodSpiceBlendOptions}
                    value={formData?.moodSpiceBlend}
                    onChange={(e) => handleChange(e)}
                    label="Mood Spice Blend"
                    placeholder="Choose mood spice blend..."
                    name='moodSpiceBlend'
                />
                <Select
                    label="Status"
                    value={formData?.intensity}
                    name="intensity"
                    options={[
                        { value: 'Low', label: 'Low' },
                        { value: 'Low–Med', label: 'Low–Med' },
                        { value: 'Medium', label: 'Medium' },
                        { value: 'High', label: 'High' },
                        { value: 'Very High', label: 'Very High' },

                    ]}
                    
                    onChange={(e) => handleChange(e)}
                    placeholder="Select intensity"
                    required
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
                    {buttonLoading ? "Loading..." : isEdit ? "Update SpiceMood" : "Create SpiceMood"}
                </Button>
            </div>
        </div>
    )
}

export default SpiceMoodForm