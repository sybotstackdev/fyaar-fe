import React, { useState } from 'react';
import { Book, Plus, Edit, Trash2, ChevronDown } from 'lucide-react';
import Button from '@/app/components/ui/Button';
import SideModal from '@/app/components/ui/SideModal';
import GenreVariantForm from './GenreVariantForm'; // Using the new form
import { useGenresApi } from '@/app/hooks/apiServiceHooks/useGenresApi';
import ConfirmationModal from '../ui/ConfirmationModal';

const GenreVariant = ({ genreId, variants, loading, error, onSuccess, showToast, onDeleteSuccess }) => {
    const [expandedVariantId, setExpandedVariantId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [isEdit, setIsEdit] = useState(false);
    const [variantToDelete, setVariantToDelete] = useState(null);

    const { deleteGenreVariant, buttonLoading: deleteLoading } = useGenresApi();

    const handleToggleVariant = (variantId) => {
        setExpandedVariantId(prevId => (prevId === variantId ? null : variantId));
    };

    const handleAddClick = () => {
        setSelectedVariant(null);
        setIsEdit(false);
        setShowModal(true);
    };

    const handleEditClick = (e, variant) => {
        e.stopPropagation();
        setSelectedVariant(variant);
        setIsEdit(true);
        setShowModal(true);
    };

    const handleDeleteClick = (e, variant) => {
        e.stopPropagation();
        setVariantToDelete(variant);
    };

    const handleConfirmDelete = async () => {
        if (!variantToDelete) return;

        const response = await deleteGenreVariant(genreId, variantToDelete._id);

        if (response.success) {
            showToast('Variant deleted successfully', 'success');
            onDeleteSuccess(variantToDelete._id);
        } else {
            showToast(response.message || 'Failed to delete variant.', 'error');
        }

        setVariantToDelete(null);
    };

    const handleCancelDelete = () => {
        setVariantToDelete(null);
    };

    const handleFormSuccess = (variantData) => {
        const successMessage = isEdit ? 'Variant updated successfully' : 'Variant added successfully';
        showToast(successMessage, 'success');
        onSuccess(variantData);
        setShowModal(false);
    };

    if (loading) {
        return <div className="text-center py-8"><p>Loading variants...</p></div>;
    }

    if (error) {
        return <div className="text-center py-8 text-red-600">Error loading variants: {error}</div>;
    }

    return (
        <>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center">
                        <Book className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-gray-400 flex-shrink-0" />
                        <span className="break-words">Genre Variants ({variants?.length || 0})</span>
                    </h3>
                    <Button type="button" variant="primary" onClick={handleAddClick} className='inline-flex items-center w-full sm:w-auto justify-center'>
                        <Plus className="w-4 h-4 mr-1 flex-shrink-0" />
                        <span className="hidden sm:inline">Add Variant</span>
                        <span className="sm:hidden">Add</span>
                    </Button>
                </div>

                {variants && variants.length > 0 ? (
                    <ul className="space-y-3">
                        {variants.map(variant => {
                            const isExpanded = expandedVariantId === variant._id;
                            return (
                                <li key={variant._id} className="bg-gray-50 rounded-lg overflow-hidden transition-all duration-300">
                                    <div className="p-3 sm:p-4 flex items-center justify-between cursor-pointer hover:bg-gray-100" onClick={() => handleToggleVariant(variant._id)}>
                                        <div className="flex items-center min-w-0 flex-1">
                                            <ChevronDown className={`w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-gray-400 transform transition-transform duration-300 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`} />
                                            <p className="font-semibold text-gray-800 text-sm sm:text-base truncate">{variant.name}</p>
                                        </div>
                                        <div className="flex items-center space-x-1 sm:space-x-2 ml-2">
                                            <button type="button" onClick={(e) => handleEditClick(e, variant)} title="Edit" className="p-1.5 sm:p-2 text-gray-500 hover:text-indigo-600 rounded-full hover:bg-gray-200 flex-shrink-0">
                                                <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            </button>
                                            <button type="button" onClick={(e) => handleDeleteClick(e, variant)} title="Delete" className="p-1.5 sm:p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-gray-200 flex-shrink-0">
                                                <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    {isExpanded && (
                                        <div className="p-3 sm:p-4 border-t border-gray-200 prose max-w-none">
                                            <p className="text-gray-700 whitespace-pre-wrap text-sm leading-relaxed">{variant.description}</p>
                                        </div>
                                    )}
                                </li>
                            )
                        })}
                    </ul>
                ) : (
                    <div className="text-center py-8 sm:py-10 border-2 border-dashed border-gray-200 rounded-lg">
                        <p className="text-gray-500 text-sm sm:text-base px-4">No variants have been added to this genre yet.</p>
                    </div>
                )}
            </div>
            {showModal && (
                <SideModal setShow={setShowModal} title={isEdit ? "Edit Variant" : "Add New Variant"}>
                    <GenreVariantForm
                        genreId={genreId}
                        isEdit={isEdit}
                        variantData={selectedVariant}
                        onSuccess={handleFormSuccess}
                        showToast={showToast}
                        setShowModal={setShowModal}
                    />
                </SideModal>
            )}
            
            {/* Confirmation Modal for deleting variant */}
            <ConfirmationModal
                isOpen={!!variantToDelete}
                onClose={handleCancelDelete}
                onConfirm={handleConfirmDelete}
                title="Remove Variant from Genre"
                isConfirming={deleteLoading}
                confirmText="Remove"
                confirmButtonVariant="danger"
            >
                {variantToDelete && (
                    <p>
                        Are you sure you want to remove <span className="font-semibold">"{variantToDelete.name}"</span> from this genre?
                    </p>
                )}
            </ConfirmationModal>

        </>
    );
};

export default GenreVariant;
