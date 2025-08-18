'use client'
import React, { useState, useEffect, useCallback, useMemo } from 'react'
import SelectionCard from '../../../components/SelectionCard/SelectionCard'
import PreviewScreen from '../../../components/GenerateBook/PreviewScreen'
import PlotSelectionCard from '../../../components/GenerateBook/PlotSelectionCard' // Import the new plot card
import { useGenresApi } from '../../../hooks/apiServiceHooks/useGenresApi'
import { useNarrativesApi } from '../../../hooks/apiServiceHooks/useNarrativesApi'
import { useAuthorsApi } from '../../../hooks/apiServiceHooks/useAuthorsApi'
import useLocationsApi from '../../../hooks/apiServiceHooks/useLocationsApi'
import { useSpicemoodApi } from '../../../hooks/apiServiceHooks/useSpicemoodApi'
import { usePlotApi } from '../../../hooks/apiServiceHooks/usePlotApi' // Import plot API
import { useEndingApi } from '../../../hooks/apiServiceHooks/useEndingApi' // Import ending API
import Button from '../../../components/ui/Button'
import { Tag, MessageSquare, User2, MapPin, Flame, Flag, BookText } from 'lucide-react' // Added BookText for plots

const Page = () => {

    const iconsDefaultClasses = "w-5 h-5 text-gray-500";
    const storyOptionsConfig = {
        genres: {
            title: 'Genre',
            icon: <Tag className={iconsDefaultClasses} />,
            useApiHook: useGenresApi,
            fetchFunctionKey: 'getAllGenres',
            mapResponse: item => ({ id: item._id, name: item.title }),
        },
        plots: {
            title: 'Plot',
            icon: <BookText className={iconsDefaultClasses} />,
            useApiHook: usePlotApi,
            fetchFunctionKey: 'getAllPlots',
            mapResponse: item => ({ id: item._id, name: item.title, genre: item.genre }), // Include genre for filtering
        },
        narratives: {
            title: 'Narrative',
            icon: <MessageSquare className={iconsDefaultClasses} />,
            useApiHook: useNarrativesApi,
            fetchFunctionKey: 'getAllNarratives',
            mapResponse: item => ({ id: item._id, name: item.optionLabel }),
        },
        authors: {
            title: 'Author',
            icon: <User2 className={iconsDefaultClasses} />,
            useApiHook: useAuthorsApi,
            fetchFunctionKey: 'getAllAuthors',
            mapResponse: item => ({ id: item._id, name: item.authorName }),
        },
        locations: {
            title: 'Location',
            icon: <MapPin className={iconsDefaultClasses} />,
            useApiHook: useLocationsApi,
            fetchFunctionKey: 'getAllLocations',
            mapResponse: item => ({ id: item._id, name: item.name }),
        },
        spiceAndMood: {
            title: 'Spice and Mood Level',
            icon: <Flame className={iconsDefaultClasses} />,
            useApiHook: useSpicemoodApi,
            fetchFunctionKey: 'getAllSpicemoods',
            mapResponse: item => ({ id: item._id, name: item.comboName }),
        },
        endings: {
            title: 'Ending',
            icon: <Flag className={iconsDefaultClasses} />,
            useApiHook: useEndingApi,
            fetchFunctionKey: 'getAllEndings',
            mapResponse: item => ({ id: item._id, name: item.optionLabel }),
        },
    }

    const [viewMode, setViewMode] = useState('selection')

    const [storyData, setStoryData] = useState(
        Object.keys(storyOptionsConfig).reduce((acc, key) => {
            acc[key] = {
                options: [],
                selected: [],
                error: '',
                isLoading: !storyOptionsConfig[key].isStatic,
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

            if (config.isStatic) {
                setStoryData(prev => ({ ...prev, [key]: { ...prev[key], options: config.staticOptions, isLoading: false } }))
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

    // Updated handler to manage plot deselection when a genre is deselected
    const handleSelectionChange = (key, newSelection) => {
        setStoryData(prev => {
            const newKeyData = { ...prev[key], selected: newSelection }
            
            if (newSelection.length === 0) {
                newKeyData.error = `Please select at least one ${storyOptionsConfig[key].title.toLowerCase()}.`
            } else {
                newKeyData.error = ''
            }

            // If genres are changed, we must update the selected plots to ensure consistency
            if (key === 'genres') {
                const newSelectedGenreIds = new Set(newSelection)
                const plotsToKeep = prev.plots.selected.filter(plotId => {
                    const plot = prev.plots.options.find(p => p.id === plotId)
                    // Keep a plot only if its genre is still in the selected genres list
                    return plot && newSelectedGenreIds.has(plot.genre)
                })
                
                const updatedPlots = { ...prev.plots, selected: plotsToKeep }
                
                // Also update the plot error message based on the new selection
                if (plotsToKeep.length === 0) {
                    updatedPlots.error = `Please select at least one ${storyOptionsConfig.plots.title.toLowerCase()}.`
                } else {
                    updatedPlots.error = ''
                }
                
                return { ...prev, genres: newKeyData, plots: updatedPlots }
            }
            
            return { ...prev, [key]: newKeyData }
        })
    }

    // Updated validation to require at least one plot from EACH selected genre
    const isSubmitDisabled = useMemo(() => {
        if (Object.values(storyData).some(category => category.isLoading || category.selected.length === 0)) {
            return true
        }

        // Check that for every selected genre, there is at least one selected plot
        const selectedGenreIds = new Set(storyData.genres.selected)
        const selectedPlotGenres = new Set(
            storyData.plots.selected.map(plotId => {
                const plot = storyData.plots.options.find(p => p.id === plotId)
                return plot ? plot.genre : null
            })
        )

        for (const genreId of selectedGenreIds) {
            if (!selectedPlotGenres.has(genreId)) {
                return true // Disable if a selected genre has no corresponding selected plot
            }
        }
        
        return false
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
                                onPlotSelectionChange={(newSelection) => handleSelectionChange(key, newSelection)}
                                error={data.error}
                                isLoading={data.isLoading}
                            />
                        ) : (
                            <SelectionCard
                                title={storyOptionsConfig[key].title}
                                icon={storyOptionsConfig[key].icon}
                                options={data.options}
                                selectedOptions={data.selected}
                                onSelectionChange={(newSelection) => handleSelectionChange(key, newSelection)}
                                minSelection={1}
                                error={data.error}
                                isLoading={data.isLoading}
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

export default Page