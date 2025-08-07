import { useCallback, useState } from 'react'
import useApiCall from '../../lib/apicall'
import { instructionService } from '../../services'

export const useInstructionsApi = () => {
    const { apiCall, loading, error } = useApiCall()
    const [buttonLoading, setButtonLoading] = useState(false)
    
    const getAllInstructions = useCallback(async (query = {}) => {
        return await apiCall(instructionService.getAllInstruction , query)
    }, [apiCall])

    const getInstructionById = useCallback(async (id) => {
        return await apiCall(instructionService.getInstructionById, id)
    }, [apiCall])

    const createInstruction = useCallback(async (instructionData) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(instructionService.createInstruction, instructionData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])


    const updateInstruction = useCallback(async (id, instructionData) => {
        setButtonLoading(true)
        try {

            const result = await apiCall(instructionService.updateInstruction, id, instructionData)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    const deleteInstruction = useCallback(async (id) => {
        setButtonLoading(true)
        try {
            const result = await apiCall(instructionService.deleteInstruction, id)
            return result
        } finally {
            setButtonLoading(false)
        }
    }, [apiCall])

    return {
        loading,           // For page loading
        buttonLoading,     // For button loading
        error,
        getAllInstructions,
        getInstructionById,
        createInstruction,
        updateInstruction,
        deleteInstruction,
    }
} 