import React from 'react';
import { Eye, Trash2 } from 'lucide-react';
import { ActionButton, BatchStatusBadge } from '@/app/components/Layout/Table';

const BatchCard = ({ batch, buttonLoading, onDelete }) => {

    return (
        <div
            className="bg-white border border-gray-200 rounded-lg p-4 mb-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-base truncate mb-1">
                        {batch.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-gray-500">
                            {new Date(batch.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                <div className="flex items-center space-x-1 ml-2">
                    <ActionButton
                        icon={<Eye className="w-4 h-4" />}
                        onClick={() => onView(batch)}
                        variant="primary"
                        title="View batch"
                        disabled={buttonLoading}
                    />
                    <ActionButton
                        icon={<Trash2 className="w-4 h-4" />}
                        onClick={() => onDelete(batch)}
                        variant="danger"
                        title="Delete batch"
                        disabled={buttonLoading}
                    />
                </div>
            </div>

            <div className="space-y-2 text-sm">
                <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Status:</span>
                    <BatchStatusBadge status={batch.status} />
                </div>
                <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Total Books:</span>
                    <span className="text-gray-600 truncate" title={batch.bookCount}>
                        {batch.bookCount || 0}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default BatchCard;
