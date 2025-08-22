import React from 'react'
import { ChevronDown, X } from 'lucide-react'

const Select = ({
  options = [],
  value = '',
  onChange,
  placeholder = 'Select an option',
  disabled = false,
  className = '',
  name = '',
  id = '',
  required = false,
  error = false,
  label,
  size = 'md', // sm, md, lg
  isClearable = false
}) => {
  const sizeClasses = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2.5 text-base'
  }

  const baseClasses = 'w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 appearance-none bg-white text-black'
  const errorClasses = error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
  const disabledClasses = disabled ? 'bg-gray-50 cursor-not-allowed opacity-50' : 'cursor-pointer'

  const hasValue = value !== null && value !== undefined && value !== '';

  const handleClear = (e) => {
    e.stopPropagation();
    const event = {
      target: {
        name: name,
        value: ''
      }
    };
    if (onChange) {
      onChange(event);
    }
  };

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id || name}
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className='relative'>
        <select
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`${baseClasses} ${sizeClasses[size]} ${errorClasses} ${disabledClasses} ${isClearable && hasValue ? 'pr-12' : 'pr-10'} ${className}`}
          name={name}
          id={id || name}
          required={required}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
        {isClearable && hasValue && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute inset-y-0 right-8 flex items-center justify-center h-full w-8"
            aria-label="Clear selection"
          >
            <X className="w-4 h-4 text-gray-500 hover:text-gray-700" />
          </button>
        )}
      </div>
      {error && (
        <p className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default Select