import { useCallback } from 'react'
import useApiCall from '../../lib/apicall'
import locationsService from '../../services/locationsService'

const useLocationsApi = () => {
  const { apiCall, loading, buttonLoading, error } = useApiCall()

  const getAllLocations = useCallback(async (params = {}) => {
    return await apiCall(locationsService.getAllLocations, params)
  }, [apiCall])

  const getLocationById = useCallback(async (id) => {
    return await apiCall(locationsService.getLocationById, id)
  }, [apiCall])

  const createLocation = useCallback(async (data) => {
    return await apiCall(locationsService.createLocation, data)
  }, [apiCall])

  const updateLocation = useCallback(async (id, data) => {
    return await apiCall(locationsService.updateLocation, id, data)
  }, [apiCall])

  const deleteLocation = useCallback(async (id) => {
    return await apiCall(locationsService.deleteLocation, id)
  }, [apiCall])

  const getLocationsByCategory = useCallback(async (category) => {
    return await apiCall(locationsService.getLocationsByCategory, category)
  }, [apiCall])

  const searchLocations = useCallback(async (query) => {
    return await apiCall(locationsService.searchLocations, query)
  }, [apiCall])

  return {
    loading,
    buttonLoading,
    error,
    getAllLocations,
    getLocationById,
    createLocation,
    updateLocation,
    deleteLocation,
    getLocationsByCategory,
    searchLocations,
  }
}

export default useLocationsApi 