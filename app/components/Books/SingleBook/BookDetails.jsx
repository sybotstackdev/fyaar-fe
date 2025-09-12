import React from 'react';
import { FileText, RefreshCcw } from 'lucide-react';
import Button from '@/app/components/ui/Button'

const BookDetails = ({ book, setShowRegenerateModal }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 break-words">
                    {book.title}
                </h2>

                <Button
                    type="button"
                    variant="outline"
                    className="flex items-center justify-center px-3 py-2 text-sm sm:text-base"
                    onClick={() => setShowRegenerateModal(true)}
                >
                    <RefreshCcw className="w-4 h-4 mr-2" />
                    Regenerate
                </Button>
            </div>




            {book.description && (
                <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                        <FileText className="w-5 h-5 mr-2 text-gray-400" />
                        Description
                    </h3>
                    <div className="bg-gray-50 rounded-lg p-4 prose max-w-none">
                        <p className="text-gray-700 leading-relaxed text-sm">{book.description}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BookDetails;