'use client'
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useBooksApi } from '@/app/hooks/apiServiceHooks/useBooksApi'
import { useBookChaptersApi } from '@/app/hooks/apiServiceHooks/useBookChaptersApi'
import { Edit, ArrowLeft, XCircle, BookOpen as BookIcon } from 'lucide-react'
import Button from '@/app/components/ui/Button'
import Toast from '@/app/components/ui/Toast'
import SideModal from '@/app/components/ui/SideModal'
import BookSidebar from '@/app/components/Books/SingleBook/BookSidebar'
import BookDetails from '@/app/components/Books/SingleBook/BookDetails'
import ChapterList from '@/app/components/Books/SingleBook/ChapterList'
import { useBookOptions } from '@/app/hooks/useBookOptions'
import EditBook from '@/app/components/Books/EditBook'
import { useCallback } from 'react'

const Page = () => {
  const params = useParams()
  const router = useRouter()
  const [book, setBook] = useState(null)
  const [chapters, setChapters] = useState([])
  const [showEditModal, setShowEditModal] = useState(false)
  const [toast, setToast] = useState(null)
  const [hasAttemptedFetch, setHasAttemptedFetch] = useState(false)
  const [hasFetchedOptions, setHasFetchedOptions] = useState(false)

  const { loading: bookLoading, error: bookError, getSingleBook, getChaptersByBook } = useBooksApi()
  const { loading: chaptersLoading, error: chaptersError } = useBookChaptersApi()
  const { optionsData, isLoading: isLoadingOptions, error: optionsError, fetchOptions } = useBookOptions()


  const fetchBookAndChapters = async (slug) => {
    try {
      const bookResponse = await getSingleBook(slug)
      if (bookResponse?.success) {
        setBook(bookResponse.data)
        const chaptersResponse = await getChaptersByBook(bookResponse.data._id, { limit: 50 })
        if (chaptersResponse?.success) {
          setChapters(chaptersResponse.data.results)
        } else {
          showToast(chaptersResponse?.message || 'Failed to load chapters', 'error')
        }
      } else {
        showToast(bookResponse?.message || 'Failed to load book', 'error')
        setBook(null)
      }
    } catch (error) {
      console.log("Error", error);
      showToast('An unexpected error occurred.', 'error')
    }
  }

  useEffect(() => {
    if (params.slug) {
      setHasAttemptedFetch(false);
      fetchBookAndChapters(params.slug)
        .finally(() => {
          setHasAttemptedFetch(true);
        });
    } else {
      setHasAttemptedFetch(true);
    }
  }, [params.slug])

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
  }, [])

  const handleUpdateSuccess = (updatedBook) => {
    setShowEditModal(false)
    setBook(updatedBook)
  }

  const handleUpdateCoverSuccess = (response) => {
    showToast('Book cover updated successfully!', 'success');
    setBook(prevBook => ({
      ...prevBook,
      bookCover: response.url,
    }));
  }

  const handleChapterSuccess = (updatedOrNewChapter) => {
    setChapters(prevChapters => {
      const existingIndex = prevChapters.findIndex(c => c._id === updatedOrNewChapter._id);
      if (existingIndex > -1) {
        const newChapters = [...prevChapters];
        newChapters[existingIndex] = updatedOrNewChapter;
        return newChapters;
      } else {
        return [...prevChapters, updatedOrNewChapter];
      }
    });
  };

  const handleChapterDeleteSuccess = (chapterId) => {
    setChapters(prevChapters => prevChapters.filter(c => c._id !== chapterId));
  };

  const handleEdit = async () => {
    if (book) {
      if (!hasFetchedOptions) {
        await fetchOptions()
        setHasFetchedOptions(true)
      }
      setShowEditModal(true)
    }
  }

  if (!hasAttemptedFetch || bookLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    )
  }

  if (bookError || !book) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center p-4">
        <div>
          <XCircle className="w-16 h-16 mx-auto text-red-500 mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            {bookError ? 'Error Loading Book' : 'Book Not Found'}
          </h3>
          <p className="text-gray-600 mb-6">
            {bookError || "The book you're looking for doesn't exist or has been removed."}
          </p>
          <Button onClick={() => router.push('/dashboard/books/view')} variant="primary">
            Back to Books
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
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

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-5">
          <div className="lg:col-span-2 space-y-8">
            <BookDetails book={book} />
            <ChapterList
              bookId={book._id}
              chapters={chapters}
              loading={chaptersLoading}
              error={chaptersError}
              onSuccess={handleChapterSuccess}
              onDeleteSuccess={handleChapterDeleteSuccess}
              showToast={showToast}
            />
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  onClick={handleEdit}
                  variant="primary"
                  className="w-full flex items-center justify-center"
                // disabled={buttonLoading}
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
            <BookSidebar book={book} onUpdate={handleUpdateCoverSuccess} showToast={showToast} />
          </div>
        </div>
      </div>

      {showEditModal && (
        <SideModal setShow={() => setShowEditModal(false)} title="Edit Book" marginClass="mb-[80px]">
          <EditBook
            book={book}
            optionsData={optionsData}
            isLoadingOptions={isLoadingOptions}
            optionsError={optionsError}
            setShowModal={setShowEditModal}
            onSuccess={handleUpdateSuccess}
            showToast={showToast}
          />
        </SideModal>
      )}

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