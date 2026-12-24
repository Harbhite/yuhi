import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ASSETS,
  BOTANICAL_SPECIMENS,
  HERITAGE_TIMELINE,
  HERO_STATS,
} from '../data/uisuData';
import { EditorialReveal } from '../components/MotionPrimitives';
import {
  AsciiTopography,
  ChapterMarker,
  RegistrationGridOverlay,
} from '../components/WorkbenchPrimitives';

gsap.registerPlugin(ScrollTrigger);

export function AboutPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (timelineRef.current && progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 72%',
              end: 'bottom 72%',
              scrub: true,
            },
          },
        );
      }
    }, timelineRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#F9F8F4] min-h-screen pb-20">
      {/* Masthead */}
      <section className="relative border-b border-[#E6E2D8] overflow-hidden">
        <RegistrationGridOverlay showStars={false} />
        <div className="rail-frame border-x border-[#E6E2D8] relative z-10">
          <ChapterMarker index="01" total="03" label="Heritage Archive · 1948 – 2026" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#E6E2D8]">
              <h1
                className="font-sans font-medium tracking-[-0.01em] text-[#003366]"
                style={{ fontSize: 'clamp(2.4rem, 4vw, 3.35rem)', lineHeight: 1.06 }}
              >
                Seven decades of <span className="text-[#C5A059]">union history</span>
              </h1>
              <p className="text-[16px] text-[#334E68] leading-relaxed mt-4 max-w-xl">
                Since 1948, Ibadan students have paired scholarly discipline with civic courage —
                from Maxwell Fry’s modernist towers to the enduring legacy of Kunle Adepeju.
              </p>

              {/* Firecrawl Mission Heat Card */}
              <div className="mt-8 bg-[#003366] text-[#F9F8F4] border border-[#C5A059]/35 rounded-[16px] p-8 relative overflow-hidden">
                <AsciiTopography
                  variant="white-arch"
                  className="absolute inset-0 opacity-30 pointer-events-none"
                />
                <div className="relative z-10">
                  <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-[#C5A059]">
                    [ University Motto ]
                  </p>
                  <p className="text-[28px] md:text-[32px] leading-[1.15] tracking-[-0.01em] font-medium mt-2">
                    Recte Sapere Fons — to think straight is the fount of knowledge.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 md:p-12 flex flex-col items-center justify-center text-center bg-[#003366] text-white">
              <img
                src="/assets/uisu-logo.png"
                alt="Official University of Ibadan Students' Union emblem — The Father of Intellectual Unionism"
                className="h-44 w-auto object-contain drop-shadow-[0_10px_28px_rgba(0,0,0,0.45)]"
              />
              <p className="text-[18px] font-medium text-white mt-6">
                University of Ibadan Students’ Union
              </p>
              <p className="font-mono text-[12px] text-[#C5A059] mt-1 tabular-nums">
                {HERO_STATS.coordinates}
              </p>
              <p className="font-mono text-[11px] text-white/65 mt-2 tabular-nums">
                {HERO_STATS.campusArea} · Elev. {HERO_STATS.elevation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Scrubbed Timeline */}
      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        <ChapterMarker index="02" total="03" label="Chronological Timeline · 1948 – 2026" />
        <div ref={timelineRef} className="relative p-8 md:p-12 pl-12 md:pl-20 space-y-0 divide-y divide-[#E6E2D8]">
          <div aria-hidden="true" className="absolute left-6 md:left-10 top-10 bottom-10 w-[1px] bg-[#E6E2D8]" />
          <div ref={progressLineRef} aria-hidden="true" className="absolute left-6 md:left-10 top-10 bottom-10 w-[2px] bg-[#C5A059]" />

          {HERITAGE_TIMELINE.map((m) => (
            <EditorialReveal key={m.year} className="relative py-8 first:pt-2 last:pb-2">
              <span
                aria-hidden="true"
                className="absolute -left-[29px] md:-left-[45px] top-10 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#C5A059]"
              />
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline">
                <div className="md:col-span-3">
                  <p className="text-[36px] font-medium tracking-[-0.01em] text-[#C5A059] tabular-nums leading-none">
                    {m.year}
                  </p>
                  <p className="font-mono text-[11px] uppercase text-[#95A2B0] mt-1.5">{m.era}</p>
                </div>
                <div className="md:col-span-9 space-y-1.5">
                  <h2 className="text-[20px] font-medium text-[#003366]">{m.title}</h2>
                  <p className="text-[15px] text-[#334E68] leading-relaxed max-w-[65ch]">
                    {m.description}
                  </p>
                  <p className="font-mono text-[11px] text-[#5F7285] pt-1">{m.location}</p>
                </div>
              </div>
            </EditorialReveal>
          ))}
        </div>
      </section>

      {/* Botanical Herbarium Specimen Plate */}
      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        <ChapterMarker index="03" total="03" label="Campus Botanicals & Seasons" />
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 p-8 md:p-10 bg-[#f5f1e6] border-b lg:border-b-0 lg:border-r border-[#E6E2D8] flex flex-col justify-center">
            <img
              src={ASSETS.botanical}
              alt="Botanical illustration plate of Flamboyant, Jacaranda, Golden Allamanda, and Bird of Paradise flora"
              referrerPolicy="no-referrer"
              className="w-full h-auto mix-blend-multiply"
            />
            <p className="font-mono text-[11px] text-[#5F7285] text-center mt-3">
              Plate IV — West African flora framing Tower Court &amp; KDL
            </p>
          </div>
          <div className="lg:col-span-6 divide-y divide-[#E6E2D8]">
            {BOTANICAL_SPECIMENS.map((spec) => (
              <div key={spec.id} className="p-7 hover:bg-white transition-colors">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[18px] font-medium text-[#003366] flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block shrink-0"
                      style={{ backgroundColor: spec.accentHex }}
                      aria-hidden="true"
                    />
                    {spec.commonName}
                  </h3>
                  <span className="font-serif italic text-[14px] text-[#5F7285]">
                    {spec.scientificName}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[#C5A059] mt-1">
                  {spec.bloomSeason} · {spec.campusHabitat}
                </p>
                <p className="text-[14px] text-[#334E68] leading-relaxed mt-2">{spec.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
