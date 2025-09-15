'use client'
import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Toast from '@/app/components/ui/Toast'
import NotFoundComp from '@/app/components/Common/NotFoundComp'
import Loader from '@/app/components/Common/Loader'
import { useBatchService } from '@/app/hooks/apiServiceHooks/useBatchService'
import { Eye, ArrowLeft } from 'lucide-react'
import {
    Table,
    TableHeader,
    TableHeaderRow,
    TableHeaderCell,
    TableBody,
    TableRow,
    TableCell,
    ActionButton,
    BatchStatusBadge,
    BookStatusBadge
} from '@/app/components/Layout/Table';
import Link from 'next/link'
import Button from '@/app/components/ui/Button'

const Page = () => {
    const params = useParams()
    const router = useRouter()
    const [batch, setBatch] = useState(null)
    const [toast, setToast] = useState(null)
    const [hasAttemptedFetch, setHasAttemptedFetch] = useState(false)
    const [showRegenerateModal, setShowRegenerateModal] = useState(false)

    const { loading: batchLoading, error: batchError, buttonLoading, getSingleBatch, regenerateBatch } = useBatchService()

    const fetchBatch = async (id) => {
        try {
            const batchResponse = await getSingleBatch(id)
            if (batchResponse?.success) {
                setBatch(batchResponse.data)
            } else {
                showToast(batchResponse?.message || 'Failed to load batch', 'error')
                setBatch(null)
            }
        } catch (error) {
            console.log("Error", error);
            showToast('An unexpected error occurred.', 'error')
        }
    }

    const handleView = (book) => {
        router.push(`/dashboard/books/view/${book._id}`)
    }

    useEffect(() => {
        if (params.id) {
            setHasAttemptedFetch(false);
            fetchBatch(params.id)
                .finally(() => setHasAttemptedFetch(true))
        } else {
            setHasAttemptedFetch(true);
        }
    }, [params.id])

    const showToast = useCallback((message, type = 'success') => {
        setToast({ message, type })
    }, [])

    // Aggregate details for batch
    const aggregatedDetails = useMemo(() => {
        if (!batch?.books) return {}

        const mapField = (field, subfield) =>
            [...new Set(batch.books.flatMap(b => (b[field] || []).map(x => x[subfield] || x.name || x.title || x.optionLabel || x.comboName)))]

        return {
            authors: mapField('authors', 'authorName'),
            genres: mapField('genres', 'name'),
            plots: mapField('plots', 'title'),
            narratives: mapField('narrative', 'optionLabel'),
            spiceLevels: mapField('spiceLevels', 'comboName'),
            endings: mapField('endings', 'optionLabel'),
            locations: mapField('locations', 'name')
        }
    }, [batch])

    if (!hasAttemptedFetch || batchLoading) return <Loader />

    if (batchError || !batch) {
        return (
            <NotFoundComp
                error={batchError}
                message={batchError || "The batch you're looking for doesn't exist or has been removed."}
                backUrl={'/dashboard/books/batch'}
                variant="primary"
                title="Error Loading Batch"
                backText="Back to Batches"
            />
        )
    }

    const handleRegenarateBatch = async () => {
        try {
            const res = await regenerateBatch(batch._id)
            if (res.success == true) {
                showToast(res.message || "Your data is updated", 'success')
            }
        } catch (error) {
            console.log(error)
        } finally {
            setShowRegenerateModal(false)
        }

    }

    const handleCancelRegenarate = () => {
        setShowRegenerateModal(false)
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <Link
                        href="/dashboard/books/batch"
                        className="inline-flex items-center text-xs font-medium text-gray-600 hover:text-indigo-600 mb-2"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Batches
                    </Link>
                </div>
            </div>

            {/* Batch Details Section */}
            <div className="bg-white rounded-lg p-6 border shadow-sm">
                <div className='flex justify-between'>
                    <h2 className="text-lg font-semibold text-gray-800 mb-4">Batch Details</h2>
                    <Button variant='outline' onClick={() => setShowRegenerateModal(true)}>Regenerate</Button>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 text-sm">
                    <div>
                        <dt className="font-medium text-gray-500">Batch Name</dt>
                        <dd className="text-gray-900 break-words">{batch.name}</dd>
                    </div>
                    <div>
                        <dt className="font-medium text-gray-500">Status</dt>
                        <dd>
                            <span className="inline-block px-2 py-1 text-xs font-medium rounded bg-green-100 text-green-700">
                                {batch.status}
                            </span>
                        </dd>
                    </div>
                    <div>
                        <dt className="font-medium text-gray-500">Books Count</dt>
                        <dd className="text-gray-900">{batch.bookCount}</dd>
                    </div>
                    <div>
                        <dt className="font-medium text-gray-500">Authors</dt>
                        <dd>
                            {aggregatedDetails.authors.map((author) => (
                                <span
                                    key={author}
                                    className="inline-block px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-700 mr-1 mb-1"
                                >
                                    {author}
                                </span>
                            ))}
                        </dd>
                    </div>
                    <div>
                        <dt className="font-medium text-gray-500">Genres</dt>
                        <dd>
                            {aggregatedDetails.genres.map((genre) => (
                                <span
                                    key={genre}
                                    className="inline-block px-2 py-1 text-xs font-medium rounded bg-purple-100 text-purple-700 mr-1 mb-1"
                                >
                                    {genre}
                                </span>
                            ))}
                        </dd>
                    </div>
                    <div>
                        <dt className="font-medium text-gray-500">Plots</dt>
                        <dd>
                            {aggregatedDetails.plots.map((plot) => (
                                <span
                                    key={plot}
                                    className="inline-block px-2 py-1 text-xs font-medium rounded bg-blue-100 text-blue-700 mr-1 mb-1"
                                >
                                    {plot}
                                </span>
                            ))}
                        </dd>
                    </div>
                    <div>
                        <dt className="font-medium text-gray-500">Narratives</dt>
                        <dd>
                            {aggregatedDetails.narratives.map((narrative) => (
                                <span
                                    key={narrative}
                                    className="inline-block px-2 py-1 text-xs font-medium rounded bg-gray-100 text-gray-800 mr-1 mb-1"
                                >
                                    {narrative}
                                </span>
                            ))}
                        </dd>
                    </div>
                    <div>
                        <dt className="font-medium text-gray-500">Spice Levels</dt>
                        <dd>
                            {aggregatedDetails.spiceLevels.map((spice) => (
                                <span
                                    key={spice}
                                    className="inline-block px-2 py-1 text-xs font-medium rounded bg-red-100 text-red-700 mr-1 mb-1"
                                >
                                    {spice}
                                </span>
                            ))}
                        </dd>
                    </div>
                    <div>
                        <dt className="font-medium text-gray-500">Endings</dt>
                        <dd>
                            {aggregatedDetails.endings.map((ending) => (
                                <span
                                    key={ending}
                                    className="inline-block px-2 py-1 text-xs font-medium rounded bg-yellow-100 text-yellow-700 mr-1 mb-1"
                                >
                                    {ending}
                                </span>
                            ))}
                        </dd>
                    </div>
                    <div>
                        <dt className="font-medium text-gray-500">Locations</dt>
                        <dd>
                            {aggregatedDetails.locations?.map((loc) => (
                                <span
                                    key={loc}
                                    className="inline-block px-2 py-1 text-xs font-medium rounded bg-red-100 text-red-700 mr-1 mb-1"
                                >
                                    {loc}
                                </span>
                            )) || '-'}
                        </dd>
                    </div>
                </dl>
            </div>


            {/* Books Table */}
            {!batchLoading && (
                <div className="space-y-4">
                    {/* Desktop Table */}
                    <div className="hidden lg:block overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableHeaderRow>
                                    <TableHeaderCell className="min-w-[200px]">Book Name</TableHeaderCell>
                                    <TableHeaderCell className="min-w-[120px]">Status</TableHeaderCell>
                                    <TableHeaderCell className="min-w-[120px]">Title</TableHeaderCell>
                                    <TableHeaderCell className="min-w-[150px]">Description</TableHeaderCell>
                                    <TableHeaderCell className="min-w-[120px]">Cover</TableHeaderCell>
                                    <TableHeaderCell className="min-w-[120px]">Tags</TableHeaderCell>
                                    <TableHeaderCell className="min-w-[120px]">Chapters</TableHeaderCell>
                                    <TableHeaderCell align="center" className="min-w-[120px]">Actions</TableHeaderCell>
                                </TableHeaderRow>
                            </TableHeader>
                            <TableBody>
                                {batch.books.map((book) => (
                                    <TableRow key={book._id} hover>
                                        <TableCell>{book.title}</TableCell>
                                        <TableCell><BookStatusBadge status={book.status} /></TableCell>
                                        <TableCell><BatchStatusBadge status={book.generationStatus.title.status} /></TableCell>
                                        <TableCell><BatchStatusBadge status={book.generationStatus.description.status} /></TableCell>
                                        <TableCell><BatchStatusBadge status={book.generationStatus.cover.status} /></TableCell>
                                        <TableCell><BatchStatusBadge status={book.generationStatus.tags.status} /></TableCell>
                                        <TableCell><BatchStatusBadge status={book.generationStatus.chapters.status} /></TableCell>
                                        <TableCell align="center">
                                            <ActionButton
                                                icon={<Eye className="w-4 h-4" />}
                                                onClick={() => handleView(book)}
                                                variant="primary"
                                                title="View book"
                                                disabled={batchLoading}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>

                    {/* Mobile Cards */}
                    <div className="lg:hidden space-y-4">
                        {batch.books.map((book) => (
                            <div key={book._id} className="bg-white p-4 rounded-lg border shadow-sm">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-semibold text-gray-800">{book.title}</h3>
                                    <BookStatusBadge status={book.status} />
                                </div>
                                <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                                    {Object.entries(book.generationStatus).map(([key, value]) => (
                                        <div key={key} className="flex flex-col p-2 bg-gray-50 rounded-md">
                                            <span className="font-medium capitalize">{key}</span>
                                            <BatchStatusBadge status={value.status} />
                                            {value.errorMessage && (
                                                <span className="text-red-500 text-[10px]">{value.errorMessage}</span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-3">
                                    <ActionButton
                                        icon={<Eye className="w-4 h-4" />}
                                        onClick={() => handleView(book)}
                                        variant="primary"
                                        title="View book"
                                        disabled={batchLoading}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showRegenerateModal && batch && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
                        <div className="p-6">
                            <div className="flex items-center mb-4">
                                <div className="flex-shrink-0">
                                    <svg className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                    </svg>

                                </div>
                                <div className="ml-3">
                                    <h3 className="text-lg font-medium text-gray-900">Regenarate Instruction</h3>
                                </div>
                            </div>
                            <div className="mb-6">
                                <p className="text-sm text-gray-600">
                                    Click on Regenerate to Start the Regenaration of <span className="font-semibold text-gray-900">"{batch.name}"</span>.
                                </p>
                            </div>
                            <div className="flex items-center justify-end space-x-3">
                                <button
                                    onClick={handleCancelRegenarate}
                                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <Button
                                    variant='primary'
                                    onClick={handleRegenarateBatch}
                                    disabled={buttonLoading}
                                    className="px-4 py-2 text-sm font-medium text-white border border-transparent rounded-lg focus:outline-none transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {buttonLoading ? 'Regenarating...' : 'Regenarete'}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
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
