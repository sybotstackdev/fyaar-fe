"use client"
import React from 'react'

// Main Table Component
const Table = ({ children, className = "", ...props }) => {
  return (
    <div className="relative overflow-x-auto shadow-lg rounded-lg border border-gray-200">
      <table className={`w-full text-sm text-left bg-white table-fixed ${className}`} {...props}>
        {children}
      </table>
    </div>
  )
}

// Table Header Component
const TableHeader = ({ children, className = "", ...props }) => {
  return (
    <thead className="bg-gray-50 border-b border-gray-200" {...props}>
      {children}
    </thead>
  )
}

// Table Header Row Component
const TableHeaderRow = ({ children, className = "", ...props }) => {
  return (
    <tr className={`${className}`} {...props}>
      {children}
    </tr>
  )
}

// Table Header Cell Component
const TableHeaderCell = ({
  children,
  className = "",
  sortable = false,
  onSort = null,
  sortDirection = null,
  ...props
}) => {
  const handleSort = () => {
    if (sortable && onSort) {
      onSort()
    }
  }

  return (
    <th
      className={`px-6 py-4 text-xs font-medium text-gray-700 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors duration-200 ${sortable ? 'cursor-pointer' : 'cursor-default'
        } ${className}`}
      onClick={handleSort}
      {...props}
    >
      <div className="flex items-center justify-between">
        <span>{children}</span>
        {sortable && (
          <div className="flex flex-col ml-2">
            <svg
              className={`w-3 h-3 ${sortDirection === 'asc' ? 'text-indigo-600' : 'text-gray-400'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            <svg
              className={`w-3 h-3 ${sortDirection === 'desc' ? 'text-indigo-600' : 'text-gray-400'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>
    </th>
  )
}

// Table Body Component
const TableBody = ({ children, className = "", ...props }) => {
  return (
    <tbody className={`bg-white divide-y divide-gray-200 ${className}`} {...props}>
      {children}
    </tbody>
  )
}

// Table Row Component
const TableRow = ({
  children,
  className = "",
  hover = true,
  onClick = null,
  ...props
}) => {
  return (
    <tr
      className={`${hover ? 'hover:bg-gray-50' : ''} transition-colors duration-200 ${onClick ? 'cursor-pointer' : ''
        } ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </tr>
  )
}

// Table Cell Component
const TableCell = ({
  children,
  className = "",
  align = "left",
  ...props
}) => {
  const alignmentClasses = {
    left: "text-left",
    center: "text-center",
    right: "text-right"
  }

  return (
    <td
      className={`px-6 py-4 text-sm text-gray-900 ${alignmentClasses[align]} ${className}`}
      {...props}
    >
      {children}
    </td>
  )
}

// Status Badge Component
const StatusBadge = ({
  status = true,
  variant = "default",
  className = ""
}) => {
  const variants = {
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
    error: "bg-red-100 text-red-800",
    info: "bg-blue-100 text-blue-800",
    published: "bg-green-100 text-green-800",
    draft: "bg-red-100 text-red-800",
    default: "bg-gray-100 text-gray-800"
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"} ${className}`}>
      {status ? "Active" : "Inactive"}
    </span>
  )
}

const BookStatusBadge = ({
  status = `draft`,
  className = ``
}) => {
  const variants = {
    draft: "bg-yellow-100 text-yellow-800",
    published: "bg-green-100 text-green-800",
    unpublished: "bg-red-100 text-red-800",
    generating: "bg-blue-100 text-blue-800",
    pending_review: "bg-purple-100 text-purple-800",
    default: "bg-gray-100 text-gray-800"
  }

  return (
    <span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[status]} ${className}`}>
      {status}
    </span>
  )
};

const BatchStatusBadge = ({
  status = `draft`,
  className = ``
}) => {
  const variants = {
    pending: "bg-yellow-100 text-yellow-800",
    processing: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
    failed: "bg-red-100 text-red-800",
    generating: "bg-blue-100 text-blue-800",
    pending_review: "bg-purple-100 text-purple-800",
    default: "bg-gray-100 text-gray-800"
  }
  return (
    <span className={`capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[status]} ${className}`}>
      {status}
    </span>
  )
}

// Avatar Component
const Avatar = ({
  src,
  alt,
  size = "md",
  className = ""
}) => {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12"
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${sizeClasses[size]} rounded-full object-cover ${className}`}
    />
  )
}

// Action Button Component
const ActionButton = ({
  icon,
  onClick,
  variant = "default",
  className = "",
  ...props
}) => {
  const variants = {
    default: "text-gray-400 hover:text-gray-600 hover:bg-gray-100",
    primary: "text-indigo-400 hover:text-indigo-600 hover:bg-indigo-50",
    danger: "text-red-400 hover:text-red-600 hover:bg-red-50",
    info: "text-blue-400 hover:text-blue-600 hover:bg-blue-50"
  }

  return (
    <button
      onClick={onClick}
      className={`p-2 rounded-lg transition-colors duration-200 ${variants[variant]} ${className}`}
      {...props}
    >
      {icon}
    </button>
  )
}

// Export all components
export {
  Table,
  TableHeader,
  TableHeaderRow,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  StatusBadge,
  BookStatusBadge,
  BatchStatusBadge,
  Avatar,
  ActionButton
} 