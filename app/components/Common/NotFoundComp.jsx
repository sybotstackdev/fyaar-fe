import React from 'react'
import { XCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Button from '../ui/Button'

const NotFoundComp = ({ error, message, backUrl, variant = 'primary', title = 'Error Loading', backText = 'Back to' }) => {
    const router = useRouter()

    return (
        <div className="min-h-screen flex items-center justify-center text-center p-4">
            <div>
                <XCircle className="w-16 h-16 mx-auto text-red-500 mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">
                    {error ? title : 'Not Found'}
                </h3>
                <p className="text-gray-600 mb-6">
                    {error || message}
                </p>
                <Button onClick={() => router.push(backUrl)} variant={variant}>
                    {backText}
                </Button>
            </div>
        </div>
    )
}

export default NotFoundComp 