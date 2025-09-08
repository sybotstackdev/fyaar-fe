import React, { useState } from 'react';
import { Book, Plus, Edit, Trash2, ChevronDown, Copy } from 'lucide-react';
import Button from '../../ui/Button';
import SideModal from '../../ui/SideModal';
import ChapterForm from './ChapterForm';
import { useBookChaptersApi } from '@/app/hooks/apiServiceHooks/useBookChaptersApi';

const ChapterList = ({ bookId, chapters, loading, error, onSuccess, showToast, onDeleteSuccess }) => {
    const [expandedChapterId, setExpandedChapterId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedChapter, setSelectedChapter] = useState(null);
    const [isEdit, setIsEdit] = useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [chapterToDelete, setChapterToDelete] = useState(null);

    const { deleteChapter, buttonLoading: deleteLoading } = useBookChaptersApi();

    const handleToggleChapter = (chapterId) => {
        setExpandedChapterId(prevId => (prevId === chapterId ? null : chapterId));
    };

    const handleAddClick = () => {
        setSelectedChapter(null);
        setIsEdit(false);
        setShowModal(true);
    };

    const handleEditClick = (e, chapter) => {
        e.stopPropagation();
        setSelectedChapter(chapter);
        setIsEdit(true);
        setShowModal(true);
    };

    const handleDeleteClick = (e, chapter) => {
        e.stopPropagation();
        setChapterToDelete(chapter);
        setShowDeleteConfirm(true);
    };

    const handleConfirmDelete = async () => {
        if (!chapterToDelete) return;

        const response = await deleteChapter(chapterToDelete._id);

        if (response.success) {
            showToast('Chapter deleted successfully', 'success');
            onDeleteSuccess(chapterToDelete._id);
        } else {
            showToast(response.message || 'Failed to delete chapter.', 'error');
        }

        setShowDeleteConfirm(false);
        setChapterToDelete(null);
    };

    const handleCancelDelete = () => {
        setShowDeleteConfirm(false);
        setChapterToDelete(null);
    };

    const handleFormSuccess = (chapterData) => {
        onSuccess(chapterData);
        setShowModal(false);
    };

    // ✅ Copy all chapters with titles & content
    const handleCopyAll = () => {
        if (!chapters || chapters.length === 0) {
            showToast('No chapters to copy', 'error');
            return;
        }

        const textToCopy = chapters
            .sort((a, b) => a.order - b.order)
            .map((ch, i) => `Chapter ${i + 1}: ${ch.title}\n\n${ch.content}`)
            .join('\n\n---\n\n');

        navigator.clipboard.writeText(textToCopy)
            .then(() => showToast('All chapters copied to clipboard!', 'success'))
            .catch(() => showToast('Failed to copy chapters.', 'error'));
    };

    if (loading) {
        return (
            <div className="text-center py-8">
                <p>Loading chapters...</p>
            </div>
        );
    }

    if (error) {
        return <div className="text-center py-8 text-red-600">Error loading chapters: {error}</div>;
    }

    return (
        <>
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center">
                        <Book className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-gray-400 flex-shrink-0" />
                        <span className="break-words">Chapters ({chapters?.length || 0})</span>
                    </h3>
                    <div className="flex gap-2 w-full sm:w-auto">
                        <Button 
                            type="button" 
                            variant="secondary"
                            onClick={handleCopyAll}
                            className="inline-flex items-center w-full sm:w-auto justify-center"
                        >
                            <Copy className="w-4 h-4 mr-1 flex-shrink-0" />
                            <span className="hidden sm:inline">Copy All</span>
                            <span className="sm:hidden">Copy</span>
                        </Button>
                        <Button 
                            type="button" 
                            variant="primary" 
                            onClick={handleAddClick} 
                            className='inline-flex items-center w-full sm:w-auto justify-center'
                        >
                            <Plus className="w-4 h-4 mr-1 flex-shrink-0" />
                            <span className="hidden sm:inline">Add Chapter</span>
                            <span className="sm:hidden">Add</span>
                        </Button>
                    </div>
                </div>

                {chapters && chapters.length > 0 ? (
                    <ul className="space-y-3">
                        {chapters.sort((a, b) => a.order - b.order).map(chapter => {
                            const isExpanded = expandedChapterId === chapter._id;
                            return (
                                <li key={chapter._id} className="bg-gray-50 rounded-lg overflow-hidden transition-all duration-300">
                                    <div
                                        className="p-3 sm:p-4 flex items-center justify-between cursor-pointer hover:bg-gray-100"
                                        onClick={() => handleToggleChapter(chapter._id)}
                                    >
                                        <div className="flex items-center min-w-0 flex-1">
                                            <ChevronDown
                                                className={`w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-gray-400 transform transition-transform duration-300 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
                                            />
                                            <p className="font-semibold text-gray-800 text-sm sm:text-base truncate">{chapter.title}</p>
                                        </div>
                                        <div className="flex items-center space-x-1 sm:space-x-2 ml-2">
                                            <button 
                                                type="button" 
                                                onClick={(e) => handleEditClick(e, chapter)} 
                                                title="Edit" 
                                                className="p-1.5 sm:p-2 text-gray-500 hover:text-indigo-600 rounded-full hover:bg-gray-200 flex-shrink-0"
                                            >
                                                <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            </button>
                                            <button 
                                                type="button" 
                                                onClick={(e) => handleDeleteClick(e, chapter)} 
                                                title="Delete" 
                                                className="p-1.5 sm:p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-gray-200 flex-shrink-0"
                                            >
                                                <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    {isExpanded && (
                                        <div className="p-3 sm:p-4 border-t border-gray-200 prose max-w-none">
                                            <p className="text-gray-700 whitespace-pre-wrap text-sm leading-relaxed">{chapter.content}</p>
                                        </div>
                                    )}
                                </li>
                            )
                        })}
                    </ul>
                ) : (
                    <div className="text-center py-8 sm:py-10 border-2 border-dashed border-gray-200 rounded-lg">
                        <p className="text-gray-500 text-sm sm:text-base px-4">No chapters have been added to this book yet.</p>
                    </div>
                )}
            </div>

            {showModal && (
                <SideModal setShow={setShowModal} title={isEdit ? "Edit Chapter" : "Add New Chapter"}>
                    <ChapterForm
                        bookId={bookId}
                        isEdit={isEdit}
                        chapterData={selectedChapter}
                        onSuccess={handleFormSuccess}
                        showToast={showToast}
                        setShowModal={setShowModal}
                    />
                </SideModal>
            )}
            
            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div 
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                    onClick={handleCancelDelete}
                >
                    <div 
                        className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-md mx-auto shadow-lg"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="mb-4">
                            <h3 className="text-lg font-medium text-gray-900">Delete Chapter</h3>
                        </div>
                        <div className="mb-6">
                            <p className="text-sm text-gray-500">
                                Are you sure you want to delete <strong>"{chapterToDelete?.title}"</strong>? This action cannot be undone.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row justify-end gap-3 sm:space-x-3 sm:space-y-0 space-y-2">
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={handleCancelDelete}
                                className="w-full sm:w-auto px-4 py-2"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="button"
                                variant="danger"
                                onClick={handleConfirmDelete}
                                className="w-full sm:w-auto px-4 py-2"
                                disabled={deleteLoading}
                            >
                                {deleteLoading ? 'Deleting...' : 'Delete'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ChapterList;
