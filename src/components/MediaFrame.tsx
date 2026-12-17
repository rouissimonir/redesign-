import { useState } from 'react';
import { Layers } from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
  scrim?: boolean;
  priority?: boolean;
  fit?: 'cover' | 'icon';
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = '',
  scrim = false,
  priority = false,
  fit = 'cover',
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  const showImage = Boolean(src) && !failed;

  return (
    <div
      className={`relative overflow-hidden bg-[#101014] ${className}`}
    >
      {showImage ? (
        fit === 'icon' ? (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(229,169,60,0.22),rgba(20,16,12,0.92)_58%,#0A0A0D_100%)] p-6">
            <img
              src={src}
              alt={alt}
              referrerPolicy="no-referrer"
              loading={priority ? 'eager' : 'lazy'}
              onError={() => setFailed(true)}
              className={`h-full max-h-[192px] w-auto rounded-[22%] object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
            />
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
          />
        )
      ) : (
        <div
          className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_25%,rgba(229,169,60,0.12),transparent_55%),linear-gradient(145deg,#131319_0%,#0A0A0E_100%)] p-6 text-center"
          role="img"
          aria-label={alt}
        >
          <Layers className="mb-3 h-6 w-6 text-[#E5A93C]/70" aria-hidden="true" />
          <span className="font-display text-sm font-medium text-[#D6D5CE]">
            {fallbackTitle}
          </span>
        </div>
      )}

      {scrim && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-[#070709]/30 to-transparent"
        />
      )}
    </div>
  );
}
