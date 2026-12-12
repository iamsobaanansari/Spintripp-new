import { useState } from 'react';
import { Mountain } from 'lucide-react';
import { IMAGE_META } from '../data/siteConfig';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackTitle?: string;
  width?: number;
  height?: number;
  sizes?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  eager = false,
  fallbackTitle,
  width,
  height,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const meta = IMAGE_META[src];
  const imgWidth = width ?? meta?.width ?? 1200;
  const imgHeight = height ?? meta?.height ?? 800;

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2A0338] via-[#580869] to-[#3E064C] text-white/90 p-6 text-center ${className}`}
      >
        <Mountain className="w-8 h-8 text-[#C9A227] mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-medium">{fallbackTitle || alt}</span>
      </div>
    );
  }

  const webpSrcSet = meta?.webp800
    ? `${meta.webp800} 800w, ${meta.webp} ${imgWidth}w`
    : meta?.webp;

  return (
    <picture>
      {webpSrcSet && (
        <source
          type="image/webp"
          srcSet={webpSrcSet}
          sizes={eager ? '100vw' : sizes}
        />
      )}
      <img
        src={meta?.webp ?? src}
        alt={alt}
        width={imgWidth}
        height={imgHeight}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        fetchPriority={eager ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </picture>
  );
}
