import React from 'react';
import { FileText, RefreshCcw } from 'lucide-react';
import Button from '@/app/components/ui/Button'

const BookDetails = ({ book , setShowRegenerateModal }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">{book.title}</h2>
                        {/* ✅ Regenerate Book Button */}
                        <Button
              type="button"
              variant="outline"
              className="w-fit h-fit flex items-center justify-center"
              onClick={() => setShowRegenerateModal(true)}
            >
                <RefreshCcw className="w-4 h-4 mr-2" />
              Regenerate Book Details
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