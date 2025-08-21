'use client'
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useBooksApi } from '@/app/hooks/apiServiceHooks/useBooksApi'
import { Edit, ArrowLeft, Calendar, BookOpen, Tag, FileText, CheckCircle, XCircle, MessageSquare, PenTool, Users, MapPin, Heart, Star, Image as ImageIcon, Import } from 'lucide-react'
import Button from '@/app/components/ui/Button'
import Toast from '@/app/components/ui/Toast'
import BookForm from '@/app/components/Books/BookForm'
import SideModal from '@/app/components/ui/SideModal'
const Page = () => {
  const params = useParams()
  const router = useRouter()
  const [book, setBook] = useState(null)
  const [showEditModal, setShowEditModal] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: ''
  })
  const [toast, setToast] = useState(null)
  
  const { loading, buttonLoading, error, getSingleBook } = useBooksApi()

  const fetchBook = async () => {
    try {
      const response = await getSingleBook(params.slug)
      if (response?.success === false) {
        showToast(response?.message || 'Failed to load book', 'error')
      } else {
        setBook(response?.data)
        setFormData({
          title: response?.data?.title || '',
          description: response?.data?.description || '',
          status: response?.data?.status || ''
        })
      }
    } catch (error) {
      showToast('Failed to load book details', 'error')
    }
  }

  useEffect(() => {
    if (params.slug) {
      fetchBook()
    }
  }, [params.slug])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
  }

  const handleEdit = () => {
    setShowEditModal(true)
  }

  const handleUpdateSuccess = () => {
    showToast('Book updated successfully!', 'success')
    setShowEditModal(false)
    fetchBook() // Refresh the data
  }

  const getStatusVariant = (status) => {
    switch (status) {
      case 'published': return 'success'
      case 'draft': return 'warning'
      case 'archived': return 'default'
      default: return 'default'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800'
      case 'draft': return 'bg-yellow-100 text-yellow-800'
      case 'archived': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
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
          <p className="text-gray-600">Loading book details...</p>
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
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Book</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-x-3">
            <Button onClick={() => fetchBook()} variant="primary">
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

  if (!book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center max-w-md mx-auto">
          <div className="text-gray-400 mb-4">
            <BookOpen className="w-16 h-16 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Book Not Found</h3>
          <p className="text-gray-600 mb-6">The book you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => router.push('/dashboard/books/view')} variant="primary">
            Back to Books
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
                <h1 className="text-2xl font-bold text-gray-900">Book Details</h1>
                <p className="text-gray-600">View and manage book information</p>
              </div>
            </div>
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
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{book.title}</h2>
                    <div className="flex items-center space-x-4 mb-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(book.status)}`}>
                        {book.status === 'published' && <CheckCircle className="w-4 h-4 mr-1" />}
                        {book.status === 'draft' && <PenTool className="w-4 h-4 mr-1" />}
                        {book.status === 'archived' && <XCircle className="w-4 h-4 mr-1" />}
                        {book.status?.charAt(0).toUpperCase() + book.status?.slice(1)}
                      </span>
                    </div>
                  </div>
                  {book.bookCover && (
                    <div className="ml-6">
                      <img 
                        src={book.bookCover} 
                        alt={book.title}
                        className="w-24 h-32 object-cover rounded-lg shadow-sm"
                        onError={(e) => {
                          e.target.style.display = 'none'
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  {/* Description */}
                  {book.description && (
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                        <FileText className="w-5 h-5 mr-2 text-gray-400" />
                        Description
                      </h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-gray-700 leading-relaxed">{book.description}</p>
                      </div>
                    </div>
                  )}

                  {/* Authors */}
                  {book.authors && book.authors.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                        <Users className="w-5 h-5 mr-2 text-gray-400" />
                        Authors
                      </h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex flex-wrap gap-2">
                          {book.authors.map((author, index) => (
                            <span key={author._id || index} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                              {author.authorName}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Genres */}
                  {book.genres && book.genres.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                        <Tag className="w-5 h-5 mr-2 text-gray-400" />
                        Genres
                      </h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex flex-wrap gap-2">
                          {book.genres.map((genre, index) => (
                            <span key={genre._id || index} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-800">
                              {genre.title}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  {book.tags && book.tags.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                        <Tag className="w-5 h-5 mr-2 text-gray-400" />
                        Tags
                      </h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex flex-wrap gap-2">
                          {book.tags.map((tag, index) => (
                            <span key={tag._id || index} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                              {tag.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Plots */}
                  {book.plots && book.plots.length > 0 && (
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3 flex items-center">
                        <BookOpen className="w-5 h-5 mr-2 text-gray-400" />
                        Plots
                      </h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="space-y-3">
                          {book.plots.map((plot, index) => (
                            <div key={plot._id || index} className="flex items-center justify-between p-3 bg-white rounded-lg">
                              <span className="text-gray-700">{plot.title}</span>
                              <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <span>{plot.chapterCount || 0} chapters</span>
                                <span>{plot.visualPromptCount || 0} prompts</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Metadata */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Created
                      </h4>
                      <p className="text-gray-900">{formatDate(book.createdAt)}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-sm font-medium text-gray-500 mb-2 flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Last Updated
                      </h4>
                      <p className="text-gray-900">{formatDate(book.updatedAt)}</p>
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
                  Edit Book
                </Button>
                <Button 
                  onClick={() => router.push('/dashboard/books/view')} 
                  variant="outline" 
                  className="w-full flex items-center justify-center"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to List
                </Button>
              </div>
            </div>

            {/* Book Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Book Information</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Status</span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(book.status)}`}>
                    {book.status?.charAt(0).toUpperCase() + book.status?.slice(1)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Title Length</span>
                  <span className="text-sm text-gray-900">{book.title?.length || 0} characters</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Description Length</span>
                  <span className="text-sm text-gray-900">{book.description?.length || 0} characters</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Authors</span>
                  <span className="text-sm text-gray-900">{book.authors?.length || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Genres</span>
                  <span className="text-sm text-gray-900">{book.genres?.length || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Tags</span>
                  <span className="text-sm text-gray-900">{book.tags?.length || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Plots</span>
                  <span className="text-sm text-gray-900">{book.plots?.length || 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Has Cover</span>
                  <span className="text-sm text-gray-900">{book.bookCover ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            {(book.narrative || book.endings?.length > 0 || book.spiceMoods?.length > 0 || book.locations?.length > 0) && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Additional Details</h3>
                <div className="space-y-4">
                  {book.narrative && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Narrative</span>
                      <span className="text-sm text-gray-900">✓</span>
                    </div>
                  )}
                  {book.endings && book.endings.length > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Endings</span>
                      <span className="text-sm text-gray-900">{book.endings.length}</span>
                    </div>
                  )}
                  {book.spiceMoods && book.spiceMoods.length > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Spice Moods</span>
                      <span className="text-sm text-gray-900">{book.spiceMoods.length}</span>
                    </div>
                  )}
                  {book.locations && book.locations.length > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Locations</span>
                      <span className="text-sm text-gray-900">{book.locations.length}</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <SideModal setShow={() => setShowEditModal(false)} title="Edit Book">
          <BookForm
            setShowModal={setShowEditModal}
            formData={formData}
            setFormData={setFormData}
            isEdit={true}
            showToast={showToast}
            bookId={book._id}
            getBookData={() => handleUpdateSuccess()}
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