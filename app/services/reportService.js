import api from '../lib/api';

export const reportService = {
    getReportData: async () => {
        const response = await api.get('/report');
        return response.data;
    },

    getSingleReport: async (reportId) => {
        const response = await api.get(`/report/${reportId}`);
        return response.data;
    },

    updateReport: async (reportId) => {
        const response = await api.put(`/report/${reportId}`);
        return response.data;
    },

    deleteReport: async (reportId) => {
        const response = await api.delete(`/report/${reportId}`);
        return response.data;
    },
};