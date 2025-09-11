import { useCallback, useState } from 'react';
import useApiCall from '../../lib/apicall';
import { reportService } from '../../services/reportService';

export const useReportApi = () => {
    const { apiCall, loading, error } = useApiCall();
    const [buttonLoading, setButtonLoading] = useState(false);

    const getAllReports = useCallback(async (query = {}) => {
        return await apiCall(reportService.getReportData, query);
    }, [apiCall]);

    const getReportById = useCallback(async (id) => {
        return await apiCall(reportService.getSingleReport, id);
    }, [apiCall]);

    const updateReport = useCallback(async (id, reportData) => {
        setButtonLoading(true);
        try {
            const result = await apiCall(reportService.updateReport, id, reportData);
            return result;
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    const deleteReport = useCallback(async (id) => {
        setButtonLoading(true);
        try {
            const result = await apiCall(reportService.deleteReport, id);
            return result;
        } finally {
            setButtonLoading(false);
        }
    }, [apiCall]);

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllReports,
        getReportById,
        updateReport,
        deleteReport,
    }
}