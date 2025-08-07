"use client"
import React, { useEffect, useState } from 'react'
import { Edit, Trash2, Plus, Search, MapPin, Building, Mountain, Plane, Sparkles, Globe, Eye } from 'lucide-react'
import useLocationsApi from '../../hooks/apiServiceHooks/useLocationsApi'
import SideModal from '../ui/SideModal'
import Toast from '../ui/Toast'
import Input from '../ui/Input'
import useDebounce from '../../hooks/useDebounce'
import LocationsForm from './LocationsForm'
import { useRouter } from 'next/navigation'

const Locations = () => {
  const router = useRouter()
  const [showModal, setShowModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [locationToDelete, setLocationToDelete] = useState(null)
  const [sortField, setSortField] = useState(null)
  const [sortDirection, setSortDirection] = useState('asc')
  const [searchTerm, setSearchTerm] = useState('')
  const [toast, setToast] = useState(null)
  const [locationId, setLocationId] = useState(null)
  const { loading, buttonLoading, error, getAllLocations, deleteLocation } = useLocationsApi()

  // Debounce search term to avoid excessive API calls
  const debouncedSearchTerm = useDebounce(searchTerm, 500)
  const [isSearching, setIsSearching] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    country: '',
    state: '',
    isActive: true
  })
  const [isEdit, setIsEdit] = useState(false)
  const [locations, setLocations] = useState([])
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    totalPages: 0,
    hasNext: false,
    hasPrev: false
  })

  const getLocationsData = async (page = 1, search = debouncedSearchTerm) => {
    const response = await getAllLocations({ page, limit: 12, search })
    setLocations(response?.data?.results || [])
    setPagination(response?.data?.pagination || {
      page: 1,
      limit: 12,
      total: 0,
      totalPages: 0,
      hasNext: false,
      hasPrev: false
    })
  }

  useEffect(() => {
    getLocationsData(1, '')
  }, [])

  // Trigger search when debounced search term changes
  useEffect(() => {
    if (debouncedSearchTerm !== undefined) {
      setIsSearching(true)
      getLocationsData(1, debouncedSearchTerm).finally(() => {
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

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'tier1-cities':
      case 'tier2-cities':
        return <Building className="w-4 h-4" />
      case 'vacation-travel':
        return <Mountain className="w-4 h-4" />
      case 'international':
        return <Plane className="w-4 h-4" />
      case 'speculative-fantasy':
        return <Sparkles className="w-4 h-4" />
      default:
        return <MapPin className="w-4 h-4" />
    }
  }

  const getCategoryColor = (category) => {
    switch (category) {
      case 'tier1-cities':
        return 'bg-blue-100 text-blue-800'
      case 'tier2-cities':
        return 'bg-green-100 text-green-800'
      case 'vacation-travel':
        return 'bg-orange-100 text-orange-800'
      case 'international':
        return 'bg-purple-100 text-purple-800'
      case 'speculative-fantasy':
        return 'bg-pink-100 text-pink-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryLabel = (category) => {
    switch (category) {
      case 'tier1-cities':
        return 'Tier-1 City'
      case 'tier2-cities':
        return 'Tier-2 City'
      case 'vacation-travel':
        return 'Vacation & Travel'
      case 'international':
        return 'International'
      case 'speculative-fantasy':
        return 'Speculative & Fantasy'
      default:
        return 'Unknown'
    }
  }

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  const handleEdit = async (location) => {
    setIsEdit(true)
    setShowModal(true)
    setFormData({
      name: location.name || '',
      category: location.category || '',
      description: location.description || '',
      country: location.country || '',
      state: location.state || '',
      isActive: location.isActive !== undefined ? location.isActive : true
    })
    setLocationId(location.id)
  }

  const handleDeleteClick = (location) => {
    setLocationToDelete(location)
    setShowDeleteModal(true)
  }

  const handleDeleteConfirm = async () => {
    try {
      const response = await deleteLocation(locationToDelete.id)
      if (response?.success === false) {
        showToast(response?.message, 'error')
      } else {
        showToast('Location deleted successfully', 'success')
        getLocationsData(1, debouncedSearchTerm)
      }
    } catch (error) {
      console.error('Error deleting location:', error)
      showToast('Failed to delete location', 'error')
    } finally {
      setShowDeleteModal(false)
      setLocationToDelete(null)
    }
  }

  const handleDeleteCancel = () => {
    setShowDeleteModal(false)
    setLocationToDelete(null)
  }

  const handleRowClick = (location) => {
    router.push(`/dashboard/settings/locations/${location.id}`)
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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Locations Management</h1>
          <p className="text-gray-600 mt-1">Manage and organize your story locations</p>
        </div>
        <button
          onClick={() => handleAddNew()}
          disabled={buttonLoading}
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <>
            <Plus className="w-4 h-4 mr-2" />
            Add Location
          </>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            type="text"
            placeholder="Search locations by name, description, country, or state..."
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
              <h3 className="text-sm font-medium text-red-800">Error loading locations</h3>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
            <div className="ml-auto pl-3">
              <button
                onClick={() => getLocationsData(1, debouncedSearchTerm)}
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
          <span className="ml-3 text-gray-600">Loading locations...</span>
        </div>
      )}

      {/* Cards Grid */}
      {!loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location) => (
            <div 
              key={location.id} 
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200 cursor-pointer"
              onClick={() => handleRowClick(location)}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{location.name}</h3>
                    <p className="text-sm text-gray-600 mb-2">{location.state}, {location.country}</p>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryColor(location.category)}`}>
                      {getCategoryIcon(location.category)}
                      <span className="ml-1">{getCategoryLabel(location.category)}</span>
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={(e) => handleActionClick(e, () => handleRowClick(location))}
                      className="p-1 text-gray-400 hover:text-blue-600 transition-colors duration-200"
                      title="View details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => handleActionClick(e, () => handleEdit(location))}
                      className="p-1 text-gray-400 hover:text-indigo-600 transition-colors duration-200"
                      title="Edit location"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => handleActionClick(e, () => handleDeleteClick(location))}
                      className="p-1 text-gray-400 hover:text-red-600 transition-colors duration-200"
                      title="Delete location"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 line-clamp-3 mb-4">{location.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>ID: {location.id}</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    location.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {location.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && locations.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <MapPin className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No locations found</h3>
          <p className="text-gray-600">
            {searchTerm ? 'Try adjusting your search terms.' : 'Get started by adding your first location.'}
          </p>
        </div>
      )}

      {/* Pagination */}
      {!loading && locations.length > 0 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} locations
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => getLocationsData(pagination.page - 1, debouncedSearchTerm)}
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
                    onClick={() => getLocationsData(pageNum, debouncedSearchTerm)}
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
              onClick={() => getLocationsData(pagination.page + 1, debouncedSearchTerm)}
              disabled={!pagination.hasNext}
              className="px-3 cursor-pointer py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <SideModal setShow={() => setShowModal(false)} title={isEdit ? "Edit Location" : "Add Location"}>
          <LocationsForm
            setShowModal={setShowModal}
            formData={formData}
            setFormData={setFormData}
            isEdit={isEdit}
            getLocationsData={getLocationsData}
            showToast={showToast}
            locationId={locationId}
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
      {showDeleteModal && locationToDelete && (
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
                  <h3 className="text-lg font-medium text-gray-900">Delete Location</h3>
                </div>
              </div>
              <div className="mb-6">
                <p className="text-sm text-gray-600">
                  Are you sure you want to delete <span className="font-semibold text-gray-900">"{locationToDelete.name}"</span>? 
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

export default Locations 