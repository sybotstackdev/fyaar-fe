'use client'
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import useLocationsApi  from '../../../../../hooks/apiServiceHooks/useLocationsApi'
import { Edit, ArrowLeft, Calendar, User, Tag, FileText, CheckCircle, XCircle, MapPin, Building, Mountain, Plane, Sparkles } from 'lucide-react'
import Button from '../../../../../components/ui/Button'
import SideModal from '../../../../../components/ui/SideModal'
import LocationsForm from '../../../../../components/Locations/LocationsForm'
import Toast from '../../../../../components/ui/Toast'

const Page = () => {
  const params = useParams()
  const router = useRouter()
  const [location, setLocation] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [formData, setFormData] = useState({})
  const [toast, setToast] = useState(null)
  
  const { loading, buttonLoading, error, getLocationById, updateLocation } = useLocationsApi()

  const fetchLocation = async () => {
    try {
      const response = await getLocationById(params.slug)
      if (response?.success === false) {
        showToast(response?.message || 'Failed to load location', 'error')
      } else {
        setLocation(response?.data)
        setFormData({
          name: response?.data?.name || '',
          category: response?.data?.category || '',
          description: response?.data?.description || '',
          country: response?.data?.country || '',
          state: response?.data?.state || '',
          isActive: response?.data?.isActive || false
        })
      }
    } catch (error) {
      showToast('Failed to load location details', 'error')
    }
  }

  useEffect(() => {
    if (params.slug) {
      fetchLocation()
    }
  }, [params.slug])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  const handleEdit = () => {
    setShowEditModal(true)
  }

  const handleUpdateSuccess = () => {
    showToast('Location updated successfully!', 'success')
    setShowEditModal(false)
    fetchLocation() // Refresh the data
  }

  const getStatusVariant = (status) => {
    return status ? 'success' : 'default'
  }

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'tier1-cities':
      case 'tier2-cities':
        return <Building className="w-5 h-5" />
      case 'vacation-travel':
        return <Mountain className="w-5 h-5" />
      case 'international':
        return <Plane className="w-5 h-5" />
      case 'speculative-fantasy':
        return <Sparkles className="w-5 h-5" />
      default:
        return <MapPin className="w-5 h-5" />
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading location details...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="text-red-500 mb-4">
            <XCircle className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Location</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-x-3">
            <Button onClick={() => fetchLocation()} variant="primary">
              Try Again
            </Button>
            <Button onClick={() => router.back()} variant="outline">
              Go Back
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (!location) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="text-gray-400 mb-4">
            <MapPin className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Location Not Found</h3>
          <p className="text-gray-600 mb-6">The location you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => router.push('/dashboard/settings/locations')} variant="primary">
            Back to Locations
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Location Details</h1>
                <p className="text-gray-600">View and manage location information</p>
              </div>
            </div>
            {/* <Button onClick={handleEdit} className='flex items-center' disabled={buttonLoading}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Location
            </Button> */}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info Card */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-2">{location.name}</h2>
                    <div className="flex items-center space-x-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(location.category)}`}>
                        {getCategoryIcon(location.category)}
                        <span className="ml-2">{getCategoryLabel(location.category)}</span>
                      </span>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        location.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {location.isActive ? (
                          <CheckCircle className="w-4 h-4 mr-1" />
                        ) : (
                          <XCircle className="w-4 h-4 mr-1" />
                        )}
                        {location.isActive ? 'Active' : 'Inactive'}
                      </span>
                      <span className="text-sm text-gray-500">ID: {location.id}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Description */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                      <FileText className="w-5 h-5 mr-2 text-gray-400" />
                      Description
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      {location.description ? (
                        <p className="text-gray-700 leading-relaxed text-xs">{location.description}</p>
                      ) : (
                        <p className="text-gray-500 italic text-xs">No description provided</p>
                      )}
                    </div>
                  </div>

                  {/* Location Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        Country
                      </h4>
                      <p className="text-gray-900 text-xs">{location.country}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        State/Province
                      </h4>
                      <p className="text-gray-900 text-xs">{location.state}</p>
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Created
                      </h4>
                      <p className="text-gray-900 text-xs">{formatDate(location.createdAt)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Last Updated
                      </h4>
                      <p className="text-gray-900 text-xs">{formatDate(location.updatedAt)}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button 
                  onClick={handleEdit} 
                  variant="primary" 
                  className="w-full flex items-center justify-center"
                  disabled={buttonLoading}
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Location
                </Button>
                <Button 
                  onClick={() => router.push('/dashboard/settings/locations')} 
                  variant="outline" 
                  className="w-full flex items-center justify-center"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to List
                </Button>
              </div>
            </div>

            {/* Location Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Location Information</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Status</span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    location.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {location.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Category</span>
                  <span className="text-sm text-gray-900">{getCategoryLabel(location.category)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Name Length</span>
                  <span className="text-sm text-gray-900">{location.name?.length || 0} characters</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Description Length</span>
                  <span className="text-sm text-gray-900">{location.description?.length || 0} characters</span>
                </div>
              </div>
            </div>

            {/* Category Info */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Category Info</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${getCategoryColor(location.category)}`}>
                    {getCategoryIcon(location.category)}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{getCategoryLabel(location.category)}</p>
                    <p className="text-sm text-gray-600">
                      {location.category === 'tier1-cities' ? 'Urban, cosmopolitan settings' :
                       location.category === 'tier2-cities' ? 'Grounded, relatable settings' :
                       location.category === 'vacation-travel' ? 'Exotic, adventure locations' :
                       location.category === 'international' ? 'Global, cross-cultural settings' :
                       'Fictional, magical worlds'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <SideModal setShow={() => setShowEditModal(false)} title="Edit Location">
          <LocationsForm
            setShowModal={setShowEditModal}
            formData={formData}
            setFormData={setFormData}
            isEdit={true}
            showToast={showToast}
            locationId={location.id}
            getLocationsData={() => handleUpdateSuccess()}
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
    </div>
  )
}

export default Page 