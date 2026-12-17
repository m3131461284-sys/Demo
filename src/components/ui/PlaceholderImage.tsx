import { useState } from 'react';
import { cn } from '../../lib/cn';

interface PlaceholderImageProps {
  src?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  placeholderLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function PlaceholderImage({
  src,
  alt,
  width,
  height,
  className,
  placeholderLabel = 'Image placeholder',
  loading = 'lazy',
}: PlaceholderImageProps) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex items-center justify-center rounded-xl bg-sz-mist p-4 text-center text-xs font-semibold text-sz-navy/70 ring-1 ring-sz-mid/15',
          className,
        )}
      >
        {placeholderLabel}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
