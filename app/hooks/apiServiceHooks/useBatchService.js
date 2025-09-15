'use client';
import { useCallback, useState } from 'react';
import useApiCall from '../../lib/apicall';
import { batchService } from '@/app/services';

export const useBatchService = () => {
    const { apiCall, loading, error } = useApiCall();
    const [buttonLoading, setButtonLoading] = useState(false);

    const createBatch = useCallback(async (batchData) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => batchService.createBatch(batchData));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const getAllBatches = useCallback(async (params) => {
        return await apiCall(() => batchService.getAllBatches(params));
    }, [apiCall]);

    const deleteBatch = useCallback(async (id) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => batchService.deleteBatch(id));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

        const regenerateBatch = useCallback(async (id) => {
        setButtonLoading(true);
        try {
            return await apiCall(() => batchService.regenerateBatch(id));
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const getSingleBatch = useCallback(async (id) => {
        return await apiCall(() => batchService.getSingleBatch(id));
    }, [apiCall]);

    return {
        loading,
        buttonLoading,
        error,
        createBatch,
        getAllBatches,
        deleteBatch,
        getSingleBatch,
        regenerateBatch
    };
};
