'use client'
import React, { useEffect, useState, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useBooksApi } from '@/app/hooks/apiServiceHooks/useBooksApi'
import { useBookChaptersApi } from '@/app/hooks/apiServiceHooks/useBookChaptersApi'
import { Edit, ArrowLeft, BookOpen as BookIcon, RefreshCcw } from 'lucide-react'
import Button from '@/app/components/ui/Button'
import Toast from '@/app/components/ui/Toast'
import SideModal from '@/app/components/ui/SideModal'
import BookSidebar from '@/app/components/Books/SingleBook/BookSidebar'
import BookDetails from '@/app/components/Books/SingleBook/BookDetails'
import ChapterList from '@/app/components/Books/SingleBook/ChapterList'
import { useBookOptions } from '@/app/hooks/useBookOptions'
import EditBook from '@/app/components/Books/EditBook'
import TopHeadingComp from '@/app/components/Common/TopHeadingComp'
import NotFoundComp from '@/app/components/Common/NotFoundComp'
import Loader from '@/app/components/Common/Loader'
import QuickAction from '@/app/components/Common/QuickAction'
import axios from 'axios'
import { bookService , bookChapterService } from '@/app/services'
import Select from '@/app/components/ui/Select'

const Page = () => {
  const params = useParams()
  const router = useRouter()
  const [book, setBook] = useState(null)
  const [chapters, setChapters] = useState([])
  const [showEditModal, setShowEditModal] = useState(false)
  const [showRegenerateModal, setShowRegenerateModal] = useState(false)
  const [toast, setToast] = useState(null)
  const [hasAttemptedFetch, setHasAttemptedFetch] = useState(false)
  const [hasFetchedOptions, setHasFetchedOptions] = useState(false)
  const [selectedOptions, setSelectedOptions] = useState({ title: false, description: false , chapters : false })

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


  const handleRegenerateSubmit = async () => {
    if (!selectedOptions.title && !selectedOptions.description && !selectedOptions.chapters) {
      showToast("Please select at least one option to regenerate.", "error")
      return
    }

    showToast("Details generation started. You will notified when its done", "success")
      setShowRegenerateModal(false)
  
    try {
      // 🔄 Track all requests in parallel
      const requests = []
  
      if (selectedOptions.title) {
        requests.push(
          await bookService.updateBookTitle(book._id)
        )
      }
  
      if (selectedOptions.description) {
        requests.push(
          await bookService.updateBookDescription(book._id)
        )
      }

      if (selectedOptions.chapters)
      {
        requests.push(
          await bookChapterService.updateBookChapters(book._id)
        )
      }
      // ✅ Wait for all regenerations to finish
      const responses = await Promise.all(requests)
  
      console.log(responses)
      // ✅ Merge results into your state
      let updatedBook = { ...book }
      responses.forEach(res => {
        if (res.data?.title) updatedBook.title = res.data.title
        if(res.data?.bookCover) updatedBook.bookCover = res?.data?.bookCover
        if (res.data?.description) updatedBook.description = res.data.description
      })
  
      setBook(updatedBook)
      setSelectedOptions({title  : false , description : false , chapters : false})
      showToast("Selected items regenerated successfully!", "success")
    } catch (error) {
      setShowRegenerateModal(false)
      console.error("Regeneration error:", error)
      showToast("An error occurred while regenerating.", "error")
    }
  }
  

  if (!hasAttemptedFetch || bookLoading) {
    return <Loader />
  }

  if (bookError || !book) {
    return (
      <NotFoundComp
        error={bookError}
        message={bookError || "The book you're looking for doesn't exist or has been removed."}
        backUrl={'/dashboard/books/view'}
        variant="primary"
        title="Error Loading Book"
        backText="Back to Books"
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <TopHeadingComp
          title={'Book Details'}
          description={'View and manage book information'}
        />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-5">
          <div className="lg:col-span-2 space-y-8">
            <BookDetails book={book} setShowRegenerateModal={setShowRegenerateModal}/>
            <ChapterList
              bookId={book._id}
              chapters={chapters}
              loading={chaptersLoading}
              error={chaptersError}
              onSuccess={handleChapterSuccess}
              onDeleteSuccess={handleChapterDeleteSuccess}
              showToast={showToast}
              setChapters={setChapters}
            />
          </div>

          <div className="lg:col-span-1 space-y-6">
            <QuickAction
              handleEdit={handleEdit}
              backUrl={'/dashboard/books/view'}
              backText={'Back to Books'}
              buttonText={'Edit Book'}
              buttonIcon={<Edit className="w-4 h-4 mr-2" />}
              backIcon={<ArrowLeft className="w-4 h-4 mr-2" />}
            />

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

      {/* ✅ Regenerate Modal */}
      {showRegenerateModal && (
        <SideModal setShow={() => setShowRegenerateModal(false)} title="Regenerate Book Details">
          <div className="space-y-4">
            <p className="text-gray-600 text-sm">Select the details you want to regenerate:</p>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="regen-title"
                checked={selectedOptions.title}
                onChange={() =>
                  setSelectedOptions(prev => ({ ...prev, title: !prev.title }))
                }
              />
              <label htmlFor="regen-title" className="text-black text-sm">Title</label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="regen-description"
                checked={selectedOptions.description}
                onChange={() =>
                  setSelectedOptions(prev => ({ ...prev, description: !prev.description }))
                }
              />
              <label htmlFor="regen-description" className="text-black text-sm">Description</label>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="regen-chapters"
                checked={selectedOptions.chapters}
                onChange={() =>
                  setSelectedOptions(prev => ({ ...prev, chapters: !prev.chapters }))
                }
              />
              <label htmlFor="regen-chapters" className="text-black text-sm">Chapters</label>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowRegenerateModal(false)}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="primary"
                onClick={handleRegenerateSubmit}
              >
                Regenerate
              </Button>
            </div>
          </div>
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
