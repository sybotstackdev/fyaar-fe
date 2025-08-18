'use client'
import React, { useState, useEffect } from 'react'
import Select from '../ui/Select'
import Input from '../ui/Input'
import SelectableItem from '../SelectableItem/SelectableItem'
import { Search } from 'lucide-react'

const SelectionCard = ({
  title,
  icon,
  options,
  selectedOptions,
  onSelectionChange, // Now also passes selected mode
  minSelection = 1,
  error,
  isLoading,
  searchPlaceholder = "Search...",
  showSearch = true,
  enableRandom = true,
  currentModeFromParent // New prop to receive selection mode from parent
}) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectionMode, setSelectionMode] = useState(currentModeFromParent || 'multi-select') // Initialize with parent mode

  useEffect(() => {
    // Sync internal mode with parent's mode if parent changes it
    if (currentModeFromParent && currentModeFromParent !== selectionMode) {
      setSelectionMode(currentModeFromParent)
    }
    // Auto-adjust selection mode based on the number of selected items if not already random
    if (selectionMode !== 'random' && options.length > 0) {
        if (selectedOptions.length === options.length) {
            setSelectionMode('select-all');
        } else if (selectedOptions.length > 0 && selectionMode !== 'multi-select') {
            setSelectionMode('multi-select');
        } else if (selectedOptions.length === 0 && selectionMode !== 'multi-select') {
            setSelectionMode('multi-select'); // Default to multi-select if no options are selected
        }
    }
}, [selectedOptions, options, currentModeFromParent]);


  const handleItemClick = (optionId) => {
    let newMode = selectionMode;
    // If currently in 'random' mode or 'select-all' and deselecting, switch to 'multi-select'
    if (selectionMode === 'random' || (selectionMode === 'select-all' && selectedOptions.includes(optionId))) {
        newMode = 'multi-select';
    }

    const newSelectedOptions = selectedOptions.includes(optionId)
      ? selectedOptions.filter(id => id !== optionId)
      : [...selectedOptions, optionId]
    
    setSelectionMode(newMode); // Update local state for immediate feedback
    onSelectionChange(newSelectedOptions, newMode); // Pass selectionMode up
  }

  const handleSelectionModeChange = (e) => {
    const mode = e.target.value
    setSelectionMode(mode) // Update internal state

    if (mode === 'select-all') {
      onSelectionChange(options.map(option => option.id), 'select-all') // Pass mode
    } else if (mode === 'multi-select') {
      // If switching from 'select-all' and all options were selected, deselect them to start fresh
      if (selectedOptions.length === options.length && options.length > 0) {
        onSelectionChange([], 'multi-select') // Pass mode
      } else {
        onSelectionChange(selectedOptions, 'multi-select') // Maintain current selection and pass mode
      }
    } else if (mode === 'random') {
      onSelectionChange([], 'random') // Clear selections and set mode
    }
  }

  const filteredOptions = options.filter(option =>
    option.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const dropdownOptions = [
    { label: 'Multi Select', value: 'multi-select' },
    { label: 'Select All', value: 'select-all' },
  ]

  if (enableRandom) {
    dropdownOptions.push({ label: 'Random', value: 'random' })
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
      {/* Responsive Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-5 lg:mb-10 gap-4">
        {/* Title: Full width on mobile, 50% on medium screens and up */}
        <div className="w-full md:w-1/2">
            <div className="flex items-center gap-2">
                {icon && <div>{icon}</div>}
                <h2 className="text-xl font-semibold text-gray-800 truncate">{title}</h2>
            </div>
        </div>
        {/* Controls: Stacked on mobile, horizontal on medium screens and up */}
        <div className="w-full md:w-1/2 flex flex-col md:flex-row items-center gap-2">
            {showSearch && (
                <div className="w-full md:flex-1">
                    <Input
                        type="text"
                        placeholder={searchPlaceholder}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full"
                        size="sm"
                        disabled={selectionMode === 'random'} // Disable search in random mode
                    />
                </div>
            )}
            <div className="w-full md:flex-1">
                <Select
                    options={dropdownOptions}
                    value={selectionMode}
                    onChange={handleSelectionModeChange}
                    size="sm"
                />
            </div>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center text-gray-500">Loading {title.toLowerCase()}...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 max-h-60 overflow-y-auto pr-2">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <SelectableItem
                key={option.id}
                label={option.name}
                isSelected={selectedOptions.includes(option.id)}
                onClick={() => handleItemClick(option.id)}
                disabled={selectionMode === 'random'} // Disable in random mode
              />
            ))
          ) : (
            <p className="text-gray-500 col-span-full">No {title.toLowerCase()} found.</p>
          )}
        </div>
      )}

      {error && selectionMode !== 'random' && <p className="mt-2 text-sm text-red-600 text-center font-semibold">{error}</p>}
    </div>
  )
}

export default SelectionCard
