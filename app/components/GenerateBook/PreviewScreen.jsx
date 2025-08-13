'use client'
import React, { useState } from 'react'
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

        const submissionData = {
            batchName,
            bookCount: Number(bookCount),
            selections: Object.entries(storyData).reduce((acc, [key, value]) => {
                acc[key] = value.selected.map(id => {
                    const option = value.options.find(opt => opt.id === id)
                    return { id: option.id, name: option ? option.name : 'Unknown' }
                })
                return acc
            }, {})
        }

        onSubmit(submissionData)
    }

    const handleBookCountChange = (e) => {
        const value = parseInt(e.target.value, 10)
        setBookCount(isNaN(value) ? '' : value)
    }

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
                            {data.selected.map(id => {
                                const option = data.options.find(opt => opt.id === id)
                                return (
                                    <span key={id} className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full">
                                        {option ? option.name : id}
                                    </span>
                                )
                            })}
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
