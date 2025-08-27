import React from 'react';
import Image from 'next/image';
import { CheckCircle, Circle } from 'lucide-react';

const BookCard = ({ book, isSelected, onToggle }) => (
    <div
        onClick={onToggle}
        className={`relative cursor-pointer rounded-lg overflow-hidden group border-2 ${isSelected ? 'border-indigo-600' : 'border-transparent hover:border-indigo-400'} transition-all duration-200`}
    >
        <div className="aspect-[2/3] relative">
            <Image
                src={book.bookCover || '/placeholder.jpg'}
                alt={book.title}
                fill
                className="object-cover"
            />
            <div className="absolute inset-0 group-hover:bg-opacity-40 transition-opacity duration-200" />
        </div>
        <div className="absolute top-2 right-2">
            {isSelected ? (
                <CheckCircle className="w-6 h-6 text-white bg-indigo-600 rounded-full" />
            ) : (
                <Circle className="w-6 h-6 text-gray-300 bg-black bg-opacity-40 rounded-full group-hover:text-white" />
            )}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black via-black/70 to-transparent">
            <h3 className="text-xs font-semibold text-white truncate">{book.title}</h3>
        </div>
    </div>
);

const SelectableBookList = ({ books, loading, selectedBookIds, onSelectionChange }) => {
    const handleToggle = (bookId) => {
        const newSelection = selectedBookIds.includes(bookId)
            ? selectedBookIds.filter(id => id !== bookId)
            : [...selectedBookIds, bookId];
        onSelectionChange(newSelection);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-10">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-600"></div>
                <span className="ml-3 text-gray-600">Loading books...</span>
            </div>
        );
    }

    if (!loading && books.length === 0) {
        return (
            <div className="text-center py-10 border-2 border-dashed border-gray-300 rounded-lg">
                <h3 className="text-sm font-medium text-gray-900">No Books Found</h3>
                <p className="text-sm text-gray-500 mt-1">Please select genres or tags to find relevant books.</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4">
            {books.map(book => (
                <BookCard
                    key={book._id}
                    book={book}
                    isSelected={selectedBookIds.includes(book._id)}
                    onToggle={() => handleToggle(book._id)}
                />
            ))}
        </div>
    );
};

export default SelectableBookList;

