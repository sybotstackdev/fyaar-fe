import { useCallback, useState } from 'react'
import useApiCall from '../../lib/apicall'
import { supportService } from '../../services/supportService'

export const useSupportApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)

    const getContacts = useCallback(async (query = {}) => {
        return await apiCall(supportService.getContacts, query)
    }, [apiCall])

    const getContactsByStatus = useCallback(async (status, query = {}) => {
        return await apiCall(supportService.getContactsByStatus, status, query)
    }, [apiCall])

    const getContactById = useCallback(async (id) => {
        return await apiCall(supportService.getContactById, id)
    }, [apiCall])

    const updateContactStatus = useCallback(async (id, body) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(supportService.updateContactStatus, id, body)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteContact = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(supportService.deleteContact, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const getContactStats = useCallback(async () => {
        return await apiCall(supportService.getContactStats)
    }, [apiCall])

    return {
        loading,
        error,
        buttonLoading,
        getContacts,
        getContactsByStatus,
        getContactById,
        updateContactStatus,
        deleteContact,
        getContactStats,
    }
}

