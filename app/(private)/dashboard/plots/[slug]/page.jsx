'use client'
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { usePlotApi } from '../../../../hooks/apiServiceHooks/usePlotApi'
import { Edit, ArrowLeft, Calendar, FileText, CheckCircle, XCircle, BookOpen, List } from 'lucide-react'
import Button from '../../../../components/ui/Button'
import SideModal from '../../../../components/ui/SideModal'
import PlotForm from '../../../../components/Plot/PlotForm'
import Toast from '../../../../components/ui/Toast'
import Chapter from '../../../../components/Chapter/Chapter'
import VisualPrompt from '../../../../components/VisualPrompt/VisualPrompt'

const Page = () => {
    const params = useParams()
    const router = useRouter()
    const [plot, setPlot] = useState(null)
    const [showEditModal, setShowEditModal] = useState(false)
    const [formData, setFormData] = useState({})
    const [toast, setToast] = useState(null)
    const [chapters, setChapters] = useState([])
    const [visualPrompts, setVisualPrompts] = useState([])
    const [activeTab, setActiveTab] = useState('chapters')
    const { loading, buttonLoading, error, getPlotById } = usePlotApi()

    const fetchPlot = async () => {
        try {
            const response = await getPlotById(params.slug)
            if (response?.success === false) {
                showToast(response?.message || 'Failed to load plot', 'error')
            } else {
                setPlot(response?.data)
                debugger
                setChapters(response?.data?.chapters)
                setVisualPrompts(response?.data?.visualPrompts)
                setFormData({
                    title: response?.data?.title || '',
                    description: response?.data?.description || '',
                    genre: response?.data?.genre?.id || ''
                })
            }
        } catch (error) {
            showToast('Failed to load plot details', 'error')
        }
    }

    useEffect(() => {
        if (params.slug) {
            fetchPlot()
        }
    }, [params.slug])

    const showToast = (message, type = 'success') => {
        setToast({ message, type })
    }

    const handleEdit = () => {
        setShowEditModal(true)
    }

    const handleUpdateSuccess = () => {
        showToast('Plot updated successfully!', 'success')
        setShowEditModal(false)
        fetchPlot() // Refresh the data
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
                    <p className="text-gray-600">Loading plot details...</p>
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
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Plot</h3>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <div className="space-x-3">
                        <Button onClick={() => fetchPlot()} variant="primary">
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

    if (!plot) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center max-w-md mx-auto">
                    <div className="text-gray-400 mb-4">
                        <BookOpen className="w-16 h-16 mx-auto" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Plot Not Found</h3>
                    <p className="text-gray-600 mb-6">The plot you're looking for doesn't exist or has been removed.</p>
                    <Button onClick={() => router.push('/dashboard/plots')} variant="primary">
                        Back to Plots
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Main Content */}
            <div className="max-w-7xl mx-auto ">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Info Card */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                            <div className="p-6">
                                <div className="flex items-start justify-between">
                                    <div>

                                        <div className="flex items-center space-x-4">
                                            <h2 className="text-lg font-bold text-gray-900 ">{plot.title}</h2>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3 mt-2">
                                    {/* Plot Description */}
                                    <div>
                                        <h3 className="text-sm  font-semibold text-gray-900 mb-3 flex items-center">
                                            <FileText className="w-5 h-5 mr-2 text-gray-400" />
                                            Description
                                        </h3>
                                        <div className="bg-gray-50 rounded-lg p-4">
                                            {plot.description ? (
                                                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-xs">{plot.description}</p>
                                            ) : (
                                                <p className="text-gray-500 italic">No description provided</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Genre */}
                                    {plot.genre && (
                                        <div>
                                            <h3 className="text-sm  font-semibold text-gray-900 mb-3 flex items-center">
                                                <List className="w-5 h-5 mr-2 text-gray-400" />
                                                Genre
                                            </h3>
                                            <div className="bg-gray-50 rounded-lg p-4">
                                                <p className="text-gray-700 text-xs">{plot.genre?.title}</p>
                                            </div>

                                            <h3 className="text-sm mt-4 font-semibold text-gray-900 mb-3 flex items-center">
                                                <FileText className="w-5 h-5 mr-2 text-gray-400" />
                                                Description
                                            </h3>
                                            <div className="bg-gray-50 rounded-lg p-4">
                                                {plot.genre?.description ? (
                                                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-xs">{plot.genre?.description}</p>
                                                ) : (
                                                    <p className="text-gray-500 italic">No description provided</p>
                                                )}
                                            </div>
                                        </div>
                                    )}


                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Quick Actions */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Quick Actions</h3>
                            <div className="space-y-3">
                                <Button
                                    onClick={handleEdit}
                                    variant="primary"
                                    className="w-full flex items-center justify-center"
                                    disabled={buttonLoading}
                                >
                                    <Edit className="w-4 h-4 mr-2" />
                                    Edit Plot
                                </Button>
                                <Button
                                    onClick={() => router.push('/dashboard/plots')}
                                    variant="outline"
                                    className="w-full flex items-center justify-center"
                                >
                                    <ArrowLeft className="w-4 h-4 mr-2" />
                                    Back to List
                                </Button>
                            </div>
                        </div>

                        {/* Plot Stats */}
                        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-900 ">Plot Information</h3>
                            <div className="">

                                <div className="">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-medium  text-gray-500 flex items-center"> <CheckCircle className="w-3 h-3 mr-2" />Status</span>
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${plot.isActive
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-gray-100 text-gray-800'
                                            }`}>
                                            {plot.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center mt-2">
                                        <h4 className="text-xs font-medium text-gray-500 mb-2 flex items-center">
                                            <BookOpen className="w-3 h-3 mr-2" />
                                            Chapter Count
                                        </h4>
                                        <p className="text-gray-900 text-xs">{chapters.length || 0}</p>
                                    </div>
                                    <div className="flex justify-between items-center mt-2">
                                        <h4 className="text-xs font-medium text-gray-500 mb-2 flex items-center">
                                            <Calendar className="w-3 h-3 mr-2" />
                                            Created
                                        </h4>
                                        <p className="text-gray-900 text-xs">{formatDate(plot.createdAt)}</p>
                                    </div>
                                    <div className="flex justify-between items-center mt-2">
                                        <h4 className="text-xs font-medium text-gray-500 mb-2 flex items-center">
                                            <Calendar className="w-3 h-3 mr-2" />
                                            Last Updated
                                        </h4>
                                        <p className="text-gray-900 text-xs">{formatDate(plot.updatedAt)}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className="text-sm font-medium text-center text-gray-500 border-b border-gray-200 ">
                <ul className="flex flex-wrap -mb-px">
                    <li className="me-2">
                        <p className={`inline-block cursor-pointer p-4  rounded-t-lg hover:text-gray-600 hover:border-gray-300 ${activeTab === 'chapters' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'border-b-2 border-transparent'}`} onClick={() => setActiveTab('chapters')}>Chapters</p>
                    </li>
                    <li className="me-2">
                        <p className={`inline-block cursor-pointer p-4   rounded-t-lg active ${activeTab === 'visualPrompt' ? 'text-indigo-600 border-b-2 border-indigo-600 ' : 'border-b-2 border-transparent'}`} onClick={() => setActiveTab('visualPrompt')}>Visual Prompt</p>
                    </li>

                </ul>
            </div>
            {activeTab === "chapters" && (
                <div>
                    {plot.id && (
                        <Chapter plotId={plot.id} chapters={chapters} setChapters={setChapters} />
                    )}

                </div>)}
            {activeTab === "visualPrompt" && (
                <div>
                    {plot.id && (
                        <VisualPrompt plotId={plot.id} visualPrompts={visualPrompts} setVisualPrompts={setVisualPrompts} />
                    )}

                </div>)}



            {/* Edit Modal */}
            {showEditModal && (
                <SideModal setShow={() => setShowEditModal(false)} title="Edit Plot">
                    <PlotForm
                        setShowModal={setShowEditModal}
                        formData={formData}
                        setFormData={setFormData}
                        isEdit={true}
                        showToast={showToast}
                        plotId={plot.id}
                        getPlotData={() => handleUpdateSuccess()}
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
