import React from 'react'
import Button from '../ui/Button';
import { useRouter } from 'next/navigation';

const QuickAction = ({ handleEdit, backUrl, backText, buttonText, buttonIcon, backIcon, buttonLoading = false, title = 'Quick Actions' }) => {
    const router = useRouter();
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
            <div className="space-y-3">
                <Button
                    onClick={handleEdit}
                    variant="primary"
                    className="w-full flex items-center justify-center"
                    disabled={buttonLoading}
                >
                    {buttonIcon}
                    {buttonText}
                </Button>
                <Button
                    onClick={() => router.push(backUrl)}
                    variant="outline"
                    className="w-full flex items-center justify-center"
                >
                    {backIcon}
                    {backText}
                </Button>
            </div>
        </div>
    )
}

export default QuickAction;