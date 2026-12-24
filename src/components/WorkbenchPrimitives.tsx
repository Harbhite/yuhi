import React, { useMemo } from 'react';

/**
 * Firecrawl signature 102px technical registration graph-paper grid
 * with 3px intersection crosshairs, faint square clusters, and two orange 4-point stars
 */
export function RegistrationGridOverlay({
  className = '',
  showStars = true,
}: {
  className?: string;
  showStars?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="uisu-reg-grid"
            width="102"
            height="102"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 102 0 L 0 0 0 102"
              fill="none"
              stroke="#e6e2d8"
              strokeWidth="1"
            />
            {/* Tiny 3px crosshair registration tick at intersection */}
            <path
              d="M 0 -3 V 3 M -3 0 H 3"
              stroke="#cfc8b6"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="uisu-grid-fade" cx="50%" cy="46%" r="58%">
            <stop offset="0%" stopColor="white" stopOpacity="0.22" />
            <stop offset="65%" stopColor="white" stopOpacity="0.88" />
            <stop offset="100%" stopColor="white" stopOpacity="1" />
          </radialGradient>
          <mask id="uisu-grid-mask">
            <rect width="100%" height="100%" fill="url(#uisu-grid-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#uisu-reg-grid)"
          mask="url(#uisu-grid-mask)"
        />
        {/* Subtle low-opacity architectural square clusters */}
        <rect x="8%" y="18%" width="10" height="10" fill="#003366" fillOpacity="0.05" />
        <rect x="8.8%" y="20%" width="10" height="10" fill="#003366" fillOpacity="0.03" />
        <rect x="89%" y="26%" width="10" height="10" fill="#003366" fillOpacity="0.05" />
        <rect x="91%" y="62%" width="10" height="10" fill="#C5A059" fillOpacity="0.14" />
      </svg>

      {showStars && (
        <>
          <svg
            viewBox="0 0 24 24"
            className="hidden md:block w-5 h-5 text-[#C5A059] absolute left-[9%] top-[16%] opacity-85"
            fill="currentColor"
          >
            <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
          </svg>
          <svg
            viewBox="0 0 24 24"
            className="hidden md:block w-5 h-5 text-[#C5A059] absolute right-[9%] top-[22%] opacity-85"
            fill="currentColor"
          >
            <path d="M12 1L14.2 9.8L23 12L14.2 14.2L12 23L9.8 14.2L1 12L9.8 9.8L12 1Z" />
          </svg>
        </>
      )}
    </div>
  );
}

/**
 * Corner crosshair registration dot ticks for ruled workbench cells
 */
export function CellCornerTicks() {
  return (
    <>
      <span aria-hidden="true" className="absolute -top-[4px] -left-[4px] font-mono text-[9px] leading-none text-[#c6c6c6] select-none pointer-events-none">+</span>
      <span aria-hidden="true" className="absolute -top-[4px] -right-[4px] font-mono text-[9px] leading-none text-[#c6c6c6] select-none pointer-events-none">+</span>
      <span aria-hidden="true" className="absolute -bottom-[4px] -left-[4px] font-mono text-[9px] leading-none text-[#c6c6c6] select-none pointer-events-none">+</span>
      <span aria-hidden="true" className="absolute -bottom-[4px] -right-[4px] font-mono text-[9px] leading-none text-[#c6c6c6] select-none pointer-events-none">+</span>
    </>
  );
}

/**
 * Equipment-style monospaced chapter index marker: [ 01 / 06 ] — CONSTITUTIONAL STRUCTURE
 */
