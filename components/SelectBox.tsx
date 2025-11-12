'use client';

import { useState } from 'react';
import { Checkbox } from './Checkbox';

interface SelectBoxItem {
  id: string;
  label: string;
  checked?: boolean;
}

interface SelectBoxProps {
  items?: SelectBoxItem[];
  onSelectionChange?: (selection: Record<string, boolean>) => void;
}

export const SelectBox = ({ items = [], onSelectionChange }: SelectBoxProps) => {
  const [selectedItems, setSelectedItems] = useState<Record<string, boolean>>(
    items.reduce((acc, item) => ({ ...acc, [item.id]: item.checked || false }), {})
  );

  const handleToggle = (id: string) => {
    const newSelection = { ...selectedItems, [id]: !selectedItems[id] };
    setSelectedItems(newSelection);
    onSelectionChange?.(newSelection);
  };

  const handleSelectAll = () => {
    const allSelected = Object.values(selectedItems).every(v => v);
    const newSelection = items.reduce(
      (acc, item) => ({ ...acc, [item.id]: !allSelected }),
      {}
    );
    setSelectedItems(newSelection);
    onSelectionChange?.(newSelection);
  };

  const allSelected = items.length > 0 && Object.values(selectedItems).every(v => v);

  return (
    <div className="border border-white rounded-lg overflow-hidden bg-white p-2">
      <Checkbox
        label={<span className="text-[16px] font-normal font-Montserrat">All pages</span>}
        checked={allSelected}
        onChange={handleSelectAll}
      />
      <div className="border-b border-gray-300 my-2" />
      {items.map((item) => (
        <Checkbox
          key={item.id}
          label={<span className="text-[16px] font-normal font-Montserrat">{item.label}</span>}
          checked={selectedItems[item.id] || false}
          onChange={() => handleToggle(item.id)}
        />
      ))}
    </div>
  );
};
