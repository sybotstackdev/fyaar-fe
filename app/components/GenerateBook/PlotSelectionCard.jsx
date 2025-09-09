'use client'
import React, { useState, useMemo, useEffect } from 'react'
import Input from '../ui/Input'
import SelectableItem from '../SelectableItem/SelectableItem'
import Skeleton from '../ui/Skeleton';
import Button from '../ui/Button'; // ✅ Assuming you have a Button component

const PlotSelectionCard = ({
    title,
    icon,
    allPlots,
    selectedGenres,
    selectedPlots = [],
    onPlotSelectionChange,
    error,
    isLoading,
    isModeControlledByParent
}) => {
    const [activeGenreId, setActiveGenreId] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')

    // ✅ Update active genre when genres change
    useEffect(() => {
        if (selectedGenres.length > 0 && !selectedGenres.includes(activeGenreId)) {
            setActiveGenreId(selectedGenres[0])
        }
    }, [selectedGenres, activeGenreId])

    // ✅ Multi-select plot handler
    const handlePlotClick = (plotId) => {
        const newSelectedPlots = selectedPlots.includes(plotId)
            ? selectedPlots.filter(id => id !== plotId) // remove if already selected
            : [...selectedPlots, plotId]               // add new one
        onPlotSelectionChange(newSelectedPlots)
    }

    // ✅ Filter plots by active genre
    const plotsForActiveGenre = useMemo(() => {
        if (!activeGenreId) return []
        return allPlots.filter(plot => plot.genre === activeGenreId)
    }, [activeGenreId, allPlots])

    // ✅ Apply search filter
    const filteredPlots = useMemo(() => {
        return plotsForActiveGenre.filter(plot =>
            plot.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [searchTerm, plotsForActiveGenre])

    // ✅ Check if any filtered plot is already selected
    const anySelected = useMemo(() => {
        return filteredPlots.some(plot => selectedPlots.includes(plot.id))
    }, [filteredPlots, selectedPlots])

    // ✅ Select all filtered plots
    const handleSelectAll = () => {
        const newSelected = [...selectedPlots, ...filteredPlots.map(plot => plot.id)]
        const uniqueSelected = [...new Set(newSelected)]
        onPlotSelectionChange(uniqueSelected)
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            {/* Header with title + search */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-5 lg:mb-10 gap-4">
                <div className="w-full md:w-1/2">
                    <div className="flex items-center gap-2">
                        {icon && <div>{icon}</div>}
                        <h2 className="text-xl font-semibold text-gray-800 truncate">{title}</h2>
                    </div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col md:flex-row items-center gap-2">
                    <div className="w-full">
                        <Input
                            type="text"
                            placeholder="Search plots in selected genre..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            size="sm"
                            disabled={isModeControlledByParent}
                        />
                    </div>
                </div>
            </div>

            {/* ✅ Show Select All Button */}
            {!isLoading && filteredPlots.length > 0 && !anySelected && !isModeControlledByParent && (
                <div className="mb-4 flex justify-end">
                    <Button size="sm" variant="primary" onClick={handleSelectAll}>
                        Select All {'('}{filteredPlots.length}{')'}
                    </Button>
                </div>
            )}

            {/* Plots list */}
            {isLoading ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 max-h-[500px] pr-2 overflow-y-auto">
                    {[...Array(10)].map((_, i) => (
                        <Skeleton key={i} className="h-10 w-full" />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 max-h-[500px] pr-2 overflow-y-auto pt-[20px]">
                    {filteredPlots.length > 0 ? (
                        filteredPlots.map((plot) => (
                            <SelectableItem
                                key={plot.id}
                                label={plot.name}
                                count={plot.count}
                                isSelected={selectedPlots.includes(plot.id)}
                                onClick={() => handlePlotClick(plot.id)}
                                disabled={isModeControlledByParent}
                            />
                        ))
                    ) : (
                        <p className="text-gray-500 col-span-full">
                            No plots found for this genre or search term.
                        </p>
                    )}
                </div>
            )}

            {/* Error message */}
            {error && !isModeControlledByParent && (
                <p className="mt-2 text-sm text-red-600 text-center font-semibold">{error}</p>
            )}
        </div>
    )
}

export default PlotSelectionCard
