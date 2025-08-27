import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import { StatusBadge } from '@/app/components/Layout/Table';

const CategoryCard = ({ category, onEdit, onDelete, onSelect }) => {
    const handleActionClick = (e, action) => {
        e.stopPropagation();
        action();
    };

    return (
        <div
            className="bg-white border border-gray-200 rounded-lg p-4 mb-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => onSelect(category)}
        >
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 text-base truncate mb-1">
                        {category.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-gray-500">
                            {new Date(category.createdAt).toLocaleDateString()}
                        </span>
                    </div>
                </div>
                <div className="flex items-center space-x-1 ml-2">
                    <button
                        onClick={(e) => handleActionClick(e, () => onEdit(category))}
                        className="p-1.5 text-gray-500 hover:text-indigo-600 rounded-full hover:bg-gray-100"
                        title="Edit category"
                    >
                        <Edit className="w-4 h-4" />
                    </button>
                    <button
                        onClick={(e) => handleActionClick(e, () => onDelete(category))}
                        className="p-1.5 text-gray-500 hover:text-red-600 rounded-full hover:bg-gray-100"
                        title="Delete category"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <div className="space-y-2 text-sm">
                <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Status:</span>
                    <StatusBadge status={category.isActive} />
                </div>
                <div className="flex items-center">
                    <span className="font-medium text-gray-700 w-16 flex-shrink-0">Total Books:</span>
                    <span className="text-gray-600 truncate" title={category.bookCount}>
                        {category.bookCount || 0}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default CategoryCard;
