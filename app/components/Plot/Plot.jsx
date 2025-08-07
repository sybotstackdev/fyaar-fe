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
import SideModal from '../ui/SideModal'
import Toast from '../ui/Toast'
import Input from '../ui/Input'
import useDebounce from '../../hooks/useDebounce'
import { useRouter } from 'next/navigation'
import PlotForm from './PlotForm'
import { usePlotApi } from '../../hooks/apiServiceHooks/usePlotApi'

const Plot = () => {
    const router = useRouter()
    const [showModal, setShowModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [plotToDelete, setPlotToDelete] = useState(null)
    const [sortField, setSortField] = useState(null)
    const [sortDirection, setSortDirection] = useState('asc')
    const [searchTerm, setSearchTerm] = useState('')
    const [toast, setToast] = useState(null)
    const [plotId, setPlotId] = useState(null)
    const { loading, buttonLoading, error, getAllPlots, deletePlot } = usePlotApi()

    // Debounce search term to avoid excessive API calls
    const debouncedSearchTerm = useDebounce(searchTerm, 500)
    const [isSearching, setIsSearching] = useState(false)
    const [formData, setFormData] = useState(
        {
            title: '',
            description: ''
        }
    )
    const [isEdit, setIsEdit] = useState(false)
    const [plots, setPlots] = useState([])
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
        hasNext: false,
        hasPrev: false
    })

    const getPlotData = async (page = 1, search = debouncedSearchTerm) => {
        const response = await getAllPlots({ page, limit: 10, search })
        setPlots(response?.data?.results || [])
        setPagination(response?.data?.pagination || {
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 0,
            hasNext: false,
            hasPrev: false
        })
    }
    useEffect(() => {
        getPlotData(1, '')
    }, [])

    // Trigger search when debounced search term changes
    useEffect(() => {
        if (debouncedSearchTerm !== undefined) {
            setIsSearching(true)
            getPlotData(1, debouncedSearchTerm).finally(() => {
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

    const handleEdit = async (plot) => {
        setIsEdit(true)
        setShowModal(true)
        setFormData({
            title: plot.title,
            description: plot.description,
        })
        setPlotId(plot.id)
    }

    const handleDeleteClick = (plot) => {
        setPlotToDelete(plot)
        setShowDeleteModal(true)
    }

    const handleDeleteConfirm = async () => {
        try {
            const response = await deletePlot(plotToDelete.id)
            if (response?.success === false) {
                showToast(response?.message, 'error')
            } else {
                showToast('Plot deleted successfully', 'success')
                getPlotData(1, debouncedSearchTerm)
            }
        } catch (error) {
            console.error('Error deleting plot:', error)
            showToast('Failed to delete plot', 'error')
        } finally {
            setShowDeleteModal(false)
            setPlotToDelete(null)
        }
    }

    const handleDeleteCancel = () => {
        setShowDeleteModal(false)
        setPlotToDelete(null)
    }

    const handleRowClick = (plot) => {
        // Navigate to the detail page using slug or ID
        router.push(`/dashboard/plots/${plot.id}`)
    }

    const handleActionClick = (e, action) => {
        e.stopPropagation() // Prevent row click when clicking actions
        action()
    }

    const handleAddNew = () => {
        setIsEdit(false)
        setShowModal(true)
    }

    return (
        <div className="space-y-6 ">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Plots Management</h1>
                    <p className="text-gray-600 mt-1">Manage and organize your content plots</p>
                </div>
                <button
                    onClick={() => handleAddNew()}
                    type='button'
                    disabled={buttonLoading}
                    className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Plot
                    </>
                </button>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                        type="text"
                        placeholder="Search plots by title or description..."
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
                        onClick={() => setSearchTerm('')}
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
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-sm font-medium text-red-800">Error loading plots</h3>
                            <p className="text-sm text-red-700 mt-1">{error}</p>
                        </div>
                        <div className="ml-auto pl-3">
                            <button
                                onClick={() => getPlotData(1, debouncedSearchTerm)}
                                className="text-sm text-red-800 hover:text-red-900 font-medium"
                            >
                                Retry
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Loading State */}
            {loading && (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    <span className="ml-3 text-gray-600">Loading plots...</span>
                </div>
            )}

            {/* Table */}
            {!loading && (
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableHeaderRow >
                                <TableHeaderCell

                                    onSort={() => handleSort('title')}
                                    sortDirection={getSortDirection('title')}
                                    className="w-1/4 min-w-[100px]"
                                >
                                    Name
                                </TableHeaderCell>
                                <TableHeaderCell

                                    onSort={() => handleSort('description')}
                                    sortDirection={getSortDirection('description')}
                                    className="w-2/5 min-w-[100px]"
                                >
                                    Plot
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
                            {plots.map((plot) => (
                                <TableRow
                                    key={plot.id}
                                    hover
                                    className='!cursor-pointer'
                                    onClick={() => handleRowClick(plot)}
                                >
                                    <TableCell className="w-1/4 min-w-[200px]" >
                                        <div className="flex flex-col">
                                            <span className="font-medium text-gray-900 truncate">{plot.title}</span>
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
            {!loading && plots.length === 0 && (
                <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                        <Search className="w-12 h-12 mx-auto" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No plots found</h3>
                    <p className="text-gray-600">
                        {searchTerm ? 'Try adjusting your search terms.' : 'Get started by adding your first plot.'}
                    </p>
                </div>
            )}

            {/* Pagination */}
            {!loading && plots.length > 0 && (
                <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                        Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} plots
                    </div>

                    <div className="flex items-center space-x-2">
                        <button
                            onClick={() => getPlotData(pagination.page - 1, debouncedSearchTerm)}
                            disabled={!pagination.hasPrev}
                            className="px-3 cursor-pointer py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>

                        <div className="flex items-center space-x-1">
                            {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                                const pageNum = i + 1
                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => getPlotData(pageNum, debouncedSearchTerm)}
                                        className={`px-3 cursor-pointer py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${pageNum === pagination.page
                                            ? 'bg-indigo-600 text-white'
                                            : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                                            }`}
                                    >
                                        {pageNum}
                                    </button>
                                )
                            })}
                        </div>

                        <button
                            onClick={() => getPlotData(pagination.page + 1, debouncedSearchTerm)}
                            disabled={!pagination.hasNext}
                            className="px-3 cursor-pointer py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
            {showModal && (
                <SideModal setShow={() => setShowModal(false)} title={isEdit ? "Edit Plot" : "Add Plot"}>
                    <PlotForm
                        setShowModal={setShowModal}
                        formData={formData}
                        setFormData={setFormData}
                        isEdit={isEdit}
                        getPlotData={getPlotData}
                        showToast={showToast}
                        plotId={plotId}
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
            {showDeleteModal && plotToDelete && (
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
                                    <h3 className="text-lg font-medium text-gray-900">Delete Plot</h3>
                                </div>
                            </div>
                            <div className="mb-6">
                                <p className="text-sm text-gray-600">
                                    Are you sure you want to delete <span className="font-semibold text-gray-900">"{plotToDelete.title}"</span>?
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

export default Plot