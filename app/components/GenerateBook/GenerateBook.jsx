'use client'
import React, { useState, useEffect, useMemo, useCallback } from 'react'
import SelectionCard from '../SelectionCard/SelectionCard'
import PreviewScreen from './PreviewScreen'
import PlotSelectionCard from './PlotSelectionCard'
import { usePlotApi } from '../../hooks/apiServiceHooks/usePlotApi'
import Button from '../ui/Button'
import { Tag, MessageSquare, User2, MapPin, Flame, Flag, BookText, ArrowLeft } from 'lucide-react'
import { useForm } from 'react-hook-form'
import usePrevious from '../../hooks/usePrevious'
import { useBookOptions } from '../../hooks/useBookOptions'
import { useBatchService } from '../../hooks/apiServiceHooks/useBatchService'
import Toast from '@/app/components/ui/Toast';
import Link from 'next/link'
import { useAuthorsApi } from '@/app/hooks/apiServiceHooks/useAuthorsApi'
const useStoryGenerator = (storyOptionsConfig) => {
    const [storyDetails, setStoryDetails] = useState(
        Object.keys(storyOptionsConfig).reduce((acc, key) => {
            acc[key] = { options: [], error: '', isLoading: true };
            return acc;
        }, {})
    );

    const { optionsData, isLoading: areOptionsLoading, error: optionsError, fetchOptions } = useBookOptions();
    const { getAllPlots } = usePlotApi();
    const { getAllAuthors } = useAuthorsApi()

    useEffect(() => {
        fetchOptions({ sort: 'usage_count', order: 'desc', genre: storyDetails?.genres });
    }, [fetchOptions]);

    useEffect(() => {
        if (optionsData) {
            setStoryDetails(prev => ({
                ...prev,
                genres: { ...prev.genres, options: (optionsData.genres || []).map(storyOptionsConfig.genres.mapResponse), isLoading: false },
                narratives: { ...prev.narratives, options: (optionsData.narratives || []).map(storyOptionsConfig.narratives.mapResponse), isLoading: false },
                authors: { ...prev.authors, options: ([]).map(storyOptionsConfig.authors.mapResponse), isLoading: false },
                locations: { ...prev.locations, options: (optionsData.locations || []).map(storyOptionsConfig.locations.mapResponse), isLoading: false },
                spiceAndMood: { ...prev.spiceAndMood, options: (optionsData.spiceLevels || []).map(storyOptionsConfig.spiceAndMood.mapResponse), isLoading: false },
                endings: { ...prev.endings, options: (optionsData.endings || []).map(storyOptionsConfig.endings.mapResponse), isLoading: false },
            }));
        }
    }, [optionsData, storyOptionsConfig]);

    useEffect(() => {
        if (optionsError) {
            console.error("Error fetching options: ", optionsError);
            Object.keys(storyOptionsConfig).forEach(key => {
                if (key !== 'plots') {
                    setStoryDetails(prev => ({ ...prev, [key]: { ...prev[key], error: `Failed to load ${storyOptionsConfig[key].title}.`, isLoading: false } }));
                }
            });
        }
    }, [optionsError, storyOptionsConfig]);

    const fetchPlotsByGenre = useCallback(async (genreId) => {
        if (!genreId) {
            setStoryDetails(prev => ({ ...prev, plots: { ...prev.plots, options: [], isLoading: false } }));
            return;
        }
        setStoryDetails(prev => ({ ...prev, plots: { ...prev.plots, isLoading: true } }));
        try {
            const response = await getAllPlots({
                isActive: true,
                limit: 100,
                genre: genreId,
                sort: 'usage_count',
                order: 'desc'
            });

            const authorResponse = await getAllAuthors({
                isActive: true,
                limit: 100,
                genre: genreId,
                sort: 'usage_count',
                order: 'desc'
            });

            // ✅ Handle Plots
            if (response?.success && response?.data?.results) {
                const mappedOptions = response.data.results.map(item => ({
                    id: item._id,
                    name: item.title,
                    genre: genreId,
                    count: item.usage_count || 0
                }));
                setStoryDetails(prev => ({
                    ...prev,
                    plots: {
                        ...prev.plots,
                        options: mappedOptions,
                        isLoading: false,
                        error: null
                    }
                }));
            } else {
                throw new Error('API response for plots was not successful or missing data.');
            }

            // ✅ Handle Authors
            if (authorResponse?.success && authorResponse?.data?.results) {
                const mappedAuthors = authorResponse.data.results.map(item => ({
                    id: item._id,
                    name: item.authorName, // make sure API returns "name" for authors
                    genre: item?.genre?._id,
                    count: item.length || 0
                }));
                setStoryDetails(prev => ({
                    ...prev,
                    authors: {
                        ...prev.authors,
                        options: mappedAuthors,
                        isLoading: false,
                        error: null
                    }
                }));
            } else {
                throw new Error('API response for authors was not successful or missing data.');
            }

        } catch (error) {
            console.error('Failed to load plots/authors:', error);
            setStoryDetails(prev => ({
                ...prev,
                plots: { ...prev.plots, error: 'Failed to load Plots.', isLoading: false },
                authors: { ...prev.authors, error: 'Failed to load Authors.', isLoading: false }
            }));
        }

    }, [getAllPlots]);

    const isAnyCategoryLoading = useMemo(() => {
        return Object.values(storyDetails).some(category => category.isLoading) || areOptionsLoading;
    }, [storyDetails, areOptionsLoading]);

    return { storyDetails, isAnyCategoryLoading, fetchPlotsByGenre };
};


