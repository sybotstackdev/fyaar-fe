import api from '../lib/api';

export const dashboardService = {
    getProjectDetails: async() => {
        const response = await api.get(`/dashboard/project/stats`)
        return response.data
    }
};
