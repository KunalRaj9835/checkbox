'use client';

import { useState } from 'react';
import { DoneButton } from '@/components/DoneButton';
import { SelectBox } from '@/components/SelectBox';

export default function Home() {
  const [pageItems] = useState([
    { id: 'page1', label: 'Page 1', checked: false },
    { id: 'page2', label: 'Page 2', checked: false },
    { id: 'page3', label: 'Page 3', checked: false },
    { id: 'page4', label: 'Page 4', checked: false },
    { id: 'page5', label: 'Page 5', checked: false },
    { id: 'page6', label: 'Page 6', checked: false }
  ]);

  const handleDoneClick = () => {
    console.log('Done button clicked!');
    alert('Selection completed!');
  };

  const handleSelectionChange = (selection: Record<string, boolean>) => {
    console.log('Current selection:', selection);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-6">
        

        
        <SelectBox items={pageItems} onSelectionChange={handleSelectionChange} />


        <div className="h-px bg-gray-300 -mt-6 " />

        <DoneButton label="Done" onClick={handleDoneClick} />
      </div>
    </div>
  );
}
