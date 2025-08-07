import { useCallback, useState } from 'react'
import useApiCall from '../../lib/apicall'
import { plotService } from '../../services'

export const usePlotApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)

    const getAllPlots = useCallback(async (query = {}) => {
        return await apiCall(plotService.getAllPlot, query)
    }, [apiCall])

    const getPlotById = useCallback(async (id) => {
        return await apiCall(plotService.getPlotById, id)
    }, [apiCall])

    const createPlot = useCallback(async (plotData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(plotService.createPlot, plotData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])


    const updatePlot = useCallback(async (id, plotData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(plotService.updatePlot, id, plotData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deletePlot = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(plotService.deletePlot, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllPlots,
        getPlotById,
        createPlot,
        updatePlot,
        deletePlot,
    }
} 