import { useCallback, useState } from 'react';
import useApiCall from '../../lib/apicall';
import { bookChapterService } from '@/app/services';

export const useBookChaptersApi = () => {


    const { apiCall, loading, error } = useApiCall();
    const [buttonLoading, setButtonLoading] = useState(false);

    const createChapter = useCallback(async (data) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookChapterService.createChapter(data));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const updateChapter = useCallback(async (id, data) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookChapterService.updateChapter(id, data));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const deleteChapter = useCallback(async (id) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookChapterService.deleteChapter(id));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const updateBookChapters = useCallback(async (id) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => bookChapterService.updateBookChapters(id));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    return {
        loading,
        buttonLoading,
        error,
        createChapter,
        updateChapter,
        deleteChapter,
        updateBookChapters
    };
};
