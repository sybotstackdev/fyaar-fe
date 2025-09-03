import React from 'react';
import { Eye, Trash2 } from 'lucide-react';
import { ActionButton, BatchStatusBadge, BookStatusBadge } from '@/app/components/Layout/Table';

const SingleBatchCard = ({ book, onView }) => {

    return (
        <div
            className="bg-white border border-gray-200 rounded-lg p-4 mb-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
            <div className="flex items-center justify-between mb-3">
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-base truncate mb-1">
                        {book.title}
                    </h3>
                </div>
                <div className="flex items-center space-x-1 ml-2">
                    <ActionButton
                        icon={<Eye className="w-4 h-4" />}
                        onClick={() => onView(book)}
                        variant="primary"
                        title="View book"
                    />
                </div>
            </div>

            <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Status:</span>
                    <BookStatusBadge status={book.status} />
                </div>
                <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Title Status:</span>
                    <span className="text-gray-600" title={book.generationStatus.title.status}>
                        <BatchStatusBadge status={book.generationStatus.title.status} />
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Description Status:</span>
                    <span className="text-gray-600" title={book.generationStatus.description.status}>
                        <BatchStatusBadge status={book.generationStatus.description.status} />
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Cover Status:</span>
                    <span className="text-gray-600" title={book.generationStatus.cover.status}>
                        <BatchStatusBadge status={book.generationStatus.cover.status} />
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Tags Status:</span>
                    <span className="text-gray-600" title={book.generationStatus.tags.status}>
                        <BatchStatusBadge status={book.generationStatus.tags.status} />
                    </span>
                </div>
                <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Chapters Status:</span>
                    <span className="text-gray-600" title={book.generationStatus.chapters.status}>
                        <BatchStatusBadge status={book.generationStatus.chapters.status} />
                    </span>
                </div>
            </div>
        </div>
    );
};

export default SingleBatchCard;
