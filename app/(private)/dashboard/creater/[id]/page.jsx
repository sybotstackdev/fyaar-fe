"use client"

import Loader from "@/app/components/Common/Loader";
import { WebUsersService } from "@/app/services/webUserServices"
import { useParams } from "next/navigation"
import { useEffect, useMemo, useState } from "react"


const SingleCreator = () => {
    const { id } = useParams();
    const [creator, setCreator] = useState(null);

    const fetchSingleUser = async () => {
        try {
            const res = await WebUsersService.getSingleUser(id);
            console.log(res)
            setCreator(res?.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchSingleUser();
    }, [id]);

    if (!creator) {
        return <div className='w-full flex justify-center'><Loader /></div>
    }

    // 🔹 Format labels (e.g., ageGroup -> Age Group)
    const formatLabel = (key) =>
        key
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (str) => str.toUpperCase())
            .replace(/_/g, " ");

    // 🔹 Normalize values for rendering
    const normalizeValue = (value) => {
        if (Array.isArray(value)) {
            try {
                return value
                    .map((v) =>
                        typeof v === "string" && v.startsWith("[") ? JSON.parse(v).join(", ") : v
                    )
                    .join(", ");
            } catch {
                return value.join(", ");
            }
        } else if (typeof value === "boolean") {
            return value ? "✅ Yes" : "❌ No";
        } else if (typeof value === "object" && value?.$date) {
            return new Date(value.$date).toLocaleString();
        } else if (typeof value === "object" && value?.originalName) {
            return (
                <a
                    href={value.dataUrl || "#"}
                    download={value.originalName}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline hover:text-blue-800"
                >
                    {value.originalName} ({(value.size / 1024).toFixed(1)} KB)
                </a>
            );
        } else {
            return value?.toString() || "-";
        }
    };

    return (
        <div className="p-4 sm:p-6">
            <div className="bg-white shadow-lg rounded-xl p-6 sm:p-8 border border-gray-100">
                {/* 🔹 Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-4 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800 break-words">
                        {creator.fullName}
                    </h2>
                    <span
                        className={`px-4 py-1.5 rounded-full text-sm font-medium shadow-sm ${creator.registrationStatus === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                            }`}
                    >
                        {creator.registrationStatus}
                    </span>
                </div>

                {/* 🔹 Two-column grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                    {Object.entries(creator)
                        .filter(([key]) =>
                            ![
                                "_id",
                                "__v",
                                "id",
                                "writingSample",
                                "motivation",
                                "writingSampleFile",
                                "updatedAt",
                                "createdAt",
                                "formattedCreatedAt",
                                "agreeToReview",
                                "registrationStatus",
                                "status",
                            ].includes(key)
                        )
                        .map(([key, value]) => (
                            <div
                                key={key}
                                className="break-words bg-gray-50 rounded-lg p-4 hover:shadow-sm transition"
                            >
                                <h3 className="font-semibold text-gray-700 text-sm mb-1">
                                    {formatLabel(key)}
                                </h3>
                                <div className="text-gray-600 text-sm">{normalizeValue(value)}</div>
                            </div>
                        ))}

                    {/* 🔹 Writing Sample */}
                    {creator.writingSample && (
                        <div className="break-words sm:col-span-1">
                            <h3 className="font-semibold text-gray-700 text-sm mb-2">
                                Writing Sample
                            </h3>
                            <div className="bg-gray-50 rounded-lg p-4 w-full h-[200px] overflow-y-auto text-gray-700 text-sm leading-relaxed border border-gray-200">
                                {creator.writingSample}
                            </div>
                        </div>
                    )}

                    {/* 🔹 Motivation */}
                    {creator.motivation && (
                        <div className=" break-words sm:col-span-1">
                            <h3 className="font-semibold text-gray-700 text-sm mb-2">
                                Motivation
                            </h3>
                            <div className="bg-gray-50 rounded-lg p-4 h-[200px] overflow-y-auto text-gray-700 text-sm leading-relaxed border border-gray-200">
                                {creator.motivation}
                            </div>
                        </div>
                    )}

                    {/* 🔹 Writing Sample File */}
                    {creator.writingSampleFile && (
                        <div className="break-words sm:col-span-1">
                            <h3 className="font-semibold text-gray-700 text-sm mb-2">
                                Writing Sample File
                            </h3>
                            <a
                                href={creator.writingSampleFile}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-3 bg-gray-50 p-4 rounded-lg border border-gray-200 hover:bg-blue-50 hover:text-blue-700 transition cursor-pointer text-sm font-medium text-blue-600 overflow-hidden"
                            >
                                📄 {creator.writingSampleFile}
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>

    );
};
export default SingleCreator
