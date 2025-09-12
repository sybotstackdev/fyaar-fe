"use client"
import React, { useEffect, useState } from 'react'
import {
    Table,
    TableHeader,
    TableHeaderRow,
    TableHeaderCell,
    TableBody,
    TableRow,
    TableCell,
    StatusBadge,
    Avatar,
    ActionButton
} from '../Layout/Table'
import { Edit, Trash2, Plus, Search, Filter } from 'lucide-react'
import { useInstructionsApi } from '../../hooks/apiServiceHooks/useInstructionsApi'
import SideModal from '../ui/SideModal'
import Toast from '../ui/Toast'
// import GenresForm from './GenresForm'
import Input from '../ui/Input'
import useDebounce from '../../hooks/useDebounce'
import { useRouter } from 'next/navigation'
import InstructionForm from './InstructionForm'
import Pagination from '../ui/Pagination'
import { useInitialFetch } from '../../hooks/useInitialFetch'

const Instruction = () => {
    const router = useRouter()
    const [showModal, setShowModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [instructionToDelete, setInstructionToDelete] = useState(null)
    const [sortField, setSortField] = useState(null)
    const [sortDirection, setSortDirection] = useState('asc')
    const [searchTerm, setSearchTerm] = useState('')
    const [toast, setToast] = useState(null)
    const [instructionId, setInstructionId] = useState(null)
    const { loading, buttonLoading, error, getAllInstructions, deleteInstruction } = useInstructionsApi()

    // Debounce search term to avoid excessive API calls
    const debouncedSearchTerm = useDebounce(searchTerm, 500)
    const [isSearching, setIsSearching] = useState(false)
    const [formData, setFormData] = useState(
        {
            name: '',
            instructions: [{ instructionName: '', instructionValue: '', instructionInput: '' }],
        }
    )
    const [isEdit, setIsEdit] = useState(false)
    const [instructions, setInstructions] = useState([])
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
        hasNext: false,
        hasPrev: false
    })

    const getInstructionData = async (page = 1, search = debouncedSearchTerm) => {

        const response = await getAllInstructions({ page, limit: 10, search })
        setInstructions(response?.data?.results || [])
        setPagination(response?.data?.pagination || {
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 0,
            hasNext: false,
            hasPrev: false
        })
    }

    useInitialFetch(getInstructionData);


    // Trigger search when debounced search term changes
    useEffect(() => {
        if (debouncedSearchTerm != undefined) {
            setIsSearching(true)
            getInstructionData(1, debouncedSearchTerm).finally(() => {
                setIsSearching(false)
            })
        }
    }, [debouncedSearchTerm])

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


    const getStatusVariant = (status) => {
        switch (status) {
            case true: return 'success'
            case false: return 'default'
            default: return 'default'
        }
    }

    const showToast = (message, type = 'success') => {
        setToast({ message, type })
    }

    const handleEdit = async (instruction) => {
        setIsEdit(true)
        setShowModal(true)
        setFormData({
            name: instruction.name,
            instructions: instruction.instructions
        })
        setInstructionId(instruction.id)
    }

    const handleDeleteClick = (instruction) => {
        setInstructionToDelete(instruction)
        setShowDeleteModal(true)
    }

    const handleDeleteConfirm = async () => {
        try {
            const response = await deleteInstruction(instructionToDelete.id)
            if (response?.success === false) {
                showToast(response?.message, 'error')
            } else {
                showToast('Instruction deleted successfully', 'success')
                getInstructionData(1, debouncedSearchTerm)
            }
        } catch (error) {
            console.error('Error deleting instruction:', error)
            showToast('Failed to delete instruction', 'error')
        } finally {
            setShowDeleteModal(false)
            setInstructionToDelete(null)
        }
    }

    const handleDeleteCancel = () => {
        setShowDeleteModal(false)
        setInstructionToDelete(null)
    }

    const handleRowClick = (instruction) => {
        // Navigate to the detail page using slug or ID
        router.push(`/dashboard/instructions/${instruction.id}`)
    }

    const handleActionClick = (e, action) => {
        e.stopPropagation() // Prevent row click when clicking actions
        action()
    }

    const handleAddNew = () => {
        setIsEdit(false)
        setFormData({ name: '', instructions: [{ instructionName: '', instructionValue: '', instructionInput: '' }] })
        setShowModal(true)
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Instructions Management</h1>
                    <p className="text-gray-600 mt-1">Manage and organize your content instructions</p>
                </div>
                <button
                    onClick={() => handleAddNew()}
                    type="button"
                    disabled={buttonLoading}
                    className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Instruction
                </button>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                        type="text"
                        placeholder="Search instructions by title or description..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4"
                    />
                    {isSearching && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
                        </div>
                    )}
                </div>
                {searchTerm && (
                    <button
                        onClick={() => setSearchTerm("")}
                        className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                    >
                        Clear
                    </button>
                )}
            </div>

            {/* Error State */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center">
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-red-800">Error loading instructions</h3>
                            <p className="text-sm text-red-700 mt-1">{error}</p>
                        </div>
                        <div className="ml-auto pl-3">
                            <button
                                onClick={() => getInstructionData(1, debouncedSearchTerm)}
                                className="text-sm text-red-800 hover:text-red-900 font-medium"
                            >
                                Retry
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Loading */}
            {loading && (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    <span className="ml-3 text-gray-600">Loading instructions...</span>
                </div>
            )}

            {/* Table for PC */}
            {!loading && instructions.length > 0 && (
                <>
                    {/* PC Table View */}
                    <div className="hidden sm:block overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableHeaderRow>
                                    <TableHeaderCell
                                        onSort={() => handleSort("instrutions")}
                                        sortDirection={getSortDirection("instrutions")}
                                        className="w-2/5 min-w-[100px]"
                                    >
                                        Instruction
                                    </TableHeaderCell>
                                    <TableHeaderCell
                                        onSort={() => handleSort("isActive")}
                                        sortDirection={getSortDirection("isActive")}
                                        className="w-1/6"
                                    >
                                        Status
                                    </TableHeaderCell>
                                    <TableHeaderCell
                                        onSort={() => handleSort("createdAt")}
                                        sortDirection={getSortDirection("createdAt")}
                                        className="w-1/6 min-w-[120px]"
                                    >
                                        Created
                                    </TableHeaderCell>
                                    <TableHeaderCell align="center" className="w-1/6 min-w-[120px]">
                                        Actions
                                    </TableHeaderCell>
                                </TableHeaderRow>
                            </TableHeader>
                            <TableBody>
                                {instructions.map((instruction) => {
                                    const items = Array.isArray(instruction?.instructions)
                                        ? instruction.instructions
                                        : [];
                                    const preview = items.length
                                        ? items.map((i) => i?.instructionName).filter(Boolean).join(", ")
                                        : "No instructions";
                                    return (
                                        <TableRow
                                            key={instruction?.id || instruction?._id}
                                            hover
                                            className="!cursor-pointer"
                                            onClick={() => handleRowClick(instruction)}
                                        >
                                            <TableCell>
                                                <span className="text-gray-600 truncate block" title={preview}>
                                                    {preview}
                                                </span>
                                            </TableCell>
                                            <TableCell>
                                                <StatusBadge
                                                    status={instruction?.isActive}
                                                    variant={getStatusVariant(instruction?.isActive)}
                                                />
                                            </TableCell>
                                            <TableCell>
                                                <span className="text-sm text-gray-600">
                                                    {instruction?.updatedAt
                                                        ? new Date(instruction.updatedAt).toLocaleDateString()
                                                        : "-"}
                                                </span>
                                            </TableCell>
                                            <TableCell align="center">
                                                <div
                                                    className="flex space-x-2"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <ActionButton
                                                        icon={<Edit className="w-4 h-4" />}
                                                        onClick={(e) =>
                                                            handleActionClick(e, () => handleEdit(instruction))
                                                        }
                                                        variant="primary"
                                                        title="Edit instruction"
                                                        disabled={buttonLoading}
                                                    />
                                                    <ActionButton
                                                        icon={<Trash2 className="w-4 h-4" />}
                                                        onClick={(e) =>
                                                            handleActionClick(e, () => handleDeleteClick(instruction))
                                                        }
                                                        variant="danger"
                                                        title="Delete instruction"
                                                        disabled={buttonLoading}
                                                    />
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Mobile Card View */}
                    <div className="grid gap-4 sm:hidden">
                        {instructions.map((instruction) => {
                            const items = Array.isArray(instruction?.instructions)
                                ? instruction.instructions
                                : [];
                            const preview = items.length
                                ? items.map((i) => i?.instructionName).filter(Boolean).join(", ")
                                : "No instructions";
                            return (
                                <div
                                    key={instruction?.id || instruction?._id}
                                    className="bg-white p-4 rounded-lg shadow hover:shadow-md transition cursor-pointer"
                                    onClick={() => handleRowClick(instruction)}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-medium text-gray-900 line-clamp-2">
                                            {preview}
                                        </h3>
                                        <StatusBadge
                                            status={instruction?.isActive}
                                            variant={getStatusVariant(instruction?.isActive)}
                                        />
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        {instruction?.updatedAt
                                            ? new Date(instruction.updatedAt).toLocaleDateString()
                                            : "-"}
                                    </p>
                                    <div
                                        className="flex gap-2 mt-3"
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        <ActionButton
                                            icon={<Edit className="w-4 h-4" />}
                                            onClick={(e) =>
                                                handleActionClick(e, () => handleEdit(instruction))
                                            }
                                            variant="primary"
                                            title="Edit instruction"
                                            disabled={buttonLoading}
                                        />
                                        <ActionButton
                                            icon={<Trash2 className="w-4 h-4" />}
                                            onClick={(e) =>
                                                handleActionClick(e, () => handleDeleteClick(instruction))
                                            }
                                            variant="danger"
                                            title="Delete instruction"
                                            disabled={buttonLoading}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </>
            )}

            {/* Empty State */}
            {!loading && instructions.length === 0 && (
                <div className="text-center py-12">
                    <Search className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No instructions found</h3>
                    <p className="text-gray-600">
                        {searchTerm
                            ? "Try adjusting your search terms."
                            : "Get started by adding your first instruction."}
                    </p>
                </div>
            )}

            {/* Pagination */}
            {!loading && instructions.length > 0 && (
                <Pagination
                    pagination={pagination}
                    getData={getInstructionData}
                    debouncedSearchTerm={debouncedSearchTerm}
                    name="instructions"
                />
            )}

            {showModal && (
                <SideModal setShow={() => setShowModal(false)} title={isEdit ? "Edit Instruction" : "Add Instruction"} width='md:w-[800px] lg:w-[900px]'>
                    <InstructionForm
                        setShowModal={setShowModal}
                        formData={formData}
                        setFormData={setFormData}
                        isEdit={isEdit}
                        getInstructionData={getInstructionData}
                        showToast={showToast}
                        instructionId={instructionId}
                    />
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
            {showDeleteModal && instructionToDelete && (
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
                                    <h3 className="text-lg font-medium text-gray-900">Delete Instruction</h3>
                                </div>
                            </div>
                            <div className="mb-6">
                                <p className="text-sm text-gray-600">
                                    Are you sure you want to delete <span className="font-semibold text-gray-900">"{instructionToDelete.name}"</span>?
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

export default Instruction