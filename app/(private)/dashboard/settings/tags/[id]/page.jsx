'use client'
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useTagsApi } from '../../../../../hooks/apiServiceHooks/useTagsApi'
import { Edit, ArrowLeft, Calendar, User, Tag, FileText, CheckCircle, XCircle, MessageSquare } from 'lucide-react'
import Button from '../../../../../components/ui/Button'
import SideModal from '../../../../../components/ui/SideModal'
import TagForm from '../../../../../components/Tag/TagForm'
import Toast from '../../../../../components/ui/Toast'

const Page = () => {
    const params = useParams()
    const router = useRouter()
    const [tag, setTag] = useState(null)
    const [showEditModal, setShowEditModal] = useState(false)
    const [formData, setFormData] = useState({})
    const [toast, setToast] = useState(null)
    const { loading, buttonLoading, error, getTagById, updateTag } = useTagsApi()

    const fetchTag = async () => {
        try {
            const response = await getTagById(params.id)
            if (response?.success === false) {
                showToast(response?.message || 'Failed to load tag', 'error')
            } else {
                setTag(response?.data)
                setFormData({
                    name: response?.data?.name || '',
                    isActive: response?.data?.isActive || false
                })
            }
        } catch (error) {
            showToast('Failed to load tag details', 'error')
        }
    }

    useEffect(() => {
        if (params.id) {
            fetchTag()
        }
    }, [params.id])

    const showToast = (message, type = 'success') => {
        setToast({ message, type })
    }

    const handleEdit = () => {
        setShowEditModal(true)
    }

    const handleUpdateSuccess = (updatedTag) => {
        showToast('Tag updated successfully!', 'success')
        setShowEditModal(false)
        setTag(updatedTag)
        setFormData({
            name: updatedTag?.name || '',
            isActive: updatedTag?.isActive || false
        })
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
                    <p className="text-gray-600">Loading tag details...</p>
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
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Tag</h3>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <div className="space-x-3">
                        <Button onClick={() => fetchTag()} variant="primary">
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

    if (!tag) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center max-w-md mx-auto">
                    <div className="text-gray-400 mb-4">
                        <MessageSquare className="w-16 h-16 mx-auto" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Tag Not Found</h3>
                    <p className="text-gray-600 mb-6">The tag you're looking for doesn't exist or has been removed.</p>
                    <Button onClick={() => router.push('/dashboard/settings/tags')} variant="primary">
                        Back to Tags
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
                                <h1 className="text-2xl font-bold text-gray-900">Tag Details</h1>
                                <p className="text-gray-600">View and manage tag information</p>
                            </div>
                        </div>
                        {/* <Button onClick={handleEdit} className='flex items-center' disabled={buttonLoading}>
              <Edit className="w-4 h-4 mr-2" />
              Edit Tag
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
                                        <h2 className="text-lg font-bold text-gray-900 mb-2">{tag.name}</h2>
                                        <div className="flex items-center space-x-4">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${tag.isActive
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-gray-100 text-gray-800'
                                                }`}>
                                                {tag.isActive ? (
                                                    <CheckCircle className="w-4 h-4 mr-1" />
                                                ) : (
                                                    <XCircle className="w-4 h-4 mr-1" />
                                                )}
                                                {tag.isActive ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-6">

                                    {/* Metadata */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                                                <Calendar className="w-4 h-4 mr-2" />
                                                Created
                                            </h4>
                                            <p className="text-gray-900 text-xs">{formatDate(tag.createdAt)}</p>
                                        </div>
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                                                <Calendar className="w-4 h-4 mr-2" />
                                                Last Updated
                                            </h4>
                                            <p className="text-gray-900 text-xs">{formatDate(tag.updatedAt)}</p>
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
                                    Edit Tag
                                </Button>
                                <Button
                                    onClick={() => router.push('/dashboard/settings/tags')}
                                    variant="outline"
                                    className="w-full flex items-center justify-center"
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to List
                                </Button>
                            </div>
                        </div>

                        {/* Tag Stats */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Tag Information</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">Status</span>
                                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${tag.isActive
                                        ? 'bg-green-100 text-green-800'
                                        : 'bg-gray-100 text-gray-800'
                                        }`}>
                                        {tag.isActive ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-500">Title Length</span>
                                    <span className="text-sm text-gray-900">{tag.name?.length || 0} characters</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Edit Modal */}
            {showEditModal && (
                <SideModal setShow={() => setShowEditModal(false)} title="Edit Tag">
                    <TagForm
                        setShowModal={setShowEditModal}
                        formData={formData}
                        setFormData={setFormData}
                        isEdit={true}
                        showToast={showToast}
                        tagId={tag.id}
                        onUpdateSuccess={handleUpdateSuccess}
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