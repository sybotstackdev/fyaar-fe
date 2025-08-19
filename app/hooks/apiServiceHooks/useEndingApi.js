import { useCallback, useState } from 'react'
import useApiCall from '../../lib/apicall'
import { endingService } from '../../services'

export const useEndingApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)
    
    const getAllEndings = useCallback(async (query = {}) => {
        return await apiCall(endingService.getAllEndings, query)
    }, [apiCall])

    const getEndingById = useCallback(async (id) => {
        return await apiCall(endingService.getEndingById, id)
    }, [apiCall])

    const createEnding = useCallback(async (endingData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(endingService.createEnding, endingData)
            
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])


    const updateEnding = useCallback(async (id, endingData) => {
        setButtonLoading(true)
        try {

            const result = await apiCall(endingService.updateEnding, id, endingData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteEnding = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(endingService.deleteEnding, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllEndings,
        getEndingById,
        createEnding,
        updateEnding,
        deleteEnding,
    }
} 