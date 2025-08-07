import { useCallback, useState } from 'react'
import useApiCall from '../../lib/apicall'
import { narrativeService } from '../../services'

export const useNarrativesApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)
    
    const getAllNarratives = useCallback(async (query = {}) => {
        return await apiCall(narrativeService.getAllNarratives, query)
    }, [apiCall])

    const getNarrativeById = useCallback(async (id) => {
        return await apiCall(narrativeService.getNarrativeById, id)
    }, [apiCall])

    const createNarrative = useCallback(async (narrativeData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(narrativeService.createNarrative, narrativeData)
            
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])


    const updateNarrative = useCallback(async (id, narrativeData) => {
        setButtonLoading(true)
        try {

            const result = await apiCall(narrativeService.updateNarrative, id, narrativeData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteNarrative = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(narrativeService.deleteNarrative, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllNarratives,
        getNarrativeById,
        createNarrative,
        updateNarrative,
        deleteNarrative,
    }
} 