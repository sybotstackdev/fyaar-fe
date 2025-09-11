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
                if (value.length < 2) {
                    return 'Instruction Name must be at least 2 characters'
                }
                return ''
            case 'instructions':
                if (!Array.isArray(value) || value.length === 0) {
                    return 'At least one instruction is required'
                }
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

    const ensureArrayInitialized = () => {
        if (!Array.isArray(formData.instructions)) {
            setFormData(prev => ({ ...prev, instructions: [{ instructionName: '', instructionValue: '', instructionInput: '' }] }))
        }
    }

    const handleInstructionItemChange = (index, field, value) => {
        setFormData(prev => {
            const next = Array.isArray(prev.instructions) ? [...prev.instructions] : []
            next[index] = { ...(next[index] || {}), [field]: value }
            return { ...prev, instructions: next }
        })
    }

    const handleAddInstructionItem = () => {
        setFormData(prev => ({
            ...prev,
            instructions: [...(Array.isArray(prev.instructions) ? prev.instructions : []), { instructionName: '', instructionValue: '', instructionInput: '' }]
        }))
    }

    const handleRemoveInstructionItem = (index) => {
        setFormData(prev => {
            const next = [...(Array.isArray(prev.instructions) ? prev.instructions : [])]
            next.splice(index, 1)
            return { ...prev, instructions: next }
        })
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
            const payload = {
                name: formData.name,
                instructions: (Array.isArray(formData.instructions) ? formData.instructions : []).map(i => ({
                    instructionName: i.instructionName?.trim() || '',
                    instructionValue: i.instructionValue?.trim() || '',
                    instructionInput: (i.instructionInput ?? '').toString()
                }))
            }

            const response = isEdit ? await updateInstruction(instructionId, payload) : await createInstruction(payload)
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
                 showToast(isEdit ? 'Instruction updated successfully!' : 'Instruction created successfully!', 'success')
                 setError({})
                 setFormData({ name: '', instructions: [{ instructionName: '', instructionValue: '', instructionInput: '' }] })
                 setShowModal(false)
                 getInstructionData(1, '') // Reset to first page after create/update
             }
        } catch (error) {
            showToast(error?.message || 'An error occurred', 'error')
        } finally {

        }
    }

    return (
        <div className="space-y-6 pb-28">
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

                <div className="space-y-3">
                    <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-700">Instructions</label>
                        {!isEdit && (
                            <Button type="button" onClick={handleAddInstructionItem}>Add Item</Button>
                        )}
                    </div>
                    <div className="space-y-3">
                        {(Array.isArray(formData.instructions) ? formData.instructions : []).map((item, index) => (
                            <div key={index} className="grid grid-cols-1 sm:grid-cols-1 gap-3 items-end">
                                <Input
                                    label="Instruction Name"
                                    placeholder="Enter instruction name"
                                    name={`instructions[${index}].instructionName`}
                                    value={item.instructionName || ''}
                                    onChange={(e) => handleInstructionItemChange(index, 'instructionName', e.target.value)}
                                    required
                                />
                                <div className="flex gap-2 items-end">
                                    <TextArea 
                                        label="Instruction Value"
                                        placeholder="Enter instruction value"
                                        name={`instructions[${index}].instructionValue`}
                                        value={item.instructionValue || ''}
                                        onChange={(e) => handleInstructionItemChange(index, 'instructionValue', e.target.value)}
                                        rows={8}
                                        className="min-h-40"
                                        required
                                    />
                                </div>
                                {!isEdit && (
                                <div className="flex gap-2 items-end">
                                    <TextArea 
                                        label="Instruction Input (optional)"
                                        placeholder="Enter instruction input"
                                        name={`instructions[${index}].instructionInput`}
                                        value={item.instructionInput || ''}
                                        onChange={(e) => handleInstructionItemChange(index, 'instructionInput', e.target.value)}
                                        rows={6}
                                        className="min-h-32"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveInstructionItem(index)}
                                        className="h-10 px-3 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100"
                                    >
                                        Remove
                                    </button>
                                </div>
                                )}
                            </div>
                        ))}
                        {(!formData.instructions || formData.instructions.length === 0) && (
                            <div className="text-sm text-gray-500">No items. Click "Add Item" to add instructions.</div>
                        )}
                        {error.instructions && (
                            <div className="text-sm text-red-600">{error.instructions}</div>
                        )}
                    </div>
                </div>
            </div>

            {/* Form Actions */}
            <div className="sticky bottom-0 left-0 right-0 flex items-center justify-end space-x-3 pt-4 pb-4 bg-white border-t border-gray-200 z-10">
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