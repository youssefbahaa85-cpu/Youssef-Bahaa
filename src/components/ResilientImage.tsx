import React, { useState } from 'react';

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackClassName?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackClassName = '',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackTitle || 'Visual showcase'}
        className={`flex items-center justify-center bg-gradient-to-br from-[#1a1d24] via-[#121418] to-[#0c0c0c] text-[#BBCCD7]/70 p-6 text-center ${className} ${fallbackClassName}`}
      >
        <span className="text-xs sm:text-sm font-medium uppercase tracking-widest">
          {fallbackTitle || alt || 'Showcase'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      {...props}
    />
  );
};
