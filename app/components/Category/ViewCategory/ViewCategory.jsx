import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { useCategoryApi } from '@/app/hooks/apiServiceHooks/useCategoryApi'
import CategoryDetails from '@/app/components/Category/ViewCategory/CategoryDetails'
import Toast from '@/app/components/ui/Toast'
import TopHeadingComp from '@/app/components/Common/TopHeadingComp'
import NotFoundComp from '@/app/components/Common/NotFoundComp'
import Loader from '@/app/components/Common/Loader'
import CategorySidebar from './CategorySidebar'
import { ArrowLeft, Edit } from 'lucide-react'
import QuickAction from '../../Common/QuickAction'
import ConfirmationModal from '../../ui/ConfirmationModal'
import SideModal from '../../ui/SideModal'
import EditCategory from './EditCategory'

const ViewCategory = () => {
    const params = useParams();
    const id = params.id;
    const { getSingleCategory, loading, error, removeBookFromCategory, buttonLoading } = useCategoryApi()
    const [category, setCategory] = useState(null)
    const [hasAttemptedFetch, setHasAttemptedFetch] = useState(false)
    const [toast, setToast] = useState(null)
    const [bookToDelete, setBookToDelete] = useState(null)
    const [openSideModal, setOpenSideModal] = useState(false)

    useEffect(() => {
        if (id) {
            const fetchCategory = async () => {
                const response = await getSingleCategory(id)
                if (response.success) {
                    setCategory(response.data)
                }
                setHasAttemptedFetch(true)
            }
            fetchCategory()
        } else {
            setHasAttemptedFetch(true)
        }
    }, [id, getSingleCategory])

    const handleDeleteCancel = () => {
        setBookToDelete(null)
    }

    const handleDeleteConfirm = async () => {
        if (!bookToDelete) return;
        try {
            const response = await removeBookFromCategory(id, [bookToDelete.book._id])
            if (response.success) {
                setToast({ message: 'Book removed from category successfully', type: 'success' })
                setCategory(prev => ({
                    ...prev,
                    books: prev.books.filter(book => book.book._id !== bookToDelete.book._id)
                }))
            } else {
                setToast({ message: response.message || 'Failed to remove book from category', type: 'error' })
            }
        } finally {
            handleDeleteCancel();
        }
    }

    if (!hasAttemptedFetch) {
        return <Loader />
    }

    if (error || !category) {
        return (
            <NotFoundComp
                error={error}
                message={error || "The category you're looking for doesn't exist or has been removed."}
                backUrl={'/dashboard/category/view'}
                variant="primary"
                title="Error Loading Category"
                backText="Back to Categories"
            />
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <TopHeadingComp
                    title={'Category Details'}
                    description={'View and manage category information'}
                />

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mt-5">
                    <div className="lg:col-span-2 space-y-8">
                        <CategoryDetails category={category} onDeleteBook={setBookToDelete} />
                    </div>
                    <div className="lg:col-span-1 space-y-6">
                        {/* <QuickAction
                            handleEdit={() => setOpenSideModal(true)}
                            backUrl={'/dashboard/category/view'}
                            backText={'Back to Categories'}
                            buttonText={'Edit Category'}
                            buttonIcon={<Edit className="w-4 h-4 mr-2" />}
                            backIcon={<ArrowLeft className="w-4 h-4 mr-2" />}
                        /> */}
                        <CategorySidebar category={category} />
                    </div>

                </div>
            </div>

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}

            {/* Confirmation Modal for deleting book */}
            <ConfirmationModal
                isOpen={!!bookToDelete}
                onClose={handleDeleteCancel}
                onConfirm={handleDeleteConfirm}
                title="Remove Book from Category"
                isConfirming={buttonLoading}
                confirmText="Remove"
                confirmButtonVariant="danger"
            >
                {bookToDelete && (
                    <p>
                        Are you sure you want to remove <span className="font-semibold">"{bookToDelete.book.title}"</span> from this category?
                    </p>
                )}
            </ConfirmationModal>

            {/* Edit Category Modal */}
            {
                openSideModal && (
                    <SideModal setShow={setOpenSideModal}>
                        <EditCategory category={category}/>
                    </SideModal>
                )
            }

        </div>
    )
}

export default ViewCategory 