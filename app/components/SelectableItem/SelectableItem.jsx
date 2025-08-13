import React from 'react';

const SelectableItem = ({ label, isSelected, onClick, disabled }) => {
  const baseClasses = 'px-4 py-2 rounded-lg cursor-pointer transition-colors duration-200 text-sm font-medium text-start';
  
  const selectedClasses = 'bg-indigo-600 text-white hover:bg-indigo-700';
  const unselectedClasses = 'bg-gray-100 text-gray-800 hover:bg-gray-200';
  const disabledClasses = 'opacity-50 cursor-not-allowed bg-gray-100 text-gray-500';

  const classes = `${baseClasses} ${
    disabled ? disabledClasses : (isSelected ? selectedClasses : unselectedClasses)
  }`;

  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={classes}
      role="button"
      aria-pressed={isSelected}
      tabIndex={disabled ? -1 : 0}
    >
      {label}
    </div>
  );
};

export default SelectableItem;



