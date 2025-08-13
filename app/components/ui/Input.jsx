import React from 'react'

const Input = ({
    label,
    type = 'text',
    id,
    name,
    placeholder,
    value,
    onChange,
    required = false,
    disabled = false,
    error,
    className = '',
    size = 'md', // Add size prop
    ...props
}) => {
    // Add size classes to control padding and text size
    const sizeClasses = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'p-2.5 text-sm',
        lg: 'px-4 py-3 text-base'
    }

    const baseClasses = 'bg-gray-50 border text-gray-900 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full bg-white'
    
    const errorClasses = error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-300'
    const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : ''
    
    // Apply size class
    const classes = `${baseClasses} ${sizeClasses[size]} ${errorClasses} ${disabledClasses} ${className}`.trim()
    
    return (
        <div className="w-full">
            {label && (
                <label
                    htmlFor={id}
                    className="block mb-2 text-sm font-medium text-gray-900 "
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}
            <input
                type={type}
                id={id}
                name={name}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                required={required}
                disabled={disabled}
                className={classes}
                {...props}
            />
            {error && (
                <p className="mt-1 text-xs text-red-600 ">
                    {error}
                </p>
            )}
        </div>
    )
}

export default Input 