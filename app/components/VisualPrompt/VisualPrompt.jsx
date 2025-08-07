"use client"
import React, { useState } from 'react'
import {
    Table,
    TableHeader,
    TableHeaderRow,
    TableHeaderCell,
    TableBody,
    TableRow,
    TableCell,
    ActionButton
} from '../Layout/Table'
import { Edit, Trash2, Plus, Search, Eye } from 'lucide-react'
import SideModal from '../ui/SideModal'
import Toast from '../ui/Toast'
import { useRouter } from 'next/navigation'
import VisualPromptForm from './VisualPromptForm'
import { useVisualPromptApi } from '../../hooks/apiServiceHooks/useVisualPromptApi'

const VisualPrompt = ({ plotId, visualPrompts, setVisualPrompts }) => {
    const router = useRouter()
    const [showModal, setShowModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [showInfoModal, setShowInfoModal] = useState(false)
    const [selectedVisualPrompt, setSelectedVisualPrompt] = useState(null)
    const [visualPromptToDelete, setVisualPromptToDelete] = useState(null)
    const [sortField, setSortField] = useState(null)
    const [sortDirection, setSortDirection] = useState('asc')
    const [toast, setToast] = useState(null)
    const { loading, buttonLoading, error, deleteVisualPrompt } = useVisualPromptApi()
    const [visualPromptId, setVisualPromptId] = useState(null)
    const [formData, setFormData] = useState(
        {
            title: '',
            description: '',
            plot: plotId
        }
    )
    const [isEdit, setIsEdit] = useState(false)



    const handleSort = (field) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
        } else {
            setSortField(field)
            setSortDirection('asc')
        }
    }

    const getSortDirection = (field) => {
        return sortField === field ? sortDirection : null
    }



    const showToast = (message, type = 'success') => {
        setToast({ message, type })
    }

    const handleEdit = async (visualPrompt) => {
        setIsEdit(true)
        setShowModal(true)
        setVisualPromptId(visualPrompt.id)
        setFormData({
            plot: plotId,
            name: visualPrompt.name,
            description: visualPrompt.description,
        })
    }

    const handleDeleteClick = (visualPrompt) => {
        setVisualPromptToDelete(visualPrompt)
        setShowDeleteModal(true)
    }

    const handleDeleteConfirm = async () => {
        try {
            const response = await deleteVisualPrompt(visualPromptToDelete.id)
            if (response?.success === false) {
                showToast(response?.message, 'error')
            } else {
                showToast('Visual Prompt deleted successfully', 'success')
                setVisualPrompts(visualPrompts.filter(visualPrompt => visualPrompt.id !== visualPromptToDelete.id))
            }
        } catch (error) {
            console.error('Error deleting visual prompt:', error)
            showToast('Failed to delete visual prompt', 'error')
        } finally {
            setShowDeleteModal(false)
            setVisualPromptToDelete(null)
        }
    }

    const handleDeleteCancel = () => {
        setShowDeleteModal(false)
        setVisualPromptToDelete(null)
    }

    const handleRowClick = (visualPrompt) => {
        // Navigate to the detail page using slug or ID
        // router.push(`/dashboard/chapters/${chapter.id}`)
    }

    const handleActionClick = (e, action) => {
        e.stopPropagation() // Prevent row click when clicking actions
        action()
    }

    const handleAddNew = () => {
        setIsEdit(false)
        setShowModal(true)
    }
    const handleVisualPromptData = (data) => {
        setVisualPrompts([...visualPrompts, data])
    }
    const handleVisualPromptEditData = (data) => {
        setVisualPrompts(visualPrompts.map(visualPrompt => visualPrompt.id === visualPromptId ? data : visualPrompt))
    }

    const handleInfoClick = (visualPrompt) => {
        setSelectedVisualPrompt(visualPrompt)
        setShowInfoModal(true)
    }
    return (
        <div className="space-y-6 mt-4">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h3 className="text-xl font-bold text-gray-900">Visual Prompt</h3>
                </div>
                <button
                    onClick={() => handleAddNew()}
                    type='button'
                    disabled={buttonLoading}
                    className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Visual Prompt
                    </>
                </button>
            </div>



            {/* Loading State */}
            {loading && (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    <span className="ml-3 text-gray-600">Loading visual prompts...</span>
                </div>
            )}

            {/* Table */}
            {!loading && (
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableHeaderRow >

                                <TableHeaderCell

                                    className="w-1/4 min-w-[100px]"
                                >
                                    Visual Prompt
                                </TableHeaderCell>
                                <TableHeaderCell

                                    onSort={() => handleSort('name')}
                                    sortDirection={getSortDirection('name')}
                                    className="w-1/4 min-w-[100px]"
                                >
                                    Name
                                </TableHeaderCell>
                                <TableHeaderCell

                                    onSort={() => handleSort('description')}
                                    sortDirection={getSortDirection('description')}
                                    className="w-2/5 min-w-[100px]"
                                >
                                    Description
                                </TableHeaderCell>

                                <TableHeaderCell

                                    onSort={() => handleSort('createdAt')}
                                    sortDirection={getSortDirection('createdAt')}
                                    className="w-1/6 min-w-[120px]"
                                >
                                    Created
                                </TableHeaderCell>
                                <TableHeaderCell align="center" className="w-1/6 min-w-[120px]">Actions</TableHeaderCell>
                            </TableHeaderRow>
                        </TableHeader>
                        <TableBody>
                            {visualPrompts.map((plot, index) => (
                                <TableRow
                                    key={plot.id}
                                    hover
                                    className='!cursor-pointer'
                                    onClick={() => handleRowClick(plot)}
                                >
                                    <TableCell className="w-1/4 min-w-[200px]" >
                                        <div className="flex flex-col">
                                            <span className="font-medium text-gray-900 truncate">Visual Prompt {index + 1}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="w-1/4 min-w-[200px]" >
                                        <div className="flex flex-col">
                                            <span className="font-medium text-gray-900 truncate">{plot.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="w-2/5 min-w-[100px]">
                                        <span className="text-gray-600 truncate block" title={plot.description || "No description"}>
                                            {plot.description || "No description"}
                                        </span>
                                    </TableCell>
                                    <TableCell className="w-1/6 min-w-[120px]">
                                        <span className="text-sm text-gray-600">
                                            {new Date(plot.updatedAt).toLocaleDateString()}
                                        </span>
                                    </TableCell>
                                    <TableCell align="center" className="w-1/6 min-w-[120px]">
                                        <div
                                            className="flex items-center justify-center space-x-2"
                                            onClick={(e) => e.stopPropagation()} // Prevent row click for action buttons
                                        >
                                            <ActionButton
                                                icon={<Eye className="w-4 h-4" />}
                                                onClick={(e) => handleActionClick(e, () => handleInfoClick(plot))}
                                                variant="info"
                                                title="View details"
                                                className='cursor-pointer'
                                                disabled={buttonLoading}
                                            />
                                            <ActionButton
                                                icon={<Edit className="w-4 h-4" />}
                                                onClick={(e) => handleActionClick(e, () => handleEdit(plot))}
                                                variant="primary"
                                                title="Edit plot"
                                                className='cursor-pointer'
                                                disabled={buttonLoading}
                                            />
                                            <ActionButton
                                                icon={<Trash2 className="w-4 h-4" />}
                                                onClick={(e) => handleActionClick(e, () => handleDeleteClick(plot))}
                                                variant="danger"
                                                title="Delete plot"
                                                className='cursor-pointer'
                                                disabled={buttonLoading}
                                            />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}

            {/* Empty State */}
            {!loading && visualPrompts.length === 0 && (
                <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                        <Search className="w-12 h-12 mx-auto" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No visual prompt found</h3>
                </div>
            )}

            {showModal && (
                <SideModal setShow={() => setShowModal(false)} title={isEdit ? "Edit Visual Prompt" : "Add Visual Prompt"}>
                    <VisualPromptForm
                        setShowModal={setShowModal}
                        formData={formData}
                        setFormData={setFormData}
                        isEdit={isEdit}
                        getVisualPromptData={(data) => { isEdit ? handleVisualPromptEditData(data) : handleVisualPromptData(data) }}
                        showToast={showToast}
                        visualPromptId={visualPromptId}

                    />
                </SideModal>
            )}

            {/* Info Modal */}
            {showInfoModal && selectedVisualPrompt && (
                <SideModal setShow={() => setShowInfoModal(false)} title="Visual Prompt Details">
                    <div className="space-y-6">
                        <div>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{selectedVisualPrompt.name}</p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg whitespace-pre-wrap">
                                        {selectedVisualPrompt.description || "No description available"}
                                    </p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Created</label>
                                    <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">
                                        {new Date(selectedVisualPrompt.createdAt).toLocaleDateString()} at {new Date(selectedVisualPrompt.createdAt).toLocaleTimeString()}
                                    </p>
                                </div>
                              
                            </div>
                        </div>
                    </div>
                </SideModal>
            )}

            {/* Toast Notification */}
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteModal && visualPromptToDelete && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                        <div className="p-6">
                            <div className="flex items-center mb-4">
                                <div className="flex-shrink-0">
                                    <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                    </svg>
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-lg font-medium text-gray-900">Delete Visual Prompt</h3>
                                </div>
                            </div>
                            <div className="mb-6">
                                <p className="text-sm text-gray-600">
                                    Are you sure you want to delete <span className="font-semibold text-gray-900">"{visualPromptToDelete.name}"</span>?
                                    This action cannot be undone.
                                </p>
                            </div>
                            <div className="flex items-center justify-end space-x-3">
                                <button
                                    onClick={handleDeleteCancel}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteConfirm}
                                    disabled={buttonLoading}
                                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {buttonLoading ? 'Deleting...' : 'Delete'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default VisualPrompt