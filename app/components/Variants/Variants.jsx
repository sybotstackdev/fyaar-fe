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
    ActionButton,
} from "../Layout/Table"
import { useGenresApi } from "@/app/hooks/apiServiceHooks/useGenresApi"
import { useRouter } from "next/navigation"
import Button from "../ui/Button"
import SideModal from "../ui/SideModal"
import GenreVariantForm from "../Genres/GenreVariantForm"
import Select from "../ui/Select"

const VariantsTable = () => {
    const { GetGenreVariants, deleteGenreVariant } = useGenresApi()
    const [variants, setVariants] = useState([])
    const [pagination, setPagination] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // query states
    const [searchTerm, setSearchTerm] = useState("")
    const [debouncedSearch, setDebouncedSearch] = useState("")
    const [limit, setLimit] = useState(5)
    const [filter , setFilter] = useState("")

    // delete states
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [variantToDelete, setVariantToDelete] = useState(null)
    const [buttonLoading, setButtonLoading] = useState(false)

    // modal states for add/edit
    const [showModal, setShowModal] = useState(false)
    const [isEdit, setIsEdit] = useState(false)
    const [selectedVariant, setSelectedVariant] = useState(null)

    const router = useRouter()

    // debounce effect for searchTerm
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(searchTerm)
        }, 500)
        return () => clearTimeout(handler)
    }, [searchTerm])

    const fetchVariants = async (page = 1, search = "") => {
        try {
            setLoading(true)
            const res = await GetGenreVariants({
                page,
                limit,
                search,
                filter
            })
            setVariants(res.data.data || [])
            setPagination(res.data.pagination)
            setError(null)
        } catch (err) {
            setError(err.message || "Failed to fetch variants")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchVariants(1, debouncedSearch)
    }, [debouncedSearch, limit , filter])

    const handleDeleteClick = (variant) => {
        setVariantToDelete(variant)
        setShowDeleteModal(true)
    }

    const handleDeleteCancel = () => {
        setShowDeleteModal(false)
        setVariantToDelete(null)
    }

    const handleDeleteConfirm = async () => {
        if (!variantToDelete) return
        try {
            setButtonLoading(true)
            await deleteGenreVariant(variantToDelete._id)
            fetchVariants(1, debouncedSearch)
            handleDeleteCancel()
        } catch (err) {
            console.error("Delete failed:", err)
            alert("Failed to delete variant")
        } finally {
            setButtonLoading(false)
        }
    }

    // ✅ Handle add / edit
    const handleAddVariant = () => {
        setIsEdit(false)
        setSelectedVariant(null)
        setShowModal(true)
    }

    const handleEditVariant = (variant) => {
        setIsEdit(true)
        setSelectedVariant(variant)
        setShowModal(true)
    }

    const handleFormSuccess = () => {
        setShowModal(false)
        fetchVariants(1, debouncedSearch)
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Genre Variants</h1>
                    <p className="text-gray-600 mt-1">View and manage all genre variants</p>
                </div>

                <Button variant="primary" className="h-fit" onClick={handleAddVariant}>
                    Add Variant
                </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
                {/* Search */}
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search by variant name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div>
                    <Select
                    value={filter}
                     options={[{ value: "", label: "All", disabled: false },{ value: "Title", label: "Title", disabled: false }, { value: "Description", label: "Description", disabled: false }]}
                     onChange={(e) => setFilter(e.target.value)}>
                        <option disabled>Sort</option>
                        <option value="Title">Title</option>
                        <option value="Description">Description</option>
                    </Select>
                </div>

            </div>

            {/* Error */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-700">{error}</p>
                    <button
                        onClick={() => fetchVariants(1, debouncedSearch)}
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
                    <span className="ml-3 text-gray-600">Loading variants...</span>
                </div>
            )}

            {/* Table */}
            {!loading && variants.length > 0 && (
                <>
                    {/* Desktop Table */}
                    <div className="hidden md:block overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableHeaderRow>
                                    <TableHeaderCell>Name</TableHeaderCell>
                                    <TableHeaderCell>Description</TableHeaderCell>
                                    <TableHeaderCell>Created At</TableHeaderCell>
                                    <TableHeaderCell align="center">Actions</TableHeaderCell>
                                </TableHeaderRow>
                            </TableHeader>
                            <TableBody>
                                {variants.map((variant) => (
                                    <TableRow key={variant._id} hover onClick={() => router.push(`/dashboard/settings/variants/${variant._id}`)}>
                                        <TableCell>{variant.name}</TableCell>
                                        <TableCell className="max-w-sm truncate">
                                            {variant.description || "-"}
                                        </TableCell>
                                        <TableCell>
                                            {new Date(variant.createdAt).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell align="center">
                                            <div
                                                className="flex space-x-2"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <ActionButton
                                                    icon={<Trash2 className="w-4 h-4" />}
                                                    onClick={() => handleDeleteClick(variant)}
                                                    variant="danger"
                                                    title="Delete Variant"
                                                />
                                                <ActionButton
                                                    onClick={() => handleEditVariant(variant)}
                                                    title="Edit Variant"
                                                >
                                                    ✏️
                                                </ActionButton>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="block md:hidden space-y-4">
                        {variants.map((variant) => (
                            <div
                                key={variant._id}
                                className="bg-white rounded-lg shadow p-4 border hover:shadow-md transition"
                            >
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-medium text-gray-900">
                                        {variant.name || "Untitled"}
                                    </h3>
                                    <button
                                        onClick={() => handleEditVariant(variant)}
                                        className="text-indigo-600 hover:text-indigo-800 text-sm"
                                    >
                                        Edit
                                    </button>
                                </div>
                                <p className="text-sm text-gray-700 line-clamp-2">
                                    {variant.description}
                                </p>
                                <div className="flex justify-between items-center mt-3">
                                    <span className="text-xs text-gray-500">
                                        {new Date(variant.createdAt).toLocaleDateString()}
                                    </span>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation()
                                            handleDeleteClick(variant)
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
            {!loading && variants.length === 0 && (
                <div className="text-center py-12">
                    <h3 className="text-lg font-medium text-gray-900">No variants found</h3>
                    <p className="text-gray-600">Try adjusting your filters.</p>
                </div>
            )}

            {/* ✅ Add/Edit Modal */}
            {showModal && (
                <SideModal setShow={setShowModal} title={isEdit ? "Edit Variant" : "Add Variant"}>
                    <GenreVariantForm
                        variantData={selectedVariant}
                        isEdit={isEdit}
                        onSuccess={handleFormSuccess}
                        setShowModal={setShowModal}
                    />
                </SideModal>
            )}

            {/* Delete Modal */}
            {showDeleteModal && variantToDelete && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                        <div className="p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">
                                Delete Variant
                            </h3>
                            <p className="text-sm text-gray-600 mb-6">
                                Are you sure you want to delete variant{" "}
                                <span className="font-semibold text-gray-900">
                                    {variantToDelete.name}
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
                    getData={fetchVariants}
                    debouncedSearchTerm={debouncedSearch}
                    name="variants"
                />
            )}
        </div>
    )
}

export default VariantsTable
