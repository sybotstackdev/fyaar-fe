'use client'
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useNarrativesApi } from '../../../../../hooks/apiServiceHooks/useNarrativesApi'
import { Edit, ArrowLeft, Calendar, User, Tag, FileText, CheckCircle, XCircle, MessageSquare } from 'lucide-react'
import Button from '../../../../../components/ui/Button'
import SideModal from '../../../../../components/ui/SideModal'
import NarrativeForm from '../../../../../components/Narrative/NarrativeForm'
import Toast from '../../../../../components/ui/Toast'

const Page = () => {
  const params = useParams()
  const router = useRouter()
  const [narrative, setNarrative] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [formData, setFormData] = useState({})
  const [toast, setToast] = useState(null)
  
  const { loading, buttonLoading, error, getNarrativeById, updateNarrative } = useNarrativesApi()

  const fetchNarrative = async () => {
    try {
      const response = await getNarrativeById(params.slug)
      if (response?.success === false) {
        showToast(response?.message || 'Failed to load narrative', 'error')
      } else {
        setNarrative(response?.data)
        setFormData({
          optionLabel: response?.data?.optionLabel || '',
          description: response?.data?.description || '',
          isActive: response?.data?.isActive || false
        })
      }
    } catch (error) {
      showToast('Failed to load narrative details', 'error')
    }
  }

  useEffect(() => {
    if (params.slug) {
      fetchNarrative()
    }
  }, [params.slug])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  const handleEdit = () => {
    setShowEditModal(true)
  }

  const handleUpdateSuccess = () => {
    showToast('Narrative updated successfully!', 'success')
    setShowEditModal(false)
    fetchNarrative() // Refresh the data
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading narrative details...</p>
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
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Narrative</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-x-3">
            <Button onClick={() => fetchNarrative()} variant="primary">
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

  if (!narrative) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="text-gray-400 mb-4">
            <MessageSquare className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Narrative Not Found</h3>
          <p className="text-gray-600 mb-6">The narrative you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => router.push('/dashboard/settings/narratives')} variant="primary">
            Back to Narratives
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
                <h1 className="text-2xl font-bold text-gray-900">Narrative Details</h1>
                <p className="text-gray-600">View and manage narrative information</p>
              </div>
            </div>
            {/* <Button onClick={handleEdit} className='flex items-center' disabled={buttonLoading}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Narrative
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
                    <h2 className="text-lg font-bold text-gray-900 mb-2">{narrative.optionLabel}</h2>
                    <div className="flex items-center space-x-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        narrative.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {narrative.isActive ? (
                          <CheckCircle className="w-4 h-4 mr-1" />
                        ) : (
                          <XCircle className="w-4 h-4 mr-1" />
                        )}
                        {narrative.isActive ? 'Active' : 'Inactive'}
                      </span>
                      <span className="text-sm text-gray-500">ID: {narrative.id}</span>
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
                      {narrative.description ? (
                        <p className="text-gray-700 leading-relaxed text-xs">{narrative.description}</p>
                      ) : (
                        <p className="text-gray-500 italic text-xs">No description provided</p>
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
                      <p className="text-gray-900 text-xs">{formatDate(narrative.createdAt)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Last Updated
                      </h4>
                      <p className="text-gray-900 text-xs">{formatDate(narrative.updatedAt)}</p>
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
                  Edit Narrative
                </Button>
                <Button 
                  onClick={() => router.push('/dashboard/settings/narratives')} 
                  variant="outline" 
                  className="w-full flex items-center justify-center"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to List
                </Button>
              </div>
            </div>

            {/* Narrative Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Narrative Information</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Status</span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    narrative.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {narrative.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Title Length</span>
                  <span className="text-sm text-gray-900">{narrative.optionLabel?.length || 0} characters</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Description Length</span>
                  <span className="text-sm text-gray-900">{narrative.description?.length || 0} characters</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <SideModal setShow={() => setShowEditModal(false)} title="Edit Narrative">
          <NarrativeForm
            setShowModal={setShowEditModal}
            formData={formData}
            setFormData={setFormData}
            isEdit={true}
            showToast={showToast}
            narrativeId={narrative.id}
            getNarrativeData={() => handleUpdateSuccess()}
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