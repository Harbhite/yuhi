import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface UnionPreloaderProps {
  onComplete: () => void;
}

const PHASES = [
  'I · Opening Secretariat',
  'II · Syncing Council Chambers',
  'III · Indexing Halls & Faculties',
  'IV · Recte Sapere Fons',
];

const LOUVER_COUNT = 5;

/**
 * Editorial architectural preloader inspired by details.so curtain & counter patterns,
 * adapted to UI'SU's heritage palette and KDL brise-soleil louvered geometry.
 */
export function UnionPreloader({ onComplete }: UnionPreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);
  const crestRevealRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const goldSweepRef = useRef<HTMLDivElement>(null);
  const completedRef = useRef(false);

  const [phaseIndex, setPhaseIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  const finish = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    document.body.style.overflow = '';
    onComplete();
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.style.overflow = 'hidden';

    if (prefersReduced) {
      const t = window.setTimeout(finish, 180);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = '';
      };
    }

    const root = rootRef.current;
    if (!root) return;

    const progressObj = { value: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          finish();
        },
      });

      // Soft entrance for typography and emblem
      tl.fromTo(
        '.preloader-enter',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power3.out' },
        0,
      );

      // 00 -> 100 editorial progress counter + bar + gold crest fill
      tl.to(
        progressObj,
        {
          value: 100,
          duration: 1.38,
          ease: 'power3.inOut',
          onUpdate: () => {
            const pct = Math.round(progressObj.value);
            if (counterRef.current) {
              counterRef.current.textContent = String(pct).padStart(2, '0');
            }
            if (barFillRef.current) {
              barFillRef.current.style.transform = `scaleX(${pct / 100})`;
            }
            if (crestRevealRef.current) {
              crestRevealRef.current.style.clipPath = `inset(${100 - pct}% 0% 0% 0%)`;
            }
            const nextPhase = pct < 28 ? 0 : pct < 60 ? 1 : pct < 88 ? 2 : 3;
            setPhaseIndex((prev) => (prev === nextPhase ? prev : nextPhase));
          },
        },
        0.08,
      );

      // Sweeping Heritage Gold hairline right before curtain lifts
      tl.fromTo(
        goldSweepRef.current,
        { scaleX: 0, opacity: 0.9 },
        { scaleX: 1, opacity: 1, duration: 0.36, ease: 'power2.inOut', transformOrigin: 'left center' },
        1.32,
      );

      // Mark exiting so pointer clicks pass cleanly and content fades softly
      tl.call(() => setExiting(true), undefined, 1.48);

      tl.to(
        contentRef.current,
        { y: -32, opacity: 0, duration: 0.34, ease: 'power3.in' },
        1.48,
      );

      // Staggered brise-soleil vertical louver curtain lift revealing the homepage hero
      tl.to(
        '.preloader-louver',
        {
          yPercent: -102,
          duration: 0.72,
          stagger: { each: 0.055, from: 'center' },
          ease: 'power4.inOut',
        },
        1.56,
      );
    }, rootRef);

    // Hard safety timeout so user is never trapped on slow devices
    const safety = window.setTimeout(finish, 3400);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
      document.body.style.overflow = '';
    };
  }, []);

  const handleSkip = () => {
    if (!rootRef.current) {
      finish();
      return;
    }
    setExiting(true);
    gsap.killTweensOf(['.preloader-louver', '.preloader-enter']);
    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.25,
      ease: 'power2.out',
      onComplete: finish,
    });
  };

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label="Loading University of Ibadan Students' Union portal"
      className={`fixed inset-0 z-[100] flex items-center justify-center ${
        exiting ? 'pointer-events-none' : ''
      }`}
    >
      {/* 5-Column Staggered Architectural Louver Curtain */}
      <div className="absolute inset-0 grid grid-cols-5 pointer-events-none" aria-hidden="true">
        {Array.from({ length: LOUVER_COUNT }, (_, i) => (
          <div
            key={i}
            className={`preloader-louver relative h-full bg-[#F9F8F4] ${
              i < LOUVER_COUNT - 1 ? 'border-r border-[#e6e2d8]' : ''
            }`}
          >
            {/* Bottom Oxford Navy & Heritage Gold trim edge visible as louvers rise */}
            <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#003366]" />
            <div className="absolute inset-x-0 bottom-[3px] h-[2px] bg-[#C5A059]" />
          </div>
        ))}
      </div>

      {/* Foreground Editorial Telemetry & Crest */}
      <div
        ref={contentRef}
        className="relative z-10 w-full h-full flex flex-col justify-between p-6 md:p-10 text-[#003366]"
      >
        {/* Top Registration Row */}
        <div className="flex items-center justify-between gap-4 preloader-enter">
          <div className="flex items-center gap-2.5 font-mono text-[10.5px] md:text-[11px] uppercase tracking-[0.14em] text-[#967330]">
            <span className="w-[2px] h-3.5 bg-[#C5A059]" aria-hidden="true" />
            <span>UI’SU · Est. 1948</span>
          </div>

          <button
            type="button"
            onClick={handleSkip}
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5f7285] hover:text-[#003366] transition-colors cursor-pointer px-2 py-1"
          >
            Skip →
          </button>
        </div>

        {/* Center Crest Fill + Wordmark */}
        <div className="flex flex-col items-center text-center preloader-enter">
          <div className="relative w-20 h-20 md:w-24 md:h-24 mb-6">
            {/* Ghost Oxford Navy silhouette */}
            <img
              src="/assets/uisu-logo.png"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-contain opacity-20"
              style={{
                filter:
                  'brightness(0) saturate(100%) invert(14%) sepia(63%) saturate(2100%) hue-rotate(192deg) brightness(93%) contrast(103%)',
              }}
            />
            {/* Progress-clipped Heritage Gold / Navy rising crest */}
            <div
              ref={crestRevealRef}
              className="absolute inset-0"
              style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            >
              <img
                src="/assets/uisu-logo.png"
                alt="University of Ibadan Students' Union crest"
                className="w-full h-full object-contain"
                style={{
                  filter:
                    'brightness(0) saturate(100%) invert(14%) sepia(63%) saturate(2100%) hue-rotate(192deg) brightness(93%) contrast(103%)',
                }}
              />
            </div>
          </div>

          <p className="font-serif italic text-[22px] md:text-[26px] text-[#003366] tracking-[-0.01em]">
            University of Ibadan Students’ Union
          </p>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#967330] mt-2 h-4">
            {PHASES[phaseIndex]}
          </p>
        </div>

        {/* Bottom Hairline Bar + Giant Condensed Counter */}
        <div className="space-y-4 preloader-enter">
          <div className="flex items-end justify-between gap-4">
            <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#5f7285] space-y-0.5 hidden sm:block">
              <p>7° 26′ 30″ N · 3° 54′ 00″ E</p>
              <p>Kunle Adepeju Building · 2026 / 2027</p>
            </div>

            <div className="flex items-baseline gap-1 ml-auto">
              <span
                ref={counterRef}
                className="font-display font-extrabold text-[#003366] tabular-nums tracking-[-0.03em] leading-none"
                style={{ fontSize: 'clamp(4rem, 11vw, 8rem)' }}
              >
                00
              </span>
              <span className="font-mono text-[14px] md:text-[18px] text-[#C5A059] font-medium">
                %
              </span>
            </div>
          </div>

          {/* Dual Progress Track */}
          <div className="relative h-[2px] w-full bg-[#e6e2d8] overflow-hidden">
            <div
              ref={barFillRef}
              className="absolute inset-y-0 left-0 w-full bg-[#003366] origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
            <div
              ref={goldSweepRef}
              className="absolute inset-y-0 left-0 w-full bg-[#C5A059] origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
