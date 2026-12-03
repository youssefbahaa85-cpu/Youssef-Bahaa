import React from 'react';

interface ContactButtonProps {
  onClick: () => void;
  label?: string;
  className?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  onClick,
  label = 'Contact Me',
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`contact-pill-btn cursor-pointer rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white whitespace-nowrap shrink-0 transition-all duration-200 ${className}`}
    >
      {label}
    </button>
  );
};
