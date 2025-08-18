'use client'
import React, { useState, useMemo } from 'react'
import Button from '../ui/Button'
import Input from '../ui/Input'

const PreviewScreen = ({ storyData, storyOptionsConfig, onBack, onSubmit }) => {
    const [bookCount, setBookCount] = useState(1)
    const [batchName, setBatchName] = useState('');

    const isGenerateBatchDisabled = !bookCount || bookCount <= 0 || batchName.trim() === '';

    const handleGenerateBatch = () => {
        if (isGenerateBatchDisabled) {
            alert('Please provide a valid book count and batch name.')
            return
        }

        // Constructing the payload for submission
        const submissionData = {
            batchName,
            bookCount: Number(bookCount),
            selections: Object.entries(storyData).reduce((acc, [key, value]) => {
                const categoryPayload = {
                    mode: value.selectionMode,
                    items: [], // Default empty, will be populated for 'multi-select'
                };

                if (value.selectionMode === 'multi-select') {
                    if (key === 'plots') {
                        // Special handling for plots: group by genre for payload
                        const plotsByGenreForPayload = value.selected.reduce((plotAcc, plotId) => {
                            const plot = value.options.find(opt => opt.id === plotId);
                            if (plot) {
                                if (!plotAcc[plot.genre]) {
                                    plotAcc[plot.genre] = [];
                                }
                                plotAcc[plot.genre].push({ id: plot.id, name: plot.name });
                            }
                            return plotAcc;
                        }, {});
                        categoryPayload.items = plotsByGenreForPayload; // Store as object grouped by genreId
                    } else {
                        // For other multi-select categories, send array of { id, name }
                        categoryPayload.items = value.selected.map(id => {
                            const option = value.options.find(opt => opt.id === id);
                            return { id: option.id, name: option ? option.name : 'Unknown' };
                        });
                    }
                }
                // For 'select-all' and 'random' modes, the 'items' array remains empty,
                // and the backend will use the 'mode' to determine actions.

                acc[key] = categoryPayload;
                return acc;
            }, {})
        };

        onSubmit(submissionData)
    }

    const handleBookCountChange = (e) => {
        const value = parseInt(e.target.value, 10)
        setBookCount(isNaN(value) ? '' : value)
    }

    // Calculate plots grouped by genre specifically for display in PreviewScreen
    const plotsGroupedByGenre = useMemo(() => {
        if (storyData.plots && storyData.genres) {
            const selectedGenreIds = new Set(storyData.genres.selected);
            let plotsToConsider = [];

            if (storyData.plots.selectionMode === 'select-all') {
                // If 'select-all' is chosen, show all plots that belong to selected genres
                plotsToConsider = storyData.plots.options.filter(plot =>
                    selectedGenreIds.has(plot.genre)
                );
            } else {
                // For 'multi-select', show only the explicitly selected plots that belong to selected genres
                plotsToConsider = storyData.plots.selected
                    .map(id => storyData.plots.options.find(opt => opt.id === id))
                    .filter(Boolean)
                    .filter(plot => selectedGenreIds.has(plot.genre));
            }

            return plotsToConsider.reduce((plotAcc, plot) => {
                if (plot) {
                    if (!plotAcc[plot.genre]) {
                        plotAcc[plot.genre] = [];
                    }
                    plotAcc[plot.genre].push({ id: plot.id, name: plot.name });
                }
                return plotAcc;
            }, {});
        }
        return {};
    }, [storyData.plots, storyData.genres.selected]); // Add storyData.genres.selected as a dependency


    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Final Preview</h1>
                <p className="text-gray-600 mt-2">Review your selections before generating the batch.</p>
            </div>

            {/* Selections Summary */}
            <div className="space-y-4">
                {Object.entries(storyData).map(([key, data]) => (
                    <div key={key} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-800 mb-2">{storyOptionsConfig[key].title}</h3>
                        <div className="flex flex-wrap gap-2">
                            {data.selectionMode === 'random' ? (
                                <span className="bg-gray-100 text-gray-700 text-sm font-medium px-3 py-1 rounded-full italic">
                                    Random Selection
                                </span>
                            ) : key === 'plots' ? ( // Special rendering for plots, now combines multi-select and select-all display
                                Object.keys(plotsGroupedByGenre).length > 0 ? (
                                    Object.entries(plotsGroupedByGenre).map(([genreId, plotsInGenre]) => {
                                        const genre = storyData.genres.options.find(g => g.id === genreId);
                                        return (
                                            <div key={genreId} className="flex flex-col items-start p-2 border border-gray-200 rounded-md bg-gray-50 mb-2 last:mb-0">
                                                <span className="text-xs font-semibold text-gray-600 mb-1">
                                                    {genre ? genre.name : 'Unknown Genre'} Plots:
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
                            ) : data.selected.length > 0 ? ( // For other categories (genres, narratives, etc.)
                                (data.selectionMode === 'select-all' ? data.options : data.selected.map(id => data.options.find(opt => opt.id === id)).filter(Boolean)).map(option => (
                                    <span key={option.id} className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
                                        {option.name}
                                    </span>
                                ))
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
                <Input
                    label="Batch Name"
                    id="batchName"
                    type="text"
                    value={batchName}
                    onChange={(e) => setBatchName(e.target.value)}
                    placeholder="e.g., Summer Romance Batch"
                    required
                />
                <Input
                    label="Book Count"
                    id="bookCount"
                    type="number"
                    value={bookCount}
                    onChange={handleBookCountChange}
                    placeholder="e.g., 10"
                    required
                    min="1"
                />
            </div>

            <div className="flex justify-between items-center pt-4">
                <Button onClick={onBack} variant="secondary">
                    Back to Selections
                </Button>
                <Button onClick={handleGenerateBatch} disabled={isGenerateBatchDisabled}>
                    Generate Batch
                </Button>
            </div>
        </div>
    )
}

export default PreviewScreen
