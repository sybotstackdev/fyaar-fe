'use client'
import React, { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Toast from '@/app/components/ui/Toast'
import { useCallback } from 'react'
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
import SingleBatchCard from '@/app/components/Batches/SingleBatchCard'
import Link from 'next/link'

const Page = () => {
    const params = useParams()
    const router = useRouter()
    const [batch, setBatch] = useState(null)
    const [toast, setToast] = useState(null)
    const [hasAttemptedFetch, setHasAttemptedFetch] = useState(false)

    const { loading: batchLoading, error: batchError, getSingleBatch } = useBatchService()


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
                .finally(() => {
                    setHasAttemptedFetch(true);
                });
        } else {
            setHasAttemptedFetch(true);
        }
    }, [params.id])

    const showToast = useCallback((message, type = 'success') => {
        setToast({ message, type })
    }, [])

    if (!hasAttemptedFetch || batchLoading) {
        return <Loader />
    }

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

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <Link href="/dashboard/books/batch" className="inline-flex items-center text-xs font-medium text-gray-600 hover:text-indigo-600 mb-2">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Back to Batches
                    </Link>
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{batch.name}</h1>
                </div>
            </div>

            {!batchLoading && (
                <>
                    <div className="hidden lg:block overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableHeaderRow>
                                    <TableHeaderCell className="min-w-[200px]">
                                        Book Name
                                    </TableHeaderCell>
                                    <TableHeaderCell className="min-w-[120px]">
                                        Status
                                    </TableHeaderCell>
                                    <TableHeaderCell className="min-w-[120px]">
                                        Title Status
                                    </TableHeaderCell>
                                    <TableHeaderCell className="min-w-[200px]">
                                        Description Status
                                    </TableHeaderCell>
                                    <TableHeaderCell className="min-w-[120px]">
                                        Cover Status
                                    </TableHeaderCell>
                                    <TableHeaderCell className="min-w-[120px]">
                                        Tags Status
                                    </TableHeaderCell>
                                    <TableHeaderCell className="min-w-[120px]">
                                        Chapters Status
                                    </TableHeaderCell>
                                    <TableHeaderCell align="center" className="min-w-[120px]">Actions</TableHeaderCell>
                                </TableHeaderRow>
                            </TableHeader>
                            <TableBody>
                                {batch.books.map((book) => (
                                    <TableRow
                                        key={book._id}
                                        hover
                                        className='cursor-pointer'
                                    >
                                        <TableCell>
                                            <span className="font-medium text-gray-900 truncate block">{book.title}</span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-gray-600">
                                                <BookStatusBadge status={book.status} />
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-gray-600">
                                                <BatchStatusBadge status={book.generationStatus.title.status} />
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <BatchStatusBadge status={book.generationStatus.description.status} />
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-gray-600">
                                                <BatchStatusBadge status={book.generationStatus.cover.status} />
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-gray-600">
                                                <BatchStatusBadge status={book.generationStatus.tags.status} />
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            <span className="text-sm text-gray-600">
                                                <BatchStatusBadge status={book.generationStatus.chapters.status} />
                                            </span>
                                        </TableCell>
                                        <TableCell align="center">
                                            <div
                                                className="flex items-center justify-start space-x-2"
                                                onClick={(e) => e.stopPropagation()}
                                            >
                                                <ActionButton
                                                    icon={<Eye className="w-4 h-4" />}
                                                    onClick={() => handleView(book)}
                                                    variant="primary"
                                                    title="View book"
                                                    disabled={batchLoading}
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
                        {batch.books.map((book) => (
                            <SingleBatchCard
                                key={book._id}
                                book={book}
                                onView={handleView}
                            />
                        ))}
                    </div>

                </>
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