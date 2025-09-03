import React from 'react';

const SelectableItem = ({ label, isSelected, onClick, disabled, count = 0 }) => {
  const baseClasses = 'w-full px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200 text-xs font-medium text-start';

  const selectedClasses = 'bg-indigo-600 text-white hover:bg-indigo-700';
  const unselectedClasses = 'bg-gray-100 text-gray-800 hover:bg-gray-200';
  const disabledClasses = 'opacity-50 cursor-not-allowed bg-gray-100 text-gray-500';

  const classes = `${baseClasses} ${disabled ? disabledClasses : (isSelected ? selectedClasses : unselectedClasses)
    }`;

  return (
    <div className='relative inline-flex w-full'>
      <div
        onClick={!disabled ? onClick : undefined}
        className={classes}
        role="button"
        aria-pressed={isSelected}
        tabIndex={disabled ? -1 : 0}
      >
        {label}
      </div>
      {count > 0 && (
        <span className="absolute top-0 right-0 flex items-center justify-center w-5 h-5 -mt-1 -mr-1 text-xs text-white bg-gray-800 rounded-full">
          {count}
        </span>
      )}
    </div>
  );
};

export default SelectableItem;



