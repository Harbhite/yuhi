import React from 'react';
import { motion } from 'framer-motion';

/**
 * Vintage cartographer compass rose SVG matching the poster upper-right ornament
 */
export function CompassRoseSVG({
  className = '',
  rotation = 0,
}: {
  className?: string;
  rotation?: number;
}) {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      animate={{ rotate: rotation }}
      transition={{ type: 'spring', stiffness: 55, damping: 18 }}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
      <circle cx="60" cy="60" r="39" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 4" strokeOpacity="0.45" />
      <circle cx="60" cy="60" r="6" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />

      {/* Minor diagonal rays */}
      <path d="M60 60L84 36L66 60L84 84L60 60L36 84L54 60L36 36Z" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5" />

      {/* Cardinal points */}
      <path d="M60 8L67 53L60 60L53 53Z" fill="#a8522d" fillOpacity="0.92" />
      <path d="M60 112L67 67L60 60L53 67Z" fill="currentColor" fillOpacity="0.65" />
      <path d="M112 60L67 67L60 60L67 53Z" fill="currentColor" fillOpacity="0.65" />
      <path d="M8 60L53 67L60 60L53 53Z" fill="currentColor" fillOpacity="0.65" />

      {/* Inner bright highlight dot */}
      <circle cx="60" cy="60" r="2.2" fill="#F9F8F4" />

      {/* Tick marks */}
      {Array.from({ length: 16 }).map((_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180;
        const x1 = 60 + Math.cos(angle) * 43;
        const y1 = 60 + Math.sin(angle) * 43;
        const x2 = 60 + Math.cos(angle) * 49;
        const y2 = 60 + Math.sin(angle) * 49;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth={i % 4 === 0 ? '1.3' : '0.7'}
            strokeOpacity="0.55"
          />
        );
      })}
    </motion.svg>
  );
}

/**
 * Illustrated student cyclist riding along the campus avenue with subtle compass focus ring
 */
export function CampusCyclistSVG({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Subtle circular compass lens halo from poster design */}
      <circle cx="90" cy="74" r="56" stroke="#F9F8F4" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="90" cy="74" r="46" stroke="#F9F8F4" strokeOpacity="0.28" strokeWidth="0.9" fill="rgba(244,240,224,0.08)" />
      <line x1="90" y1="12" x2="90" y2="24" stroke="#F9F8F4" strokeOpacity="0.5" strokeWidth="1" />
      <line x1="90" y1="124" x2="90" y2="136" stroke="#F9F8F4" strokeOpacity="0.5" strokeWidth="1" />

      {/* Ground contact shadow */}
      <ellipse cx="90" cy="116" rx="44" ry="4" fill="#1b2a26" fillOpacity="0.25" />

      {/* Rear wheel with animated spin group */}
      <g>
        <circle cx="62" cy="96" r="19" stroke="#1b2a26" strokeWidth="2.8" />
        <circle cx="62" cy="96" r="15" stroke="#1b2a26" strokeOpacity="0.3" strokeWidth="0.9" />
        <g style={{ transformOrigin: '62px 96px', animation: 'spin 2.4s linear infinite' }}>
          <line x1="62" y1="77" x2="62" y2="115" stroke="#1b2a26" strokeWidth="0.8" strokeOpacity="0.5" />
          <line x1="43" y1="96" x2="81" y2="96" stroke="#1b2a26" strokeWidth="0.8" strokeOpacity="0.5" />
          <line x1="49" y1="83" x2="75" y2="109" stroke="#1b2a26" strokeWidth="0.8" strokeOpacity="0.5" />
          <line x1="75" y1="83" x2="49" y2="109" stroke="#1b2a26" strokeWidth="0.8" strokeOpacity="0.5" />
        </g>
      </g>

      {/* Front wheel */}
      <g>
        <circle cx="122" cy="96" r="19" stroke="#1b2a26" strokeWidth="2.8" />
        <circle cx="122" cy="96" r="15" stroke="#1b2a26" strokeOpacity="0.3" strokeWidth="0.9" />
        <g style={{ transformOrigin: '122px 96px', animation: 'spin 2.4s linear infinite' }}>
          <line x1="122" y1="77" x2="122" y2="115" stroke="#1b2a26" strokeWidth="0.8" strokeOpacity="0.5" />
          <line x1="103" y1="96" x2="141" y2="96" stroke="#1b2a26" strokeWidth="0.8" strokeOpacity="0.5" />
          <line x1="109" y1="83" x2="135" y2="109" stroke="#1b2a26" strokeWidth="0.8" strokeOpacity="0.5" />
          <line x1="135" y1="83" x2="109" y2="109" stroke="#1b2a26" strokeWidth="0.8" strokeOpacity="0.5" />
        </g>
      </g>

      {/* Bicycle frame */}
      <path d="M62 96L86 96L107 72L78 72L62 96Z" stroke="#264631" strokeWidth="3" strokeLinejoin="round" />
      <path d="M86 96L76 66M122 96L105 63L97 63" stroke="#264631" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Seat */}
      <path d="M69 65H83" stroke="#1b2a26" strokeWidth="3.2" strokeLinecap="round" />

      {/* Rider legs */}
      <path d="M77 67L88 83L85 96" stroke="#2f5670" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M76 67L93 80L92 92" stroke="#244358" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Student torso (warm ochre shirt matching poster) */}
      <path d="M74 66L86 43L99 48L85 68Z" fill="#d8a24a" />
      {/* Backpack */}
      <rect x="65" y="42" width="12" height="20" rx="5" transform="rotate(14 65 42)" fill="#a8522d" />
      {/* Arm reaching handlebars */}
      <path d="M87 47L102 62" stroke="#633c29" strokeWidth="4.2" strokeLinecap="round" />
      {/* Head */}
      <circle cx="91" cy="34" r="6.8" fill="#5e3726" />
      <path d="M85 33C85 28 96 27 97 32C94 31 89 31 85 33Z" fill="#1b2a26" />
    </svg>
  );
}

/**
 * Vintage botanical tree line-art badge for the Campus Notes corner overlay
 */
export function BotanicalLineIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1" />
      <path d="M32 54V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M32 38C25 38 19 33 17 26C23 25 29 29 32 34" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M32 33C39 33 45 28 47 21C41 20 35 24 32 29" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M32 25C24 22 21 15 24 9C30 12 34 18 32 25Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M32 25C40 22 43 15 40 9C34 12 30 18 32 25Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M22 54H42" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="19" cy="18" r="1.4" fill="#c8a252" />
      <circle cx="45" cy="16" r="1.4" fill="#c8a252" />
      <circle cx="32" cy="14" r="1.6" fill="#a8522d" />
    </svg>
  );
}

/**
 * Tasteful minimal UISU crest emblem for archival plates and footer
 */
export function UisuSealCrest({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 88" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M40 6L70 16V44C70 63 57 76 40 82C23 76 10 63 10 44V16L40 6Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M40 12L64 20V43C64 59 53 70 40 75C27 70 16 59 16 43V20L40 12Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
      <path d="M24 38H56" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.65" />
      <circle cx="40" cy="27" r="6" stroke="#a8522d" strokeWidth="1.8" />
      <path d="M40 21V33M34 27H46" stroke="#a8522d" strokeWidth="1" />
      {/* Open book symbolizing knowledge & sound judgement */}
      <path d="M27 56C32 52 37 53 40 57C43 53 48 52 53 56V46C48 43 43 44 40 48C37 44 32 43 27 46V56Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}
