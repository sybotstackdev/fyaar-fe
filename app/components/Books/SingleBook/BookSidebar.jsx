import React, { useState, useRef } from 'react';
import { Image as ImageIcon, CheckCircle, PenTool, XCircle, Users, Tag, BookOpen, MapPin, Heart, Star, ChevronsRight, UploadCloud, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useBooksApi } from '@/app/hooks/apiServiceHooks/useBooksApi';
import Link from 'next/link';

const InfoPill = ({ text, colorClass, icon: Icon }) => (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
        {Icon && <Icon className="w-4 h-4 mr-1.5" />}
        {text}
    </span>
);

const InfoSection = ({ title, children, icon: Icon }) => (
    <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4 border-t border-gray-200 first:border-t-0 first:pt-0 last:pb-0">
        <dt className="text-sm font-medium text-gray-600 flex items-center">
            <Icon className="w-4 h-4 mr-2 text-gray-500 flex-shrink-0" />
            {title}
        </dt>
        <dd className="mt-1 flex flex-wrap gap-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">
            {children}
        </dd>
    </div>
);

const BookSidebar = ({ book, onUpdate, showToast }) => {
    const { updateBookCover, buttonLoading } = useBooksApi();
    const fileInputRef = useRef(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleCoverClick = () => {
        if (isUploading) return;
        fileInputRef.current.click();
    };

    const handleFileChange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        if (file.size > 10 * 1024 * 1024) {
            showToast('File size cannot exceed 10MB.', 'error');
            return;
        }
        if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(file.type)) {
            showToast('Please select a valid image file (JPEG, JPG, PNG, WebP).', 'error');
            return;
        }

        setIsUploading(true);
        try {
            const response = await updateBookCover(book._id, file);
            if (response.success) {
                onUpdate(response.data);
            } else {
                showToast(response.message || 'Failed to update cover.', 'error');
            }
        } catch (error) {
            showToast(error.message || 'An unexpected error occurred.', 'error');
        } finally {
            setIsUploading(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };


    const getStatusColor = (status) => {
        switch (status) {
            case 'published': return 'bg-green-100 text-green-800';
            case 'draft': return 'bg-yellow-100 text-yellow-800';
            case 'unpublished': return 'bg-red-100 text-red-800';
            case 'archived': return 'bg-gray-100 text-gray-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'published': return CheckCircle;
            case 'unpublished': return XCircle;
            case 'draft': return PenTool;
            case 'archived': return XCircle;
            default: return CheckCircle;
        }
    };

    const renderArrayInfo = (items, key, colorClass) => {
        if (!items || items.length === 0) return <span className="text-sm text-gray-500">N/A</span>;
        return items.map((item, index) => (
            <span key={item._id || index} className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${colorClass}`}>
                {item[key]}
            </span>
        ));
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className='relative w-[200px] h-[300px] mx-auto rounded-lg overflow-hidden shadow-lg group'>
                <Image
                    src={book.bookCover || '/placeholder-image.png'}
                    alt={book.title}
                    fill
                    sizes="200px"
                    className="object-cover"
                />

                <Link
                    href={book.bookCover || '#'}
                    target="_blank"
                    className="absolute top-2 right-2 z-10 bg-black/40 text-white p-1.5 rounded-full hover:bg-black/60 transition-colors duration-200 opacity-0 group-hover:opacity-100"
                    aria-label="View Book Cover"
                    title="View Book Cover"
                >
                    <ExternalLink className="w-4 h-4" />
                </Link>

                {isUploading && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center transition-opacity duration-300">
                        <div className="flex flex-col items-center text-white">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                        </div>
                    </div>
                )}

                {!isUploading && (
                    <button
                        type="button"
                        onClick={handleCoverClick}
                        className="absolute bottom-0 left-0 right-0 w-full text-white bg-black/40 backdrop-blur-sm hover:bg-black/60 transition-colors duration-300 p-2 flex items-center justify-center"
                        aria-label="Update book cover"
                        title="Update book cover"
                    >
                        <UploadCloud className="w-4 h-4 mr-2" />
                        <span className="text-sm font-medium">Update Cover</span>
                    </button>
                )}

                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/png, image/jpeg, image/webp"
                    disabled={isUploading}
                />
            </div>

            <dl className="mt-6">
                <InfoSection title="Status" icon={getStatusIcon(book.status)}>
                    <InfoPill
                        text={book.status?.charAt(0).toUpperCase() + book.status?.slice(1)}
                        colorClass={getStatusColor(book.status)}
                    />
                </InfoSection>

                {book.authors?.length > 0 && (
                    <InfoSection title="Authors" icon={Users}>
                        {renderArrayInfo(book.authors, 'authorName', 'bg-blue-100 text-blue-800')}
                    </InfoSection>
                )}

                {book.genres?.length > 0 && (
                    <InfoSection title="Genres" icon={Tag}>
                        {renderArrayInfo(book.genres, 'title', 'bg-purple-100 text-purple-800')}
                    </InfoSection>
                )}

                {book.tags?.length > 0 && (
                    <InfoSection title="Tags" icon={Tag}>
                        {renderArrayInfo(book.tags, 'name', 'bg-green-100 text-green-800')}
                    </InfoSection>
                )}

                {book.plots?.length > 0 && (
                    <InfoSection title="Plots" icon={BookOpen}>
                        {renderArrayInfo(book.plots, 'title', 'bg-indigo-100 text-indigo-800')}
                    </InfoSection>
                )}

                {book.locations?.length > 0 && (
                    <InfoSection title="Locations" icon={MapPin}>
                        {renderArrayInfo(book.locations, 'name', 'bg-pink-100 text-pink-800')}
                    </InfoSection>
                )}

                {book.spiceLevels?.length > 0 && (
                    <InfoSection title="Spice Levels" icon={Heart}>
                        {renderArrayInfo(book.spiceLevels, 'comboName', 'bg-red-100 text-red-800')}
                    </InfoSection>
                )}

                {book.endings?.length > 0 && (
                    <InfoSection title="Endings" icon={Star}>
                        {renderArrayInfo(book.endings, 'optionLabel', 'bg-yellow-100 text-yellow-800')}
                    </InfoSection>
                )}

                {book.narrative?.length > 0 && (
                    <InfoSection title="Narrative" icon={ChevronsRight}>
                        {renderArrayInfo(book.narrative, 'optionLabel', 'bg-gray-200 text-gray-800')}
                    </InfoSection>
                )}
            </dl>
        </div>
    );
};

export default BookSidebar;