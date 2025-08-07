import React from 'react'

const Checkbox = ({ 
    label,
    id,
    name,
    checked,
    onChange,
    required = false,
    disabled = false,
    className = '',
    ...props 
}) => {
    const baseClasses = 'w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-primary-600 dark:ring-offset-gray-800'
    const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : ''
    
    const classes = `${baseClasses} ${disabledClasses} ${className}`.trim()
    
    return (
        <div className="flex items-start">
            <div className="flex items-center h-5">
                <input
                    type="checkbox"
                    id={id}
                    name={name}
                    checked={checked}
                    onChange={onChange}
                    required={required}
                    disabled={disabled}
                    className={classes}
                    {...props}
                />
            </div>
            {label && (
                <div className="ml-3 text-sm">
                    <label 
                        htmlFor={id} 
                        className="font-light text-gray-500 dark:text-gray-300 cursor-pointer"
                    >
                        {label}
                        {required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                </div>
            )}
        </div>
    )
}

export default Checkbox 