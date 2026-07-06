import React from 'react';

interface ContactButtonProps {
  label?: string;
  onClick?: () => void;
  className?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  label = "Contact Me",
  onClick,
  className = "",
}) => {
  const gradientBg = "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)";
  
  return (
    <button
      onClick={onClick}
      className={`rounded-full transition-transform active:scale-95 duration-200 uppercase tracking-widest font-medium text-white ${className}`}
      style={{
        background: gradientBg,
        boxShadow: "0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1",
        outline: "2px solid white",
        outlineOffset: "-3px",
      }}
    >
      <span className="block px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-[10px] sm:text-xs md:text-sm lg:text-base">
        {label}
      </span>
    </button>
  );
};
