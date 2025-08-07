
import { useState, useCallback } from 'react'

const useApiCall = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const apiCall = useCallback(async (apiMethod, ...args) => {
        setLoading(true)
        setError(null)

        try {
            const response = await apiMethod(...args)
            return response
            
        } catch (err) {
            return err.response.data
        } finally {
            setLoading(false)
        }
    }, [])

    return {
        loading,
        error,
        apiCall
    }
}

export default useApiCall