import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { EXECUTIVE_COUNCIL } from '../data/uisuData';
import { ExecutiveOfficer } from '../types/uisu';
import { ShaderPhoto } from './ShaderPhoto';

gsap.registerPlugin(ScrollTrigger);

interface OfficersShowcaseProps {
  onSelectOfficer: (officer: ExecutiveOfficer) => void;
}

const OFFICER_HALL_BACKDROPS: Record<string, { photo: string; caption: string }> = {
  president: { photo: '/assets/places/trenchard-hall.jpg', caption: 'Trenchard Hall · Seat of Assembly' },
  vp: { photo: '/assets/places/queen-idia.jpg', caption: 'Queen Idia Hall · Residence' },
  'gen-sec': { photo: '/assets/places/zik-hall.jpg', caption: 'Nnamdi Azikiwe Hall · Residence' },
  ags: { photo: '/assets/places/sultan-bello.jpg', caption: 'Sultan Bello Hall · Residence' },
  treasurer: { photo: '/assets/places/kdl-library.jpg', caption: 'Kenneth Dike Library Precinct' },
  pro: { photo: '/assets/places/main-gate.jpg', caption: 'University Main Gate Precinct' },
  'sports-sec': { photo: '/assets/places/botanical-garden.jpg', caption: 'Eastern Campus Grounds' },
  'house-sec': { photo: '/assets/places/kdl-library.jpg', caption: 'SUB & Library Corridor' },
};

function getInitials(name: string) {
  const parts = name.split(' ').filter(Boolean);
  return `${parts[0]?.[0] ?? ''}${parts[parts.length - 1]?.[0] ?? ''}`.toUpperCase();
}

function splitNameLines(name: string): [string, string] {
  const parts = name.split(' ').filter(Boolean);
  if (parts.length <= 2) return [parts[0] ?? '', parts[1] ?? ''];
  return [parts[0], parts.slice(1).join(' ')];
}

/**
 * Multi-line angular topographic wave SVG reminiscent of editorial kinetic posters
 */
function KineticWaveLines({ variant = 0 }: { variant?: number }) {
  const lines = Array.from({ length: 14 }, (_, i) => i);
  const flip = variant % 2 === 1;
  return (
    <svg
      viewBox="0 0 760 156"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`kinetic-wave w-full h-[110px] md:h-[140px] opacity-85 ${
        flip ? '-scale-x-100' : ''
      }`}
    >
      {lines.map((i) => {
        const offset = i * 38;
        const peakX = 430 + i * 16;
        const highlight = i === 9 || i === 10;
        return (
          <path
            key={i}
            d={`M ${offset - 180} 0 L ${peakX - 95} 156 L ${peakX + 20} 0 L ${peakX + 185} 156`}
            stroke={highlight ? '#C5A059' : '#c8c0ad'}
            strokeWidth={highlight ? 2.2 : 1}
            strokeOpacity={highlight ? 0.95 : 0.7}
          />
        );
      })}
    </svg>
  );
}

/**
 * Sculpted metallic-gold geometric emblem inspired by the Hidokmeh scroll-linked centerpiece
 */
function MetallicCrestStar({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="uisu-gold-a" x1="20" y1="20" x2="200" y2="200" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f5d98a" />
          <stop offset="42%" stopColor="#c49334" />
          <stop offset="76%" stopColor="#7a5614" />
          <stop offset="100%" stopColor="#e5be67" />
        </linearGradient>
        <linearGradient id="uisu-gold-b" x1="180" y1="30" x2="40" y2="195" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff0bd" />
          <stop offset="50%" stopColor="#aa7921" />
          <stop offset="100%" stopColor="#4f3508" />
        </linearGradient>
      </defs>
      {/* Left sculpted chevron wing */}
      <path
        d="M36 42L122 108L34 176L72 178L154 110L78 40L36 42Z"
        fill="url(#uisu-gold-a)"
        stroke="#5b3d0a"
        strokeWidth="1.5"
      />
      {/* Right intersecting chamfer */}
      <path
        d="M116 26L194 94L126 192L106 168L162 96L104 48L116 26Z"
        fill="url(#uisu-gold-b)"
        stroke="#4f3508"
        strokeWidth="1.2"
      />
      {/* Fine specular facet */}
      <path
        d="M78 40L154 110L138 112L66 44L78 40Z"
        fill="#fff4ce"
        fillOpacity="0.65"
      />
    </svg>
  );
}