const GenerateBook = () => {
    const iconsDefaultClasses = "w-5 h-5 text-gray-500";
    const [toast, setToast] = useState(null);
    const storyOptionsConfig = useMemo(() => ({
        genres: {
            title: 'Genre',
            icon: <Tag className={iconsDefaultClasses} />,
            mapResponse: item => ({ id: item._id, name: item.title, count: item.usage_count || 0 }),
        },
        plots: {
            title: 'Plot',
            icon: <BookText className={iconsDefaultClasses} />,
        },
        narratives: {
            title: 'Narrative',
            icon: <MessageSquare className={iconsDefaultClasses} />,
            mapResponse: item => ({ id: item._id, name: item.optionLabel, count: item.usage_count || 0 }),
        },
        authors: {
            title: 'Author',
            icon: <User2 className={iconsDefaultClasses} />,
            mapResponse: item => ({ id: item._id, name: item.authorName, count: item.usage_count || 0 }),
        },
        locations: {
            title: 'Location',
            icon: <MapPin className={iconsDefaultClasses} />,
            mapResponse: item => ({ id: item._id, name: item.name, count: item.usage_count || 0 }),
        },
        spiceAndMood: {
            title: 'Spice Level',
            icon: <Flame className={iconsDefaultClasses} />,
            mapResponse: item => ({ id: item._id, name: item.comboName, count: item.usage_count || 0 }),
        },
        endings: {
            title: 'Ending',
            icon: <Flag className={iconsDefaultClasses} />,
            mapResponse: item => ({ id: item._id, name: item.optionLabel, count: item.usage_count || 0 }),
        },
    }), [])

    const [viewMode, setViewMode] = useState('selection')

    const defaultValues = useMemo(() => {
        const values = Object.keys(storyOptionsConfig).reduce((acc, key) => {
            acc[key] = key === "genres" ? '' : [];  // 👈 single string for genres
            return acc;
        }, {});
        values.batchName = '';
        values.bookCount = 1;
        return values;
    }, [storyOptionsConfig]);

    const { register, handleSubmit, watch, setValue, reset, trigger, formState: { errors, isValid } } = useForm({
        defaultValues,
        mode: 'onChange',
    });

    const formValues = watch()
    const selectedGenre = watch('genres')
    const prevSelectedGenre = usePrevious(selectedGenre)

    const { storyDetails, isAnyCategoryLoading, fetchPlotsByGenre } = useStoryGenerator(storyOptionsConfig);
    const { createBatch, buttonLoading } = useBatchService()


    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [viewMode]);

    useEffect(() => {
        fetchPlotsByGenre(selectedGenre)
    }, [selectedGenre, fetchPlotsByGenre])


    useEffect(() => {
        if (prevSelectedGenre && selectedGenre !== prevSelectedGenre) {
            setValue('plots', '', { shouldValidate: true })
        }
    }, [selectedGenre, prevSelectedGenre, setValue])

    useEffect(() => {
        Object.keys(storyOptionsConfig).forEach(key => {
            register(key, {
                required: `Please select a ${storyOptionsConfig[key].title.toLowerCase()}.`
            });
        });
    }, [register, storyOptionsConfig]);


    const handleSelectionChange = (key, newSelection) => {
        if (key === "genres") {
            setValue(key, newSelection[0] || '', { shouldValidate: true });
        } else {
            setValue(key, newSelection, { shouldValidate: true });
        }
    };


    const handlePlotSelectionChange = (newSelection) => {
        setValue('plots', newSelection, { shouldValidate: true });
    };

    const handleGenerateBatch = async (data) => {
        // Normalize keys
        const bookConfiguration = Object.keys(storyOptionsConfig).reduce((acc, key) => {
            if (data[key]?.length > 0) {
                const apiKey = key === "spiceAndMood" ? "spiceLevels" : key;
                acc[apiKey] = data[key]; // store array
            }
            return acc;
        }, {});

        // Helper: pick random element from array
        const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

        // Generate books with random selections
        const books = Array.from({ length: Number(data.bookCount) }, () => {
            const book = {};

            for (const [key, values] of Object.entries(bookConfiguration)) {
                if (Array.isArray(values)) {
                    // ✅ wrap in array because schema expects arrays
                    book[key] = [pickRandom(values)];
                } else {
                    // ✅ still wrap single values
                    book[key] = [values];
                }
            }

            return book;
        });

        const submissionData = {
            name: data.batchName,
            books,
        };

        console.log("📚 Submission Data:", submissionData);

        try {
            const result = await createBatch(submissionData);
            if (result.success) {
                setToast({ message: "Batch created successfully!", type: "success" });
                reset();
                setViewMode("selection");
            } else {
                throw new Error(result.message || "Failed to create batch.");
            }
        } catch (error) {
            console.error("Batch creation failed:", error);
            setToast({
                message: `Error creating batch: ${error.message}`,
                type: "error",
            });
        }
    };



    const handleGoToPreview = async () => {
        const fieldsToValidate = Object.keys(storyOptionsConfig);
        const isStepValid = await trigger(fieldsToValidate);
        if (isStepValid) {
            setViewMode('preview');
        }
    };

    const storyDataForPreview = Object.keys(storyOptionsConfig).reduce((acc, key) => {
        acc[key] = {
            selected: formValues[key], // now an array
            options: storyDetails[key]?.options || [],
        }
        return acc
    }, {});

    const firstStepFields = Object.keys(storyOptionsConfig);
    const watchedFields = watch(firstStepFields);
    const isFirstStepComplete = watchedFields.every(val => !!val);

    return (
        <div className="space-y-6">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            <div className="mb-8">
                <Link href="/dashboard/books/batch" className="inline-flex items-center text-xs font-medium text-gray-600 hover:text-indigo-600 mb-2">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Batches
                </Link>
                <h1 className="text-3xl font-bold text-gray-900">Generate Book</h1>
            </div>

            <form onSubmit={handleSubmit(handleGenerateBatch)} className="w-full">
                {viewMode === 'selection' && (
                    <>
                        {Object.entries(storyDetails).map(([key, data], index) => {
                            const fieldError = errors[key]?.message;
                            const selectedValue = formValues[key];
                            return (
                                <div key={key} className={`${index !== 0 ? 'mt-10' : ''}`}>
                                    {key === 'plots' ? (
                                        <PlotSelectionCard
                                            title={storyOptionsConfig[key].title}
                                            icon={storyOptionsConfig[key].icon}
                                            allPlots={data.options}
                                            selectedGenres={selectedGenre ? [selectedGenre] : []}  // ✅ wrap in array
                                            selectedPlots={formValues[key] || []}
                                            onPlotSelectionChange={handlePlotSelectionChange}
                                            error={fieldError}
                                            isLoading={data.isLoading}
                                            isModeControlledByParent={!selectedGenre?.length}
                                        />
                                    ) : (
                                        <SelectionCard
                                            title={storyOptionsConfig[key].title}
                                            icon={storyOptionsConfig[key].icon}
                                            options={data.options}
                                            selectedOptions={key === "genres"
                                                ? formValues[key] ? [formValues[key]] : [] // 👈 wrap single value in array
                                                : formValues[key] || []
                                            }
                                            onSelectionChange={(newSelection) => handleSelectionChange(key, newSelection)}
                                            error={fieldError}
                                            isLoading={data.isLoading}
                                        />
                                    )}
                                </div>
                            )
                        })}
                        <div className="flex justify-end pt-4">
                            <Button
                                type="button"
                                onClick={handleGoToPreview}
                                disabled={!isFirstStepComplete || isAnyCategoryLoading}
                                className="w-full sm:w-auto"
                            >
                                Generate Book
                            </Button>
                        </div>
                    </>
                )}

                {viewMode === 'preview' && (
                    <PreviewScreen
                        storyData={storyDataForPreview}
                        storyOptionsConfig={storyOptionsConfig}
                        onBack={() => setViewMode('selection')}
                        isSubmitting={buttonLoading}
                        register={register}
                        errors={errors}
                        isFormValid={isValid}
                    />
                )}
            </form>
        </div>
    )
}

export default GenerateBook