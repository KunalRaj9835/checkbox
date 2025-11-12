'use client';

import React from 'react';

interface CheckboxProps {
  label?: React.ReactNode; 
  checked?: boolean;
  onChange?: () => void;
}

export const Checkbox = ({ label = "All pages", checked = false, onChange }: CheckboxProps) => {
  return (
    <label className="flex items-center justify-between py-3 px-4 border-b border-white last:border-b-0 cursor-pointer hover:bg-gray-50 transition-colors duration-150">
      <span className="text-gray-700 text-sm">{label}</span>
      <div
        className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
          checked
            ? 'bg-blue-500 border-blue-500'
            : 'bg-white border-gray-300 hover:border-gray-400'
        }`}
      >
        {checked && (
          <svg
            className="w-3 h-3 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        )}
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="hidden"
      />
    </label>
  );
};
