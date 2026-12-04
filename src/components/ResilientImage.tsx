import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  objectPosition?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'THE ROYAL STUDIO',
  objectPosition = 'center center',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#161512] via-[#0E0D0B] to-[#1B1811] border border-[#D4AF37]/20 p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full border border-[#D4AF37]/40 flex items-center justify-center mb-3 text-[#D4AF37]">
          <Sparkles className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="font-display text-lg text-[#F4F1EA] tracking-wide">{fallbackTitle}</p>
        <p className="text-xs text-[#A39E93] mt-1">Editorial Salon Visual</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      style={{ objectPosition }}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
