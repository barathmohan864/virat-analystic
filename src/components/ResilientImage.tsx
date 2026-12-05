import { useState } from 'react';
import { Trophy } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  accent?: 'gold' | 'crimson';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  accent = 'gold',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${
          accent === 'crimson'
            ? 'from-[#2A0909] via-[#12090B] to-[#070709]'
            : 'from-[#241C08] via-[#110F0A] to-[#070709]'
        } p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Trophy
          className={`h-10 w-10 mb-3 ${
            accent === 'crimson' ? 'text-[#EF4444]' : 'text-[#D4AF37]'
          }`}
          strokeWidth={1.5}
        />
        {fallbackTitle && (
          <span className="font-display text-lg font-semibold tracking-wide text-[#F5F5F4]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
