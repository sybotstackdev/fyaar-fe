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

    const GetGenreVariants = useCallback(async (params) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(genresService.GetGenreVariant, params)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

        const GetGenreVariantById = useCallback(async (variantId) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(genresService.GetGenreVariantById, variantId)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const createGenreVariant = useCallback(async (data) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(genresService.createGenreVariant, data)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const updateGenreVariant = useCallback(async (variantId, data) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(genresService.updateGenreVariant, variantId, data)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteGenreVariant = useCallback(async ( variantId) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(genresService.deleteGenreVariant, variantId)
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
        GetGenreVariants,
        GetGenreVariantById,
        createGenreVariant,
        updateGenreVariant,
        deleteGenreVariant
    }
} 