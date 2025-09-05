"use client"
import { Edit, Trash2, Search, Plus } from 'lucide-react'
import {
    Table,
    TableHeader,
    TableHeaderRow,
    TableHeaderCell,
    TableBody,
    TableRow,
    TableCell,
    ActionButton
} from '../Layout/Table'
import { useEffect, useState } from 'react'
import { WebUsersService } from '@/app/services/webUserServices'
import Loader from '../Common/Loader'
import { useRouter } from 'next/navigation'
import SideModal from '../ui/SideModal'
import CreatorEditForm from './CreatorEdit'

const CreatorForm = ({ showToast }) => {
    const [webUsers, setWebUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [limit] = useState(10)
    const [totalPages, setTotalPages] = useState(1)
    const [totalUsers, setTotalUsers] = useState(1)
    const [search, setSearch] = useState("")

    // ✅ modal state
    const [showModal, setShowModal] = useState(false)
    const [isEdit, setIsEdit] = useState(false)
    const [formData, setFormData] = useState({})
    const [selectedId, setSelectedId] = useState(null)

    // ✅ delete dialog state
    const [showDeleteDialog, setShowDeleteDialog] = useState(false)
    const [userToDelete, setUserToDelete] = useState(null)
    const [buttonLoading, setButtonLoading] = useState(false)

    const router = useRouter()

    const fetchWebUsers = async (pageNum = 1, searchQuery = "") => {
        try {
            setLoading(true)
            const payload = { page: pageNum, limit, search: searchQuery }
            const res = await WebUsersService.getWebUsers(payload)

            setWebUsers(res?.data?.users || [])
            setTotalPages(res?.data?.pagination?.totalPages || 1)
            setTotalUsers(res?.data?.pagination?.totalUsers || 1)
        } catch (error) {
            console.error("Error fetching users:", error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const delayDebounce = setTimeout(() => {
            fetchWebUsers(page, search)
        }, 500)
        return () => clearTimeout(delayDebounce)
    }, [page, search])

    // ✅ open modal for new creator
    const handleAdd = () => {
        setFormData({})
        setIsEdit(false)
        setSelectedId(null)
        setShowModal(true)
    }

    // ✅ open modal for edit
    const handleEdit = (user) => {
        setFormData(user)
        setIsEdit(true)
        setSelectedId(user._id)
        setShowModal(true)
    }

    // ✅ delete handlers
    const handleDeleteClick = (user) => {
        setUserToDelete(user)
        setShowDeleteDialog(true)
    }

    const handleDeleteCancel = () => {
        setShowDeleteDialog(false)
        setUserToDelete(null)
    }

    const handleDeleteConfirm = async () => {
        if (!userToDelete?._id) return
        try {
            setButtonLoading(true)
            const res = await WebUsersService.deleteWebUser(userToDelete._id)
            console.log(res)
            fetchWebUsers(page, search)
        } catch (error) {
            console.error("Error deleting user:", error)
            showToast("error", "Failed to delete creator")
        } finally {
            setButtonLoading(false)
            setShowDeleteDialog(false)
            setUserToDelete(null)
        }
    }

    if (loading) return <div className='w-full flex justify-center'><Loader /></div>

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Creator Management</h1>
                    <p className="text-gray-600 mt-1">Manage and organize your Creators</p>
                </div>
                <button
                    // onClick={handleAdd}
                    className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700"
                >
                    <Plus className="w-4 h-4 mr-2" /> Add Creator
                </button>
            </div>

            {/* Search Bar */}
            <div className="relative w-full">
                <Search className="absolute left-3 top-2.5 h-5 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search creators..."
                    value={search}
                    onChange={(e) => {
                        setPage(1)
                        setSearch(e.target.value)
                    }}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                />
            </div>

            {/* Table */}
            <Table>
                <TableHeader>
                    <TableHeaderRow>
                        <TableHeaderCell>Name</TableHeaderCell>
                        <TableHeaderCell>Email</TableHeaderCell>
                        <TableHeaderCell>Created</TableHeaderCell>
                        <TableHeaderCell>Actions</TableHeaderCell>
                    </TableHeaderRow>
                </TableHeader>
                <TableBody>
                    {webUsers.length > 0 ? (
                        webUsers.map((user) => (
                            <TableRow key={user._id} hover onClick={() => router.push(`/dashboard/creater/${user._id}`)}>
                                <TableCell>
                                    <span className="font-medium text-gray-900 truncate">{user.fullName}</span>
                                </TableCell>
                                <TableCell>
                                    <span className="font-medium text-gray-900 truncate">{user.email}</span>
                                </TableCell>
                                <TableCell>
                                    <span className="text-sm text-gray-600">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </span>
                                </TableCell>
                                <TableCell>
                                    <div className="flex">
                                        <ActionButton
                                            icon={<Edit className="w-4 h-4" />}
                                            variant="primary"
                                            title="Edit"
                                            onClick={() => handleEdit(user)}
                                        />
                                        <ActionButton
                                            icon={<Trash2 className="w-4 h-4" />}
                                            variant="danger"
                                            title="Delete"
                                            onClick={() => handleDeleteClick(user)}
                                        />
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={4} align="center" className="text-gray-500 py-4">
                                No users found
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>

            {/* Pagination */}
            <div className="flex flex-col sm:flex-row justify-between items-center mt-4 gap-2">
                <div className="text-sm text-gray-600">
                    Showing {(page - 1) * limit + 1} to {webUsers.length + (page - 1) * limit} of {totalUsers} users
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                        className="px-3 py-1 rounded-md border border-gray-300 text-gray-600 disabled:opacity-50"
                    >
                        Previous
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                        <button
                            key={num}
                            onClick={() => setPage(num)}
                            className={`px-3 py-1 rounded-md border ${page === num
                                ? "bg-indigo-600 text-white border-indigo-600"
                                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
                                }`}
                        >
                            {num}
                        </button>
                    ))}
                    <button
                        disabled={page === totalPages}
                        onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                        className="px-3 py-1 rounded-md border border-gray-300 text-gray-600 disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* ✅ Side Modal */}
            {showModal && (
                <SideModal setShow={() => setShowModal(false)} title={isEdit ? "Edit Creator" : "Add Creator"}>
                    <CreatorEditForm
                        setShowModal={setShowModal}
                        formData={formData}
                        setFormData={setFormData}
                        isEdit={isEdit}
                        getCreatorData={fetchWebUsers}
                        showToast={showToast}
                        creatorId={selectedId}
                    />
                </SideModal>
            )}

            {/* ✅ Delete Dialog */}
            {showDeleteDialog && userToDelete && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                        <div className="p-6">
                            <div className="flex items-center mb-4">
                                <div className="flex-shrink-0">
                                    <svg className="h-6 w-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                    </svg>
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-lg font-medium text-gray-900">Delete Creator</h3>
                                </div>
                            </div>
                            <div className="mb-6">
                                <p className="text-sm text-gray-600">
                                    Are you sure you want to delete <span className="font-semibold text-gray-900">"{userToDelete.fullName}"</span>? This action cannot be undone.
                                </p>
                            </div>
                            <div className="flex items-center justify-end space-x-3">
                                <button
                                    onClick={handleDeleteCancel}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteConfirm}
                                    disabled={buttonLoading}
                                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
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

export default CreatorForm
