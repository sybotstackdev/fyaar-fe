'use client'
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useSpicemoodApi } from '../../../../../hooks/apiServiceHooks/useSpicemoodApi'
import { Edit, ArrowLeft, Calendar, User, Tag, FileText, CheckCircle, XCircle, Flame } from 'lucide-react'
import Button from '../../../../../components/ui/Button'
import SideModal from '../../../../../components/ui/SideModal'
import SpiceMoodsForm from '../../../../../components/SpiceMoods/SpiceMoodsForm'
import Toast from '../../../../../components/ui/Toast'

const Page = () => {
  const params = useParams()
  const router = useRouter()
  const [spicemood, setSpicemood] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [formData, setFormData] = useState({})
  const [toast, setToast] = useState(null)
  
  const { loading, buttonLoading, error, getSpicemoodById, updateSpicemood } = useSpicemoodApi()

  const fetchSpicemood = async () => {
    try {
      const response = await getSpicemoodById(params.slug)
      if (response?.success === false) {
        showToast(response?.message || 'Failed to load spice level', 'error')
      } else {
        setSpicemood(response?.data)
        setFormData({
          comboName: response?.data?.comboName || '',
          description: response?.data?.description || '',
          isActive: response?.data?.isActive || false,
          moodSpiceBlend: response?.data?.moodSpiceBlend || [],
          intensity: response?.data?.intensity || ''
        })
      }
    } catch (error) {
      showToast('Failed to load spice level details', 'error')
    }
  }

  useEffect(() => {
    if (params.slug) {
      fetchSpicemood()
    }
  }, [params.slug])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  const handleEdit = () => {
    setShowEditModal(true)
  }

  const handleUpdateSuccess = () => {
    showToast('Spice level updated successfully!', 'success')
    setShowEditModal(false)
    fetchSpicemood() // Refresh the data
  }

  const getStatusVariant = (status) => {
    return status ? 'success' : 'default'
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

  const showIntensity = (intensity) => {
    switch (intensity) {
      case "Low":
        return <span className='text-green-500 font-medium'>Low</span>
      case "Low–Med":
        return <span className='text-yellow-500 font-medium'>Low–Med</span>
      case "Medium":
        return <span className='text-blue-500 font-medium'>Medium</span>
      case "High":
        return <span className='text-orange-500 font-medium'>High</span>
      case "Very High":
        return <span className='text-red-500 font-medium'>Very High</span>
      default:
        return <span className='text-gray-500 font-medium'>Medium</span>
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading spice level details...</p>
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
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Spice Level</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-x-3">
            <Button onClick={() => fetchSpicemood()} variant="primary">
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

  if (!spicemood) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="text-gray-400 mb-4">
            <Flame className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Spice Level Not Found</h3>
          <p className="text-gray-600 mb-6">The spice level you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => router.push('/dashboard/settings/spice-levels')} variant="primary">
            Back to Spice Levels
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
                <h1 className="text-2xl font-bold text-gray-900">Spice Level Details</h1>
                <p className="text-gray-600">View and manage spice level information</p>
              </div>
            </div>
            {/* <Button onClick={handleEdit} className='flex items-center' disabled={buttonLoading}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Spice Level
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
                    <h2 className="text-lg font-bold text-gray-900 mb-2">{spicemood.comboName}</h2>
                    <div className="flex items-center space-x-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        spicemood.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {spicemood.isActive ? (
                          <CheckCircle className="w-4 h-4 mr-1" />
                        ) : (
                          <XCircle className="w-4 h-4 mr-1" />
                        )}
                        {spicemood.isActive ? 'Active' : 'Inactive'}
                      </span>
                      <span className="text-sm text-gray-500">ID: {spicemood.id}</span>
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
                      {spicemood.description ? (
                        <p className="text-gray-700 leading-relaxed text-xs">{spicemood.description}</p>
                      ) : (
                        <p className="text-gray-500 italic text-xs">No description provided</p>
                      )}
                    </div>
                  </div>

                  {/* Intensity */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                      <Flame className="w-5 h-5 mr-2 text-gray-400" />
                      Intensity Level
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      {showIntensity(spicemood.intensity)}
                    </div>
                  </div>

                  {/* Mood Spice Blend */}
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                      <Tag className="w-5 h-5 mr-2 text-gray-400" />
                      Mood Spice Blend
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      {spicemood.moodSpiceBlend && spicemood.moodSpiceBlend.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                          {spicemood.moodSpiceBlend.map((spice, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800"
                            >
                              {spice}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="text-gray-500 italic">No mood spice blend defined</p>
                      )}
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Created
                      </h4>
                      <p className="text-gray-900 text-xs">{formatDate(spicemood.createdAt)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Last Updated
                      </h4>
                      <p className="text-gray-900 text-xs">{formatDate(spicemood.updatedAt)}</p>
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
                  Edit Spice Level
                </Button>
                <Button 
                  onClick={() => router.push('/dashboard/settings/spice-levels')} 
                  variant="outline" 
                  className="w-full flex items-center justify-center"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to List
                </Button>
              </div>
            </div>

            {/* Spice Level Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Spice Level Information</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Status</span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    spicemood.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {spicemood.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Combo Name Length</span>
                  <span className="text-sm text-gray-900">{spicemood.comboName?.length || 0} characters</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Description Length</span>
                  <span className="text-sm text-gray-900">{spicemood.description?.length || 0} characters</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Mood Spice Blend Count</span>
                  <span className="text-sm text-gray-900">{spicemood.moodSpiceBlend?.length || 0} items</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Intensity</span>
                  <span className="text-sm text-gray-900">{showIntensity(spicemood.intensity)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <SideModal setShow={() => setShowEditModal(false)} title="Edit Spice Level">
          <SpiceMoodsForm
            setShowModal={setShowEditModal}
            formData={formData}
            setFormData={setFormData}
            isEdit={true}
            showToast={showToast}
            spicemoodId={spicemood.id}
            getSpicemoodsData={() => handleUpdateSuccess()}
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