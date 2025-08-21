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
    StatusBadge,
    ActionButton
} from '@/app/components/Layout/Table'
import { Edit, Trash2, Plus, Search } from 'lucide-react'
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

    const debouncedSearchTerm = useDebounce(searchTerm, 500)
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

    const getBooksData = async (page = 1, search = debouncedSearchTerm, sort = sortField, direction = sortDirection) => {
        const response = await getAllBooks({ page, limit: 10, search, sort, direction })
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
    }, [debouncedSearchTerm, sortField, sortDirection])

    const handleSort = (field) => {
        const newDirection = sortField === field && sortDirection === 'asc' ? 'desc' : 'asc';
        setSortField(field);
        setSortDirection(newDirection);
        getBooksData(1, debouncedSearchTerm, field, newDirection);
    }

    const getSortDirection = (field) => {
        return sortField === field ? sortDirection : null
    }

    const getStatusVariant = (status) => {
        switch (status) {
            case 'published': return 'success'
            case 'draft': return 'warning'
            case 'archived': return 'default'
            default: return 'default'
        }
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

    return (
        <div className="space-y-6 ">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Books Management</h1>
                    <p className="text-gray-600 mt-1">Manage and organize your books</p>
                </div>
                <Link
                    href={`/dashboard/books/upload`}
                    className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Book
                </Link>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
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
                        className="px-4 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                    >
                        Clear
                    </button>
                )}
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <h3 className="text-sm font-medium text-red-800">Error loading books</h3>
                    <p className="text-sm text-red-700 mt-1">{error}</p>
                    <button onClick={() => getBooksData(1, debouncedSearchTerm)} className="text-sm text-red-800 hover:text-red-900 font-medium mt-2">
                        Retry
                    </button>
                </div>
            )}

            {loading && (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    <span className="ml-3 text-gray-600">Loading books...</span>
                </div>
            )}

            {!loading && (
                <div className="w-full max-w-full">
                    <div className="relative shadow-lg rounded-lg border border-gray-200 overflow-hidden">
                        <table className="w-full text-sm text-left bg-white">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors duration-200 w-2/5 min-w-[200px]">
                                        <div className="flex items-center justify-between">
                                            <span onClick={() => handleSort('title')}>Title</span>
                                            <div className="flex flex-col ml-2">
                                                <svg 
                                                    className={`w-3 h-3 ${getSortDirection('title') === 'asc' ? 'text-indigo-600' : 'text-gray-400'}`}
                                                    fill="currentColor" 
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                                                </svg>
                                                <svg 
                                                    className={`w-3 h-3 ${getSortDirection('title') === 'desc' ? 'text-indigo-600' : 'text-gray-400'}`}
                                                    fill="currentColor" 
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-xs font-medium text-gray-700 uppercase tracking-wider w-1/4 min-w-[150px]">
                                        Author(s)
                                    </th>
                                    <th className="px-6 py-4 text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors duration-200 w-1/6 min-w-[80px]">
                                        <div className="flex items-center justify-between">
                                            <span onClick={() => handleSort('status')}>Status</span>
                                            <div className="flex flex-col ml-2">
                                                <svg 
                                                    className={`w-3 h-3 ${getSortDirection('status') === 'asc' ? 'text-indigo-600' : 'text-gray-400'}`}
                                                    fill="currentColor" 
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                                                </svg>
                                                <svg 
                                                    className={`w-3 h-3 ${getSortDirection('status') === 'desc' ? 'text-indigo-600' : 'text-gray-400'}`}
                                                    fill="currentColor" 
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors duration-200 w-1/6 min-w-[100px]">
                                        <div className="flex items-center justify-between">
                                            <span onClick={() => handleSort('createdAt')}>Created</span>
                                            <div className="flex flex-col ml-2">
                                                <svg 
                                                    className={`w-3 h-3 ${getSortDirection('createdAt') === 'asc' ? 'text-indigo-600' : 'text-gray-400'}`}
                                                    fill="currentColor" 
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                                                </svg>
                                                <svg 
                                                    className={`w-3 h-3 ${getSortDirection('createdAt') === 'desc' ? 'text-indigo-600' : 'text-gray-400'}`}
                                                    fill="currentColor" 
                                                    viewBox="0 0 20 20"
                                                >
                                                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                                </svg>
                                            </div>
                                        </div>
                                    </th>
                                    <th className="px-6 py-4 text-xs font-medium text-gray-700 uppercase tracking-wider text-center w-auto min-w-[100px]">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {books.map((book) => (
                                    <tr key={book._id} className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer" onClick={() => handleRowClick(book)}>
                                        <td className="px-6 py-4 font-medium text-gray-900 truncate">
                                            {book.title}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 truncate">
                                            {book.authors?.map(author => author.authorName).join(', ') || 'N/A'}
                                        </td>
                                        <td className="px-6 py-4">
                                            <StatusBadge
                                                status={book.status}
                                                variant={getStatusVariant(book.status)}
                                            />
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600">
                                            {new Date(book.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex items-center justify-center space-x-2" onClick={(e) => e.stopPropagation()}>
                                                <ActionButton
                                                    icon={<Edit className="w-4 h-4" />}
                                                    onClick={() => handleEdit(book)}
                                                    variant="primary"
                                                    title="Edit book"
                                                />
                                                <ActionButton
                                                    icon={<Trash2 className="w-4 h-4" />}
                                                    onClick={() => handleDeleteClick(book)}
                                                    variant="danger"
                                                    title="Delete book"
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {!loading && books.length === 0 && (
                <div className="text-center py-12">
                    <Search className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No books found</h3>
                    <p className="text-gray-600">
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
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                        <div className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Delete Book</h3>
                            <p className="text-sm text-gray-600 mb-6">
                                Are you sure you want to delete <span className="font-semibold">"{bookToDelete.title}"</span>? This action cannot be undone.
                            </p>
                            <div className="flex items-center justify-end space-x-3">
                                <button onClick={handleDeleteCancel} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteConfirm}
                                    disabled={buttonLoading}
                                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 disabled:opacity-50"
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