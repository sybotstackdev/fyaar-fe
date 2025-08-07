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
import { useSpicemoodApi } from '../../hooks/apiServiceHooks/useSpicemoodApi'
import SideModal from '../ui/SideModal'
import Toast from '../ui/Toast'
import Input from '../ui/Input'
import useDebounce from '../../hooks/useDebounce'
import SpiceMoodsForm from './SpiceMoodsForm'
import { useRouter } from 'next/navigation'

const SpiceMood = () => {
  const router = useRouter()
  const [showModal, setShowModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [spicemoodToDelete, setSpicemoodToDelete] = useState(null)
  const [sortField, setSortField] = useState(null)
  const [sortDirection, setSortDirection] = useState('asc')
  const [searchTerm, setSearchTerm] = useState('')
  const [toast, setToast] = useState(null)
  const [spicemoodId, setSpicemoodId] = useState(null)
  const { loading, buttonLoading, error, getAllSpicemoods, deleteSpicemood } = useSpicemoodApi()

  // Debounce search term to avoid excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 500)
  const [isSearching, setIsSearching] = useState(false)
  const [formData, setFormData] = useState(
    {
      comboName: '',
      description: '',
      isActive: false,
      moodSpiceBlend: [],
      intensity: ""
    }
  )
  const [isEdit, setIsEdit] = useState(false)
  const [spicemoods, setSpicemoods] = useState([])
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  })

  const getSpicemoodsData = async (page = 1, search = debouncedSearchTerm) => {
    const response = await getAllSpicemoods({ page, limit: 10, search })
    setSpicemoods(response?.data?.results || [])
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
    getSpicemoodsData(1, '')
  }, [])

  // Trigger search when debounced search term changes
  useEffect(() => {
    if (debouncedSearchTerm !== undefined) {
      setIsSearching(true)
      getSpicemoodsData(1, debouncedSearchTerm).finally(() => {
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

  const handleEdit = async (spicemood) => {
    setIsEdit(true)
    setShowModal(true)
    setFormData({
      isActive: spicemood.isActive,
      comboName: spicemood.comboName,
      description: spicemood.description,
      moodSpiceBlend: spicemood.moodSpiceBlend,
      intensity: spicemood.intensity
    })
    setSpicemoodId(spicemood.id)
  }

  const handleDeleteClick = (spicemood) => {
    setSpicemoodToDelete(spicemood)
    setShowDeleteModal(true)
  }

  const handleDeleteConfirm = async () => {
    try {
      const response = await deleteSpicemood(spicemoodToDelete.id)
      if (response?.success === false) {
        showToast(response?.message, 'error')
      } else {
        showToast('Narrative deleted successfully', 'success')
        getSpicemoodsData(1, debouncedSearchTerm)
      }
    } catch (error) {
      console.error('Error deleting narrative:', error)
      showToast('Failed to delete narrative', 'error')
    } finally {
      setShowDeleteModal(false)
      setSpicemoodToDelete(null)
    }
  }

  const handleDeleteCancel = () => {
    setShowDeleteModal(false)
    setSpicemoodToDelete(null)
  }

  const handleRowClick = (spicemood) => {
    router.push(`/dashboard/settings/spice-levels/${spicemood.id}`)
  }

  const handleActionClick = (e, action) => {
    e.stopPropagation() // Prevent row click when clicking actions
    action()
  }

  const handleAddNew = () => {
    setFormData({
      comboName: '',
      description: '',
      isActive: false,
      moodSpiceBlend: [],
      intensity: ""
    })
    setIsEdit(false)
    setShowModal(true)
  }
  const showIntesity = (intensity) => {
    switch (intensity) {
      case "Low":
        return <span className='text-green-500'>Low</span>
      case "Low–Med":
        return <span className='text-yellow-500'> Low Med</span>
      case "Medium":
        return <span className='text-blue-500'> Medium</span>
      case "High":
        return <span className='text-orange-500'> High</span>
      case "Very High":
        return <span className='text-red-500'> Very High</span>
      default:
        return <span className='text-gray-500'> Medium</span>
    }
  }
  return (
    <div className="space-y-6 ">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Spicemoods Management</h1>
          <p className="text-gray-600 mt-1">Manage and organize your content spicemoods</p>
        </div>
        <button
          onClick={() => handleAddNew()}
          disabled={buttonLoading}
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <>
            <Plus className="w-4 h-4 mr-2" />
            Add SpiceMood
          </>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Search spicemoods by title or description..."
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
              <h3 className="text-sm font-medium text-red-800">Error loading spicemoods</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
            <div className="ml-auto pl-3">
              <button
                onClick={() => getSpicemoodsData(1, debouncedSearchTerm)}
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
          <span className="ml-3 text-gray-600">Loading spicemoods...</span>
        </div>
      )}

      {/* Table */}
      {!loading && (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableHeaderRow >
                <TableHeaderCell
                  sortable
                  onSort={() => handleSort('comboName')}
                  sortDirection={getSortDirection('comboName')}
                  className="w-1/4 min-w-[200px]"
                >
                  Combo Name
                </TableHeaderCell>
                <TableHeaderCell
                  sortable
                  onSort={() => handleSort('description')}
                  sortDirection={getSortDirection('description')}
                  className="w-2/5 min-w-[300px]"
                >
                  Description
                </TableHeaderCell>
                <TableHeaderCell
                  sortable
                  onSort={() => handleSort('intensity')}
                  sortDirection={getSortDirection('intensity')}
                  className="w-2/8 min-w-[100px]"
                >
                  Intensity
                </TableHeaderCell>
                <TableHeaderCell
                  sortable
                  onSort={() => handleSort('moodSpiceBlend')}
                  sortDirection={getSortDirection('moodSpiceBlend')}
                  className="w-2/5 min-w-[300px]"
                >
                  Mood Spice Blend
                </TableHeaderCell>
                <TableHeaderCell
                  sortable
                  onSort={() => handleSort('status')}
                  sortDirection={getSortDirection('status')}
                  className="w-1/6 min-w-[100px]"
                >
                  Status
                </TableHeaderCell>
                <TableHeaderCell
                  sortable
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
              {spicemoods.map((spicemood) => (
                <TableRow 
                  key={spicemood.id} 
                  hover 
                  className='cursor-pointer' 
                  onClick={() => handleRowClick(spicemood)}
                >
                  <TableCell className="w-1/4 min-w-[200px]" >
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900 truncate">{spicemood.comboName}</span>
                    </div>
                  </TableCell>
                  <TableCell className="w-2/5 min-w-[300px]">
                    <span className="text-gray-600 truncate block" title={spicemood.description || "No description"}>
                      {spicemood.description || "No description"}
                    </span>
                  </TableCell>
                  <TableCell className="w-2/8 min-w-[100px]">
                    <span className="text-gray-600 truncate block" title={spicemood.intensity}>
                      {showIntesity(spicemood.intensity)}

                    </span>
                  </TableCell>
                  <TableCell className="w-2/5 min-w-[300px]">
                    <span className="text-gray-600 truncate block" title={spicemood.moodSpiceBlend}>
                      {spicemood.moodSpiceBlend.map((spice) => spice).join(', ')}
                    </span>
                  </TableCell>
                  <TableCell className="w-1/6 min-w-[100px]">
                    <StatusBadge
                      status={spicemood.isActive}
                      variant={getStatusVariant(spicemood.isActive)}
                    />
                  </TableCell>
                  <TableCell className="w-1/6 min-w-[120px]">
                    <span className="text-sm text-gray-600">
                      {new Date(spicemood.updatedAt).toLocaleDateString()}
                    </span>
                  </TableCell>
                  <TableCell align="center" className="w-1/6 min-w-[120px]">
                    <div 
                      className="flex items-center justify-center space-x-2"
                      onClick={(e) => e.stopPropagation()} // Prevent row click for action buttons
                    >
                      <ActionButton
                        icon={<Edit className="w-4 h-4" />}
                        onClick={(e) => handleActionClick(e, () => handleEdit(spicemood))}
                        variant="primary"
                        title="Edit spicemood"
                        className='cursor-pointer'
                        disabled={buttonLoading}
                      />
                      <ActionButton
                        icon={<Trash2 className="w-4 h-4" />}
                        onClick={(e) => handleActionClick(e, () => handleDeleteClick(spicemood))}
                        variant="danger"
                        title="Delete spicemood"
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
      {!loading && spicemoods.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No spicemoods found</h3>
          <p className="text-gray-600">
            {searchTerm ? 'Try adjusting your search terms.' : 'Get started by adding your first spicemood.'}
          </p>
        </div>
      )}

      {/* Pagination */}
      {!loading && spicemoods.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} spicemoods
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => getSpicemoodsData(pagination.page - 1, debouncedSearchTerm)}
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
                    onClick={() => getSpicemoodsData(pageNum, debouncedSearchTerm)}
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
              onClick={() => getSpicemoodsData(pagination.page + 1, debouncedSearchTerm)}
              disabled={!pagination.hasNext}
              className="px-3 cursor-pointer py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}
      {showModal && (
        <SideModal setShow={() => setShowModal(false)} title={isEdit ? "Edit SpiceMood" : "Add SpiceMood"}>
          <SpiceMoodsForm
            setShowModal={setShowModal}
            formData={formData}
            setFormData={setFormData}
            isEdit={isEdit}
            getSpicemoodsData={getSpicemoodsData}
            showToast={showToast}
            spicemoodId={spicemoodId}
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
      {showDeleteModal && spicemoodToDelete && (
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
                  <h3 className="text-lg font-medium text-gray-900">Delete SpiceMood</h3>
                </div>
              </div>
              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Are you sure you want to delete <span className="font-semibold text-gray-900">"{spicemoodToDelete?.comboName}"</span>?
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

export default SpiceMood