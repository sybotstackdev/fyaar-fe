"use client"
import React, { useEffect, useState, useCallback } from 'react'
import { Plus, Search } from 'lucide-react'
import { useBatchService } from '@/app/hooks/apiServiceHooks/useBatchService'
import Toast from '@/app/components/ui/Toast'
import Input from '@/app/components/ui/Input'
import useDebounce from '@/app/hooks/useDebounce'
import { useRouter } from 'next/navigation'
import Pagination from '@/app/components/ui/Pagination'
import Link from 'next/link'
import ConfirmationModal from '@/app/components/ui/ConfirmationModal'
import BatchTable from './BatchTable'
import BatchCard from './BatchCard'

const Batch = () => {
    const router = useRouter()
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [batchToDelete, setBatchToDelete] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [toast, setToast] = useState(null)
    const { loading, buttonLoading, error, getAllBatches, deleteBatch } = useBatchService()

    const debouncedSearchTerm = useDebounce(searchTerm, 1000)
    const [batches, setBatches] = useState([])
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
        hasNext: false,
        hasPrev: false
    })

    const getBatchesData = useCallback(async (page = 1, search = debouncedSearchTerm) => {
        const response = await getAllBatches({ page, limit: 10, search })
        setBatches(response?.data?.results || [])
        setPagination(response?.data?.pagination || {
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 0,
            hasNext: false,
            hasPrev: false
        })
    }, [debouncedSearchTerm, getAllBatches])

    useEffect(() => {
        if (debouncedSearchTerm) {
        }
        getBatchesData(1, debouncedSearchTerm).finally(() => {
            if (debouncedSearchTerm) {
            }
        });
    }, [debouncedSearchTerm, getBatchesData]);


    const showToast = (message, type = 'success') => {
        setToast({ message, type })
    }

    const handleEdit = useCallback((batch) => {
        router.push(`/dashboard/batch/edit/${batch._id}`);
    }, [router])

    const handleDeleteClick = useCallback((batch) => {
        setBatchToDelete(batch)
        setShowDeleteModal(true)
    }, [])

    const handleDeleteConfirm = useCallback(async () => {
        if (!batchToDelete) return;
        try {
            const response = await deleteBatch(batchToDelete._id)
            if (response?.success === false) {
                showToast(response?.message, 'error')
            } else {
                showToast('Batch deleted successfully', 'success')
                getBatchesData(pagination.page, debouncedSearchTerm)
            }
        } catch (error) {
            console.error('Error deleting batch:', error)
            showToast('Failed to delete batch', 'error')
        } finally {
            setShowDeleteModal(false)
            setBatchToDelete(null)
        }
    }, [batchToDelete, deleteBatch, getBatchesData, pagination.page, debouncedSearchTerm])

    const handleDeleteCancel = useCallback(() => {
        setShowDeleteModal(false)
        setBatchToDelete(null)
    }, [])

    const handleRowClick = useCallback((batch) => {
        router.push(`/dashboard/books/batch/${batch._id}`)
    }, [router])

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Batch Management</h1>
                    <p className="text-sm sm:text-base text-gray-600 mt-1">Manage and organize your batches</p>
                </div>
                <Link
                    href={`/dashboard/books/generate`}
                    className="inline-flex items-center px-3 sm:px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 w-full sm:w-auto justify-center"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Batch
                </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                        type="text"
                        placeholder="Search batches by title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4"
                    />
                </div>
                {searchTerm && (
                    <button
                        onClick={() => setSearchTerm('')}
                        className="px-3 sm:px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 w-full sm:w-auto"
                    >
                        Clear
                    </button>
                )}
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3 flex-1 min-w-0">
                            <h3 className="text-sm font-medium text-red-800">Error loading batches</h3>
                            <p className="text-sm text-red-700 mt-1 break-words">{error}</p>
                        </div>
                        <div className="ml-auto pl-3 flex-shrink-0">
                            <button
                                onClick={() => getBatchesData(1, debouncedSearchTerm)}
                                className="text-sm text-red-800 hover:text-red-900 font-medium"
                            >
                                Retry
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {loading && (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    <span className="ml-3 text-gray-600">Loading batches...</span>
                </div>
            )}

            {!loading && (
                <>
                    <BatchTable
                        batches={batches}
                        onView={handleRowClick}
                        onDelete={handleDeleteClick}
                        buttonLoading={buttonLoading}
                    />

                    {/* Mobile Card View */}
                    <div className="lg:hidden">
                        {batches.map((batch) => (
                            <BatchCard
                                key={batch._id}
                                batch={batch}
                                onEdit={handleEdit}
                                onDelete={handleDeleteClick}
                                buttonLoading={buttonLoading}
                            />
                        ))}
                    </div>
                </>
            )}

            {!loading && batches.length === 0 && (
                <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                        <Search className="w-12 h-12 mx-auto" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No batches found</h3>
                    <p className="text-gray-600 px-4">
                        {searchTerm ? 'Try adjusting your search terms.' : 'Get started by adding your first batch.'}
                    </p>
                </div>
            )}

            {!loading && batches.length > 0 && (
                <Pagination pagination={pagination} getData={getBatchesData} debouncedSearchTerm={debouncedSearchTerm} name="batches" />
            )}

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}

            <ConfirmationModal
                isOpen={showDeleteModal}
                onClose={handleDeleteCancel}
                onConfirm={handleDeleteConfirm}
                title="Delete Batch"
                isConfirming={buttonLoading}
                confirmText="Delete"
                confirmButtonVariant="danger"
            >
                {batchToDelete && (
                    <p>
                        Are you sure you want to delete <span className="font-semibold">"{batchToDelete.name}"</span>? This action cannot be undone.
                    </p>
                )}
            </ConfirmationModal>
        </div>
    )
}

export default Batch