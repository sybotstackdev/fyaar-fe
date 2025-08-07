import { useCallback, useState } from 'react'
import useApiCall from '../../lib/apicall'
import { visualPromptService } from '../../services'

export const useVisualPromptApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)

    const getAllVisualPrompts = useCallback(async (query = {}) => {
        return await apiCall(visualPromptService.getAllVisualPrompt, query)
    }, [apiCall])

    const getVisualPromptById = useCallback(async (id) => {
        return await apiCall(visualPromptService.getVisualPromptById, id)
    }, [apiCall])

    const createVisualPrompt = useCallback(async (visualPromptData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(visualPromptService.createVisualPrompt, visualPromptData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])


    const updateVisualPrompt = useCallback(async (id, visualPromptData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(visualPromptService.updateVisualPrompt, id, visualPromptData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteVisualPrompt = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(visualPromptService.deleteVisualPrompt, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const getVisualPromptByPlotId = useCallback(async (id) => {
        return await apiCall(visualPromptService.getVisualPromptByPlotId, id)
    }, [apiCall])

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllVisualPrompts,
        getVisualPromptById,
        createVisualPrompt,
        updateVisualPrompt,
        deleteVisualPrompt,
        getVisualPromptByPlotId,
    }
} 