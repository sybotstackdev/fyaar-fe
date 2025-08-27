import React from 'react';
import { CheckCircle, XCircle, Tag, ChevronsRight } from 'lucide-react';

const InfoPill = ({ text, colorClass, icon: Icon }) => (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colorClass}`}>
        {Icon && <Icon className="w-4 h-4 mr-1.5" />}
        {text}
    </span>
);

const InfoSection = ({ title, children, icon: Icon }) => (
    <div className="py-3 sm:grid sm:grid-cols-3 sm:gap-4 border-t border-gray-200 first:border-t-0 first:pt-0 last:pb-0">
        <dt className="text-sm font-medium text-gray-600 flex items-center">
            <Icon className="w-4 h-4 mr-2 text-gray-500 flex-shrink-0" />
            {title}
        </dt>
        <dd className="mt-1 flex flex-wrap gap-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0">
            {children}
        </dd>
    </div>
);

const CategorySidebar = ({ category }) => {

    const renderArrayInfo = (items, key, colorClass) => {
        if (!items || items.length === 0) return <span className="text-sm text-gray-500">N/A</span>;
        return items.map((item, index) => (
            <span key={item._id || index} className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${colorClass}`}>
                {item[key]}
            </span>
        ));
    };

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">

            <dl className="mt-6">

                {category.isActive ? (
                    <InfoSection title="Status" icon={CheckCircle}>
                        <InfoPill text="Active" colorClass="bg-green-100 text-green-800" />
                    </InfoSection>
                ) : (
                    <InfoSection title="Status" icon={XCircle}>
                        <InfoPill text="Inactive" colorClass="bg-red-100 text-red-800" />
                    </InfoSection>
                )}

                {category.genres?.length > 0 && (
                    <InfoSection title="Genres" icon={ChevronsRight}>
                        {renderArrayInfo(category.genres, 'title', 'bg-purple-100 text-purple-800')}
                    </InfoSection>
                )}

                {category.tags?.length > 0 && (
                    <InfoSection title="Tags" icon={Tag}>
                        {renderArrayInfo(category.tags, 'name', 'bg-green-100 text-green-800')}
                    </InfoSection>
                )}
            </dl>
        </div>
    );
};

export default CategorySidebar;