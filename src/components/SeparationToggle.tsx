import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { Scale, Shield } from 'lucide-react';

export type ChamberMode = 'cec' | 'src';

interface SeparationToggleProps {
  value: ChamberMode;
  onChange: (mode: ChamberMode) => void;
}

/**
 * Conceptual "Separation of Powers" fulcrum toggle switching between
 * the Executive Council (CEC) and Students' Representative Council (SRC).
 * Features spring-driven beam tilt, elastic thumb squish/stretch,
 * magnetic pointer response, and a swept Heritage Gold sheen.
 */
export function SeparationToggle({ value, onChange }: SeparationToggleProps) {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [pulseCount, setPulseCount] = useState(0);
  const [isPressed, setIsPressed] = useState(false);

  // Subtle magnetic pull on hover
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const smoothX = useSpring(magX, { stiffness: 320, damping: 24, mass: 0.5 });
  const smoothY = useSpring(magY, { stiffness: 320, damping: 24, mass: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    magX.set(relX * 4);
    magY.set(relY * 2.5);
  };

  const handlePointerLeave = () => {
    magX.set(0);
    magY.set(0);
    setIsPressed(false);
  };

  const selectMode = (next: ChamberMode) => {
    if (next === value) return;
    setPulseCount((c) => c + 1);
    onChange(next);
  };

  const isCec = value === 'cec';

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
      {/* Conceptual Balance Fulcrum Micro-Graphic */}
      <div
        aria-hidden="true"
        className="hidden md:flex flex-col items-center justify-center w-14 h-9 shrink-0"
      >
        <svg viewBox="0 0 64 36" fill="none" className="w-14 h-9 overflow-visible">
          {/* Pivot base triangle */}
          <path d="M27 32 L32 21 L37 32 Z" fill="#003366" />
          <line x1="20" y1="32" x2="44" y2="32" stroke="#C5A059" strokeWidth="1.8" strokeLinecap="round" />

          {/* Spring-pivoting balance beam */}
          <motion.g
            initial={false}
            animate={{ rotate: isCec ? -10 : 10 }}
            transition={
              prefersReduced
                ? { duration: 0.1 }
                : { type: 'spring', stiffness: 260, damping: 16, mass: 0.9 }
            }
            style={{ originX: '32px', originY: '20px' }}
          >
            <line x1="7" y1="20" x2="57" y2="20" stroke="#003366" strokeWidth="2.2" strokeLinecap="round" />
            {/* Left weight pan (EXCO) */}
            <circle cx="9" cy="20" r="3" fill={isCec ? '#C5A059' : '#d5cfc0'} />
            <motion.path
              d="M5 13 L13 13 L11.5 18 L6.5 18 Z"
              animate={{ fill: isCec ? '#003366' : '#c9c2b2' }}
              transition={{ duration: 0.25 }}
            />
            {/* Right weight pan (SRC) */}
            <circle cx="55" cy="20" r="3" fill={!isCec ? '#C5A059' : '#d5cfc0'} />
            <motion.path
              d="M51 13 L59 13 L57.5 18 L52.5 18 Z"
              animate={{ fill: !isCec ? '#003366' : '#c9c2b2' }}
              transition={{ duration: 0.25 }}
            />
            {/* Central brass pivot gem */}
            <circle cx="32" cy="20" r="3.4" fill="#C5A059" stroke="#FFFFFF" strokeWidth="1" />
          </motion.g>
        </svg>
      </div>

      {/* Tactile Physics Track */}
      <motion.div
        ref={trackRef}
        role="tablist"
        aria-label="Switch between Executive Council and Students' Representative Council"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ x: smoothX, y: smoothY }}
        className="relative grid grid-cols-2 p-0.5 sm:p-1 rounded-[10px] sm:rounded-[12px] bg-[#FFFFFF] border border-[#d5cfc0] shadow-[inset_0_1px_2px_rgba(0,51,102,0.06),0_4px_12px_rgba(0,51,102,0.05)] w-[148px] sm:w-[300px] shrink-0 select-none"
      >
        {/* Sliding Oxford Navy Shuttle with Elastic Stretch */}
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{
            x: isCec ? '0%' : '100%',
            scaleY: isPressed ? 0.92 : 1,
          }}
          transition={
            prefersReduced
              ? { duration: 0.12 }
              : { type: 'spring', stiffness: 420, damping: 24, mass: 0.85 }
          }
          className="absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-[9px] bg-[#003366] shadow-[0_6px_14px_rgba(0,51,102,0.22)] overflow-hidden"
        >
          {/* Gold hairline edge accent along bottom */}
          <span className="absolute inset-x-3 bottom-0 h-[2px] bg-[#C5A059]/90 rounded-full" />

          {/* Kinetic gold sheen sweep on every chamber switch */}
          <AnimatePresence mode="popLayout">
            <motion.span
              key={pulseCount}
              initial={{ x: '-120%', opacity: 0.7 }}
              animate={{ x: '220%', opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-[#C5A059]/45 to-transparent -skew-x-12 pointer-events-none"
            />
          </AnimatePresence>
        </motion.div>

        {/* EXCO Arm */}
        <button
          type="button"
          role="tab"
          aria-selected={isCec}
          onPointerDown={() => setIsPressed(true)}
          onPointerUp={() => setIsPressed(false)}
          onClick={() => selectMode('cec')}
          className={`relative z-10 h-8 sm:h-10 px-2 sm:px-3 flex items-center justify-center gap-1.5 sm:gap-2 rounded-[8px] sm:rounded-[9px] text-[12px] sm:text-[13px] font-medium cursor-pointer transition-colors whitespace-nowrap ${
            isCec ? 'text-[#F9F8F4]' : 'text-[#334e68] hover:text-[#003366]'
          }`}
        >
          <motion.span
            animate={{
              rotate: isCec ? 0 : -12,
              scale: isCec ? 1.08 : 0.94,
            }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="inline-flex"
          >
            <Shield
              className={`w-3.5 h-3.5 ${isCec ? 'text-[#C5A059]' : 'text-[#95a2b0]'}`}
              strokeWidth={1.8}
            />
          </motion.span>
          <span className="font-mono text-[11.5px] uppercase tracking-[0.06em]">EXCO</span>
        </button>

        {/* SRC Arm */}
        <button
          type="button"
          role="tab"
          aria-selected={!isCec}
          onPointerDown={() => setIsPressed(true)}
          onPointerUp={() => setIsPressed(false)}
          onClick={() => selectMode('src')}
          className={`relative z-10 h-8 sm:h-10 px-2 sm:px-3 flex items-center justify-center gap-1.5 sm:gap-2 rounded-[8px] sm:rounded-[9px] text-[12px] sm:text-[13px] font-medium cursor-pointer transition-colors whitespace-nowrap ${
            !isCec ? 'text-[#F9F8F4]' : 'text-[#334e68] hover:text-[#003366]'
          }`}
        >
          <motion.span
            animate={{
              rotate: !isCec ? 0 : 12,
              scale: !isCec ? 1.08 : 0.94,
            }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="inline-flex"
          >
            <Scale
              className={`w-3.5 h-3.5 ${!isCec ? 'text-[#C5A059]' : 'text-[#95a2b0]'}`}
              strokeWidth={1.8}
            />
          </motion.span>
          <span className="font-mono text-[11.5px] uppercase tracking-[0.06em]">SRC</span>
        </button>
      </motion.div>

      {/* Dynamic Separation-of-Powers Readout */}
      <div className="hidden xl:block w-[225px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={value}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="font-mono text-[10.5px] uppercase tracking-[0.09em] leading-tight"
          >
            <p className="text-[#967330]">
              {isCec ? 'Executive Arm' : 'Legislative Arm'}
            </p>
            <p className="text-[#5f7285] mt-0.5">
              {isCec ? '8 Elected Portfolios' : '112 Seats · 12th Assembly'}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
