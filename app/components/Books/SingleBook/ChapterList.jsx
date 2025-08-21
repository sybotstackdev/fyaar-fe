import React, { useState } from 'react';
import { Book, Plus, Edit, Trash2, ChevronDown } from 'lucide-react';
import Button from '../../ui/Button';
import SideModal from '../../ui/SideModal';
import ChapterForm from './ChapterForm';

const ChapterList = ({ bookId, chapters, loading, error, onSuccess, showToast }) => {
    const [expandedChapterId, setExpandedChapterId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [selectedChapter, setSelectedChapter] = useState(null);
    const [isEdit, setIsEdit] = useState(false);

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

    const handleFormSuccess = (chapterData) => {
        onSuccess(chapterData);
        setShowModal(false);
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
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-800 flex items-center">
                        <Book className="w-6 h-6 mr-3 text-gray-400" />
                        Chapters ({chapters?.length || 0})
                    </h3>
                    <Button type="button" variant="primary" onClick={handleAddClick} className='inline-flex items-center'>
                        <Plus className="w-4 h-4 mr-1" />
                        Add Chapter
                    </Button>
                </div>

                {chapters && chapters.length > 0 ? (
                    <ul className="space-y-3">
                        {chapters.sort((a, b) => a.order - b.order).map(chapter => {
                            const isExpanded = expandedChapterId === chapter._id;
                            return (
                                <li key={chapter._id} className="bg-gray-50 rounded-lg overflow-hidden transition-all duration-300">
                                    <div
                                        className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-100"
                                        onClick={() => handleToggleChapter(chapter._id)}
                                    >
                                        <div className="flex items-center">
                                            <ChevronDown
                                                className={`w-5 h-5 mr-3 text-gray-400 transform transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                                            />
                                            <p className="font-semibold text-gray-800">{chapter.title}</p>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <button type="button" onClick={(e) => handleEditClick(e, chapter)} title="Edit" className="p-2 text-gray-500 hover:text-indigo-600 rounded-full hover:bg-gray-200">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button type="button" title="Delete" className="p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-gray-200">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                    {isExpanded && (
                                        <div className="p-4 border-t border-gray-200 prose max-w-none">
                                            <p className="text-gray-700 whitespace-pre-wrap">{chapter.content}</p>
                                        </div>
                                    )}
                                </li>
                            )
                        })}
                    </ul>
                ) : (
                    <div className="text-center py-10 border-2 border-dashed border-gray-200 rounded-lg">
                        <p className="text-gray-500">No chapters have been added to this book yet.</p>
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
        </>
    );
};

export default ChapterList;