const PRINCIPAL_SPOTLIGHTS = EXECUTIVE_COUNCIL.slice(0, 3);

const COUNCIL_METRICS = [
  {
    count: 'X20',
    label: 'Faculties Represented',
    rows: [
      ['Faculty of Arts & Humanities', 'Est. 1948'],
      ['Faculty of Science & Computing', 'Est. 1948 / 2025'],
      ['College of Medicine & Clinical', 'UCH Campus'],
      ['Law, Economics & Social Sciences', 'Main Spine'],
      ['Agriculture, Vet & Technology', 'Eastern Wing'],
    ],
  },
  {
    count: 'X17',
    label: 'Landmarks & Halls',
    rows: [
      ['Kenneth Mellanby Hall', '1952 · Premier'],
      ['Queen Elizabeth II & Idia Halls', '1956 / 1975'],
      ['Nnamdi Azikiwe & Indy Halls', 'Northern Axis'],
      ['Kunle Adepeju Building (SUB)', '1971 · Union Seat'],
      ['Alexander Brown Hall (UCH)', '1957 · Clinical'],
    ],
  },
  {
    count: 'X08',
    label: 'Elected Executive Portfolios',
    rows: [
      ['Office of the President', 'CEC Chair'],
      ['Vice President & Welfare Desk', 'Deputy Lead'],
      ['General & Asst. General Secretary', 'Secretariat'],
      ['Treasurer & House Secretary', 'Finance & SUB'],
      ['PRO & Sports Secretary', 'Press & UI Seals'],
    ],
  },
];

