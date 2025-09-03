'use client'
import React, { useMemo } from 'react'
import Button from '../ui/Button'
import Input from '../ui/Input'

const PreviewScreen = ({ storyData, storyOptionsConfig, onBack, isSubmitting, register, errors, isFormValid }) => {

    const plotsGroupedByGenre = useMemo(() => {
        if (storyData.plots && storyData.genres) {
            const selectedGenreId = storyData.genres.selected;
            if (!selectedGenreId) return {};

            const selectedPlot = storyData.plots.options.find(opt => opt.id === storyData.plots.selected);

            if (selectedPlot && selectedPlot.genre === selectedGenreId) {
                return {
                    [selectedGenreId]: [{ id: selectedPlot.id, name: selectedPlot.name }]
                };
            }
        }
        return {};
    }, [storyData.plots, storyData.genres]);


    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Final Preview</h1>
                <p className="text-gray-600 mt-2">Review your selections before generating the batch.</p>
            </div>

            <div className="space-y-4">
                {Object.entries(storyData).map(([key, data]) => (
                    <div key={key} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{storyOptionsConfig[key].title}</h3>
                        <div className="flex flex-wrap gap-2">
                            {key === 'plots' ? (
                                Object.keys(plotsGroupedByGenre).length > 0 ? (
                                    Object.entries(plotsGroupedByGenre).map(([genreId, plotsInGenre]) => {
                                        const genre = storyData.genres.options.find(g => g.id === genreId);
                                        return (
                                            <div key={genreId} className="flex flex-col items-start p-2 border border-gray-200 rounded-md bg-gray-50 mb-2 last:mb-0">
                                                <span className="text-xs font-semibold text-gray-600 mb-1">
                                                    {genre ? genre.name : 'Unknown Genre'} Plot:
                                                </span>
                                                <div className="flex flex-wrap gap-1">
                                                    {plotsInGenre.map(plot => (
                                                        <span key={plot.id} className="bg-indigo-100 text-indigo-800 text-sm font-medium px-2 py-0.5 rounded-full">
                                                            {plot.name}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <span className="bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full">
                                        No selection
                                    </span>
                                )
                            ) : data.selected ? (
                                <span className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
                                    {data.options.find(opt => opt.id === data.selected)?.name || 'Unknown'}
                                </span>
                            ) : (
                                <span className="bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full">
                                    No selection
                                </span>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div>
                    <Input
                        label="Batch Name"
                        id="batchName"
                        type="text"
                        placeholder="e.g., Summer Romance Batch"
                        {...register('batchName', { required: 'Batch name is required.' })}
                    />
                    {errors.batchName && <p className="mt-1 text-sm text-red-600">{errors.batchName.message}</p>}
                </div>
                <div>
                    <Input
                        label="Book Count"
                        id="bookCount"
                        type="number"
                        min="1"
                        placeholder="e.g., 10"
                        disabled
                        {...register('bookCount', {
                            required: 'Book count is required.',
                            valueAsNumber: true,
                            min: { value: 1, message: 'Must be at least 1.' }
                        })}
                    />
                    {errors.bookCount && <p className="mt-1 text-sm text-red-600">{errors.bookCount.message}</p>}
                </div>
            </div>

            <div className="flex justify-between items-center pt-4">
                <Button type="button" onClick={onBack} variant="secondary">
                    Back to Selections
                </Button>
                <Button type="submit" disabled={!isFormValid || isSubmitting}>
                    {isSubmitting ? 'Generating...' : 'Generate Batch'}
                </Button>
            </div>
        </div>
    )
}

export default PreviewScreen
