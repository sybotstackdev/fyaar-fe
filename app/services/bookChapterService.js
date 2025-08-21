import api from '../lib/api';

const API_URL = '/books/chapters';
export const bookChapterService = {
    createChapter: async (data) => {
        const response = await api.post(API_URL, data);
        return response.data;
    },
    updateChapter: async (id, data) => {
        const response = await api.patch(`${API_URL}/${id}`, data);
        return response.data;
    }
};
