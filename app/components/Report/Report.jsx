"use client"

import { useEffect, useState } from "react"
import { Search, Trash2 } from "lucide-react"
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
import { useReportApi } from "@/app/hooks/apiServiceHooks/useReportApi"
import { useRouter } from "next/navigation"

const ReportsTable = () => {
    const { getAllReports, deleteReport } = useReportApi()
    const [reports, setReports] = useState([])
    const [pagination, setPagination] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // query states
    const [searchTerm, setSearchTerm] = useState("")
    const [debouncedSearch, setDebouncedSearch] = useState("")
    const [limit, setLimit] = useState(10)

    // delete states
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [reportToDelete, setReportToDelete] = useState(null)
    const [buttonLoading, setButtonLoading] = useState(false)

    const router = useRouter()

    // debounce effect for searchTerm
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(searchTerm)
        }, 500)
        return () => clearTimeout(handler)
    }, [searchTerm])

    const fetchReports = async (page = 1, search = "") => {
        try {
            setLoading(true)
            const res = await getAllReports({
                page,
                limit,
                search,
            })
            setReports(res.data.data || [])
            setPagination(res.data.pagination)
            setError(null)
        } catch (err) {
            setError(err.message || "Failed to fetch reports")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchReports(1, debouncedSearch)
    }, [debouncedSearch, limit])

    const handleDeleteClick = (report) => {
        setReportToDelete(report)
        setShowDeleteModal(true)
    }

    const handleDeleteCancel = () => {
        setShowDeleteModal(false)
        setReportToDelete(null)
    }

    const handleDeleteConfirm = async () => {
        if (!reportToDelete) return
        try {
            setButtonLoading(true)
            await deleteReport(reportToDelete._id)
            fetchReports(1, debouncedSearch)
            handleDeleteCancel()
        } catch (err) {
            console.error("Delete failed:", err)
            alert("Failed to delete report")
        } finally {
            setButtonLoading(false)
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Reports Management</h1>
                <p className="text-gray-600 mt-1">View and manage all reports</p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by book title or report..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>


            </div>

            {/* Error */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-700">{error}</p>
                    <button
                        onClick={() => fetchReports(1, debouncedSearch)}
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
                    <span className="ml-3 text-gray-600">Loading reports...</span>
                </div>
            )}

            {/* Table */}
            {/* Table (Desktop) */}
            {!loading && reports.length > 0 && (
                <>
                    {/* Desktop Table */}
                    <div className="hidden md:block overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableHeaderRow>
                                    <TableHeaderCell>Book Title</TableHeaderCell>
                                    <TableHeaderCell>Report</TableHeaderCell>
                                    <TableHeaderCell>Status</TableHeaderCell>
                                    <TableHeaderCell>Created At</TableHeaderCell>
                                    <TableHeaderCell align="center">Actions</TableHeaderCell>
                                </TableHeaderRow>
                            </TableHeader>
                            <TableBody>
                                {reports.map((report) => (
                                    <TableRow
                                        key={report._id}
                                        hover
                                        onClick={() =>
                                            router.push(`/dashboard/report/${report._id}`)
                                        }
                                    >
                                        <TableCell>{report.book?.title || "-"}</TableCell>
                                        <TableCell className="max-w-sm truncate">
                                            {report.report}
                                        </TableCell>
                                        <TableCell>
                                            {report.isRead ? (
                                                <span className="text-green-500 bg-green-50 text-sm px-3 py-0.5 rounded-full">
                                                    Read
                                                </span>
                                            ) : (
                                                <span className="text-yellow-500 bg-yellow-50 text-sm px-3 py-0.5 rounded-full">
                                                    Unread
                                                </span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {new Date(report.createdAt).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell align="center">
                                            <div
                                                className="flex space-x-2"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <ActionButton
                                                    icon={<Trash2 className="w-4 h-4" />}
                                                    onClick={() => handleDeleteClick(report)}
                                                    variant="danger"
                                                    title="Delete Report"
                                                />
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="block md:hidden space-y-4">
                        {reports.map((report) => (
                            <div
                                key={report._id}
                                className="bg-white rounded-lg shadow p-4 border hover:shadow-md transition cursor-pointer"
                                onClick={() => router.push(`/dashboard/report/${report._id}`)}
                            >
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-medium text-gray-900">
                                        {report.book?.title || "Untitled"}
                                    </h3>
                                    <span
                                        className={`text-xs px-2 py-1 rounded-full ${report.isRead
                                                ? "bg-green-50 text-green-600"
                                                : "bg-yellow-50 text-yellow-600"
                                            }`}
                                    >
                                        {report.isRead ? "Read" : "Unread"}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-700 line-clamp-2">
                                    {report.report}
                                </p>
                                <div className="flex justify-between items-center mt-3">
                                    <span className="text-xs text-gray-500">
                                        {new Date(report.createdAt).toLocaleDateString()}
                                    </span>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleDeleteClick(report)
                                        }}
                                        className="text-red-600 hover:text-red-800 text-sm flex items-center gap-1"
                                    >
                                        <Trash2 className="w-4 h-4" /> Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}


            {/* Empty */}
            {!loading && reports.length === 0 && (
                <div className="text-center py-12">
                    <h3 className="text-lg font-medium text-gray-900">No reports found</h3>
                    <p className="text-gray-600">Try adjusting your filters.</p>
                </div>
            )}

            {/* Delete Modal */}
            {showDeleteModal && reportToDelete && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                        <div className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">
                                Delete Report
                            </h3>
                            <p className="text-sm text-gray-600 mb-6">
                                Are you sure you want to delete this report for{" "}
                                <span className="font-semibold text-gray-900">
                                    {reportToDelete.book?.title}
                                </span>
                                ? This action cannot be undone.
                            </p>
                            <div className="flex items-center justify-end space-x-3">
                                <button
                                    onClick={handleDeleteCancel}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleDeleteConfirm}
                                    disabled={buttonLoading}
                                    className="px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-lg hover:bg-red-700 disabled:opacity-50"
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
                    getData={fetchReports}
                    debouncedSearchTerm={debouncedSearch}
                    name="reports"
                />
            )}
        </div>
    )
}

export default ReportsTable
