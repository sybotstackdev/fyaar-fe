import React from 'react'

const Pagination = ({ pagination, getData, debouncedSearchTerm,name }) => {
    return (
        <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
                Showing {((pagination.page - 1) * pagination.limit) + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} {name}
            </div>

            <div className="flex items-center space-x-2">
                <button
                    onClick={() => getData(pagination.page - 1, debouncedSearchTerm)}
                    disabled={!pagination.hasPrev}
                    className="px-3 cursor-pointer py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Previous
                </button>

                <div className="flex items-center space-x-1">
                    {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                        const pageNum = i + 1
                        return (
                            <button
                                key={pageNum}
                                onClick={() => {
                                    if (pageNum === pagination.page) {
                                        return
                                    }
                                    getData(pageNum, debouncedSearchTerm)
                                }}
                                className={`px-3 cursor-pointer py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${pageNum === pagination.page
                                    ? 'bg-indigo-600 text-white'
                                    : 'text-gray-500 bg-white border border-gray-300 hover:bg-gray-50'
                                    }`}
                            >
                                {pageNum}
                            </button>
                        )
                    })}
                </div>

                <button
                    onClick={() => getData(pagination.page + 1, debouncedSearchTerm)}
                    disabled={pagination.hasNext === false}
                    className="px-3 cursor-pointer py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next
                </button>
            </div>
        </div>
    )
}

export default Pagination