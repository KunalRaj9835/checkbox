'use client';

interface DoneButtonProps {
  label?: string;
  onClick?: () => void;
}

export const DoneButton = ({ label = "Done", onClick }: DoneButtonProps) => {
  return (
    <button
      onClick={onClick}
      className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-800 font-Montserrat py-3 px-6  shadow-md transition-all duration-200 hover:shadow-lg"
    >
      {label}
    </button>
  );
};
