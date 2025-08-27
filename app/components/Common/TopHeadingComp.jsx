import React from 'react'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

const TopHeadingComp = ({ title, description }) => {
    const router = useRouter()

    return (
        <div className="bg-white shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex items-center justify-between py-6">
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => router.back()}
                            className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                            <p className="text-gray-600">{description}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default TopHeadingComp 