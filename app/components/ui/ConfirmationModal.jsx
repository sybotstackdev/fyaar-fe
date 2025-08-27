import React from 'react';

const ConfirmationModal = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    children,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    isConfirming = false,
    confirmButtonVariant = 'danger',
}) => {
    if (!isOpen) return null;

    const variantClasses = {
        danger: 'bg-red-600 hover:bg-red-700',
        primary: 'bg-indigo-600 hover:bg-indigo-700',
    };

    const confirmButtonClass = `w-full sm:w-auto px-4 py-2 text-sm font-medium text-white rounded-lg disabled:opacity-50 ${variantClasses[confirmButtonVariant] || variantClasses.primary}`;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-auto">
                <div className="p-4 sm:p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">{title}</h3>
                    <div className="text-sm text-gray-600 mb-6">
                        {children}
                    </div>
                    <div className="flex flex-col sm:flex-row items-center justify-end gap-3 sm:space-x-3 sm:space-y-0 space-y-2">
                        <button
                            onClick={onClose}
                            className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                        >
                            {cancelText}
                        </button>
                        <button
                            onClick={onConfirm}
                            disabled={isConfirming}
                            className={confirmButtonClass}
                        >
                            {isConfirming ? `${confirmText}ing...` : confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;
