'use client';
import { useCallback, useState } from 'react';
import useApiCall from '../../lib/apicall';
import { bookService } from '@/app/services';

export const useBooksApi = () => {
    const { apiCall, loading, error } = useApiCall();
    const [buttonLoading, setButtonLoading] = useState(false);

    const createBook = useCallback(async (bookData) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookService.createBook(bookData));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const uploadCover = useCallback(async (file) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookService.uploadCover(file));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const getAllBooks = useCallback(async (params) => {
        return await apiCall(() => bookService.getAllBooks(params));
    }, [apiCall]);

    const getChaptersByBook = useCallback(async (bookId, params) => {
        return await apiCall(() => bookService.getChaptersByBook(bookId, params));
    }, [apiCall]);

    const deleteBook = useCallback(async (id) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookService.deleteBook(id));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const getSingleBook = useCallback(async (id) => {
        return await apiCall(() => bookService.getSingleBook(id));
    }, [apiCall]);

    const updateBook = useCallback(async (id, data) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookService.updateBook(id, data));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const updateBookCover = useCallback(async (id, file) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookService.updateBookCover(id, file));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const updateBookTitle = useCallback(async (id, file) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookService.updateBookTitle(id, file));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const updateBookDescription = useCallback(async (id, file) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookService.updateBookDescription(id, file));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    return {
        loading,
        buttonLoading,
        error,
        createBook,
        uploadCover,
        getAllBooks,
        getChaptersByBook,
        deleteBook,
        getSingleBook,
        updateBook,
        updateBookCover,
        updateBookTitle,
        updateBookDescription
    };
};
