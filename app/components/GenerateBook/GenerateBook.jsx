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
import { useForm } from 'react-hook-form'
import usePrevious from '../../hooks/usePrevious'

const GenerateBook = () => {
    const iconsDefaultClasses = "w-5 h-5 text-gray-500";
    const storyOptionsConfig = useMemo(() => ({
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
            title: 'Spice Level',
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
    }), [])

    const [viewMode, setViewMode] = useState('selection')

    const defaultValues = useMemo(() => Object.keys(storyOptionsConfig).reduce((acc, key) => {
        acc[key] = {
            selected: [],
            selectionMode: storyOptionsConfig[key].defaultSelectionMode,
        }
        return acc
    }, {}), [storyOptionsConfig])

    const { register, handleSubmit, watch, setValue, getValues, formState: { errors, isValid } } = useForm({
        defaultValues,
        mode: 'onChange',
    })
    const formValues = watch()
    const genresSelection = watch('genres')
    const plotsSelection = watch('plots')
    const prevGenresSelection = usePrevious(genresSelection)

    const [storyDetails, setStoryDetails] = useState(
        Object.keys(storyOptionsConfig).reduce((acc, key) => {
            acc[key] = {
                options: [],
                error: '',
                isLoading: storyOptionsConfig[key].useApiHook ? true : false,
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

    const apiHooks = useMemo(() => ({
        genres: genreApi,
        plots: plotApi,
        narratives: narrativeApi,
        authors: authorApi,
        locations: locationApi,
        spiceAndMood: spiceMoodApi,
        endings: endingApi,
    }), [genreApi, plotApi, narrativeApi, authorApi, locationApi, spiceMoodApi, endingApi])

    const fetchAllData = useCallback(async () => {
        const queryParams = { isActive: true, limit: 100 }

        for (const key in storyOptionsConfig) {
            const config = storyOptionsConfig[key]

            if (!config.useApiHook) {
                setStoryDetails(prev => ({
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
                    setStoryDetails(prev => ({ ...prev, [key]: { ...prev[key], options: mappedOptions, isLoading: false } }))
                } else {
                    throw new Error(`API response for ${key} was not successful or missing data.`)
                }
            } catch (error) {
                console.error(`Failed to load ${key}:`, error)
                setStoryDetails(prev => ({ ...prev, [key]: { ...prev[key], error: `Failed to load ${config.title}.`, isLoading: false } }))
            }
        }
    }, [])

    useEffect(() => {
        fetchAllData()
    }, [fetchAllData])

    useEffect(() => {
        if (!prevGenresSelection || !storyDetails.plots.options.length) return;

        const prevMode = prevGenresSelection.selectionMode;
        const currentMode = genresSelection.selectionMode;
        const prevSelected = prevGenresSelection.selected;
        const currentSelected = genresSelection.selected;

        const modesChanged = prevMode !== currentMode;
        const selectionChanged = JSON.stringify(prevSelected) !== JSON.stringify(currentSelected);

        if (modesChanged) {
            if (currentMode === 'random') {
                setValue('plots.selected', [], { shouldValidate: true });
                setValue('plots.selectionMode', 'random', { shouldValidate: true });
            } else {
                setValue('plots.selected', [], { shouldValidate: true });
                setValue('plots.selectionMode', 'multi-select', { shouldValidate: true });
            }
        } else if (selectionChanged && currentMode !== 'random' && plotsSelection.selectionMode !== 'random') {
            const newSelectedGenreIds = new Set(currentSelected);
            const plotsRelevantToNewGenres = storyDetails.plots.options.filter(plot => newSelectedGenreIds.has(plot.genre));
            const relevantPlotIds = plotsRelevantToNewGenres.map(plot => plot.id);

            if (plotsSelection.selectionMode === 'select-all') {
                setValue('plots.selected', relevantPlotIds, { shouldValidate: true });
            } else if (plotsSelection.selectionMode === 'multi-select') {
                const plotsToKeep = plotsSelection.selected.filter(plotId => relevantPlotIds.includes(plotId));
                setValue('plots.selected', plotsToKeep, { shouldValidate: true });
            }
        }
    }, [genresSelection, prevGenresSelection, plotsSelection.selectionMode, setValue, storyDetails.plots.options]);


    useEffect(() => {
        Object.keys(storyOptionsConfig).forEach(key => {
            register(`${key}.selected`, {
                validate: (value, formValues) => {
                    const { selectionMode } = formValues[key];
                    if (selectionMode !== 'random' && value.length === 0) {
                        return `Please select at least one ${storyOptionsConfig[key].title.toLowerCase()}.`;
                    }
                    if (key === 'plots' && formValues.genres.selected.length > 0 && selectionMode !== 'random') {
                        const selectedGenreIds = new Set(formValues.genres.selected);
                        const selectedPlotGenres = new Set(
                            value.map(plotId => {
                                const plot = storyDetails.plots.options.find(p => p.id === plotId);
                                return plot ? plot.genre : null;
                            }).filter(Boolean)
                        );
                        for (const genreId of selectedGenreIds) {
                            if (!selectedPlotGenres.has(genreId)) {
                                return 'Please select at least one plot for each selected genre.';
                            }
                        }
                    }
                    return true;
                }
            });
            register(`${key}.selectionMode`);
        });
    }, [register, storyOptionsConfig, storyDetails.plots.options]);

    const handleSelectionChange = (key, newSelection, mode = 'multi-select') => {
        setValue(`${key}.selected`, newSelection, { shouldValidate: true })
        setValue(`${key}.selectionMode`, mode, { shouldValidate: true })
    }

    const isAnyCategoryLoading = useMemo(() => {
        return Object.values(storyDetails).some(category => category.isLoading)
    }, [storyDetails])

    const handleGenerateBatch = (submissionData) => {
        console.log('Final Submission Data:', submissionData)
        alert('Batch generation initiated! Check console for details.')
    }

    const onPreview = () => {
        setViewMode('preview')
    }

    if (viewMode === 'preview') {
        const storyDataForPreview = Object.keys(formValues).reduce((acc, key) => {
            acc[key] = {
                ...formValues[key],
                ...storyDetails[key],
            }
            return acc
        }, {})

        return (
            <PreviewScreen
                storyData={storyDataForPreview}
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

            <form onSubmit={handleSubmit(onPreview)} className="w-full">
                {Object.entries(storyDetails).map(([key, data], index) => {
                    const fieldError = errors[key]?.selected?.message;
                    return (
                        <div key={key} className={`${index !== 0 ? 'mt-10' : ''}`}>
                            {key === 'plots' ? (
                                <PlotSelectionCard
                                    title={storyOptionsConfig[key].title}
                                    icon={storyOptionsConfig[key].icon}
                                    allPlots={data.options}
                                    selectedGenres={formValues.genres.selected}
                                    allGenres={storyDetails.genres.options}
                                    selectedPlots={formValues.plots.selected}
                                    onPlotSelectionChange={(newSelection, mode) => handleSelectionChange(key, newSelection, mode)}
                                    error={fieldError}
                                    isLoading={data.isLoading}
                                    currentModeFromParent={formValues.plots.selectionMode}
                                    isModeControlledByParent={formValues.genres.selectionMode === 'random'}
                                />
                            ) : (
                                <SelectionCard
                                    title={storyOptionsConfig[key].title}
                                    icon={storyOptionsConfig[key].icon}
                                    options={data.options}
                                    selectedOptions={formValues[key]?.selected || []}
                                    onSelectionChange={(newSelection, mode) => handleSelectionChange(key, newSelection, mode)}
                                    minSelection={1}
                                    error={fieldError}
                                    isLoading={data.isLoading}
                                    currentModeFromParent={formValues[key]?.selectionMode}
                                />
                            )}
                        </div>
                    )
                })}

                <div className="flex justify-end pt-4">
                    <Button
                        type="submit"
                        disabled={!isValid || isAnyCategoryLoading}
                        className="w-full sm:w-auto"
                    >
                        Generate Book
                    </Button>
                </div>
            </form>
        </div>
    )
}

export default GenerateBook