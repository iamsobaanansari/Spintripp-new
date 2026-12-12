import { SITE_CONFIG } from '../data/siteConfig';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASS: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'h-9 sm:h-10',
  md: 'h-10 sm:h-12',
  lg: 'h-12 sm:h-14',
};

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center shrink-0 select-none ${className}`}>
      <img
        src={SITE_CONFIG.logo.src}
        alt={SITE_CONFIG.logo.alt}
        width={SITE_CONFIG.logo.width}
        height={SITE_CONFIG.logo.height}
        decoding="async"
        className={`${SIZE_CLASS[size]} w-auto object-contain block`}
      />
    </span>
  );
}
