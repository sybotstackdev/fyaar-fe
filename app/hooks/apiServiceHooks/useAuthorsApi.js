import { useCallback, useState } from 'react'
import useApiCall from '../../lib/apicall'
import { authorService } from '../../services'

export const useAuthorsApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)
    
    const getAllAuthors = useCallback(async (query = {}) => {
        return await apiCall(authorService.getAllAuthor , query)
    }, [apiCall])

    const getAuthorById = useCallback(async (id) => {
        return await apiCall(authorService.getAuthorById, id)
    }, [apiCall])

    const createAuthor = useCallback(async (authorData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(authorService.createAuthor, authorData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])


    const updateAuthor = useCallback(async (id, authorData) => {
        setButtonLoading(true)
        try {

            const result = await apiCall(authorService.updateAuthor, id, authorData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteAuthor = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(authorService.deleteAuthor, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllAuthors,
        getAuthorById,
        createAuthor,
        updateAuthor,
        deleteAuthor,
    }
} 