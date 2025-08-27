'use client';
import { useCallback, useState } from 'react';
import useApiCall from '../../lib/apicall';
import { categoryService } from '@/app/services';

export const useCategoryApi = () => {
    const { apiCall, loading, error } = useApiCall();
    const [buttonLoading, setButtonLoading] = useState(false);

    const createCategory = useCallback(async (categoryData) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => categoryService.createCategory(categoryData));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const getAllCategories = useCallback(async (params) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => categoryService.getAllCategories(params));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const getSingleCategory = useCallback(async (id) => {
        return await apiCall(() => categoryService.getSingleCategory(id));
    }, [apiCall]);

    const updateCategory = useCallback(async (id, data) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => categoryService.updateCategory(id, data));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const deleteCategory = useCallback(async (id) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => categoryService.deleteCategory(id));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const reorderCategories = useCallback(async (data) => {
        return await apiCall(() => categoryService.reorderCategories(data));
    }, [apiCall]);

    const addBookToCategory = useCallback(async (categoryId, bookId) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => categoryService.addBookToCategory(categoryId, bookId));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const removeBookFromCategory = useCallback(async (categoryId, bookIds) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => categoryService.removeBookFromCategory(categoryId, bookIds));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    return {
        loading,
        buttonLoading,
        error,
        createCategory,
        getAllCategories,
        getSingleCategory,
        updateCategory,
        deleteCategory,
        reorderCategories,
        addBookToCategory,
        removeBookFromCategory,
    };
};
