import React from 'react';

interface IconButtonProps {
  icon: React.ReactNode;
  label?: string;
  onClick?: () => void;
  className?: string;
}

export const IconButton: React.FC<IconButtonProps> = ({ icon, label, onClick, className = '' }) => {
  return (
    <button 
      onClick={onClick}
      className={`group flex flex-col items-center justify-center gap-2 transition-opacity hover:opacity-80 ${className}`}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#13161c] text-slate-300 transition-colors group-hover:bg-[#1c212b] group-hover:text-white">
        {icon}
      </div>
      {label && (
        <span className="text-[10px] font-medium uppercase tracking-widest text-slate-500 group-hover:text-slate-400">
          {label}
        </span>
      )}
    </button>
  );
};