export function OfficersShowcase({ onSelectOfficer }: OfficersShowcaseProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const rosterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      // Pinned left vertical progress bar scrubbed across the off-white roster
      if (progressBarRef.current && rosterRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: rosterRef.current,
              start: 'top 65%',
              end: 'bottom 80%',
              scrub: true,
            },
          },
        );
      }

      // Monument kinetic wave drift on scroll
      gsap.utils.toArray<HTMLElement>('.kinetic-wave').forEach((wave, i) => {
        gsap.fromTo(
          wave,
          { xPercent: i % 2 === 0 ? -4 : 4, opacity: 0.55 },
          {
            xPercent: i % 2 === 0 ? 4 : -4,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: wave,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });

      // Hidokmeh-style blur-to-sharp & scale settle on alternating split portraits
      gsap.utils.toArray<HTMLElement>('.hidokmeh-blur-plate').forEach((plate) => {
        gsap.fromTo(
          plate,
          { filter: 'blur(14px)', scale: 1.07, opacity: 0.45 },
          {
            filter: 'blur(0px)',
            scale: 1,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: plate,
              start: 'top 88%',
              end: 'center 55%',
              scrub: 0.6,
            },
          },
        );
      });

      // Rotating metallic emblem crossing the centerline
      gsap.utils.toArray<HTMLElement>('.hidokmeh-emblem').forEach((emblem, idx) => {
        gsap.fromTo(
          emblem,
          { rotate: idx % 2 === 0 ? -36 : 32, y: -24 },
          {
            rotate: idx % 2 === 0 ? 44 : -38,
            y: 28,
            ease: 'none',
            scrollTrigger: {
              trigger: emblem.parentElement || emblem,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToRoster = () => {
    rosterRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div ref={rootRef}>
      {/* ============================================================
          PART 1 — MONUMENT-STYLE OFF-WHITE VERTICAL OFFICER ROSTER
         ============================================================ */}
      <section className="relative bg-[#F9F8F4] text-[#003366] overflow-hidden border-b border-[#e6e2d8]">
        {/* Slim left vertical progress spine rail (desktop) */}
        <div className="hidden md:flex absolute left-0 top-0 bottom-0 w-12 border-r border-[#e6e2d8] bg-[#FFFFFF]/95 z-20 flex-col items-center justify-between py-6 pointer-events-none">
          <img
            src="/assets/uisu-logo.png"
            alt="UI'SU emblem"
            className="w-6 h-auto object-contain opacity-95"
            style={{
              filter:
                'brightness(0) saturate(100%) invert(14%) sepia(63%) saturate(2100%) hue-rotate(192deg) brightness(93%) contrast(103%)',
            }}
          />
          <div className="relative w-[3px] flex-1 my-8 bg-[#e6e2d8] rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="absolute inset-x-0 top-0 h-full bg-[#C5A059] origin-top"
            />
          </div>
          <span
            className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#967330] whitespace-nowrap"
            style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
          >
            UI’SU Council · 2026/27
          </span>
        </div>

        {/* Masthead */}
        <div className="md:pl-12">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 pt-14 pb-16 md:pt-20 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-b border-[#e6e2d8]">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#967330] mb-4">
                [ Central Executive Council · Elected Oct 2026 ]
              </p>
              <h2
                className="font-display font-extrabold uppercase text-[#003366] tracking-[-0.02em]"
                style={{ fontSize: 'clamp(4rem, 10vw, 8.2rem)', lineHeight: 0.86 }}
              >
                THE UNION
                <br />
                <span className="text-[#C5A059]">COUNCIL</span>
              </h2>
              <p className="text-[16px] md:text-[18px] text-[#334e68] leading-relaxed mt-6 max-w-lg">
                Meet the eight elected stewards holding office inside the Kunle Adepeju Building —
                advocating welfare, transparency, and student democracy across 20 faculties.
              </p>
              <button
                onClick={scrollToRoster}
                aria-label="Scroll to executive roster"
                className="mt-8 inline-flex items-center gap-2.5 text-[#003366] hover:text-[#967330] transition-colors cursor-pointer group"
              >
                <ArrowDown className="w-8 h-8 text-[#C5A059] transition-transform group-hover:translate-y-1" strokeWidth={1.8} />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em]">
                  Browse roster
                </span>
              </button>
            </div>

            <div className="lg:col-span-5">
              <ShaderPhoto
                src="/assets/places/trenchard-hall.jpg"
                alt="Trenchard Hall at the University of Ibadan"
                variant="duotone-oxblood"
                className="aspect-[16/10] w-full border border-[#C5A059]/45 shadow-[0_18px_40px_rgba(0,51,102,0.10)]"
                fallbackTitle="Trenchard Hall"
              >
                <div className="absolute inset-0 flex flex-col justify-between p-5 pointer-events-none">
                  <div className="flex justify-between items-center">
                    <img
                      src="/assets/uisu-logo.png"
                      alt=""
                      className="h-7 w-auto object-contain opacity-95"
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#F9F8F4]">
                      2026 / 2027 Session
                    </span>
                  </div>
                  <p className="font-serif italic text-[20px] text-[#F9F8F4]">
                    Trenchard Hall &amp; Secretariat
                  </p>
                </div>
              </ShaderPhoto>
            </div>
          </div>

          {/* Monument Vertical Officer Roster */}
          <div ref={rosterRef} className="divide-y divide-[#e6e2d8]">
            {EXECUTIVE_COUNCIL.map((officer, idx) => {
              const [firstLine, restLine] = splitNameLines(officer.name);
              const backdrop =
                OFFICER_HALL_BACKDROPS[officer.id] ?? OFFICER_HALL_BACKDROPS.president;
              const waveAbove = idx % 2 === 1;

              return (
                <article
                  key={officer.id}
                  onClick={() => onSelectOfficer(officer)}
                  className="group cursor-pointer hover:bg-[#FFFFFF] transition-colors duration-300"
                >
                  <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Left Column: Giant Stacked Name + Kinetic Line Wave */}
                    <div className="lg:col-span-7 flex flex-col justify-between gap-4 overflow-hidden">
                      {waveAbove && <KineticWaveLines variant={idx} />}

                      <div>
                        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#967330] tabular-nums block mb-2">
                          0{idx + 1} — {officer.hall}
                        </span>
                        <h3
                          className="font-display font-extrabold uppercase text-[#003366] group-hover:text-[#967330] transition-colors tracking-[-0.02em]"
                          style={{
                            fontSize: 'clamp(3.3rem, 7.6vw, 6.4rem)',
                            lineHeight: 0.85,
                          }}
                        >
                          <span className="block">{firstLine}</span>
                          <span className="block">{restLine}</span>
                        </h3>
                      </div>

                      {!waveAbove && <KineticWaveLines variant={idx} />}
                    </div>

                    {/* Right Column: Italic Serif Office Title + Shader-Blended Hall Plate */}
                    <div className="lg:col-span-5 lg:border-l lg:border-[#e6e2d8] lg:pl-10 flex flex-col gap-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="font-serif italic text-[28px] md:text-[32px] text-[#003366] leading-tight">
                          {officer.office}
                        </p>
                        <ArrowUpRight className="w-5 h-5 text-[#C5A059] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>

                      <ShaderPhoto
                        src={backdrop.photo}
                        alt={backdrop.caption}
                        variant="duotone-oxblood"
                        className="aspect-[4/3] w-full border border-[#C5A059]/45 rounded-[2px] shadow-[0_14px_30px_rgba(0,51,102,0.10)]"
                        fallbackTitle={officer.name}
                      >
                        <div className="absolute inset-0 p-5 flex flex-col justify-between pointer-events-none">
                          <div className="flex items-center justify-between">
                            <img
                              src="/assets/uisu-logo.png"
                              alt=""
                              className="h-6 w-auto opacity-90"
                            />
                            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C5A059]">
                              {officer.level}
                            </span>
                          </div>

                          <div className="flex items-end justify-between gap-4">
                            <div>
                              <span
                                className="font-display font-bold text-[#ffffff] block leading-none tracking-tight"
                                style={{ fontSize: 'clamp(2.5rem, 4vw, 3.6rem)' }}
                              >
                                {getInitials(officer.name)}
                              </span>
                              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#F9F8F4]/85 block mt-1.5">
                                {officer.department}
                              </span>
                            </div>
                          </div>
                        </div>
                      </ShaderPhoto>

                      <div className="flex items-center justify-between font-mono text-[11px] text-[#5f7285]">
                        <span>{officer.voteShare}</span>
                        <span className="text-[#967330] group-hover:underline">
                          Inspect mandate →
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================
          PART 2 — HIDOKMEH-STYLE ALTERNATING BLUR-TO-SHARP SPOTLIGHT
                   & ROTATING METALLIC CREST EMBLEM
         ============================================================ */}
      <section className="bg-[#ffffff] text-[#003366] overflow-hidden border-b border-[#e6e2d8]">
        {/* Section Intro */}
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-[#e6e2d8] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#967330] mb-3">
              Principal Officers · Focus Plates
            </p>
            <h2
              className="font-display font-extrabold uppercase tracking-[-0.02em] text-[#003366]"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)', lineHeight: 0.9 }}
            >
              STEWARDS OF
              <br />
              <span className="text-[#C5A059]">THE SECRETARIAT</span>
            </h2>
          </div>
          <div className="lg:col-span-5 text-[15px] text-[#334e68] leading-relaxed">
            Scroll through the three principal portfolios anchoring executive governance,
            welfare advocacy, and open secretariat records across the 2026/2027 academic session.
          </div>
        </div>

        {/* Alternating 50/50 Splits with Blur-to-Sharp & Rotating Emblem */}
        <div className="divide-y divide-[#e6e2d8]">
          {PRINCIPAL_SPOTLIGHTS.map((officer, idx) => {
            const imageOnLeft = idx % 2 === 0;
            const backdrop =
              OFFICER_HALL_BACKDROPS[officer.id] ?? OFFICER_HALL_BACKDROPS.president;

            return (
              <div
                key={officer.id}
                onClick={() => onSelectOfficer(officer)}
                className="relative grid grid-cols-1 lg:grid-cols-2 min-h-[460px] md:min-h-[540px] cursor-pointer group"
              >
                {/* Floating Rotating Metallic Crest Crossing the Centerline */}
                <div className="hidden lg:block hidokmeh-emblem absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-36 h-36 pointer-events-none drop-shadow-[0_18px_28px_rgba(0,51,102,0.22)]">
                  <MetallicCrestStar className="w-full h-full" />
                </div>

                {/* Image Half */}
                <div
                  className={`relative overflow-hidden bg-[#002244] min-h-[340px] ${
                    imageOnLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="hidokmeh-blur-plate w-full h-full will-change-transform">
                    <ShaderPhoto
                      src={backdrop.photo}
                      alt={backdrop.caption}
                      variant="monochrome-focus"
                      className="w-full h-full min-h-[340px] md:min-h-[540px]"
                      fallbackTitle={officer.name}
                    >
                      <div className="absolute inset-0 flex flex-col justify-between p-8 pointer-events-none">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#F9F8F4]/80">
                          {backdrop.caption}
                        </span>
                        <div className="flex items-end justify-between">
                          <img
                            src="/assets/uisu-logo.png"
                            alt=""
                            className="h-9 w-auto opacity-90"
                          />
                          <span className="font-display font-bold text-[#F9F8F4] text-5xl tracking-tight leading-none">
                            {getInitials(officer.name)}
                          </span>
                        </div>
                      </div>
                    </ShaderPhoto>
                  </div>
                </div>

                {/* Typography Half */}
                <div
                  className={`flex flex-col justify-center p-8 md:p-16 lg:p-20 bg-[#ffffff] group-hover:bg-[#F9F8F4] transition-colors ${
                    imageOnLeft ? 'lg:order-2 lg:pl-24' : 'lg:order-1 lg:pr-24'
                  }`}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#967330]">
                    0{idx + 1} · {officer.office}
                  </p>
                  <h3
                    className="font-sans font-medium tracking-[-0.02em] text-[#003366] mt-2"
                    style={{ fontSize: 'clamp(2.2rem, 3.6vw, 3.25rem)', lineHeight: 1.05 }}
                  >
                    {officer.name}
                  </h3>
                  <p className="font-mono text-[12px] text-[#5f7285] mt-2">
                    {officer.department} · {officer.hall}
                  </p>
                  <p className="text-[15.5px] text-[#334e68] leading-relaxed mt-6 max-w-md">
                    {officer.mandate}
                  </p>
                  <div className="mt-7 inline-flex items-center gap-2 text-[13px] font-medium text-[#003366] group-hover:text-[#967330] transition-colors">
                    <span>Read full mandate &amp; office hours</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Hidokmeh-Style Ruled Ledger Metrics */}
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-16 md:py-24 divide-y divide-[#e6e2d8]">
          {COUNCIL_METRICS.map((metric) => (
            <div
              key={metric.count}
              className="py-10 md:py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
            >
              <div className="md:col-span-4 flex items-center gap-5">
                <div className="w-16 h-16 md:w-20 md:h-20 shrink-0 hidokmeh-emblem">
                  <MetallicCrestStar className="w-full h-full drop-shadow-[0_8px_14px_rgba(150,115,48,0.22)]" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5f7285] block">
                    {metric.label}
                  </span>
                  <span
                    className="font-display font-bold text-[#003366] leading-none tracking-[-0.02em] block mt-1"
                    style={{ fontSize: 'clamp(3rem, 4.5vw, 4.1rem)' }}
                  >
                    {metric.count}
                  </span>
                </div>
              </div>

              <div className="md:col-span-8 divide-y divide-[#e6e2d8] border-y border-[#e6e2d8]">
                {metric.rows.map(([title, meta]) => (
                  <div
                    key={title}
                    className="py-2.5 flex items-center justify-between gap-4 font-mono text-[12px]"
                  >
                    <span className="text-[#003366]">{title}</span>
                    <span className="text-[#5f7285] tabular-nums shrink-0">{meta}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Subtle closing link back to real-time governance tools */}
        <div className="bg-[#F9F8F4] border-t border-[#e6e2d8] py-8 px-6 text-center">
          <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#5f7285]">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Click any officer plate above to inspect priorities &amp; SUB office hours</span>
          </p>
        </div>
      </section>
    </div>
  );
}
