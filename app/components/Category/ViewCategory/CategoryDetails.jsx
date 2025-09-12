import React from 'react';
import { Book, Edit, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '../../ui/Button';

const CategoryDetails = ({ category, onDeleteBook }) => {

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className='flex justify-between'>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{category.name}</h2>
                <Link href={`/dashboard/category/edit/${category._id}`}>
                    <Button variant='outline' className='flex gap-2'>
                        <Edit size={20}/> Edit
                    </Button>
                </Link>

            </div>


            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center">
                        <Book className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3 text-gray-400 flex-shrink-0" />
                        <span className="break-words">Books ({category.books?.length || 0})</span>
                    </h3>
                </div>

                {category.books && category.books.length > 0 ? (
                    <ul className="space-y-3">
                        {category.books.sort((a, b) => a.order - b.order).map(book => {

                            return (
                                <li key={book.book._id} className="bg-gray-50 rounded-lg overflow-hidden transition-all duration-300">
                                    <div className="p-3 sm:p-4 flex items-center justify-between cursor-pointer hover:bg-gray-100">
                                        {book.book.bookCover && (
                                            <div className="relative w-10 h-10 mr-3 rounded-md overflow-hidden">
                                                <Image
                                                    fill
                                                    src={book.book.bookCover}
                                                    alt={book.book.title}
                                                    className="object-cover"
                                                />
                                            </div>
                                        )}
                                        <div className="flex items-center min-w-0 flex-1">
                                            <p className="font-semibold text-gray-800 text-sm sm:text-base truncate">{book.book.title}</p>
                                        </div>
                                        <div className="flex items-center space-x-1 sm:space-x-2 ml-2">

                                            <button
                                                onClick={() => onDeleteBook(book)}
                                                type="button"
                                                title="Delete"
                                                className="p-1.5 sm:p-2 text-gray-500 hover:text-red-600 rounded-full hover:bg-gray-200 flex-shrink-0"
                                            >
                                                <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            )
                        })}
                    </ul>
                ) : (
                    <div className="text-center py-8 sm:py-10 border-2 border-dashed border-gray-200 rounded-lg">
                        <p className="text-gray-500 text-sm sm:text-base px-4">No books have been added to this category yet.</p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default CategoryDetails;