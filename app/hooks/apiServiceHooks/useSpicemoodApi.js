import { useCallback, useState } from 'react'
import useApiCall from '../../lib/apicall'
import { spicemoodService } from '../../services'

export const useSpicemoodApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)
    
    const getAllSpicemoods = useCallback(async (query = {}) => {
        return await apiCall(spicemoodService.getAllSpicemoods, query)
    }, [apiCall])

    const getSpicemoodById = useCallback(async (id) => {
        return await apiCall(spicemoodService.getSpicemoodById, id)
    }, [apiCall])

    const createSpicemood = useCallback(async (spicemoodData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(spicemoodService.createSpicemood, spicemoodData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])


    const updateSpicemood = useCallback(async (id, spicemoodData) => {
        setButtonLoading(true)
        try {

            const result = await apiCall(spicemoodService.updateSpicemood, id, spicemoodData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteSpicemood = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(spicemoodService.deleteSpicemood, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllSpicemoods,
        getSpicemoodById,
        createSpicemood,
        updateSpicemood,
        deleteSpicemood,
    }
} 