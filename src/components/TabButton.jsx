import React from "react";

const TabButton = ({ label, active, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative px-6 py-2 rounded-xl font-medium transition-all duration-500 overflow-hidden
        ${active 
          ? "bg-[#2e3038] shadow-[3px_20px_30px_0_black] text-white"
          : "text-gray-300 hover:text-white hover:bg-gray-700" 
        }
      `}
    >
      <span className="relative z-10">{label}</span>

      
      {!active && (
        <span className="absolute left-0 top-0 w-0 h-full bg-gray-900 opacity-30 pointer-events-none transition-all duration-500 group-hover:w-full"></span>
      )}
    </button>
  );
};

export default TabButton;
