import React from 'react';

const Skeleton = ({ className }) => {
    return (
        <div
            className={`bg-gray-200 rounded shimmer-effect ${className}`}
        />
    );
};

export default Skeleton;
