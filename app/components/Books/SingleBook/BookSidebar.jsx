import React from 'react';
import { Image as ImageIcon, CheckCircle, PenTool, XCircle, Users, Tag, BookOpen, MapPin, Heart, Star, ChevronsRight } from 'lucide-react';
import Image from 'next/image';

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

const BookSidebar = ({ book }) => {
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
            {book.bookCover ? (
                <div className='relative'>
                    <Image
                        src={book.bookCover}
                        alt={book.title}
                        fill
                        className="!relative !w-full !h-64 object-cover rounded-lg shadow-sm"
                    />
                </div>
            ) : (
                <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                    <ImageIcon className="w-12 h-12 text-gray-400" />
                </div>
            )}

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

                {book.spiceMoods?.length > 0 && (
                    <InfoSection title="Spice & Moods" icon={Heart}>
                        {renderArrayInfo(book.spiceMoods, 'comboName', 'bg-red-100 text-red-800')}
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