"use client"
import React, { useEffect, useState } from 'react'
import {
    Table,
    TableHeader,
    TableHeaderRow,
    TableHeaderCell,
    TableBody,
    TableRow,
    TableCell,
    BookStatusBadge,
    ActionButton
} from '@/app/components/Layout/Table'
import { Edit, Trash2, Plus, Search, MoreVertical } from 'lucide-react'
import { useBooksApi } from '@/app/hooks/apiServiceHooks/useBooksApi'
import Toast from '@/app/components/ui/Toast'
import Input from '@/app/components/ui/Input'
import useDebounce from '@/app/hooks/useDebounce'
import { useRouter } from 'next/navigation'
import Pagination from '@/app/components/ui/Pagination'
import Link from 'next/link'

const Books = () => {
    const router = useRouter()
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [bookToDelete, setBookToDelete] = useState(null)
    const [sortField, setSortField] = useState('createdAt')
    const [sortDirection, setSortDirection] = useState('desc')
    const [searchTerm, setSearchTerm] = useState('')
    const [toast, setToast] = useState(null)
    const { loading, buttonLoading, error, getAllBooks, deleteBook } = useBooksApi()

    const debouncedSearchTerm = useDebounce(searchTerm, 1000)
    const [isSearching, setIsSearching] = useState(false)
    const [books, setBooks] = useState([])
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
        hasNext: false,
        hasPrev: false
    })
    
    const getBooksData = async (page = 1, search = debouncedSearchTerm) => {
        const response = await getAllBooks({ page, limit: 10, search })
        setBooks(response?.data?.results || [])
        setPagination(response?.data?.pagination || {
            page: 1,
            limit: 10,
            total: 0,
            totalPages: 0,
            hasNext: false,
            hasPrev: false
        })
    }

    useEffect(() => {
        getBooksData(1, '')
    }, [])

    useEffect(() => {
        if (debouncedSearchTerm !== undefined) {
            setIsSearching(true)
            getBooksData(1, debouncedSearchTerm).finally(() => {
                setIsSearching(false)
            })
        }
    }, [debouncedSearchTerm])

    const handleSort = (field) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
        } else {
            setSortField(field)
            setSortDirection('asc')
        }
    }

    const getSortDirection = (field) => {
        return sortField === field ? sortDirection : null
    }

    const showToast = (message, type = 'success') => {
        setToast({ message, type })
    }

    const handleEdit = (book) => {
        router.push(`/dashboard/books/view/${book._id}`);
    }

    const handleDeleteClick = (book) => {
        setBookToDelete(book)
        setShowDeleteModal(true)
    }

    const handleDeleteConfirm = async () => {
        if (!bookToDelete) return;
        try {
            const response = await deleteBook(bookToDelete._id)
            if (response?.success === false) {
                showToast(response?.message, 'error')
            } else {
                showToast('Book deleted successfully', 'success')
                getBooksData(pagination.page, debouncedSearchTerm)
            }
        } catch (error) {
            console.error('Error deleting book:', error)
            showToast('Failed to delete book', 'error')
        } finally {
            setShowDeleteModal(false)
            setBookToDelete(null)
        }
    }

    const handleDeleteCancel = () => {
        setShowDeleteModal(false)
        setBookToDelete(null)
    }

    const handleRowClick = (book) => {
        router.push(`/dashboard/books/view/${book._id}`)
    }

    const handleActionClick = (e, action) => {
        e.stopPropagation()
        action()
    }

    // Helper to render array data safely
    const renderArrayField = (arr, fieldName) => {
        if (!Array.isArray(arr) || arr.length === 0) return 'N/A';
        return arr.map(item => item[fieldName]).join(', ');
    };

    // Mobile card component for books
    const BookCard = ({ book }) => (
        <div 
            className="bg-white border border-gray-200 rounded-lg p-4 mb-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => handleRowClick(book)}
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-base truncate mb-1">
                        {book.title}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                        <BookStatusBadge status={book.status} />
                        <span className="text-xs text-gray-500">
                            {new Date(book.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                <div className="flex items-center space-x-1 ml-2">
                    <button
                        onClick={(e) => handleActionClick(e, () => handleEdit(book))}
                        className="p-1.5 text-gray-500 hover:text-indigo-600 rounded-full hover:bg-gray-100"
                        title="Edit book"
                    >
                        <Edit className="w-4 h-4" />
                    </button>
                    <button
                        onClick={(e) => handleActionClick(e, () => handleDeleteClick(book))}
                        className="p-1.5 text-gray-500 hover:text-red-600 rounded-full hover:bg-gray-100"
                        title="Delete book"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
            
            <div className="space-y-2 text-sm">
                <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Authors:</span>
                    <span className="text-gray-600 truncate" title={renderArrayField(book.authors, 'authorName')}>
                        {renderArrayField(book.authors, 'authorName')}
                    </span>
                </div>
                <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Genres:</span>
                    <span className="text-gray-600 truncate" title={renderArrayField(book.genres, 'title')}>
                        {renderArrayField(book.genres, 'title')}
                    </span>
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Books Management</h1>
                    <p className="text-sm sm:text-base text-gray-600 mt-1">Manage and organize your books</p>
                </div>
                <Link
                    href={`/dashboard/books/upload`}
                    className="inline-flex items-center px-3 sm:px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 w-full sm:w-auto justify-center"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Book
                </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <Input
                        type="text"
                        placeholder="Search books by title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4"
                    />
                    {isSearching && (
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-indigo-600"></div>
                        </div>
                    )}
                </div>
                {searchTerm && (
                    <button
                        onClick={() => setSearchTerm('')}
                        className="px-3 sm:px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 w-full sm:w-auto"
                    >
                        Clear
                    </button>
                )}
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="ml-3 flex-1 min-w-0">
                            <h3 className="text-sm font-medium text-red-800">Error loading books</h3>
                            <p className="text-sm text-red-700 mt-1 break-words">{error}</p>
                        </div>
                        <div className="ml-auto pl-3 flex-shrink-0">
                            <button
                                onClick={() => getBooksData(1, debouncedSearchTerm)}
                                className="text-sm text-red-800 hover:text-red-900 font-medium"
                            >
                                Retry
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {loading && (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    <span className="ml-3 text-gray-600">Loading books...</span>
                </div>
            )}

            {!loading && (
                <>
                    {/* Desktop Table View */}
                    <div className="hidden lg:block overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableHeaderRow>
                                    <TableHeaderCell className="min-w-[200px]">
                                        Book Name
                                    </TableHeaderCell>
                                    <TableHeaderCell className="min-w-[150px]">
                                        Author(s)
                                    </TableHeaderCell>
                                    <TableHeaderCell className="min-w-[150px]">
                                        Genre(s)
                                    </TableHeaderCell>
                                    <TableHeaderCell className="min-w-[100px]">
                                        Status
                                    </TableHeaderCell>
                                    <TableHeaderCell sortable onSort={() => handleSort('createdAt')} sortDirection={getSortDirection('createdAt')} className="min-w-[120px]">
                                        Created
                                    </TableHeaderCell>
                                    <TableHeaderCell align="center" className="min-w-[120px]">Actions</TableHeaderCell>
                                </TableHeaderRow>
                            </TableHeader>
                            <TableBody>
                                {books.map((book) => (
                                    <TableRow
                                        key={book._id}
                                        hover
                                        className='cursor-pointer'
                                        onClick={() => handleRowClick(book)}
                                    >
                                        <TableCell>
                                            <span className="font-medium text-gray-900 truncate block">{book.title}</span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-gray-600 truncate block" title={renderArrayField(book.authors, 'authorName')}>
                                                {renderArrayField(book.authors, 'authorName')}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-gray-600 truncate block" title={renderArrayField(book.genres, 'title')}>
                                                {renderArrayField(book.genres, 'title')}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <BookStatusBadge
                                                status={book.status}
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-gray-600">
                                                {new Date(book.createdAt).toLocaleDateString()}
                                            </span>
                                        </TableCell>
                                        <TableCell align="center">
                                            <div
                                                className="flex items-center justify-center space-x-2"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <ActionButton
                                                    icon={<Edit className="w-4 h-4" />}
                                                    onClick={() => handleEdit(book)}
                                                    variant="primary"
                                                    title="Edit book"
                                                    disabled={buttonLoading}
                                                />
                                                <ActionButton
                                                    icon={<Trash2 className="w-4 h-4" />}
                                                    onClick={() => handleDeleteClick(book)}
                                                    variant="danger"
                                                    title="Delete book"
                                                    disabled={buttonLoading}
                                                />
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Mobile Card View */}
                    <div className="lg:hidden">
                        {books.map((book) => (
                            <BookCard key={book._id} book={book} />
                        ))}
                    </div>
                </>
            )}

            {!loading && books.length === 0 && (
                <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                        <Search className="w-12 h-12 mx-auto" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No books found</h3>
                    <p className="text-gray-600 px-4">
                        {searchTerm ? 'Try adjusting your search terms.' : 'Get started by adding your first book.'}
                    </p>
                </div>
            )}

            {!loading && books.length > 0 && (
                <Pagination pagination={pagination} getData={getBooksData} debouncedSearchTerm={debouncedSearchTerm} name="books" />
            )}

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}

            {showDeleteModal && bookToDelete && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto">
                        <div className="p-4 sm:p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Delete Book</h3>
                            <p className="text-sm text-gray-600 mb-6">
                                Are you sure you want to delete <span className="font-semibold">"{bookToDelete.title}"</span>? This action cannot be undone.
                            </p>
                            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 sm:space-x-3 sm:space-y-0 space-y-2">
                                <button 
                                    onClick={handleDeleteCancel} 
                                    className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteConfirm}
                                    disabled={buttonLoading}
                                    className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50"
                                >
                                    {buttonLoading ? 'Deleting...' : 'Delete'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Books