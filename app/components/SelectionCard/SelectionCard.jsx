'use client'
import React, { useState } from 'react'
import Input from '../ui/Input'
import SelectableItem from '../SelectableItem/SelectableItem'
import Skeleton from '../ui/Skeleton';
import Button from '../ui/Button';

const SelectionCard = ({
  title,
  icon,
  options,
  selectedOptions = [],
  onSelectionChange,
  error,
  isLoading,
  searchPlaceholder = "Search...",
  showSearch = true,
}) => {
  const [searchTerm, setSearchTerm] = useState('')

  // ✅ Multi-select handler
  const handleItemClick = (optionId) => {
    let newSelectedOptions;

    if (title === "Genre") {
      // Always replace directly for genre
      newSelectedOptions = [optionId];
    } else {
      // Multi-select logic
      newSelectedOptions = selectedOptions.includes(optionId)
        ? selectedOptions.filter(id => id !== optionId)
        : [...selectedOptions, optionId];
    }

    onSelectionChange(newSelectedOptions);
  };

  // ✅ Filter options
  const filteredOptions = options.filter(option =>
    option.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // ✅ Select All / Clear All toggle
  const handleSelectAllOrClear = () => {
    if (selectedOptions.length === filteredOptions.length) {
      // Clear all
      onSelectionChange([]);
    } else {
      // Select all
      const allFilteredIds = filteredOptions.map(option => option.id);
      onSelectionChange(allFilteredIds);
    }
  };

  const showSelectAllButton = title !== "Genre" && filteredOptions.length > 0 && selectedOptions.length == 0;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 max-h-[500px] overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-5 lg:mb-10 gap-4">
        <div className="w-full md:w-1/2">
          <div className="flex items-center gap-2">
            {icon && <div>{icon}</div>}
            <h2 className="text-xl font-semibold text-gray-800 truncate">{title}</h2>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col md:flex-row items-center gap-2">
          {showSearch && (
            <div className="w-full">
              <Input
                type="text"
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
                size="sm"
              />
            </div>
          )}
          
        </div>
        
      </div>

      {showSelectAllButton && (
            <div className="mb-4 flex justify-end">
                    <Button size="sm" variant="primary" onClick={handleSelectAllOrClear}>
                        Select All {'('}{filteredOptions.length}{')'}
                    </Button>
                </div>
          )}

      {/* Options */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 max-h-60 pr-2">
          {[...Array(10)].map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-y-3 gap-x-4 max-h-60 pr-2">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <SelectableItem
                key={option.id}
                label={option.name}
                count={option.count}
                isSelected={selectedOptions.includes(option.id)}
                onClick={() => handleItemClick(option.id)}
              />
            ))
          ) : (
            <p className="text-gray-500 col-span-full">
              No {title.toLowerCase()} found.
            </p>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <p className="mt-2 text-sm text-red-600 text-center font-semibold">
          {error}
        </p>
      )}
    </div>
  )
}

export default SelectionCard
