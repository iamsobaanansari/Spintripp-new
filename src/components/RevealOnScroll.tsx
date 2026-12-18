import { ReactNode, useEffect, useRef, useState } from 'react';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * SSR-safe, one-time IntersectionObserver reveal wrapper.
 * Renders fully visible (`opacity-100`) in static HTML and non-JS crawlers.
 * On the client, only cards below the initial fold smoothly fade/slide once into view.
 */
export function RevealOnScroll({
  children,
  className = '',
  delayMs = 0,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'visible' | 'hidden'>('visible');

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setPhase('visible');
      return;
    }

    const rect = el.getBoundingClientRect();
    // Leave elements already in or near the viewport immediately visible
    if (rect.top <= window.innerHeight * 0.94) {
      setPhase('visible');
      return;
    }

    setPhase('hidden');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase('visible');
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`transition-[opacity,transform] duration-300 ease-out will-change-transform ${
        phase === 'hidden' ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}
