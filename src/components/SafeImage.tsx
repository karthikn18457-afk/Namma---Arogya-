import React, { useState } from 'react';
import { Building2, Stethoscope, Droplet, FileText, ClipboardCheck } from 'lucide-react';

export type ImageFallbackKind = 'hospital' | 'doctor' | 'blood' | 'complaint' | 'registration';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackKind?: ImageFallbackKind;
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackKind = 'hospital',
  fallbackLabel
}) => {
  const [hasError, setHasError] = useState(false);

  const renderIcon = () => {
    switch (fallbackKind) {
      case 'doctor':
        return <Stethoscope className="w-8 h-8 text-teal-200" />;
      case 'blood':
        return <Droplet className="w-8 h-8 text-teal-200" />;
      case 'complaint':
        return <FileText className="w-8 h-8 text-teal-200" />;
      case 'registration':
        return <ClipboardCheck className="w-8 h-8 text-teal-200" />;
      default:
        return <Building2 className="w-8 h-8 text-teal-200" />;
    }
  };

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#102A43] to-[#087E83] flex flex-col items-center justify-center p-4 text-center text-white"
      >
        <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-2">
          {renderIcon()}
        </div>
        {fallbackLabel && (
          <span className="text-xs font-medium text-slate-100 line-clamp-1">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
