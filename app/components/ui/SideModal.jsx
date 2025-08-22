
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";

const SideModal = ({
    setShow,
    children,
    width = 'md:w-[600px]',
    title,
    marginClass = ``
}) => {

    useEffect(() => {
        const handleEscapeKeyPress = (event) => {
            if (event.key === 'Escape') {
                setShow(false);
            }
        };

        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';

        // Add the event listener when the component mounts
        document.addEventListener('keydown', handleEscapeKeyPress);

        // Remove the event listener when the component unmounts
        return () => {
            document.removeEventListener('keydown', handleEscapeKeyPress);
            document.body.style.overflow = 'unset';
        };
    }, [setShow]);

    const pathname = usePathname()

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300"
                onClick={() => setShow(false)}
            />

            {/* Modal */}
            <div
                className={`fixed top-0 right-0 h-full z-50 w-full ${width} bg-white shadow-2xl transform transition-transform duration-300 ease-in-out`}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50/50">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
                        <p className="text-sm text-gray-500 mt-1">Fill in the details below</p>
                    </div>
                    <button
                        onClick={() => setShow(false)}
                        className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors duration-200"
                        aria-label="Close modal"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="h-full overflow-y-auto">
                    <div className={`p-6 ${marginClass}`}>
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
};

export default SideModal;


