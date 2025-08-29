import { useCallback, useState } from 'react'
import { genresService } from '../../services'
import useApiCall from '../../lib/apicall'

export const useGenresApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)
    
    const getAllGenres = useCallback(async (query = {}) => {
        return await apiCall(genresService.getAllGenres, query)
    }, [apiCall])

    const getGenreById = useCallback(async (id) => {
        return await apiCall(genresService.getGenreById, id)
    }, [apiCall])

    const createGenre = useCallback(async (genreData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(genresService.createGenres, genreData)
            
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])


    const updateGenre = useCallback(async (id, genreData) => {
        setButtonLoading(true)
        try {

            const result = await apiCall(genresService.updateGenres, id, genreData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteGenre = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(genresService.deleteGenres, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const createGenreVariant = useCallback(async (genreId, data) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(genresService.createGenreVariant, genreId, data)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const updateGenreVariant = useCallback(async (genreId, variantId, data) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(genresService.updateGenreVariant, genreId, variantId, data)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteGenreVariant = useCallback(async (genreId, variantId) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(genresService.deleteGenreVariant, genreId, variantId)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllGenres,
        getGenreById,
        createGenre,
        updateGenre,
        deleteGenre,
        createGenreVariant,
        updateGenreVariant,
        deleteGenreVariant
    }
} 