import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import { EXECUTIVE_COUNCIL } from '../data/uisuData';
import { ExecutiveOfficer } from '../types/uisu';
import { ShaderPhoto } from './ShaderPhoto';

interface CinematicOfficersStageProps {
  backdrops: Record<string, { photo: string; caption: string }>;
  onSelectOfficer: (officer: ExecutiveOfficer) => void;
}

function getInitials(name: string) {
  const parts = name.split(' ').filter(Boolean);
  return `${parts[0]?.[0] ?? ''}${parts[parts.length - 1]?.[0] ?? ''}`.toUpperCase();
}

function splitNameLines(name: string): [string, string] {
  const parts = name.split(' ').filter(Boolean);
  if (parts.length <= 2) return [parts[0] ?? '', parts[1] ?? ''];
  return [parts[0], parts.slice(1).join(' ')];
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Non-linear dwell curve: flat around each integer scene so readers dwell
 * comfortably on every officer, then brisk symmetric sweeps between scenes.
 */
function mapDwellCurve(raw: number, maxIdx: number): number {
  const clamped = clamp(raw, 0, maxIdx);
  const base = Math.floor(clamped);
  if (base >= maxIdx) return maxIdx;
  const frac = clamped - base;

  let eased: number;
  if (frac <= 0.22) {
    eased = (frac / 0.22) * 0.03;
  } else if (frac >= 0.78) {
    eased = 0.97 + ((frac - 0.78) / 0.22) * 0.03;
  } else {
    const u = (frac - 0.22) / 0.56;
    const quint = u < 0.5 ? 16 * u * u * u * u * u : 1 - Math.pow(-2 * u + 2, 5) / 2;
    eased = 0.03 + quint * 0.94;
  }
  return base + eased;
}

/**
 * Lightweight angular topographic wave SVG driven purely by GPU translate3d.
 */
function KineticWaveSVG() {
  const lines = Array.from({ length: 11 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 760 110"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="w-full h-[54px] md:h-[92px]"
    >
      {lines.map((i) => {
        const offset = i * 48;
        const peakX = 400 + i * 20;
        const highlight = i === 7 || i === 8;
        return (
          <path
            key={i}
            d={`M ${offset - 160} 0 L ${peakX - 95} 110 L ${peakX + 20} 0 L ${peakX + 185} 110`}
            stroke={highlight ? '#C5A059' : '#c8c0ad'}
            strokeWidth={highlight ? 2 : 1}
            strokeOpacity={highlight ? 0.9 : 0.6}
          />
        );
      })}
    </svg>
  );
}

const OFFICER_COUNT = EXECUTIVE_COUNCIL.length;
const MAX_SCENE = OFFICER_COUNT - 1;

export function CinematicOfficersStage({
  backdrops,
  onSelectOfficer,
}: CinematicOfficersStageProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageProgressRef = useRef<HTMLDivElement>(null);
  const railProgressRef = useRef<HTMLDivElement>(null);
  const topSweepLineRef = useRef<HTMLDivElement>(null);
  const waveLayerRef = useRef<HTMLDivElement>(null);

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mediaImgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const goldEdgeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const line1Refs = useRef<(HTMLSpanElement | null)[]>([]);
  const line2Refs = useRef<(HTMLSpanElement | null)[]>([]);
  const metaRefs = useRef<(HTMLDivElement | null)[]>([]);
  const officeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mandateRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobileTrack, setIsMobileTrack] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false,
  );

  // Cached scroll geometry — eliminates forced synchronous layout inside rAF
  const activeIdxRef = useRef(0);
  const easedPosRef = useRef(0);
  const goalPosRef = useRef(0);
  const trackTopRef = useRef(0);
  const scrollableRef = useRef(1);
  const lastWidthRef = useRef(0);
  const lastHeightRef = useRef(0);
  const useLightweightModeRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  const scrollToOfficer = useCallback((idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clampedIdx = clamp(idx, 0, MAX_SCENE);
    const rect = track.getBoundingClientRect();
    const trackTop = rect.top + window.scrollY;
    const totalScrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const targetY = trackTop + (clampedIdx / MAX_SCENE) * totalScrollable;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: targetY,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointerMq = window.matchMedia('(pointer: coarse)');

    const measureGeometry = (force = false) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Ignore small vertical address-bar resizes on Android Chrome to prevent jumpiness
      if (
        !force &&
        vw === lastWidthRef.current &&
        Math.abs(vh - lastHeightRef.current) < 96
      ) {
        return;
      }
      lastWidthRef.current = vw;
      lastHeightRef.current = vh;

      const compact = vw < 1024;
      useLightweightModeRef.current = compact || coarsePointerMq.matches;
      setIsMobileTrack((prev) => (prev !== compact ? compact : prev));

      const rect = track.getBoundingClientRect();
      trackTopRef.current = rect.top + window.scrollY;
      scrollableRef.current = Math.max(1, track.offsetHeight - vh);
    };

    const readGoalFromCachedScroll = () => {
      const rawProgress = clamp(
        (window.scrollY - trackTopRef.current) / scrollableRef.current,
        0,
        1,
      );
      goalPosRef.current = rawProgress * MAX_SCENE;
    };

    const applySceneTransforms = (rawS: number, velocity: number) => {
      const isLight = useLightweightModeRef.current;
      const scenePos = mapDwellCurve(rawS, MAX_SCENE);
      const overallProgress = clamp(rawS / MAX_SCENE, 0, 1);

      // Progress bars — pure GPU scaleX / scaleY
      if (stageProgressRef.current) {
        stageProgressRef.current.style.transform = `scale3d(${overallProgress}, 1, 1)`;
      }
      if (railProgressRef.current) {
        railProgressRef.current.style.transform = `scale3d(1, ${overallProgress}, 1)`;
      }
      if (topSweepLineRef.current) {
        topSweepLineRef.current.style.transform = `scale3d(${overallProgress}, 1, 1)`;
      }

      // Background topographic wave — GPU translate3d only (no skew on mobile)
      if (waveLayerRef.current) {
        const waveX = -(scenePos * 2.8);
        waveLayerRef.current.style.transform = isLight
          ? `translate3d(${waveX}%, 0, 0)`
          : `translate3d(${waveX}%, 0, 0) skewX(${clamp(velocity * -3.5, -4, 4)}deg)`;
      }

      // Low-frequency state sync for active index readout & aria
      const nearestIdx = clamp(Math.round(rawS), 0, MAX_SCENE);
      if (nearestIdx !== activeIdxRef.current) {
        activeIdxRef.current = nearestIdx;
        setActiveIdx(nearestIdx);
      }

      // Update windowed slides relative to scenePos — strictly compositor properties
      for (let i = 0; i < OFFICER_COUNT; i++) {
        const slide = slideRefs.current[i];
        if (!slide) continue;

        const d = scenePos - i;
        const absD = Math.abs(d);

        if (absD > 1.05) {
          if (slide.style.visibility !== 'hidden') {
            slide.style.visibility = 'hidden';
            slide.style.opacity = '0';
            slide.style.pointerEvents = 'none';
          }
          continue;
        }

        const isInteractive = absD < 0.44;
        slide.style.visibility = 'visible';
        slide.style.pointerEvents = isInteractive ? 'auto' : 'none';
        slide.style.zIndex = `${Math.round((1 - Math.min(absD, 1)) * 20)}`;

        const slideAlpha = 1 - smoothstep(0.68, 0.98, absD);
        slide.style.opacity = `${slideAlpha.toFixed(3)}`;

        // Staggered masked name line reveals (reverse-safe)
        const line1T = clamp(d, -1, 1);
        const line2T = clamp(d - 0.055, -1, 1);

        const line1El = line1Refs.current[i];
        if (line1El) {
          const y1 = line1T * -106;
          const o1 = 1 - smoothstep(0.4, 0.84, Math.abs(line1T));
          line1El.style.transform = `translate3d(0, ${y1.toFixed(2)}%, 0)`;
          line1El.style.opacity = `${o1.toFixed(3)}`;
        }

        const line2El = line2Refs.current[i];
        if (line2El) {
          const y2 = line2T * -106;
          const o2 = 1 - smoothstep(0.38, 0.82, Math.abs(line2T));
          line2El.style.transform = `translate3d(0, ${y2.toFixed(2)}%, 0)`;
          line2El.style.opacity = `${o2.toFixed(3)}`;
        }

        // Index & hall meta
        const metaEl = metaRefs.current[i];
        if (metaEl) {
          const yMeta = d * -20;
          const oMeta = 1 - smoothstep(0.3, 0.72, absD);
          metaEl.style.transform = `translate3d(0, ${yMeta.toFixed(1)}px, 0)`;
          metaEl.style.opacity = `${oMeta.toFixed(3)}`;
        }

        // Italic serif office title
        const officeEl = officeRefs.current[i];
        if (officeEl) {
          const yOffice = d * -24;
          const oOffice = 1 - smoothstep(0.34, 0.76, absD);
          officeEl.style.transform = `translate3d(0, ${yOffice.toFixed(1)}px, 0)`;
          officeEl.style.opacity = `${oOffice.toFixed(3)}`;
        }

        // Mandate excerpt & CTA
        const mandateEl = mandateRefs.current[i];
        if (mandateEl) {
          const yMandate = d * -14;
          const oMandate = 1 - smoothstep(0.28, 0.66, absD);
          mandateEl.style.transform = `translate3d(0, ${yMandate.toFixed(1)}px, 0)`;
          mandateEl.style.opacity = `${oMandate.toFixed(3)}`;
        }

        // Media plate transition — pure GPU transform on Android/mobile, clip-path on desktop
        const mediaWrap = mediaWrapRefs.current[i];
        const mediaImg = mediaImgRefs.current[i];
        const goldEdge = goldEdgeRefs.current[i];
        const sweepDir = i % 2 === 0;

        if (mediaWrap) {
          if (isLight) {
            // 100% hardware-composited slide/scale transition (zero clip-path / blur stalls)
            mediaWrap.style.clipPath = 'none';
            const slideY = d * -18;
            const scale = 1 - smoothstep(0.1, 0.9, absD) * 0.05;
            const alpha = 1 - smoothstep(0.45, 0.95, absD);
            mediaWrap.style.transform = `translate3d(0, ${slideY.toFixed(1)}%, 0) scale(${scale.toFixed(3)})`;
            mediaWrap.style.opacity = `${alpha.toFixed(3)}`;

            if (goldEdge) {
              goldEdge.style.opacity = '0';
            }
          } else {
            mediaWrap.style.opacity = '1';
            mediaWrap.style.transform = 'translate3d(0, 0, 0)';
            const enterPct = d < 0 ? smoothstep(-0.88, -0.06, d) : 1;
            const exitPct = d > 0 ? smoothstep(0.06, 0.88, d) : 0;

            if (i === 0 && d <= 0) {
              mediaWrap.style.clipPath = 'inset(0% 0% 0% 0%)';
            } else if (d < 0) {
              const hidden = (1 - enterPct) * 100;
              mediaWrap.style.clipPath = sweepDir
                ? `inset(${hidden.toFixed(2)}% 0% 0% 0%)`
                : `inset(0% 0% ${hidden.toFixed(2)}% 0%)`;
            } else {
              const clipped = exitPct * 100;
              mediaWrap.style.clipPath = sweepDir
                ? `inset(0% 0% ${clipped.toFixed(2)}% 0%)`
                : `inset(${clipped.toFixed(2)}% 0% 0% 0%)`;
            }

            // Leading Heritage Gold edge bar animated strictly via transform: translate3d
            if (goldEdge) {
              const edgeVisible = absD > 0.05 && absD < 0.86;
              goldEdge.style.opacity = edgeVisible ? '0.95' : '0';
              if (edgeVisible) {
                let edgePct = 0;
                if (d < 0) {
                  edgePct = sweepDir ? (1 - enterPct) * 100 : enterPct * 100;
                } else {
                  edgePct = sweepDir ? (1 - exitPct) * 100 : exitPct * 100;
                }
                // Container is full height of plate; translateY % moves relative to container via wrapper
                goldEdge.style.transform = `translate3d(0, ${edgePct.toFixed(2)}%, 0)`;
              }
            }
          }
        }

        if (mediaImg) {
          const scale = isLight
            ? 1.0 + smoothstep(0.12, 0.9, absD) * 0.06
            : 1.0 + smoothstep(0.08, 0.9, absD) * 0.12;
          const parallaxY = isLight ? d * -12 : d * -22;
          mediaImg.style.transform = `translate3d(0, ${parallaxY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        }
      }
    };

    const stopLoop = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastTimeRef.current = 0;
    };

    const tick = (now: number) => {
      const dt = lastTimeRef.current ? Math.min(48, now - lastTimeRef.current) : 16.6;
      lastTimeRef.current = now;

      const goal = goalPosRef.current;

      if (prefersReduced) {
        easedPosRef.current = goal;
        applySceneTransforms(goal, 0);
        stopLoop();
        return;
      }

      // Snappier tau on Android/touch so flick-scrolling feels tightly linked to thumb
      const tau = useLightweightModeRef.current ? 62 : 115;
      const alpha = 1 - Math.exp(-dt / tau);
      const prev = easedPosRef.current;
      const next = prev + (goal - prev) * alpha;
      const delta = Math.abs(goal - next);

      if (delta < 0.0005) {
        easedPosRef.current = goal;
        applySceneTransforms(goal, 0);
        stopLoop();
        return;
      }

      easedPosRef.current = next;
      applySceneTransforms(next, clamp(goal - next, -1.4, 1.4));
      rafRef.current = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      readGoalFromCachedScroll();
      if (prefersReduced) {
        easedPosRef.current = goalPosRef.current;
        applySceneTransforms(goalPosRef.current, 0);
      } else {
        scheduleTick();
      }
    };

    const onResize = () => {
      measureGeometry(false);
      readGoalFromCachedScroll();
      easedPosRef.current = goalPosRef.current;
      applySceneTransforms(easedPosRef.current, 0);
    };

    const onOrientationChange = () => {
      window.setTimeout(() => {
        measureGeometry(true);
        readGoalFromCachedScroll();
        easedPosRef.current = goalPosRef.current;
        applySceneTransforms(easedPosRef.current, 0);
      }, 120);
    };

    // Initial synchronous setup
    measureGeometry(true);
    readGoalFromCachedScroll();
    easedPosRef.current = goalPosRef.current;
    applySceneTransforms(easedPosRef.current, 0);

    // Observe body height shifts (e.g., BroadcastRibbon loading) to keep cached trackTop accurate
    const ro = new ResizeObserver(() => {
      const rect = track.getBoundingClientRect();
      trackTopRef.current = rect.top + window.scrollY;
      scrollableRef.current = Math.max(1, track.offsetHeight - window.innerHeight);
      readGoalFromCachedScroll();
      scheduleTick();
    });
    ro.observe(document.body);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onOrientationChange, { passive: true });

    return () => {
      stopLoop();
      ro.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onOrientationChange);
    };
  }, []);

  const currentOfficer = EXECUTIVE_COUNCIL[activeIdx] ?? EXECUTIVE_COUNCIL[0];
  // Tighter track on mobile (~1.05 screens/officer) keeps thumb scrolling brisk & responsive
  const trackScreens = isMobileTrack ? OFFICER_COUNT * 1.05 : OFFICER_COUNT * 1.28;

  return (
    <div
      ref={trackRef}
      style={{ height: `${trackScreens * 100}svh`, touchAction: 'pan-y' }}
      className="relative bg-[#F9F8F4] text-[#003366]"
      aria-label="Cinematic Executive Council showcase"
    >
      {/* Sticky viewport stage — stable 100svh avoids Android address-bar jumping */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#F9F8F4] border-b border-[#e6e2d8]">
        {/* Top ultra-fine Heritage Gold scrub rule */}
        <div
          aria-hidden="true"
          className="absolute top-[125px] sm:top-[136px] inset-x-0 h-[2px] bg-[#e6e2d8]/75 z-20 pointer-events-none"
        >
          <div
            ref={topSweepLineRef}
            className="h-full w-full bg-[#C5A059] origin-left will-change-transform"
            style={{ transform: 'scale3d(0, 1, 1)' }}
          />
        </div>

        {/* Desktop Left Pinned Chapter & Progress Spine */}
        <aside className="hidden md:flex absolute left-0 top-[136px] bottom-0 w-14 border-r border-[#e6e2d8] bg-[#FFFFFF]/95 z-30 flex-col items-center justify-between py-6">
          <img
            src="/assets/uisu-logo.png"
            alt="UI'SU emblem"
            className="w-6 h-auto object-contain opacity-95"
            style={{
              filter:
                'brightness(0) saturate(100%) invert(14%) sepia(63%) saturate(2100%) hue-rotate(192deg) brightness(93%) contrast(103%)',
            }}
          />

          <div className="relative flex-1 my-5 flex flex-col items-center justify-between w-full">
            <div
              aria-hidden="true"
              className="absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-[2px] bg-[#e6e2d8] rounded-full overflow-hidden pointer-events-none"
            >
              <div
                ref={railProgressRef}
                className="w-full h-full bg-[#C5A059] origin-top will-change-transform"
                style={{ transform: 'scale3d(1, 0, 1)' }}
              />
            </div>

            {EXECUTIVE_COUNCIL.map((officer, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={officer.id}
                  type="button"
                  onClick={() => scrollToOfficer(idx)}
                  aria-label={`Jump to ${officer.office}: ${officer.name}`}
                  aria-current={isActive ? 'step' : undefined}
                  title={`${officer.office} — ${officer.name}`}
                  className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full transition-colors cursor-pointer group"
                >
                  <span
                    className={`block rounded-full transition-transform duration-200 ${
                      isActive
                        ? 'w-3 h-3 bg-[#003366] ring-4 ring-[#C5A059]/35 scale-105'
                        : 'w-2 h-2 bg-[#d5cfc0] group-hover:bg-[#C5A059]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <span
            className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#967330] whitespace-nowrap select-none"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            UI’SU · 2026/27
          </span>
        </aside>

        {/* Subtle topographic wave drifting smoothly on GPU */}
        <div
          aria-hidden="true"
          className="absolute bottom-[68px] md:left-14 inset-x-0 pointer-events-none overflow-hidden opacity-55 z-0"
        >
          <div ref={waveLayerRef} className="w-[126%] -ml-[6%] will-change-transform">
            <KineticWaveSVG />
          </div>
        </div>

        {/* Soft architectural vertical hairline on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-[136px] bottom-[68px] left-[58%] w-px bg-[#e6e2d8] z-0 pointer-events-none"
        />

        {/* Windowed Officer Scenes Container */}
        <div className="relative z-10 h-full w-full md:pl-14 pt-[134px] sm:pt-[144px] pb-[76px]">
          <div className="relative w-full h-full max-w-[1320px] mx-auto">
            {EXECUTIVE_COUNCIL.map((officer, idx) => {
              const [firstLine, restLine] = splitNameLines(officer.name);
              const backdrop = backdrops[officer.id] ?? backdrops.president;

              return (
                <div
                  key={officer.id}
                  ref={(el) => {
                    slideRefs.current[idx] = el;
                  }}
                  style={{
                    visibility: idx === 0 ? 'visible' : 'hidden',
                    opacity: idx === 0 ? 1 : 0,
                  }}
                  className="absolute inset-0 px-4 sm:px-8 md:px-12 flex flex-col justify-center gap-4 sm:gap-5 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center will-change-transform"
                >
                  {/* Focal Campus Hall Plate */}
                  <div className="order-1 lg:order-2 lg:col-span-5 flex flex-col justify-center w-full">
                    <div
                      onClick={() => onSelectOfficer(officer)}
                      role="button"
                      tabIndex={activeIdx === idx ? 0 : -1}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectOfficer(officer);
                        }
                      }}
                      className="relative w-full aspect-[16/9] sm:aspect-[16/9.5] lg:aspect-[4/4.35] max-h-[28svh] sm:max-h-[34svh] lg:max-h-[58svh] cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                    >
                      <div
                        ref={(el) => {
                          mediaWrapRefs.current[idx] = el;
                        }}
                        className="relative w-full h-full overflow-hidden border border-[#C5A059]/45 bg-[#002244] shadow-[0_18px_44px_rgba(0,51,102,0.14)] rounded-[2px] will-change-transform"
                      >
                        <div
                          ref={(el) => {
                            mediaImgRefs.current[idx] = el;
                          }}
                          className="w-full h-full will-change-transform"
                        >
                          <ShaderPhoto
                            src={backdrop.photo}
                            alt={backdrop.caption}
                            variant="duotone-oxblood"
                            eager
                            performanceMode="light"
                            className="w-full h-full"
                            fallbackTitle={officer.name}
                          >
                            <div className="absolute inset-0 p-3.5 sm:p-6 flex flex-col justify-between pointer-events-none">
                              <div className="flex items-center justify-between gap-3">
                                <img
                                  src="/assets/uisu-logo.png"
                                  alt=""
                                  className="h-5 sm:h-7 w-auto opacity-95"
                                />
                                <span className="font-mono text-[9.5px] sm:text-[10px] uppercase tracking-[0.14em] text-[#C5A059]">
                                  {officer.level}
                                </span>
                              </div>

                              <div className="flex items-end justify-between gap-3">
                                <div className="min-w-0">
                                  <span
                                    className="font-display font-bold text-[#ffffff] block leading-none tracking-tight"
                                    style={{ fontSize: 'clamp(1.95rem, 4vw, 3.8rem)' }}
                                  >
                                    {getInitials(officer.name)}
                                  </span>
                                  <span className="font-mono text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.08em] text-[#F9F8F4]/90 block mt-1 truncate">
                                    {backdrop.caption}
                                  </span>
                                </div>
                                <span className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#C5A059]/60 bg-[#003366]/65 text-[#F9F8F4] transition-transform duration-200 group-hover:scale-105 group-hover:border-[#C5A059] shrink-0">
                                  <ArrowUpRight className="w-4 h-4" />
                                </span>
                              </div>
                            </div>
                          </ShaderPhoto>
                        </div>

                        {/* Pure-GPU leading Heritage Gold shutter bar (desktop clip-path transition) */}
                        <div
                          ref={(el) => {
                            goldEdgeRefs.current[idx] = el;
                          }}
                          aria-hidden="true"
                          style={{ opacity: 0 }}
                          className="hidden lg:block absolute inset-0 pointer-events-none z-20 will-change-transform"
                        >
                          <div className="w-full h-[3px] bg-gradient-to-r from-[#C5A059] via-[#f5d98a] to-[#C5A059] shadow-[0_0_14px_rgba(197,160,89,0.65)]" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Masked Editorial Typography Column */}
                  <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-center gap-1.5 sm:gap-3 lg:pr-8">
                    {/* Constituency index line */}
                    <div
                      ref={(el) => {
                        metaRefs.current[idx] = el;
                      }}
                      className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#967330] will-change-transform"
                    >
                      <span className="tabular-nums font-semibold">
                        0{idx + 1} / 0{OFFICER_COUNT}
                      </span>
                      <span aria-hidden="true" className="text-[#d5cfc0]">
                        —
                      </span>
                      <span className="text-[#5f7285]">{officer.hall}</span>
                      <span aria-hidden="true" className="hidden sm:inline text-[#d5cfc0]">
                        ·
                      </span>
                      <span className="hidden sm:inline text-[#5f7285] tabular-nums">
                        {officer.voteShare}
                      </span>
                    </div>

                    {/* Oversized Masked Display Officer Name */}
                    <h3
                      onClick={() => onSelectOfficer(officer)}
                      className="font-display font-extrabold uppercase text-[#003366] active:text-[#967330] hover:text-[#967330] transition-colors tracking-[-0.025em] cursor-pointer select-none"
                      style={{
                        fontSize: 'clamp(2.45rem, 8.8vw, 6.1rem)',
                        lineHeight: 0.88,
                      }}
                    >
                      <span className="block overflow-hidden py-[1px]">
                        <span
                          ref={(el) => {
                            line1Refs.current[idx] = el;
                          }}
                          className="block will-change-transform"
                        >
                          {firstLine}
                        </span>
                      </span>
                      <span className="block overflow-hidden py-[1px]">
                        <span
                          ref={(el) => {
                            line2Refs.current[idx] = el;
                          }}
                          className="block text-[#003366] will-change-transform"
                        >
                          {restLine}
                        </span>
                      </span>
                    </h3>

                    {/* Italic Serif Office Title */}
                    <div
                      ref={(el) => {
                        officeRefs.current[idx] = el;
                      }}
                      className="will-change-transform"
                    >
                      <p className="font-serif italic text-[20px] sm:text-[28px] md:text-[32px] text-[#967330] leading-tight">
                        {officer.office}
                      </p>
                      <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[#5f7285] mt-0.5">
                        {officer.department}
                      </p>
                    </div>

                    {/* Mandate excerpt & Action */}
                    <div
                      ref={(el) => {
                        mandateRefs.current[idx] = el;
                      }}
                      className="pt-1.5 sm:pt-3 max-w-xl will-change-transform"
                    >
                      <p className="text-[13px] sm:text-[15px] text-[#334e68] leading-relaxed line-clamp-2 sm:line-clamp-3">
                        {officer.mandate}
                      </p>
                      <button
                        type="button"
                        onClick={() => onSelectOfficer(officer)}
                        className="mt-3 sm:mt-4 inline-flex items-center gap-2 text-[11.5px] sm:text-[13px] font-medium uppercase tracking-[0.1em] text-[#003366] active:text-[#967330] hover:text-[#967330] border-b border-[#C5A059] pb-1 transition-colors cursor-pointer group"
                      >
                        <span>Inspect full mandate</span>
                        <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C5A059] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Docked Navigation & Scrub Bar — solid on mobile to avoid GPU backdrop-blur stall */}
        <div
          className="absolute bottom-0 inset-x-0 md:left-14 bg-[#F9F8F4] md:bg-[#F9F8F4]/95 md:backdrop-blur-md border-t border-[#e6e2d8] z-30"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[2px] bg-[#e6e2d8]"
          >
            <div
              ref={stageProgressRef}
              className="h-full w-full bg-[#C5A059] origin-left will-change-transform"
              style={{ transform: 'scale3d(0, 1, 1)' }}
            />
          </div>

          <div className="max-w-[1320px] h-[64px] mx-auto px-4 sm:px-8 md:px-12 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="font-mono text-[12px] font-semibold tabular-nums text-[#003366] shrink-0">
                0{activeIdx + 1}
                <span className="text-[#95a2b0] font-normal"> / 0{OFFICER_COUNT}</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-[#d5cfc0]">
                |
              </span>
              <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.12em] text-[#5f7285] truncate">
                {currentOfficer.office} — {currentOfficer.name}
              </span>
            </div>

            {/* Prev / Next Steppers + Compact Mobile Dots */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex md:hidden items-center gap-1 mr-1">
                {EXECUTIVE_COUNCIL.map((o, idx) => (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => scrollToOfficer(idx)}
                    aria-label={`Jump to officer ${idx + 1}`}
                    className="p-1 flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-200 ${
                        idx === activeIdx ? 'w-4 bg-[#003366]' : 'w-1.5 bg-[#d5cfc0]'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={activeIdx === 0}
                onClick={() => scrollToOfficer(activeIdx - 1)}
                aria-label="Previous officer"
                className="w-11 h-11 md:w-10 md:h-10 rounded-full border border-[#e6e2d8] bg-[#FFFFFF] flex items-center justify-center text-[#003366] active:bg-[#f0ede4] hover:border-[#C5A059] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={activeIdx === MAX_SCENE}
                onClick={() => scrollToOfficer(activeIdx + 1)}
                aria-label="Next officer"
                className="w-11 h-11 md:w-10 md:h-10 rounded-full border border-[#e6e2d8] bg-[#FFFFFF] flex items-center justify-center text-[#003366] active:bg-[#f0ede4] hover:border-[#C5A059] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
