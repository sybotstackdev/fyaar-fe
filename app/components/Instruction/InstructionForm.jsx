'use client'
import { useInstructionsApi } from '../../hooks/apiServiceHooks/useInstructionsApi'
import React, { useState } from 'react'
import Input from '../ui/Input'
import Button from '../ui/Button'
import Select from '../ui/Select'
import TextArea from '../ui/TextArea'


const InstructionForm = ({ setShowModal, formData, setFormData, isEdit = false, showToast, getInstructionData,instructionId }) => {

    const { createInstruction, buttonLoading, updateInstruction } = useInstructionsApi()
    const [error, setError] = useState({})
    const validateField = (name, value) => {
        switch (name) {
            case 'name':
                if (!value || value.trim() === '') {
                    return 'Instruction Name is required'
                }
                if (value.length < 3) {
                    return 'Instruction Name must be at least 3 characters'
                }
                if (value.length > 50) {
                    return 'Instruction Name must be less than 50 characters'
                }
                return ''
            case 'instruction':
                if (value === null || value === undefined) {
                    return 'Instruction is required'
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
        errors.instructions = validateField('instructions', formData.instructions)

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
            const response = isEdit ? await updateInstruction(instructionId, formData) : await createInstruction(formData)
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
                 getInstructionData(1, '') // Reset to first page after create/update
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
                    label="Instruction Name"
                    placeholder="Enter instruction name"
                    name="name"
                    value={formData.name || ''}
                    onChange={handleChange}
                    error={error?.name}
                    required
                />

                <TextArea 
                label="Instruction "
                placeholder="Enter Instructions"
                name="instructions"
                value={formData.instructions || ''}
                onChange={handleChange}
                error={error.instructions}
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
                    {buttonLoading ? "Loading..." : isEdit ? "Update Instruction" : "Create Instruction"}
                </Button>
            </div>
        </div>
    )
}

export default InstructionForm