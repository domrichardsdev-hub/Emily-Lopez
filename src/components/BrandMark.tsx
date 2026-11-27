import React, { useState } from 'react';
import { Microscope } from 'lucide-react';

interface BrandMarkProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ variant = 'dark', className = '' }) => {
  const textColor = variant === 'light' ? 'text-white' : 'text-zinc-950';
  const accentStroke = variant === 'light' ? '#60A5FA' : '#1D4ED8';
  const frameStroke = variant === 'light' ? '#FFFFFF' : '#09090B';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2.5" y="2.5" width="27" height="27" rx="4" stroke={frameStroke} strokeWidth="2.2" />
        <circle cx="16" cy="16" r="7.5" stroke={accentStroke} strokeWidth="2.2" />
        <path d="M16 5V11M16 21V27M5 16H11M21 16H27" stroke={frameStroke} strokeWidth="2" strokeLinecap="square" />
        <circle cx="16" cy="16" r="2.5" fill={accentStroke} />
      </svg>
      <span className={`font-display text-lg font-extrabold tracking-tight ${textColor}`}>
        ClearPoint
      </span>
    </span>
  );
};

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'ClearPoint Clinical Division',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-blue-950 text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Microscope className="w-8 h-8 text-blue-400 mb-3" />
        <p className="font-display text-sm font-semibold tracking-tight">{fallbackTitle}</p>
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
    />
  );
};
