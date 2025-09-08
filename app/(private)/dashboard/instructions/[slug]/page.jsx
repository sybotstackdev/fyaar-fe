'use client'
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useInstructionsApi } from '../../../../hooks/apiServiceHooks/useInstructionsApi'
import { Edit, ArrowLeft, Calendar, FileText, CheckCircle, XCircle, MessageSquare, BookOpen } from 'lucide-react'
import Button from '../../../../components/ui/Button'
import SideModal from '../../../../components/ui/SideModal'
import InstructionForm from '../../../../components/Instruction/InstructionForm'
import Toast from '../../../../components/ui/Toast'

const Page = () => {
  const params = useParams()
  const router = useRouter()
  const [instruction, setInstruction] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [formData, setFormData] = useState({})
  const [toast, setToast] = useState(null)

  const { loading, buttonLoading, error, getInstructionById, updateInstruction } = useInstructionsApi()

  const fetchInstruction = async () => {
    try {
      const response = await getInstructionById(params.slug)
      if (response?.success === false) {
        showToast(response?.message || 'Failed to load instruction', 'error')
      } else {
        setInstruction(response?.data)
        setFormData({
          name: response?.data?.name || '',
          instructions: response?.data?.instructions || ''
        })
      }
    } catch (error) {
      showToast('Failed to load instruction details', 'error')
    }
  }

  useEffect(() => {
    if (params.slug) {
      fetchInstruction()
    }
  }, [params.slug])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  const handleEdit = () => {
    setShowEditModal(true)
  }

  const handleUpdateSuccess = () => {
    showToast('Instruction updated successfully!', 'success')
    setShowEditModal(false)
    fetchInstruction() // Refresh the data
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
          <p className="text-gray-600">Loading instruction details...</p>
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
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Instruction</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-x-3">
            <Button onClick={() => fetchInstruction()} variant="primary">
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

  if (!instruction) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="text-gray-400 mb-4">
            <FileText className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Instruction Not Found</h3>
          <p className="text-gray-600 mb-6">The instruction you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => router.push('/dashboard/instructions')} variant="primary">
            Back to Instructions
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
                <h1 className="text-2xl font-bold text-gray-900">Instruction Details</h1>
                <p className="text-gray-600">View and manage instruction information</p>
              </div>
            </div>
            {/* <Button onClick={handleEdit} className='flex items-center' disabled={buttonLoading}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Instruction
            </Button> */}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info Card */}
          <div className="lg:col-span-2 grid gap-4">
            {
              instruction.instructions.map((instruction) => (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">{instruction.instructionName}</h2>
                        <div className="flex items-center space-x-4">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${instruction.isActive
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                            }`}>
                            {instruction.isActive ? (
                              <CheckCircle className="w-4 h-4 mr-1" />
                            ) : (
                              <XCircle className="w-4 h-4 mr-1" />
                            )}
                            {instruction.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {/* Instructions Content */}
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                          <BookOpen className="w-5 h-5 mr-2 text-gray-400" />
                          Instructions
                        </h3>
                        <div className="bg-gray-50 rounded-lg p-4">
                          {instruction.instructionValue ? (
                            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-xs">{instruction.instructionValue}</p>
                          ) : (
                            <p className="text-gray-500 italic text-xs">No instructions content provided</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                          <BookOpen className="w-5 h-5 mr-2 text-gray-400" />
                          Instructions Input
                        </h3>
                        <div className="bg-gray-50 rounded-lg p-4">
                          {instruction.instructionInput ? (
                            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-xs">{instruction.instructionInput}</p>
                          ) : (
                            <p className="text-gray-500 italic text-xs">No instructions content provided</p>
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
                          <p className="text-gray-900 text-xs">{formatDate(instruction.createdAt)}</p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            Last Updated
                          </h4>
                          <p className="text-gray-900 text-xs">{formatDate(instruction.updatedAt)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            }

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
                  Edit Instruction
                </Button>
                <Button
                  onClick={() => router.push('/dashboard/instructions')}
                  variant="outline"
                  className="w-full flex items-center justify-center"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to List
                </Button>
              </div>
            </div>

            {/* Instruction Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Instruction Information</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Status</span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${instruction.isActive
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                    }`}>
                    {instruction.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Name Length</span>
                  <span className="text-sm text-gray-900">{instruction.name?.length || 0} characters</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Instructions Length</span>
                  <span className="text-sm text-gray-900">{instruction.instructions?.length || 0} characters</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Word Count</span>
                  {/* <span className="text-sm text-gray-900">
                    {instruction.instructions ? instruction.instructions.split(/\s+/).filter(word => word.length > 0).length : 0} words
                  </span> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <SideModal setShow={() => setShowEditModal(false)} title="Edit Instruction" width='md:w-[800px] lg:w-[900px]'>
          <InstructionForm
            setShowModal={setShowEditModal}
            formData={formData}
            setFormData={setFormData}
            isEdit={true}
            showToast={showToast}
            instructionId={instruction.id}
            getInstructionData={() => handleUpdateSuccess()}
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
