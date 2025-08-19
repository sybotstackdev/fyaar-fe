import { useCallback, useState } from 'react'
import useApiCall from '../../lib/apicall'
import { tagService } from '../../services'

export const useTagsApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)
    
    const getAllTags = useCallback(async (query = {}) => {
        return await apiCall(tagService.getAllTags, query)
    }, [apiCall])

    const getTagById = useCallback(async (id) => {
        return await apiCall(tagService.getTagById, id)
    }, [apiCall])

    const createTag = useCallback(async (tagData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(tagService.createTag, tagData)
            
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])


    const updateTag = useCallback(async (id, tagData) => {
        setButtonLoading(true)
        try {

            const result = await apiCall(tagService.updateTag, id, tagData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteTag = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(tagService.deleteTag, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllTags,
        getTagById,
        createTag,
        updateTag,
        deleteTag,
    }
} 