import React from 'react'

const TextArea = ({ 
    label,
    id,
    name,
    placeholder,
    value,
    onChange,
    required = false,
    disabled = false,
    error,
    className = '',
    rows = 4,
    maxLength,
    ...props 
}) => {
    const baseClasses = 'bg-gray-50 border text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 bg-white resize-none'
    
    const errorClasses = error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
    const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : ''
    
    const classes = `${baseClasses} ${errorClasses} ${disabledClasses} ${className}`.trim()
    
    return (
        <div className="w-full">
            {label && (
                <label 
                    htmlFor={id} 
                    className="block mb-2 text-sm font-medium text-gray-900"
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <textarea
                id={id}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
                rows={rows}
                maxLength={maxLength}
                className={classes}
                {...props}
            />
            {error && (
                <p className="mt-1 text-xs text-red-600">
                    {error}
                </p>
            )}
            {maxLength && (
                <div className="flex justify-between items-center mt-1">
                    <span className="text-xs text-gray-500">
                        {value?.length || 0} / {maxLength} characters
                    </span>
                </div>
            )}
        </div>
    )
}

export default TextArea 