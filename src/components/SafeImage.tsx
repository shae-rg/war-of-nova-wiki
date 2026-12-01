import React, { useState } from 'react';
import { Rocket } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  className?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle = 'Visual asset awaiting deployment',
  className = 'max-h-full max-w-full object-contain',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex flex-col items-center justify-center text-center px-6 py-8">
        <div className="mb-3 flex h-12 w-12 items-center justify-center border border-[#FF9645]/35 bg-[#FF9645]/10 text-[#FF9645]">
          <Rocket className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-bold tracking-wider text-white uppercase">
          {fallbackTitle || alt}
        </p>
        <p className="mt-1.5 text-sm text-[#A5A6AC]">{fallbackSubtitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