export function ChapterMarker({
  index,
  total = '06',
  label,
  className = '',
}: {
  index: string;
  total?: string;
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center gap-3 font-mono text-[12px] leading-[16px] uppercase tracking-[0.04em] border-b border-[#e6e2d8] py-4 px-5 md:px-7 ${className}`}
    >
      {/* Left rail gold tick */}
      <span
        aria-hidden="true"
        className="w-[2px] h-3.5 bg-[#C5A059] absolute left-0 top-1/2 -translate-y-1/2"
      />
      <span className="tabular-nums whitespace-nowrap shrink-0">
        <span className="text-[#95a2b0]">[ </span>
        <span className="text-[#003366] font-medium">{index}</span>
        <span className="text-[#95a2b0]"> / {total} ]</span>
      </span>
      <span aria-hidden="true" className="w-4 h-[1px] bg-[#d5cfc0] shrink-0" />
      <span className="text-[#5f7285] truncate">{label}</span>
    </div>
  );
}

/**
 * Glyph-density ASCII topography field (gray subtle mounds or orange heat plumes)
 */
export function AsciiTopography({
  variant = 'gray',
  density = 'medium',
  className = '',
}: {
  variant?: 'gray' | 'orange-plume' | 'orange-landscape' | 'white-arch';
  density?: 'soft' | 'medium';
  className?: string;
}) {
  const rows = useMemo(() => {
    const numRows = variant === 'orange-landscape' ? 8 : variant === 'white-arch' ? 18 : variant === 'orange-plume' ? 20 : 10;
    const numCols = variant === 'orange-plume' ? 22 : variant === 'orange-landscape' ? 54 : variant === 'white-arch' ? 92 : 68;
    const glyphs = ['.', ':', '-', '+', '=', 'x', '#'];
    const out: string[] = [];

    for (let r = 0; r < numRows; r++) {
      const ny = r / Math.max(1, numRows - 1);
      let line = '';
      for (let c = 0; c < numCols; c++) {
        const nx = c / Math.max(1, numCols - 1);
        let weight = 0;

        if (variant === 'gray') {
          const wave = Math.sin(nx * Math.PI * 3 + 0.5) * 0.25 + 0.55;
          const dist = Math.abs(ny - wave);
          const centerCut = Math.abs(nx - 0.5) < 0.24 ? 0.15 : 1;
          weight = Math.max(0, 1 - dist * 2.1) * centerCut;
        } else if (variant === 'orange-plume') {
          // Tapering rising plume flanking closing invitation
          const taper = (1 - nx) * 0.72 + ny * 0.45;
          const ripple = Math.sin(ny * 7 + nx * 4) * 0.18;
          weight = Math.max(0, Math.min(1, taper + ripple - 0.2));
        } else if (variant === 'orange-landscape') {
          const ridge = 0.25 + 0.35 * Math.sin(nx * Math.PI * 2.4) + 0.18 * Math.cos(nx * Math.PI * 5.2);
          weight = ny > 1 - ridge ? Math.min(1, (ny - (1 - ridge)) * 2.6 + 0.25) : 0;
        } else {
          // Architectural flanking columns + perspective floor on heat orange band
          const sideDist = Math.min(nx, 1 - nx);
          const inCol = sideDist < 0.22 ? (1 - sideDist / 0.22) * (0.65 + 0.35 * Math.sin(ny * 9)) : 0;
          const inFloor = ny > 0.68 ? ((ny - 0.68) / 0.32) * (0.5 + 0.5 * Math.abs(nx - 0.5) * 1.6) : 0;
          const clearCenter = Math.hypot((nx - 0.5) * 1.4, (ny - 0.44) * 1.15);
          const mask = clearCenter < 0.36 ? 0 : Math.min(1, (clearCenter - 0.36) * 2.5);
          weight = Math.max(inCol, inFloor) * mask;
        }

        const threshold = density === 'soft' ? 0.28 : 0.18;
        if (weight > threshold) {
          const idx = Math.min(glyphs.length - 1, Math.floor(weight * glyphs.length));
          line += glyphs[idx];
        } else {
          line += ' ';
        }
      }
      out.push(line);
    }
    return out;
  }, [variant, density]);

  const colorClass =
    variant === 'gray'
      ? 'text-[#003366]/[0.11]'
      : variant === 'white-arch'
      ? 'text-[#C5A059]/65 ascii-breathe'
      : variant === 'orange-plume'
      ? 'text-[#C5A059]/55 ascii-breathe'
      : 'text-[#C5A059]/65';

  return (
    <pre
      aria-hidden="true"
      className={`font-mono leading-[1.08] tracking-[0.08em] select-none pointer-events-none whitespace-pre overflow-hidden ${colorClass} ${className}`}
      style={{
        fontSize:
          variant === 'white-arch'
            ? '9px'
            : variant === 'orange-plume'
            ? '10px'
            : '9px',
      }}
    >
      {rows.join('\n')}
    </pre>
  );
}
