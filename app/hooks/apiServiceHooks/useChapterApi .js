import { useCallback, useState } from 'react'
import useApiCall from '../../lib/apicall'
import { chapterService } from '../../services'

export const useChapterApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)

    const getAllChapters = useCallback(async (query = {}) => {
        return await apiCall(chapterService.getAllChapter, query)
    }, [apiCall])

    const getChapterById = useCallback(async (id) => {
        return await apiCall(chapterService.getChapterById, id)
    }, [apiCall])

    const createChapter = useCallback(async (chapterData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(chapterService.createChapter, chapterData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])


    const updateChapter = useCallback(async (id, chapterData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(chapterService.updateChapter, id, chapterData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteChapter = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(chapterService.deleteChapter, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const getChapterByPlotId = useCallback(async (id) => {
        return await apiCall(chapterService.getChapterByPlotId, id)
    }, [apiCall])

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllChapters,
        getChapterById,
        createChapter,
        updateChapter,
        deleteChapter,
        getChapterByPlotId,
    }
} 