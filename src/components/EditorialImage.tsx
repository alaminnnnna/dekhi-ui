import { useState } from 'react';
import { Newspaper } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  category?: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  category,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  priority = false,
}: EditorialImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const showFallback = !src || hasError;

  return (
    <div
      className={`relative overflow-hidden bg-[#eae8e1] dark:bg-[#171a24] ${aspectClassName} ${className}`}
    >
      {showFallback ? (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#f4f2ec] via-[#eae7de] to-[#e2dfd4] dark:from-[#171a24] dark:via-[#13161f] dark:to-[#0f1118]"
          role="img"
          aria-label={alt}
        >
          <Newspaper className="w-8 h-8 text-[#0e111b]/35 dark:text-[#f3f2ee]/35 mb-2" strokeWidth={1.5} />
          {category && (
            <span className="text-xs font-medium tracking-wide text-[#0e111b]/60 dark:text-[#f3f2ee]/60">
              {category}
            </span>
          )}
        </div>
      ) : (
        <>
          {!loaded && (
            <div
              className="absolute inset-0 bg-[#eceae3] dark:bg-[#1b1f2b] animate-pulse"
              aria-hidden="true"
            />
          )}
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover transition-all duration-500 ease-out ${
              loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
            }`}
          />
        </>
      )}
    </div>
  );
}
