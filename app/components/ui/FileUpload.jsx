'use client';
import React, { useState } from 'react';
import { UploadCloud, X } from 'lucide-react';
import Image from 'next/image';

const FileUpload = ({ label, onFileChange, error, required }) => {
    const [preview, setPreview] = useState(null);
    const [fileName, setFileName] = useState('');

    const handleFileChange = (event) => {
        const file = event.target.files?.[0];
        if (file) {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setPreview(reader.result);
                };
                reader.readAsDataURL(file);
                setFileName(file.name);
                onFileChange(file);
            } else {
                // Handle non-image files if needed, or show an error
                alert('Please select an image file.');
            }
        }
    };

    const handleRemove = () => {
        setPreview(null);
        setFileName('');
        onFileChange(null);
    };

    return (
        <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className={`mt-1 flex justify-center items-center w-full h-48 px-6 pt-5 pb-6 border-2 ${error ? 'border-red-500' : 'border-gray-300'} border-dashed rounded-md`}>
                {!preview ? (
                    <div className="space-y-1 text-center">
                        <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                        <div className="flex text-sm text-gray-600">
                            <label
                                htmlFor="file-upload"
                                className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500"
                            >
                                <span>Upload a file</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
                            </label>
                            <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, JPEG up to 10MB</p>
                    </div>
                ) : (
                    <div className="relative w-full h-full">
                        <Image src={preview} alt="Preview" layout="fill" objectFit="contain" />
                        <button
                            type="button"
                            onClick={handleRemove}
                            className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 hover:bg-red-700"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                )}
            </div>
            {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>
    );
};

export default FileUpload;
