"use client"

import { userService } from "@/app/services"
import { useEffect, useState } from "react"
import { Edit, Trash2, Search } from "lucide-react"
import Pagination from "../ui/Pagination"
import {
    Table,
    TableHeader,
    TableHeaderRow,
    TableHeaderCell,
    TableBody,
    TableRow,
    TableCell,
    StatusBadge,
    ActionButton,
} from "../Layout/Table"
import UserForm from "./UserForm"
import SideModal from "../ui/SideModal"

const UsersTable = () => {
    const [users, setUsers] = useState([])
    const [pagination, setPagination] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // query states
    const [searchTerm, setSearchTerm] = useState("")
    const [debouncedSearch, setDebouncedSearch] = useState("")
    const [limit, setLimit] = useState(10)
    const [sort, setSort] = useState("createdAt")
    const [order, setOrder] = useState("desc")
    const [role, setRole] = useState("")

    // delete states
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [userToDelete, setUserToDelete] = useState(null)
    const [buttonLoading, setButtonLoading] = useState(false)

    // edit states
    const [showModal, setShowModal] = useState(false)
    const [isEdit, setIsEdit] = useState(false)
    const [userToEdit, setUserToEdit] = useState(null)

    // debounce effect for searchTerm
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(searchTerm)
        }, 500)
        return () => clearTimeout(handler)
    }, [searchTerm])

    const fetchUsers = async (page = 1, search = "") => {
        try {
            setLoading(true)
            const res = await userService.getAllUsers({
                page,
                limit,
                sort,
                order,
                search,
                role,
            })
            setUsers(res.data.results || [])
            setPagination(res.data.pagination)
            setError(null)
        } catch (err) {
            setError(err.message || "Failed to fetch users")
        } finally {
            setLoading(false)
        }
    }

    // refresh data when query changes
    useEffect(() => {
        fetchUsers(1, debouncedSearch)
    }, [debouncedSearch, role, limit, sort, order])

    const handleDeleteClick = (user) => {
        setUserToDelete(user)
        setShowDeleteModal(true)
    }

    const handleDeleteCancel = () => {
        setShowDeleteModal(false)
        setUserToDelete(null)
    }

    const handleDeleteConfirm = async () => {
        if (!userToDelete) return
        try {
            setButtonLoading(true)
            await userService.deleteUser(userToDelete.id || userToDelete._id)
            setUsers((prev) =>
                prev.filter((u) => u.id !== userToDelete.id && u._id !== userToDelete._id)
            )
            handleDeleteCancel()
        } catch (err) {
            console.error("Delete failed:", err)
            alert("Failed to delete user")
        } finally {
            setButtonLoading(false)
        }
    }

    const handleEditClick = (user) => {
        console.log(user)
        setUserToEdit(user)
        setIsEdit(true)
        setShowModal(true)
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Users Management</h1>
                    <p className="text-gray-600 mt-1">Manage all users in the system</p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                {/* Role */}
                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="border rounded px-3 py-2 text-sm"
                >
                    <option value="">All Roles</option>
                    <option value="admin">Admin</option>
                    <option value="user">User</option>
                </select>

                {/* Sort */}
                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="border rounded px-3 py-2 text-sm"
                >
                    <option value="createdAt">Created At</option>
                    <option value="lastLogin">Last Login</option>
                    <option value="fullName">Name</option>
                </select>

                {/* Order */}
                <select
                    value={order}
                    onChange={(e) => setOrder(e.target.value)}
                    className="border rounded px-3 py-2 text-sm"
                >
                    <option value="desc">Descending</option>
                    <option value="asc">Ascending</option>
                </select>

                {/* Limit */}
                <select
                    value={limit}
                    onChange={(e) => setLimit(Number(e.target.value))}
                    className="border rounded px-3 py-2 text-sm"
                >
                    <option value={1}>1</option>
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>
                </select>
            </div>

            {/* Error */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-700">{error}</p>
                    <button
                        onClick={() => fetchUsers(1, debouncedSearch)}
                        className="text-sm font-medium text-red-800 hover:text-red-900"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* Loading */}
            {loading && (
                <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
                    <span className="ml-3 text-gray-600">Loading users...</span>
                </div>
            )}

            {/* Table */}
            {!loading && users.length > 0 && (
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableHeaderRow>
                                <TableHeaderCell className="w-fit">Name</TableHeaderCell>
                                <TableHeaderCell className="w-fit">Email</TableHeaderCell>
                                <TableHeaderCell className="w-fit">Role</TableHeaderCell>
                                <TableHeaderCell className="w-fit">Status</TableHeaderCell>
                                <TableHeaderCell className="w-fit">Last Login</TableHeaderCell>
                                <TableHeaderCell align="center">Actions</TableHeaderCell>
                            </TableHeaderRow>
                        </TableHeader>
                        <TableBody>
                            {users.map((user) => (
                                <TableRow key={user.id || user._id} hover>
                                    <TableCell>
                                        {user.fullName || `${user.firstName} ${user.lastName}`}
                                    </TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <span className="capitalize">{user.role}</span>
                                    </TableCell>
                                    <TableCell>
                                        <StatusBadge
                                            status={user.isActive}
                                            variant={user.isActive ? "success" : "danger"}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        {user.lastLogin
                                            ? new Date(user.lastLogin).toLocaleDateString()
                                            : "-"}
                                    </TableCell>
                                    <TableCell align="center">
                                        <div className="flex space-x-2">
                                            {/* <ActionButton
                                                icon={<Edit className="w-4 h-4" />}
                                                onClick={() => handleEditClick(user)}
                                                variant="primary"
                                                title="Edit User"
                                            /> */}
                                            <ActionButton
                                                icon={<Trash2 className="w-4 h-4" />}
                                                onClick={() => handleDeleteClick(user)}
                                                variant="danger"
                                                title="Delete User"
                                            />
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}

            {/* Empty */}
            {!loading && users.length === 0 && (
                <div className="text-center py-12">
                    <h3 className="text-lg font-medium text-gray-900">No users found</h3>
                    <p className="text-gray-600">Try adjusting your search terms.</p>
                </div>
            )}

            {/* Delete Modal */}
            {showDeleteModal && userToDelete && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                        <div className="p-6">
                            <div className="flex items-center mb-4">
                                <div className="flex-shrink-0">
                                    <svg
                                        className="h-6 w-6 text-red-400"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                                        />
                                    </svg>
                                </div>
                                <div className="ml-3">
                                    <h3 className="text-lg font-medium text-gray-900">
                                        Delete User
                                    </h3>
                                </div>
                            </div>
                            <div className="mb-6">
                                <p className="text-sm text-gray-600">
                                    Are you sure you want to delete{" "}
                                    <span className="font-semibold text-gray-900">
                                        {userToDelete.fullName || userToDelete.email}
                                    </span>
                                    ? This action cannot be undone.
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
                                    {buttonLoading ? "Deleting..." : "Delete"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Pagination */}
            {!loading && pagination && pagination.totalPages > 1 && (
                <Pagination
                    pagination={pagination}
                    getData={fetchUsers}
                    debouncedSearchTerm={debouncedSearch}
                    name="users"
                />
            )}

            {/* Edit Modal */}
            {showModal && (
                <SideModal
                    setShow={() => setShowModal(false)}
                    title={isEdit ? "Edit User" : "Add User"}
                    width="md:w-[800px] lg:w-[900px]"
                >
                    <UserForm
                        setShowModal={setShowModal}
                        formData={userToEdit || { fullName: "", email: "", role: "user", isActive: true }}
                        isEdit={isEdit}
                        onSuccess={() => fetchUsers(1, debouncedSearch)}
                    />
                </SideModal>
            )}
        </div>
    )
}

export default UsersTable
