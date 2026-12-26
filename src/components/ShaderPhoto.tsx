import React, { useState } from 'react';
import { Landmark } from 'lucide-react';

export type ShaderPhotoVariant =
  | 'editorial'
  | 'warm-grain'
  | 'monochrome-focus'
  | 'duotone-oxblood';

interface ShaderPhotoProps {
  src: string;
  alt: string;
  variant?: ShaderPhotoVariant;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  interactiveSheen?: boolean;
  eager?: boolean;
  performanceMode?: 'full' | 'light';
  children?: React.ReactNode;
}

const FILTER_BY_VARIANT: Record<ShaderPhotoVariant, string> = {
  editorial: 'contrast(1.06) saturate(0.84) sepia(0.12) brightness(0.98)',
  'warm-grain': 'contrast(1.08) saturate(0.9) sepia(0.18) brightness(0.96)',
  'monochrome-focus': 'grayscale(1) contrast(1.16) brightness(0.94)',
  'duotone-oxblood': 'grayscale(0.85) contrast(1.12) brightness(0.76)',
};

/**
 * Art-directed real photography surface with subtle tonal grading,
 * desktop-only procedural film grain, edge vignette, and optional pointer sheen.
 * In `light` mode (used inside scroll-scrubbed stages), heavy mix-blend and
 * SVG turbulence layers are replaced with zero-cost gradients for crisp 60fps
 * compositing on Android and mobile browsers.
 */
export function ShaderPhoto({
  src,
  alt,
  variant = 'editorial',
  className = '',
  imgClassName = '',
  fallbackTitle,
  interactiveSheen = true,
  eager = false,
  performanceMode = 'full',
  children,
}: ShaderPhotoProps) {
  const [failed, setFailed] = useState(false);
  const [sheenPos, setSheenPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const isLight = performanceMode === 'light';
  const showSheen = interactiveSheen && !isLight;

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!showSheen || e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSheenPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    if (!showSheen) return;
    setSheenPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      onPointerMove={showSheen ? handleMove : undefined}
      onPointerLeave={showSheen ? handleLeave : undefined}
      className={`relative overflow-hidden bg-[#003366] group/shader ${className}`}
    >
      {!failed ? (
        <>
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
            style={
              isLight && variant === 'duotone-oxblood'
                ? { filter: 'grayscale(0.75) contrast(1.08) brightness(0.78)' }
                : { filter: FILTER_BY_VARIANT[variant] }
            }
            className={`w-full h-full object-cover ${
              isLight
                ? ''
                : 'scale-[1.03] transition-transform duration-700 ease-out md:group-hover/shader:scale-[1.06]'
            } ${imgClassName}`}
          />

          {/* Subtle tonal color-blend glaze to unify real photos with Union palette */}
          {variant === 'editorial' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-[#003366]/32 via-transparent to-[#C5A059]/18 md:mix-blend-multiply"
            />
          )}

          {variant === 'warm-grain' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#003366]/46 via-[#C5A059]/14 to-[#F9F8F4]/10 md:mix-blend-multiply"
            />
          )}

          {variant === 'monochrome-focus' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#003366]/46 via-transparent to-[#003366]/14"
            />
          )}

          {variant === 'duotone-oxblood' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0, 51, 102, 0.38) 0%, rgba(0, 51, 102, 0.56) 52%, rgba(0, 34, 68, 0.88) 100%)',
              }}
            />
          )}

          {variant === 'duotone-oxblood' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(135deg, rgba(197, 160, 89, 0.24) 0%, transparent 48%, rgba(0, 34, 68, 0.32) 100%)',
              }}
            />
          )}

          {/* Soft optical edge vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 54%, rgba(0, 22, 44, 0.34) 100%)',
            }}
          />

          {/* Procedural SVG micro-grain layer — desktop full mode only to avoid Android GPU stalls */}
          {!isLight && (
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-0 pointer-events-none opacity-[0.06] mix-blend-overlay"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                backgroundSize: '180px 180px',
              }}
            />
          )}

          {/* Pointer-reactive warm gold specular sheen (non-touch desktop only) */}
          {showSheen && (
            <div
              aria-hidden="true"
              className="hidden md:block absolute inset-0 pointer-events-none transition-opacity duration-300"
              style={{
                opacity: sheenPos.active ? 1 : 0,
                background: `radial-gradient(320px circle at ${sheenPos.x}% ${sheenPos.y}%, rgba(197, 160, 89, 0.2), transparent 60%)`,
              }}
            />
          )}
        </>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#C5A059]/14 via-[#F9F8F4] to-[#003366]/10">
          <Landmark className="w-6 h-6 text-[#C5A059] mb-2" strokeWidth={1.4} />
          <span className="text-sm font-medium text-[#003366]">
            {fallbackTitle || alt}
          </span>
        </div>
      )}

      {children}
    </div>
  );
}
