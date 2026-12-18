import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface CorporateImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  objectPosition?: string;
}

export function CorporateImage({
  src,
  alt,
  className = '',
  aspectClassName = '',
  priority = false,
  objectPosition = 'object-center',
}: CorporateImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B192C] via-[#112642] to-[#1B365C] text-white/80 p-6 ${aspectClassName} ${className}`}
      >
        <Building2 className="w-8 h-8 text-[#DFB748] mb-2" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-center text-slate-200 max-w-[220px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={`${objectPosition} ${className}`}
    />
  );
}
