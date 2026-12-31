import { useState, useEffect } from 'react';
import { cn } from '@/utils/format';

export function OptimizedImage({
  src,
  srcSet,
  sizes,
  alt = '',
  width,
  height,
  aspectRatio,
  loading = 'lazy',
  fetchPriority,
  objectFit = 'cover',
  objectPosition = 'center',
  className,
  imgClassName,
  fallbackSrc,
}) {
  const [currentSrc, setCurrentSrc] = useState(src || fallbackSrc || '');
  const [didFallback, setDidFallback] = useState(false);

  useEffect(() => {
    setCurrentSrc(src || fallbackSrc || '');
    setDidFallback(false);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (!didFallback && fallbackSrc && currentSrc !== fallbackSrc) {
      setDidFallback(true);
      setCurrentSrc(fallbackSrc);
    }
  };

  return (
    <div
      className={cn('relative overflow-hidden bg-slate-100', className)}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {currentSrc ? (
        <img
          src={currentSrc}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={loading === 'eager' ? 'sync' : 'async'}
          fetchPriority={fetchPriority}
          onError={handleError}
          className={cn('h-full w-full', imgClassName)}
          style={{ objectFit, objectPosition }}
        />
      ) : null}
    </div>
  );
}
