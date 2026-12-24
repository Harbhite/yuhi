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
  children?: React.ReactNode;
}

const FILTER_BY_VARIANT: Record<ShaderPhotoVariant, string> = {
  editorial: 'contrast(1.06) saturate(0.84) sepia(0.12) brightness(0.98)',
  'warm-grain': 'contrast(1.08) saturate(0.9) sepia(0.18) brightness(0.96)',
  'monochrome-focus': 'grayscale(1) contrast(1.16) brightness(0.94)',
  'duotone-oxblood': 'grayscale(0.88) contrast(1.18) brightness(0.68) sepia(0.28)',
};

/**
 * Art-directed real photography surface with subtle shader-like tonal grading,
 * inline procedural film grain, edge vignette, and optional pointer-reactive sheen.
 */
export function ShaderPhoto({
  src,
  alt,
  variant = 'editorial',
  className = '',
  imgClassName = '',
  fallbackTitle,
  interactiveSheen = true,
  children,
}: ShaderPhotoProps) {
  const [failed, setFailed] = useState(false);
  const [sheenPos, setSheenPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactiveSheen) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSheenPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    if (!interactiveSheen) return;
    setSheenPos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`relative overflow-hidden bg-[#003366] group/shader ${className}`}
    >
      {!failed ? (
        <>
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setFailed(true)}
            style={{ filter: FILTER_BY_VARIANT[variant] }}
            className={`w-full h-full object-cover scale-[1.03] transition-all duration-700 ease-out group-hover/shader:scale-[1.06] ${imgClassName}`}
          />

          {/* Subtle tonal color-blend glaze to unify real photos with Union palette */}
          {variant === 'editorial' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-[#003366]/28 via-transparent to-[#C5A059]/16 mix-blend-multiply transition-opacity duration-500 group-hover/shader:opacity-60"
            />
          )}

          {variant === 'warm-grain' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#003366]/42 via-[#C5A059]/12 to-[#F9F8F4]/12 mix-blend-multiply"
            />
          )}

          {variant === 'monochrome-focus' && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#003366]/42 via-transparent to-[#003366]/14"
            />
          )}

          {variant === 'duotone-oxblood' && (
            <>
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none bg-[#003366] mix-blend-multiply opacity-76 transition-opacity duration-500 group-hover/shader:opacity-52"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#002244]/88 via-transparent to-[#C5A059]/24 mix-blend-screen"
              />
            </>
          )}

          {/* Soft optical edge vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, transparent 52%, rgba(0, 22, 44, 0.36) 100%)',
            }}
          />

          {/* Procedural SVG micro-grain layer */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-[0.065] mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
              backgroundSize: '180px 180px',
            }}
          />

          {/* Pointer-reactive warm gold specular sheen */}
          {interactiveSheen && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none transition-opacity duration-300"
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
