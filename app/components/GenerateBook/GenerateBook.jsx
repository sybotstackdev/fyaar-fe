'use client'
import React, { useState, useEffect, useCallback, useMemo } from 'react'
import SelectionCard from '../SelectionCard/SelectionCard'
import PreviewScreen from './PreviewScreen'
import PlotSelectionCard from './PlotSelectionCard'
import { useGenresApi } from '../../hooks/apiServiceHooks/useGenresApi'
import { useNarrativesApi } from '../../hooks/apiServiceHooks/useNarrativesApi'
import { useAuthorsApi } from '../../hooks/apiServiceHooks/useAuthorsApi'
import useLocationsApi from '../../hooks/apiServiceHooks/useLocationsApi'
import { useSpicemoodApi } from '../../hooks/apiServiceHooks/useSpicemoodApi'
import { usePlotApi } from '../../hooks/apiServiceHooks/usePlotApi'
import { useEndingApi } from '../../hooks/apiServiceHooks/useEndingApi'
import Button from '../ui/Button'
import { Tag, MessageSquare, User2, MapPin, Flame, Flag, BookText } from 'lucide-react'

const GenerateBook = () => {
    const iconsDefaultClasses = "w-5 h-5 text-gray-500";
    const storyOptionsConfig = {
        genres: {
            title: 'Genre',
            icon: <Tag className={iconsDefaultClasses} />,
            useApiHook: useGenresApi,
            fetchFunctionKey: 'getAllGenres',
            mapResponse: item => ({ id: item._id, name: item.title }),
            defaultSelectionMode: 'multi-select',
        },
        plots: {
            title: 'Plot',
            icon: <BookText className={iconsDefaultClasses} />,
            useApiHook: usePlotApi,
            fetchFunctionKey: 'getAllPlots',
            mapResponse: item => ({ id: item._id, name: item.title, genre: item.genre }),
            defaultSelectionMode: 'multi-select',
        },
        narratives: {
            title: 'Narrative',
            icon: <MessageSquare className={iconsDefaultClasses} />,
            useApiHook: useNarrativesApi,
            fetchFunctionKey: 'getAllNarratives',
            mapResponse: item => ({ id: item._id, name: item.optionLabel }),
            defaultSelectionMode: 'multi-select',
        },
        authors: {
            title: 'Author',
            icon: <User2 className={iconsDefaultClasses} />,
            useApiHook: useAuthorsApi,
            fetchFunctionKey: 'getAllAuthors',
            mapResponse: item => ({ id: item._id, name: item.authorName }),
            defaultSelectionMode: 'multi-select',
        },
        locations: {
            title: 'Location',
            icon: <MapPin className={iconsDefaultClasses} />,
            useApiHook: useLocationsApi,
            fetchFunctionKey: 'getAllLocations',
            mapResponse: item => ({ id: item._id, name: item.name }),
            defaultSelectionMode: 'multi-select',
        },
        spiceAndMood: {
            title: 'Spice and Mood Level',
            icon: <Flame className={iconsDefaultClasses} />,
            useApiHook: useSpicemoodApi,
            fetchFunctionKey: 'getAllSpicemoods',
            mapResponse: item => ({ id: item._id, name: item.comboName }),
            defaultSelectionMode: 'multi-select',
        },
        endings: {
            title: 'Ending',
            icon: <Flag className={iconsDefaultClasses} />,
            useApiHook: useEndingApi,
            fetchFunctionKey: 'getAllEndings',
            mapResponse: item => ({ id: item._id, name: item.optionLabel }),
            defaultSelectionMode: 'multi-select',
        },
    }

    const [viewMode, setViewMode] = useState('selection')

    const [storyData, setStoryData] = useState(
        Object.keys(storyOptionsConfig).reduce((acc, key) => {
            acc[key] = {
                options: [],
                selected: [],
                error: '',
                isLoading: storyOptionsConfig[key].useApiHook ? true : false,
                selectionMode: storyOptionsConfig[key].defaultSelectionMode,
            }
            return acc
        }, {})
    )

    // Instantiate hooks
    const genreApi = useGenresApi()
    const plotApi = usePlotApi()
    const narrativeApi = useNarrativesApi()
    const authorApi = useAuthorsApi()
    const locationApi = useLocationsApi()
    const spiceMoodApi = useSpicemoodApi()
    const endingApi = useEndingApi()

    const apiHooks = {
        genres: genreApi,
        plots: plotApi,
        narratives: narrativeApi,
        authors: authorApi,
        locations: locationApi,
        spiceAndMood: spiceMoodApi,
        endings: endingApi,
    }

    const fetchAllData = useCallback(async () => {
        const queryParams = { isActive: true, limit: 100 }

        for (const key in storyOptionsConfig) {
            const config = storyOptionsConfig[key]

            if (!config.useApiHook) {
                 setStoryData(prev => ({ 
                    ...prev, 
                    [key]: { ...prev[key], options: config.staticOptions || [], isLoading: false } 
                }))
                continue
            }
            
            const apiHook = apiHooks[key]
            const fetchFunction = apiHook[config.fetchFunctionKey]

            try {
                const response = await fetchFunction(queryParams)
                if (response?.success && response?.data?.results) {
                    const mappedOptions = response.data.results.map(config.mapResponse)
                    setStoryData(prev => ({ ...prev, [key]: { ...prev[key], options: mappedOptions, isLoading: false } }))
                } else {
                    throw new Error(`API response for ${key} was not successful or missing data.`)
                }
            } catch (error) {
                console.error(`Failed to load ${key}:`, error)
                setStoryData(prev => ({ ...prev, [key]: { ...prev[key], error: `Failed to load ${config.title}.`, isLoading: false } }))
            }
        }
    }, [])

    useEffect(() => {
        fetchAllData()
    }, [fetchAllData])

    const handleSelectionChange = (key, newSelection, mode = 'multi-select') => {
        setStoryData(prev => {
            let newState = { ...prev };

            // Update the current category's state
            // For plots, newSelection from PlotSelectionCard is authoritative
            newState[key] = {
                ...prev[key],
                selected: newSelection,
                selectionMode: mode,
                error: mode === 'random' ? '' : (newSelection.length === 0 ? `Please select at least one ${storyOptionsConfig[key].title.toLowerCase()}.` : '')
            };

            // Special handling for genres impacting plots
            if (key === 'genres') {
                const prevGenreMode = prev.genres.selectionMode;
                const currentGenreMode = mode;

                // Update genres state first (using newState for genres, not prev.genres)
                newState.genres = {
                    ...prev.genres,
                    selected: newSelection,
                    selectionMode: mode,
                    error: mode === 'random' ? '' : (newSelection.length === 0 ? `Please select at least one ${storyOptionsConfig.genres.title.toLowerCase()}.` : '')
                };

                // Recalculate plots relevant to the NEW genre selection (using newState.genres.selected)
                const newSelectedGenreIds = new Set(newState.genres.selected);
                const currentAllPlotsOptions = prev.plots.options;
                const plotsRelevantToNewGenres = currentAllPlotsOptions.filter(plot => newSelectedGenreIds.has(plot.genre));
                const relevantPlotIds = plotsRelevantToNewGenres.map(plot => plot.id);

                // Apply plot logic based on genre changes
                if (currentGenreMode === 'random' && prevGenreMode !== 'random') {
                    // If genres switch to random, force plots to random and clear
                    newState.plots = {
                        ...prev.plots,
                        selected: [],
                        selectionMode: 'random',
                        error: ''
                    };
                } else if (currentGenreMode !== 'random' && prevGenreMode === 'random') {
                    // If genres switch from random, reset plots to multi-select and clear
                    newState.plots = {
                        ...prev.plots,
                        selected: [],
                        selectionMode: 'multi-select',
                        error: `Please select at least one ${storyOptionsConfig.plots.title.toLowerCase()}.`
                    };
                } else if (currentGenreMode !== 'random') {
                    // Normal genre selection change (not related to random mode switch for genres)
                    // If plots were in 'select-all' mode, re-apply 'select-all' logic based on NEW genres
                    if (prev.plots.selectionMode === 'select-all') {
                        newState.plots = {
                            ...prev.plots,
                            selected: relevantPlotIds, // Set to ALL plots relevant to NEW genres
                            selectionMode: 'select-all',
                            error: ''
                        };
                    }
                    // If plots were in 'multi-select' mode, filter existing selected plots
                    else if (prev.plots.selectionMode === 'multi-select') {
                        const plotsToKeep = prev.plots.selected.filter(plotId => relevantPlotIds.includes(plotId));
                        newState.plots = {
                            ...prev.plots,
                            selected: plotsToKeep,
                            error: (plotsToKeep.length === 0 && prev.plots.selectionMode !== 'random') ? `Please select at least one ${storyOptionsConfig.plots.title.toLowerCase()}.` : ''
                        };
                    }
                }
            }

            // Remove all debugging console logs
            return newState;
        });
    }

    const isSubmitDisabled = useMemo(() => {
        for (const key in storyData) {
            const category = storyData[key]
            if (category.isLoading) {
                return true;
            }
            // A category is valid if it has selections OR its mode is 'random'
            if (category.selected.length === 0 && category.selectionMode !== 'random') {
                return true;
            }
            // Special check for plots: if genres are selected and plots are NOT random, plots must cover those genres
            if (key === 'plots' && storyData.genres.selected.length > 0 && category.selectionMode !== 'random') {
                const selectedGenreIds = new Set(storyData.genres.selected);
                const selectedPlotGenres = new Set(
                    category.selected.map(plotId => {
                        const plot = category.options.find(p => p.id === plotId);
                        return plot ? plot.genre : null;
                    }).filter(Boolean)
                );

                for (const genreId of selectedGenreIds) {
                    if (!selectedPlotGenres.has(genreId)) {
                        return true; // Disable if a selected genre has no corresponding selected plot
                    }
                }
            }
        }
        return false;
    }, [storyData])

    const handleGenerateBatch = (submissionData) => {
        console.log('Final Submission Data:', submissionData)
        alert('Batch generation initiated! Check console for details.')
    }

    if (viewMode === 'preview') {
        return (
            <PreviewScreen
                storyData={storyData}
                storyOptionsConfig={storyOptionsConfig}
                onBack={() => setViewMode('selection')}
                onSubmit={handleGenerateBatch}
            />
        )
    }

    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Generate Book</h1>
                <p className="text-gray-600 mt-2">Story engine options</p>
            </div>

            <div className="w-full">
                {Object.entries(storyData).map(([key, data], index) => (
                    <div key={key} className={`${index !== 0 ? 'mt-10' : ''}`}>
                        {key === 'plots' ? (
                            <PlotSelectionCard
                                title={storyOptionsConfig[key].title}
                                icon={storyOptionsConfig[key].icon}
                                allPlots={data.options}
                                selectedGenres={storyData.genres.selected}
                                allGenres={storyData.genres.options}
                                selectedPlots={data.selected}
                                onPlotSelectionChange={(newSelection, mode) => handleSelectionChange(key, newSelection, mode)}
                                error={data.error}
                                isLoading={data.isLoading}
                                currentModeFromParent={data.selectionMode}
                                isModeControlledByParent={storyData.genres.selectionMode === 'random'} // New prop
                            />
                        ) : (
                            <SelectionCard
                                title={storyOptionsConfig[key].title}
                                icon={storyOptionsConfig[key].icon}
                                options={data.options}
                                selectedOptions={data.selected}
                                onSelectionChange={(newSelection, mode) => handleSelectionChange(key, newSelection, mode)}
                                minSelection={1}
                                error={data.error}
                                isLoading={data.isLoading}
                                currentModeFromParent={data.selectionMode}
                            />
                        )}
                    </div>
                ))}
            </div>

            <div className="flex justify-end pt-4">
                <Button
                    onClick={() => setViewMode('preview')}
                    disabled={isSubmitDisabled}
                    className="w-full sm:w-auto"
                >
                    Generate Book
                </Button>
            </div>
        </div>
    )
}

export default GenerateBook