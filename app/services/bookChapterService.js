import api from '../lib/api';

const API_URL = '/books/chapters';
export const bookChapterService = {
    createChapter: async (data) => {
        const response = await api.post(API_URL, data);
        return response.data;
    },
    updateChapter: async (id, data) => {
        const response = await api.put(`${API_URL}/${id}`, data);
        return response.data;
    },
    deleteChapter: async (id) => {
        const response = await api.delete(`${API_URL}/${id}`);
        return response.data;
    },
    updateBookChapters: async(id) => {
        const response = await api.put(`${API_URL}/${id}/generate-chapters`)
        return response.data
    },
};
