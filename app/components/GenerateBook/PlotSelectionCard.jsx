'use client'
import React, { useState, useMemo } from 'react'
import Input from '../ui/Input'
import Select from '../ui/Select'
import SelectableItem from '../SelectableItem/SelectableItem'

const PlotSelectionCard = ({
    title,
    icon,
    allPlots,
    selectedGenres, // Array of selected genre IDs
    allGenres, // Array of { id, name } for all genres
    selectedPlots, // Array of selected plot IDs
    onPlotSelectionChange,
    error,
    isLoading
}) => {
    const [activeGenreId, setActiveGenreId] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectionMode, setSelectionMode] = useState('multi-select')

    // Set the first selected genre as active by default
    useState(() => {
        if (selectedGenres.length > 0) {
            setActiveGenreId(selectedGenres[0])
        }
    }, [selectedGenres])

    const handlePlotClick = (plotId) => {
        const newSelectedPlots = selectedPlots.includes(plotId)
            ? selectedPlots.filter(id => id !== plotId)
            : [...selectedPlots, plotId]
        onPlotSelectionChange(newSelectedPlots)
    }

    const plotsForActiveGenre = useMemo(() => {
        if (!activeGenreId) return []
        return allPlots.filter(plot => plot.genre === activeGenreId)
    }, [activeGenreId, allPlots])

    const filteredPlots = useMemo(() => {
        return plotsForActiveGenre.filter(plot =>
            plot.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [searchTerm, plotsForActiveGenre])

    const handleSelectAllPlotsInGenre = () => {
        const allPlotIdsInGenre = plotsForActiveGenre.map(plot => plot.id)
        // Add all plots from the current genre to the existing selection, avoiding duplicates
        const newSelectedPlots = [...new Set([...selectedPlots, ...allPlotIdsInGenre])]
        onPlotSelectionChange(newSelectedPlots)
    }

    const handleDeselectAllPlotsInGenre = () => {
        const plotIdsInGenre = new Set(plotsForActiveGenre.map(plot => plot.id))
        const newSelectedPlots = selectedPlots.filter(id => !plotIdsInGenre.has(id))
        onPlotSelectionChange(newSelectedPlots)
    }
    
    const handleSelectionModeChange = (e) => {
        const mode = e.target.value
        setSelectionMode(mode)
        if (mode === 'select-all') {
            handleSelectAllPlotsInGenre()
        } else if (mode === 'multi-select' && plotsForActiveGenre.every(p => selectedPlots.includes(p.id))) {
            // If switching from 'select all' context, deselect all in current genre
            handleDeselectAllPlotsInGenre()
        }
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-4">
                <div className="w-full md:w-1/2">
                    <div className="flex items-center gap-3">
                        {icon && <div>{icon}</div>}
                        <h2 className="text-xl font-semibold text-gray-800 truncate">{title}</h2>
                    </div>
                </div>
                <div className="w-full md:w-1/2 flex flex-col md:flex-row items-center gap-2">
                    <div className="w-full md:flex-1">
                        <Input
                            type="text"
                            placeholder="Search plots in selected genre..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            size="sm"
                        />
                    </div>
                    <div className="w-full md:flex-1">
                        <Select
                            options={[
                                { label: 'Multi Select', value: 'multi-select' },
                                { label: 'Select All', value: 'select-all' }
                            ]}
                            value={selectionMode}
                            onChange={handleSelectionModeChange}
                            size="sm"
                        />
                    </div>
                </div>
            </div>

            {/* Selected Genres Tabs */}
            <div className="flex flex-wrap items-center gap-2 border-b-2 border-gray-100 pb-4 mb-4">
                {selectedGenres.map(genreId => {
                    const genre = allGenres.find(g => g.id === genreId)
                    if (!genre) return null
                    return (
                        <button
                            key={genreId}
                            onClick={() => setActiveGenreId(genreId)}
                            className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-200 ${activeGenreId === genreId
                                ? 'bg-indigo-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {genre.name}
                        </button>
                    )
                })}
            </div>

            {/* Plots Grid */}
            {isLoading ? (
                <div className="text-center text-gray-500">Loading plots...</div>
            ) : selectedGenres.length === 0 ? (
                <p className="text-gray-500 text-center py-4">Please select a genre first to see available plots.</p>
            ) : !activeGenreId ? (
                <p className="text-gray-500 text-center py-4">Select a genre above to view its plots.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 max-h-60 overflow-y-auto pr-2">
                    {filteredPlots.length > 0 ? (
                        filteredPlots.map((plot) => (
                            <SelectableItem
                                key={plot.id}
                                label={plot.name}
                                isSelected={selectedPlots.includes(plot.id)}
                                onClick={() => handlePlotClick(plot.id)}
                            />
                        ))
                    ) : (
                        <p className="text-gray-500 col-span-full">No plots found for this genre or search term.</p>
                    )}
                </div>
            )}
            
            {error && <p className="mt-2 text-sm text-red-600 text-center font-semibold">{error}</p>}
        </div>
    )
}

export default PlotSelectionCard
