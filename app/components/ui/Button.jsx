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
        primary: 'text-white bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-300 ',
        secondary: 'text-gray-900 bg-gray-200 hover:bg-gray-300 focus:ring-gray-300 ',
        outline: 'text-indigo-600 border border-indigo-600 hover:bg-indigo-50 focus:ring-indigo-300 ',
        danger: 'text-white bg-red-600 hover:bg-red-700 focus:ring-red-300 '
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