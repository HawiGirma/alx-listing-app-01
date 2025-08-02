import React from "react";

interface PillProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const Pill: React.FC<PillProps> = ({ label, active = false, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-1 border cursor-pointer transition 
        ${
          active
            ? "bg-indigo-600 text-white border-indigo-600"
            : "bg-white border-gray-300 text-gray-700"
        }
        hover:bg-indigo-600 hover:text-white`}
    >
      {label}
    </button>
  );
};

export default Pill;
