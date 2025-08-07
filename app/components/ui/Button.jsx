import React from 'react'

const Button = ({ 
    children, 
    variant = 'primary', 
    size = 'md', 
    type = 'button',
    className = '',
    disabled = false,
    onClick,
    ...props 
}) => {
    const baseClasses = 'font-medium rounded-lg focus:ring-4 focus:outline-none transition-colors duration-200'
    
    const variants = {
        primary: 'text-white bg-primary-600 hover:bg-primary-700 focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800',
        secondary: 'text-gray-900 bg-gray-200 hover:bg-gray-300 focus:ring-gray-300 dark:text-white dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-800',
        outline: 'text-primary-600 border border-primary-600 hover:bg-primary-50 focus:ring-primary-300 dark:text-primary-500 dark:border-primary-500 dark:hover:bg-primary-900/20',
        danger: 'text-white bg-red-600 hover:bg-red-700 focus:ring-red-300 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-800'
    }   
    
    const sizes = {
        sm: 'text-xs px-3 py-1.5',
        md: 'text-sm px-5 py-2.5',
        lg: 'text-base px-6 py-3'
    }
    
    const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : ''
    
    const classes = `cursor-pointer ${baseClasses} ${variants[variant]} ${sizes[size]} ${disabledClasses} ${className}`.trim()
    
    return (
        <button
            type={type}
            className={classes}
            disabled={disabled}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    )
}

export default Button 