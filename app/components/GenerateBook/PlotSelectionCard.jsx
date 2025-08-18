'use client'
import React, { useState, useMemo, useEffect } from 'react'
import Input from '../ui/Input'
import Select from '../ui/Select'
import SelectableItem from '../SelectableItem/SelectableItem'

const PlotSelectionCard = ({
    title,
    icon,
    allPlots,
    selectedGenres,
    allGenres,
    selectedPlots,
    onPlotSelectionChange,
    error,
    isLoading,
    currentModeFromParent,
    isModeControlledByParent
}) => {
    const [activeGenreId, setActiveGenreId] = useState(null)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectionMode, setSelectionMode] = useState(currentModeFromParent || 'multi-select')

    useEffect(() => {
        if (currentModeFromParent && currentModeFromParent !== selectionMode) {
            setSelectionMode(currentModeFromParent)
            if (currentModeFromParent === 'random') {
                setSearchTerm('');
                setActiveGenreId(null);
            }
        }
    }, [currentModeFromParent])

    useEffect(() => {
        if (selectedGenres.length > 0 && !selectedGenres.includes(activeGenreId)) {
            setActiveGenreId(selectedGenres[0])
        } else if (selectedGenres.length === 0) {
            setActiveGenreId(null)
        }
    }, [selectedGenres, activeGenreId])

    useEffect(() => {
        if (selectionMode === 'select-all' && !isModeControlledByParent) {
            console.log('PlotSelectionCard useEffect for select-all. Current selectedGenres:', selectedGenres, 'Computed allRelevantPlots:', allRelevantPlots);
            handleSelectAllRelevantPlots();
        }
    }, [selectedGenres, selectionMode, isModeControlledByParent, allPlots]);

    const handlePlotClick = (plotId) => {
        let newMode = selectionMode;
        if (selectionMode === 'random' || (selectionMode === 'select-all' && selectedPlots.includes(plotId))) {
            newMode = 'multi-select';
        }

        const newSelectedPlots = selectedPlots.includes(plotId)
            ? selectedPlots.filter(id => id !== plotId)
            : [...selectedPlots, plotId]
        
        setSelectionMode(newMode);
        onPlotSelectionChange(newSelectedPlots, newMode)
    }

    const plotsForActiveGenre = useMemo(() => {
        if (!activeGenreId) return []
        return allPlots.filter(plot => plot.genre === activeGenreId)
    }, [activeGenreId, allPlots])

    const allRelevantPlots = useMemo(() => {
        if (selectedGenres.length === 0) return [];
        const selectedGenreSet = new Set(selectedGenres);
        return allPlots.filter(plot => selectedGenreSet.has(plot.genre));
    }, [allPlots, selectedGenres]);


    const filteredPlots = useMemo(() => {
        return plotsForActiveGenre.filter(plot =>
            plot.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
    }, [searchTerm, plotsForActiveGenre])

    const handleSelectAllRelevantPlots = () => {
        const allRelevantPlotIds = allRelevantPlots.map(plot => plot.id)
        console.log('PlotSelectionCard: handleSelectAllRelevantPlots called. IDs to be sent:', allRelevantPlotIds);
        onPlotSelectionChange(allRelevantPlotIds, 'select-all')
    }

    const handleDeselectAllRelevantPlots = () => {
        const relevantPlotIdsSet = new Set(allRelevantPlots.map(plot => plot.id))
        const newSelectedPlots = selectedPlots.filter(id => !relevantPlotIdsSet.has(id))
        onPlotSelectionChange(newSelectedPlots, 'multi-select')
    }
    
    const handleSelectionModeChange = (e) => {
        const mode = e.target.value
        setSelectionMode(mode)
        
        if (mode === 'select-all') {
            handleSelectAllRelevantPlots()
        } else if (mode === 'multi-select') {
            if (allRelevantPlots.every(p => selectedPlots.includes(p.id))) {
                handleDeselectAllRelevantPlots()
            }
        } else if (mode === 'random') {
            onPlotSelectionChange([], 'random')
        }
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 h-[500px] max-h-[500px] overflow-y-auto">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-4">
                <div className="w-full md:w-1/2">
                    <div className="flex items-center gap-2">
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
                            disabled={selectionMode === 'random' || isModeControlledByParent}
                        />
                    </div>
                    <div className="w-full md:flex-1">
                        <Select
                            options={[
                                { label: 'Multi Select', value: 'multi-select' },
                                { label: 'Select All', value: 'select-all' },
                                { label: 'Random', value: 'random' }
                            ]}
                            value={selectionMode}
                            onChange={handleSelectionModeChange}
                            size="sm"
                            disabled={isModeControlledByParent}
                        />
                    </div>
                </div>
            </div>

            
            <div className="flex flex-wrap items-center gap-2 border-b-2 border-gray-100 pb-4 mb-4">
                {selectedGenres.length === 0 && (
                    <p className="text-gray-500 text-sm italic">No genres selected. Select a genre to see related plots.</p>
                )}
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
                            } ${selectionMode === 'random' || isModeControlledByParent ? 'opacity-50 cursor-not-allowed' : ''}`}
                            disabled={selectionMode === 'random' || isModeControlledByParent}
                        >
                            {genre.name}
                        </button>
                    )
                })}
            </div>

           
            {isLoading ? (
                <div className="text-center text-gray-500">Loading plots...</div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 max-h-60 overflow-y-auto pr-2">
                    {filteredPlots.length > 0 ? (
                        filteredPlots.map((plot) => (
                            <SelectableItem
                                key={plot.id}
                                label={plot.name}
                                isSelected={selectedPlots.includes(plot.id)}
                                onClick={() => handlePlotClick(plot.id)}
                                disabled={selectionMode === 'random' || isModeControlledByParent}
                            />
                        ))
                    ) : (
                        <p className="text-gray-500 col-span-full">No plots found for this genre or search term.</p>
                    )}
                </div>
            )}
            
            {error && selectionMode !== 'random' && !isModeControlledByParent && <p className="mt-2 text-sm text-red-600 text-center font-semibold">{error}</p>}
        </div>
    )
}

export default PlotSelectionCard
