'use client'
import React, { useState, useEffect, useCallback } from 'react'
import SelectionCard from '../../../components/SelectionCard/SelectionCard'
import PreviewScreen from '../../../components/GenerateBook/PreviewScreen' // Import the new component
import { useGenresApi } from '../../../hooks/apiServiceHooks/useGenresApi'
import { useNarrativesApi } from '../../../hooks/apiServiceHooks/useNarrativesApi'
import { useAuthorsApi } from '../../../hooks/apiServiceHooks/useAuthorsApi'
import useLocationsApi from '../../../hooks/apiServiceHooks/useLocationsApi'
import { useSpicemoodApi } from '../../../hooks/apiServiceHooks/useSpicemoodApi'
import Button from '../../../components/ui/Button'
// Import icons from lucide-react
import { Tag, MessageSquare, User2, MapPin, Flame, Flag } from 'lucide-react'

const Page = () => {
    const storyOptionsConfig = {
        genres: {
            title: 'Genre',
            icon: <Tag className="w-5 h-5 text-indigo-600" />,
            useApiHook: useGenresApi,
            fetchFunctionKey: 'getAllGenres',
            mapResponse: item => ({ id: item._id, name: item.title }),
        },
        narratives: {
            title: 'Narrative',
            icon: <MessageSquare className="w-5 h-5 text-indigo-600" />,
            useApiHook: useNarrativesApi,
            fetchFunctionKey: 'getAllNarratives',
            mapResponse: item => ({ id: item._id, name: item.optionLabel }),
        },
        authors: {
            title: 'Author',
            icon: <User2 className="w-5 h-5 text-indigo-600" />,
            useApiHook: useAuthorsApi,
            fetchFunctionKey: 'getAllAuthors',
            mapResponse: item => ({ id: item._id, name: item.authorName }),
        },
        locations: {
            title: 'Location',
            icon: <MapPin className="w-5 h-5 text-indigo-600" />,
            useApiHook: useLocationsApi,
            fetchFunctionKey: 'getAllLocations',
            mapResponse: item => ({ id: item._id, name: item.name }),
        },
        spiceAndMood: {
            title: 'Spice and Mood Level',
            icon: <Flame className="w-5 h-5 text-indigo-600" />,
            useApiHook: useSpicemoodApi,
            fetchFunctionKey: 'getAllSpicemoods',
            mapResponse: item => ({ id: item._id, name: item.comboName }),
        },
        endings: {
            title: 'Ending',
            icon: <Flag className="w-5 h-5 text-indigo-600" />,
            isStatic: true,
            staticOptions: [
                { id: 'happy', name: 'Happy Ending' },
                { id: 'sad', name: 'Sad Ending' },
                { id: 'ambiguous', name: 'Ambiguous Ending' },
                { id: 'cliffhanger', name: 'Cliffhanger' },
            ],
        },
    }

    const [viewMode, setViewMode] = useState('selection');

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

    console.log("storyData", storyData);

    const genreApi = useGenresApi()
    const narrativeApi = useNarrativesApi()
    const authorApi = useAuthorsApi()
    const locationApi = useLocationsApi()
    const spiceMoodApi = useSpicemoodApi()

    const apiHooks = {
        genres: genreApi,
        narratives: narrativeApi,
        authors: authorApi,
        locations: locationApi,
        spiceAndMood: spiceMoodApi,
    }

    // Generic data fetching logic
    const fetchAllData = useCallback(async () => {
        const queryParams = { isActive: true, limit: 20 }

        for (const key in storyOptionsConfig) {
            const config = storyOptionsConfig[key]

            if (config.isStatic) {
                setStoryData(prev => ({
                    ...prev,
                    [key]: { ...prev[key], options: config.staticOptions, isLoading: false },
                }))
                continue
            }

            const apiHook = apiHooks[key]
            const fetchFunction = apiHook[config.fetchFunctionKey]

            try {
                const response = await fetchFunction(queryParams)
                if (response?.success && response?.data?.results) {
                    const mappedOptions = response.data.results.map(config.mapResponse)
                    setStoryData(prev => ({
                        ...prev,
                        [key]: { ...prev[key], options: mappedOptions, isLoading: false },
                    }))
                } else {
                    throw new Error(`API response for ${key} was not successful or missing data.`)
                }
            } catch (error) {
                console.error(`Failed to load ${key}:`, error)
                setStoryData(prev => ({
                    ...prev,
                    [key]: { ...prev[key], error: `Failed to load ${config.title}.`, isLoading: false },
                }))
            }
        }
    }, [])

    useEffect(() => {
        fetchAllData()
    }, [fetchAllData])

    // Generic handler for selection changes
    const handleSelectionChange = (key, newSelection) => {
        setStoryData(prev => {
            const newKeyData = { ...prev[key], selected: newSelection }
            if (newSelection.length === 0) {
                newKeyData.error = `Please select at least one ${storyOptionsConfig[key].title.toLowerCase()}.`
            } else {
                newKeyData.error = ''
            }
            return { ...prev, [key]: newKeyData }
        })
    }

    // Validation for the main selection screen
    const isSubmitDisabled = Object.values(storyData).some(
        category => category.isLoading || category.selected.length === 0
    )

    // Handler for final batch generation, passed to PreviewScreen
    const handleGenerateBatch = (submissionData) => {
        console.log('Final Submission Data:', submissionData)
        alert('Batch generation initiated! Check console for details.')
        // Here you would typically make an API call with the submissionData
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
                    <div key={key} className={`${index !== 0 && 'mt-10'}`}>
                        <SelectionCard
                            key={key}
                            title={storyOptionsConfig[key].title}
                            icon={storyOptionsConfig[key].icon} // Pass the icon as a prop
                            options={data.options}
                            selectedOptions={data.selected}
                            onSelectionChange={(newSelection) => handleSelectionChange(key, newSelection)}
                            minSelection={1}
                            error={data.error}
                            isLoading={data.isLoading}
                        />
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