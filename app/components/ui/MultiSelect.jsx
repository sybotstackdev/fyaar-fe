"use client"
import React, { useState, useRef, useEffect } from 'react'
import { ChevronDown, X, Check } from 'lucide-react'

const MultiSelect = ({
  options = [],
  value = [],
  onChange,
  placeholder = 'Select options...',
  disabled = false,
  className = '',
  name = '',
  id = '',
  required = false,
  error = false,
  label,
  size = 'md', // sm, md, lg
  maxDisplay = 3 // Maximum number of selected items to display before showing count
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const dropdownRef = useRef(null)

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2.5 text-base'
  }

  const baseClasses = 'w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 appearance-none bg-white'
  const errorClasses = error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
  const disabledClasses = disabled ? 'bg-gray-50 cursor-not-allowed opacity-50' : 'cursor-pointer'

  // Filter options based on search term
  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Handle option selection/deselection
  const handleOptionToggle = (optionValue) => {
    const newValue = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : [...value, optionValue]
    onChange({ target: { name, value: newValue } })
  }

  // Remove selected item
  const handleRemoveItem = (itemValue, e) => {
    e.stopPropagation()
    const newValue = value.filter(v => v !== itemValue)
    onChange({ target: { name, value: newValue } })
  }

  // Get selected options
  const selectedOptions = options.filter(option => value.includes(option.value))

  // Display text for selected items
  const getDisplayText = () => {
    if (value.length === 0) return placeholder
    if (value.length <= maxDisplay) {
      return selectedOptions.map(option => option.label).join(', ')
    }
    return `${value.length} items selected`
  }

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false)
        setSearchTerm('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      {label && (
        <label
          htmlFor={id}
          className="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div
        className={`${baseClasses} ${sizeClasses[size]} ${errorClasses} ${disabledClasses} ${className} min-h-[40px] flex items-center justify-between`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <div className="flex-1 flex flex-wrap gap-1 items-center">
          {value.length > 0 ? (
            <>
              {selectedOptions.slice(0, maxDisplay).map((option) => (
                <span
                  key={option.value}
                  className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-indigo-100 text-indigo-800 rounded-md"
                >
                  {option.label}
                  <button
                    type="button"
                    onClick={(e) => handleRemoveItem(option.value, e)}
                    className="hover:bg-indigo-200 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {value.length > maxDisplay && (
                <span className="text-sm text-gray-500">
                  +{value.length - maxDisplay} more
                </span>
              )}
            </>
          ) : (
            <span className="text-gray-500">{placeholder}</span>
          )}
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-hidden">
          {/* Search Input */}
          <div className="p-2 border-b border-gray-200">
            <input
              type="text"
              placeholder="Search options..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          {/* Options List */}
          <div className="max-h-48 overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center px-3 py-2 hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleOptionToggle(option.value)}
                >
                  <div className="flex items-center h-4 w-4 border border-gray-300 rounded mr-3">
                    {value.includes(option.value) && (
                      <Check className="w-3 h-3 text-indigo-600" />
                    )}
                  </div>
                  <span className="text-sm text-gray-900">{option.label}</span>
                </div>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-gray-500">
                No options found
              </div>
            )}
          </div>

          {/* Clear All Button */}
          {value.length > 0 && (
            <div className="p-2 border-t border-gray-200">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onChange({ target: { name, value: [] } })
                }}
                className="w-full text-sm text-red-600 hover:text-red-800 py-1"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  )
}

export default MultiSelect 