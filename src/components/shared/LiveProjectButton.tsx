import React from 'react';

interface LiveProjectButtonProps {
  label?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  label = "Live Project",
  href,
  onClick,
  className = "",
}) => {
  const content = (
    <span className="block px-8 py-3 sm:px-10 sm:py-3.5 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-[#D7E2EA]">
      {label}
    </span>
  );

  const baseClass = `inline-block rounded-full border-2 border-[#D7E2EA] transition-all hover:bg-[#D7E2EA]/10 active:scale-95 duration-200 ${className}`;

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={baseClass}>
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
};
