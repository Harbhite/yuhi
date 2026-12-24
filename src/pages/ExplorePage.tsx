import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Landmark,
  MapPin,
  Scale,
  ScrollText,
  Search,
  Sun,
  Users,
  X,
} from 'lucide-react';
import {
  ASSETS,
  CAMPUS_PLACES,
  EXECUTIVE_COUNCIL,
  FACULTIES_DIRECTORY,
  HERO_STATS,
  JOURNAL_ARTICLES,
  LEGISLATIVE_BILLS,
  UNION_EVENTS,
} from '../data/uisuData';
import { CampusPlace, PageId } from '../types/uisu';
import {
  BotanicalLineIcon,
  CampusCyclistSVG,
  CompassRoseSVG,
} from '../components/IllustratedVectors';
import {
  ArchivalFrameImage,
  EDITORIAL_EASE,
  EditorialReveal,
} from '../components/MotionPrimitives';
import { ShaderPhoto } from '../components/ShaderPhoto';
import {
  AsciiTopography,
  ChapterMarker,
  RegistrationGridOverlay,
} from '../components/WorkbenchPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface ExplorePageProps {
  onNavigate: (page: PageId, opts?: { placeId?: string; articleId?: string }) => void;
  bookmarkedArticles: string[];
  onToggleArticleBookmark: (id: string) => void;
}

type SearchMode = 'places' | 'council' | 'bills' | 'faculties';

const ROUTE_STOPS = [
  { id: 'main-gate', label: 'Main Gate', dist: '0.0 km', time: '00:00', x: 12, y: 74 },
  { id: 'tower-court', label: 'Tower Court', dist: '0.8 km', time: '00:09', x: 32, y: 48 },
  { id: 'trenchard-hall', label: 'Trenchard Hall', dist: '0.9 km', time: '00:10', x: 50, y: 60 },
  { id: 'kunle-adepeju', label: 'Kunle Adepeju SUB', dist: '1.4 km', time: '00:12', x: 69, y: 38 },
  { id: 'kdl-library', label: 'Kenneth Dike Library', dist: '1.8 km', time: '00:16', x: 88, y: 54 },
];

const CAMPUS_BOTANICAL_NOTES = [
  { species: 'Jacaranda / Flamboyant', bloom: 'Mar – May', status: 'Mature Canopy' },
  { species: 'Golden Allamanda', bloom: 'Year-Round', status: 'Gate Avenue Hedges' },
  { species: 'Bird of Paradise', bloom: 'Apr – Sep', status: 'KDL Conservatory' },
];

export function ExplorePage({
  onNavigate,
  bookmarkedArticles,
  onToggleArticleBookmark,
}: ExplorePageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgParallaxRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const mistRef = useRef<HTMLDivElement>(null);
  const cyclistWrapRef = useRef<HTMLDivElement>(null);

  const [searchMode, setSearchMode] = useState<SearchMode>('places');
  const [query, setQuery] = useState('');
  const [activeHotspot, setActiveHotspot] = useState<CampusPlace | null>(null);
  const [routeIndex, setRouteIndex] = useState(3);
  const [noteIndex, setNoteIndex] = useState(0);
  const [compassAngle, setCompassAngle] = useState(14);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 75, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 75, damping: 20 });
  const bgX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const bgY = useTransform(smoothY, [-1, 1], [-7, 7]);

  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0 });
  useEffect(() => {
    const target = new Date('2027-01-29T16:00:00+01:00').getTime();
    const update = () => {
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
      });
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => {
      setNoteIndex((i) => (i + 1) % CAMPUS_BOTANICAL_NOTES.length);
    }, 6000);
    return () => window.clearInterval(t);
  }, []);

  // GSAP ScrollTrigger cinematic depth + silky horizon mist expansion on scroll
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      if (bgParallaxRef.current && heroRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 16,
          scale: 1.14,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (heroContentRef.current && heroRef.current) {
        gsap.to(heroContentRef.current, {
          yPercent: -26,
          opacity: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (mistRef.current && heroRef.current) {
        gsap.fromTo(
          mistRef.current,
          { yPercent: 18, scaleY: 0.92 },
          {
            yPercent: -8,
            scaleY: 1.18,
            ease: 'none',
            transformOrigin: 'bottom center',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      if (cyclistWrapRef.current) {
        gsap.to(cyclistWrapRef.current, {
          x: 72,
          duration: 8.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
    setCompassAngle(nx * 36 + 14);
  };

  // Instant campus quick-search results
  const instantResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (searchMode === 'places') {
      return CAMPUS_PLACES.filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          (p.nickname?.toLowerCase().includes(q) ?? false) ||
          p.category.toLowerCase().includes(q),
      )
        .slice(0, 3)
        .map((p) => ({
          id: p.id,
          title: p.name,
          meta: `${p.category} · ${p.walkFromGate}`,
          action: () => onNavigate('places', { placeId: p.id }),
        }));
    }
    if (searchMode === 'council') {
      return EXECUTIVE_COUNCIL.filter(
        (o) =>
          !q ||
          o.name.toLowerCase().includes(q) ||
          o.office.toLowerCase().includes(q) ||
          o.hall.toLowerCase().includes(q),
      )
        .slice(0, 3)
        .map((o) => ({
          id: o.id,
          title: `${o.office} — ${o.name}`,
          meta: `${o.department} · ${o.hall}`,
          action: () => onNavigate('governance'),
        }));
    }
    if (searchMode === 'bills') {
      return LEGISLATIVE_BILLS.filter(
        (b) =>
          !q ||
          b.title.toLowerCase().includes(q) ||
          b.code.toLowerCase().includes(q) ||
          b.reading.toLowerCase().includes(q),
      )
        .slice(0, 3)
        .map((b) => ({
          id: b.id,
          title: b.title,
          meta: `${b.code} · ${b.reading}`,
          action: () => onNavigate('governance'),
        }));
    }
    return FACULTIES_DIRECTORY.filter(
      (f) =>
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.pressOrg.toLowerCase().includes(q),
    )
      .slice(0, 3)
      .map((f) => ({
        id: f.name,
        title: f.name,
        meta: `${f.pressOrg} · Est. ${f.established}`,
        action: () => onNavigate('welfare'),
      }));
  }, [searchMode, query, onNavigate]);

  const handleInstrumentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (instantResults.length > 0) {
      instantResults[0].action();
    } else if (searchMode === 'places') {
      onNavigate('places');
    } else if (searchMode === 'faculties') {
      onNavigate('welfare');
    } else {
      onNavigate('governance');
    }
  };

  const hotspots = CAMPUS_PLACES.filter((p) => p.hotspot);
  const selectedRoute = ROUTE_STOPS[routeIndex];
  const currentNote = CAMPUS_BOTANICAL_NOTES[noteIndex];
  const leadArticle = JOURNAL_ARTICLES[0];
  const secondaryArticle = JOURNAL_ARTICLES[1];
  const featuredEvent = UNION_EVENTS.find((e) => e.id === 'evt-jaw-war-finals')!;
  const titleChars = 'UNIVERSITY OF IBADAN'.split('');

  const scrollToWorkbench = () => {
    document.getElementById('union-workbench')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F9F8F4] text-[#003366] overflow-x-clip">
      {/* ============================================================
          FULL-BLEED OPENING PANORAMA WITH CORRIDOR HORIZON MIST DISSOLVE
         ============================================================ */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        className="relative w-full h-[108svh] min-h-[720px] max-h-[1120px] overflow-hidden bg-[#3b7fa3] select-none"
      >
        {/* Full-bleed Parallax Gouache Campus World */}
        <motion.div
          ref={bgParallaxRef}
          style={{ x: bgX, y: bgY }}
          className="absolute inset-0 scale-[1.09] will-change-transform"
        >
          <img
            src={ASSETS.panorama}
            alt="Full-bleed illustrated panorama of University of Ibadan featuring Tower Court, Trenchard Hall, Main Gate, and Kenneth Dike Library"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle upper atmospheric sky scrim for razor-sharp typography */}
          <div className="absolute inset-x-0 top-0 h-[56%] bg-gradient-to-b from-[#1f4d68]/52 via-[#3b7fa3]/18 to-transparent pointer-events-none" />
        </motion.div>

        {/* Soft Drifting Migrating Birds */}
        <motion.svg
          viewBox="0 0 180 40"
          fill="none"
          aria-hidden="true"
          initial={{ x: '-10vw', opacity: 0 }}
          animate={{ x: '110vw', opacity: [0, 0.55, 0.55, 0] }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="hidden md:block absolute top-[20%] left-0 w-44 text-[#1b2a26]/45 pointer-events-none z-10"
        >
          <path d="M10 18C14 14 18 14 22 18C26 14 30 14 34 18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M52 12C55 9 58 9 61 12C64 9 67 9 70 12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M98 22C101 19 104 19 107 22C110 19 113 19 116 22" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </motion.svg>

        {/* Left Margin Poster Coordinates */}
        <motion.aside
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.5, ease: EDITORIAL_EASE }}
          className="hidden xl:flex flex-col gap-5 absolute left-9 top-[26%] z-20 text-[#F9F8F4] pointer-events-none"
        >
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F9F8F4]/72">
              Coordinates
            </p>
            <p className="font-mono text-xs tracking-[0.06em] mt-1 tabular-nums leading-relaxed">
              7° 26′ 30″ N
              <br />
              3° 54′ 00″ E
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F9F8F4]/72">
              Elevation
            </p>
            <p className="font-mono text-xs mt-1 tabular-nums">{HERO_STATS.elevation}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F9F8F4]/72">
              Weather
            </p>
            <div className="flex items-center gap-1.5 mt-1">
              <Sun className="w-4 h-4 text-[#efe8ce]" strokeWidth={1.5} />
              <span className="font-mono text-sm tabular-nums">{HERO_STATS.weather}</span>
            </div>
            <p className="font-mono text-[10px] uppercase text-[#F9F8F4]/75 mt-0.5">
              Harmattan · {HERO_STATS.wind}
            </p>
          </div>
        </motion.aside>

        {/* Right Margin Rotating Compass Rose */}
        <motion.aside
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.55, ease: EDITORIAL_EASE }}
          className="hidden xl:flex flex-col items-end text-right gap-4 absolute right-9 top-[20%] z-20 text-[#F9F8F4] pointer-events-none"
        >
          <CompassRoseSVG
            className="w-22 h-22 text-[#F9F8F4]"
            rotation={compassAngle}
          />
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F9F8F4]/72">
              Session
            </p>
            <p className="font-mono text-xs mt-1 tabular-nums">{HERO_STATS.session}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#F9F8F4]/72">
              Biome
            </p>
            <p className="font-mono text-[11px] uppercase mt-1 leading-snug">
              Tropical Guinea
              <br />
              Savanna
            </p>
          </div>
        </motion.aside>

        {/* Centerpiece Hero Content (Parallax fade on scroll) */}
        <div
          ref={heroContentRef}
          className="relative z-20 pt-24 sm:pt-28 md:pt-26 px-4 text-center flex flex-col items-center max-w-6xl mx-auto"
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
            className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#F9F8F4]/92 mb-2"
          >
            Students’ Union · Est. {HERO_STATS.founded} · {HERO_STATS.motto}
          </motion.p>

          <h1
            aria-label="University of Ibadan Students' Union"
            className="font-display font-bold uppercase text-[#F9F8F4] leading-[0.9] py-1 tracking-[0.025em] drop-shadow-[0_6px_26px_rgba(27,42,38,0.26)] flex flex-wrap justify-center overflow-hidden"
            style={{ fontSize: 'clamp(3.4rem, 11.2vw, 10.2rem)' }}
          >
            {titleChars.map((ch, idx) => (
              <motion.span
                key={`${ch}-${idx}`}
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.68,
                  delay: 0.08 + idx * 0.02,
                  ease: EDITORIAL_EASE,
                }}
                className={ch === ' ' ? 'w-[0.22em]' : 'inline-block'}
              >
                {ch}
              </motion.span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.55, ease: EDITORIAL_EASE }}
            className="mt-2 sm:mt-3 flex flex-wrap items-center justify-center gap-x-8 sm:gap-x-12 gap-y-1"
          >
            <span className="font-serif italic text-xl sm:text-3xl text-[#F9F8F4] drop-shadow-[0_2px_10px_rgba(27,42,38,0.3)]">
              the students’ union
            </span>
            <span className="font-serif italic font-semibold text-xl sm:text-3xl text-[#C5A059] drop-shadow-[0_2px_10px_rgba(244,240,224,0.55)]">
              the First &amp; Best
            </span>
          </motion.div>

          {/* Compact Paired Actions (Corridor + Firecrawl tactile styling) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.7, ease: EDITORIAL_EASE }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <button
              onClick={() => onNavigate('governance')}
              className="h-9 px-4 rounded-[10px] bg-[#C5A059] hover:bg-[#d4b26f] active:scale-[0.99] text-[#003366] text-[14px] leading-[20px] font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer relative overflow-hidden border border-[#e3c98f]/60 transition-all duration-200 shadow-[inset_0_-4px_10px_rgba(122,90,32,0.25),0_4px_14px_rgba(0,34,68,0.24)]"
            >
              <span>Explore Council</span>
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
            </button>
            <button
              onClick={scrollToWorkbench}
              className="h-9 px-4 rounded-[10px] bg-white/88 hover:bg-white text-[#003366] text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap shadow-sm"
            >
              Search Campus
            </button>
          </motion.div>
        </div>

        {/* Animated Illustrated Student Cyclist Gliding Above the Mist */}
        <div
          ref={cyclistWrapRef}
          onClick={() => setRouteIndex((i) => (i + 1) % ROUTE_STOPS.length)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              setRouteIndex((i) => (i + 1) % ROUTE_STOPS.length);
            }
          }}
          aria-label="Animated student cyclist; click to cycle distance readout"
          className="hidden sm:block absolute bottom-[22%] left-[42%] z-20 w-36 md:w-44 cursor-pointer will-change-transform"
        >
          <CampusCyclistSVG className="w-full h-auto drop-shadow-[0_6px_14px_rgba(27,42,38,0.28)] hover:scale-105 transition-transform" />
        </div>

        {/* Interactive Landmark Hotspots Directly on the Full-Bleed Panorama */}
        <div className="hidden md:block absolute inset-0 z-20 pointer-events-none">
          {hotspots.map((place) => (
            <button
              key={place.id}
              onClick={() => setActiveHotspot(place)}
              style={{
                left: `${place.hotspot!.xPercent}%`,
                top: `${Math.min(64, place.hotspot!.yPercent - 3)}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer"
            >
              <span className="flex items-center gap-1.5 px-2.5 py-1 bg-[#003366]/82 hover:bg-[#003366] text-[#F9F8F4] border border-white/35 rounded-[6px] transition-colors shadow-md">
                <Compass className="w-3 h-3 shrink-0" strokeWidth={1.8} />
                <span className="font-mono text-[10px] uppercase tracking-[0.06em] whitespace-nowrap">
                  {place.hotspot!.label}
                </span>
              </span>
            </button>
          ))}
        </div>

        {/* Floating Hotspot Preview Card */}
        <AnimatePresence>
          {activeHotspot && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="floating-instrument absolute bottom-32 left-1/2 -translate-x-1/2 z-30 w-[90%] max-w-sm p-4 text-[#003366]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#C5A059]">
                    {activeHotspot.category} · Est. {activeHotspot.founded}
                  </p>
                  <h3 className="text-[18px] font-medium mt-0.5">{activeHotspot.name}</h3>
                </div>
                <button
                  onClick={() => setActiveHotspot(null)}
                  aria-label="Close landmark preview"
                  className="p-1 text-[#5F7285] hover:text-[#003366] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {activeHotspot.photoUrl && (
                <ShaderPhoto
                  src={activeHotspot.photoUrl}
                  alt={activeHotspot.name}
                  variant="warm-grain"
                  className="aspect-[16/9] w-full rounded-[8px] border border-[#E6E2D8] mt-3"
                  fallbackTitle={activeHotspot.name}
                />
              )}
              <p className="text-[13px] text-[#334E68] leading-relaxed mt-2.5">
                {activeHotspot.summary}
              </p>
              <div className="mt-3 pt-2.5 border-t border-[#E6E2D8] flex items-center justify-between text-[12px]">
                <span className="font-mono text-[#5F7285] tabular-nums">
                  {activeHotspot.walkFromGate}
                </span>
                <button
                  onClick={() => onNavigate('places', { placeId: activeHotspot.id })}
                  className="text-[#C5A059] font-medium inline-flex items-center gap-1 hover:opacity-80 cursor-pointer"
                >
                  <span>Open dossier</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* THE SIGNATURE CORRIDOR SOFT HORIZON MIST DISSOLVE INTO #F9F8F4 */}
        <div
          ref={mistRef}
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-2 h-[34%] z-20 pointer-events-none will-change-transform"
          style={{
            background:
              'linear-gradient(to bottom, rgba(249,248,244,0) 0%, rgba(249,248,244,0.22) 28%, rgba(249,248,244,0.72) 60%, rgba(249,248,244,0.96) 86%, #F9F8F4 100%)',
          }}
        />

        {/* Quiet Campus Notes + Scroll Prompt Sitting Inside the Mist */}
        <div className="absolute inset-x-0 bottom-6 z-30 px-5 md:px-10 flex items-end justify-between gap-4 text-[#003366]">
          <button
            onClick={() => onNavigate('about')}
            className="hidden sm:flex items-center gap-2.5 text-left cursor-pointer"
          >
            <BotanicalLineIcon className="w-8 h-8 text-[#003366]/70 shrink-0" />
            <div className="font-mono text-[10px] uppercase tracking-[0.08em] leading-snug text-[#334E68]">
              <p className="text-[#003366]">{currentNote.species}</p>
              <p>{currentNote.bloom} · {currentNote.status}</p>
            </div>
          </button>

          <button
            onClick={scrollToWorkbench}
            className="mx-auto sm:mx-0 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#334E68] hover:text-[#C5A059] transition-colors cursor-pointer"
          >
            <span>Scroll to union workbench</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
          </button>

          <button
            onClick={() => setRouteIndex((i) => (i + 1) % ROUTE_STOPS.length)}
            className="hidden sm:block text-right cursor-pointer font-mono text-[10px] uppercase tracking-[0.08em]"
          >
            <p className="text-[#5F7285]">{selectedRoute.label}</p>
            <p className="text-[13px] font-medium text-[#003366] tabular-nums">
              {selectedRoute.dist} · {selectedRoute.time} min
            </p>
          </button>
        </div>
      </section>

      {/* ============================================================
          CORRIDOR-STYLE EMERGING SPLIT + FIRECRAWL FLOATING INSTRUMENT
         ============================================================ */}
      <section
        id="union-workbench"
        className="relative bg-[#F9F8F4] border-t border-[#E6E2D8] overflow-hidden"
      >
        <RegistrationGridOverlay />

        <div className="rail-frame border-x border-b border-[#E6E2D8] relative z-10 grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Calm Editorial Promise (exact Corridor emerging cadence) */}
          <EditorialReveal className="lg:col-span-6 p-8 md:p-14 border-b lg:border-b-0 lg:border-r border-[#E6E2D8] flex flex-col justify-between">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-[0.04em] text-[#5F7285] mb-5">
                <span className="text-[#95A2B0]">[ </span>
                <span className="text-[#C5A059]">2026/2027</span>
                <span className="text-[#95A2B0]"> ]</span> Kunle Adepeju Secretariat
              </p>
              <h2
                className="font-sans font-medium tracking-[-0.015em] text-[#003366]"
                style={{ fontSize: 'clamp(2.3rem, 3.8vw, 3.35rem)', lineHeight: 1.04 }}
              >
                Your campus is our
                <br />
                <span className="text-[#C5A059]">responsibility.</span>
              </h2>
              <p className="text-[16px] leading-[1.6] text-[#334E68] mt-5 max-w-md">
                From hostel water and walkway lighting to SRC legislative transparency and UCJ press
                archives — one responsive union desk built around everyday student life at Ibadan.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#E6E2D8] flex items-center justify-between gap-4">
              <div>
                <p className="text-[14px] font-medium text-[#003366]">Abiola Olaniyi Isaac</p>
                <p className="font-mono text-[11px] text-[#5F7285]">President, UI’SU · Oct 2026 Mandate</p>
              </div>
              <button
                onClick={() => onNavigate('governance')}
                className="text-[14px] font-medium text-[#C5A059] inline-flex items-center gap-1 hover:opacity-80 cursor-pointer whitespace-nowrap"
              >
                <span>Meet cabinet</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </EditorialReveal>

          {/* Right: Firecrawl Floating White Quick-Search Instrument */}
          <EditorialReveal delay={0.08} className="lg:col-span-6 p-8 md:p-12 flex items-center justify-center">
            <div className="floating-instrument w-full max-w-[520px] p-4 text-left">
              <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#95A2B0] px-2 pb-2.5">
                Quick Campus Index
              </p>
              <form onSubmit={handleInstrumentSubmit} className="flex items-center gap-2 border border-[#E6E2D8] rounded-[10px] pl-3 pr-1 py-1 bg-[#F9F8F4]/60">
                <Search className="w-4 h-4 text-[#95A2B0] shrink-0" strokeWidth={1.6} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    searchMode === 'places'
                      ? 'Find a hall or landmark (Zik, Tower Court)...'
                      : searchMode === 'council'
                      ? 'Find an executive (President, PRO)...'
                      : searchMode === 'bills'
                      ? 'Search SRC bills (lighting, shuttle)...'
                      : 'Search any of UI’s 20 faculties...'
                  }
                  className="flex-1 bg-transparent text-[14px] text-[#003366] placeholder:text-[#95A2B0] focus:outline-none py-1.5 min-w-0"
                />
                <button
                  type="submit"
                  aria-label="Open matching item"
                  className="btn-heat !h-8 !px-2.5 !rounded-[8px] shrink-0 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.8} />
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-1 pt-3 mt-3 border-t border-[#E6E2D8]">
                {(
                  [
                    { id: 'places', label: 'Places' },
                    { id: 'council', label: 'Council' },
                    { id: 'bills', label: 'SRC Bills' },
                    { id: 'faculties', label: 'Faculties' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSearchMode(tab.id)}
                    className={`h-7 px-2.5 rounded-[6px] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      searchMode === tab.id
                        ? 'bg-[#E8E3D5] text-[#003366]'
                        : 'text-[#5F7285] hover:text-[#003366]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="mt-2 pt-2 border-t border-[#E6E2D8] divide-y divide-[#E6E2D8]">
                {instantResults.length > 0 ? (
                  instantResults.map((res) => (
                    <button
                      key={res.id}
                      type="button"
                      onClick={res.action}
                      className="w-full py-2.5 px-2 hover:bg-[#F9F8F4] rounded-[6px] flex items-center justify-between gap-3 text-left group transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-medium text-[#003366] group-hover:text-[#C5A059] truncate transition-colors">
                          {res.title}
                        </p>
                        <p className="font-mono text-[11px] text-[#5F7285] truncate">
                          {res.meta}
                        </p>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-[#95A2B0] group-hover:text-[#C5A059] shrink-0" />
                    </button>
                  ))
                ) : (
                  <p className="py-3 px-2 text-[13px] text-[#5F7285]">
                    No matches for “{query}”.
                  </p>
                )}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 01: CONSTITUTIONAL STRUCTURE (ASCII + Ruled Cells)
         ============================================================ */}
      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        <ChapterMarker index="01" total="05" label="Constitutional Structure" />

        <div className="relative py-20 md:py-26 px-6 text-center overflow-hidden border-b border-[#E6E2D8]">
          <AsciiTopography
            variant="gray"
            className="absolute inset-x-0 bottom-0 flex justify-center opacity-90"
          />
          <EditorialReveal className="relative z-10 max-w-2xl mx-auto">
            <p className="inline-flex items-center gap-2 text-[13px] font-medium text-[#334E68] mb-4">
              <Landmark className="w-4 h-4 text-[#C5A059]" strokeWidth={1.5} />
              <span>Democratic Self-Governance</span>
            </p>
            <h2
              className="font-sans font-medium tracking-[-0.01em] text-[#003366]"
              style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)', lineHeight: 1.08 }}
            >
              Three distinct arms.
              <br />
              <span className="text-[#C5A059]">One accountable union.</span>
            </h2>
          </EditorialReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E6E2D8]">
          {[
            {
              icon: Users,
              kicker: 'Executive Arm',
              benefit: 'Central Executive Council.',
              copy: 'Eight elected officers overseeing welfare, transport, sports, and campus representation.',
              link: 'Meet the 2026/2027 cabinet',
              target: 'governance' as const,
            },
            {
              icon: ScrollText,
              kicker: 'Legislative Arm',
              benefit: 'Students’ Representative Council.',
              copy: 'Hall and faculty delegates debating union bills and auditing semester statements.',
              link: 'Track active SRC bills',
              target: 'governance' as const,
            },
            {
              icon: Scale,
              kicker: 'Judicial Arm',
              benefit: 'Students’ Judicial Council.',
              copy: 'An independent constitutional bench protecting student rights and resolving disputes.',
              link: 'Read abridged constitution',
              target: 'constitution' as const,
            },
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <EditorialReveal
                key={item.kicker}
                delay={i * 0.08}
                className="p-8 md:p-10 flex flex-col justify-between bg-[#F9F8F4]"
              >
                <div>
                  <p className="inline-flex items-center gap-2 text-[13px] font-medium text-[#5F7285] mb-4">
                    <Icon className="w-4 h-4 text-[#003366]" strokeWidth={1.4} />
                    <span>{item.kicker}</span>
                  </p>
                  <p className="text-[20px] leading-[1.4] tracking-[-0.005em] text-[#003366]">
                    {item.benefit} <span className="text-[#5F7285]">{item.copy}</span>
                  </p>
                </div>
                <button
                  onClick={() => onNavigate(item.target)}
                  className="mt-8 inline-flex items-center gap-1 text-[15px] font-medium text-[#C5A059] hover:opacity-80 cursor-pointer"
                >
                  <span>{item.link}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </EditorialReveal>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          CHAPTER 02: INTERACTIVE CAMPUS WALK ATLAS
         ============================================================ */}
      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        <ChapterMarker index="02" total="05" label="Interactive Campus Atlas" />

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <EditorialReveal className="lg:col-span-5 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-[#E6E2D8] flex flex-col justify-between">
            <div>
              <h2 className="text-[36px] md:text-[40px] leading-[1.1] tracking-[-0.01em] font-medium text-[#003366]">
                Walk the historic <span className="text-[#C5A059]">campus spine</span>
              </h2>
              <p className="text-[15px] text-[#334E68] leading-relaxed mt-3">
                Select any waypoint along Oduduwa Road to measure walk distance and time from the
                Main Gate.
              </p>

              <div className="mt-7 divide-y divide-[#E6E2D8] border-y border-[#E6E2D8]">
                {ROUTE_STOPS.map((stop, i) => {
                  const active = routeIndex === i;
                  return (
                    <button
                      key={stop.id}
                      onClick={() => setRouteIndex(i)}
                      className={`w-full py-3 px-2.5 flex items-center justify-between text-left transition-colors cursor-pointer ${
                        active ? 'bg-[#F4EFE2] text-[#003366]' : 'hover:bg-black/[0.02] text-[#334E68]'
                      }`}
                    >
                      <span className="flex items-center gap-3 text-[14px] font-medium">
                        <span className={`font-mono text-[11px] tabular-nums ${active ? 'text-[#C5A059]' : 'text-[#95A2B0]'}`}>
                          0{i + 1}
                        </span>
                        <span>{stop.label}</span>
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-[#5F7285]">
                        {stop.dist} · {stop.time}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => onNavigate('places', { placeId: selectedRoute.id })}
              className="mt-7 inline-flex items-center gap-1 text-[15px] font-medium text-[#C5A059] hover:opacity-80 cursor-pointer"
            >
              <span>Browse all 17 places &amp; halls</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </EditorialReveal>

          <EditorialReveal delay={0.08} className="lg:col-span-7 p-8 md:p-10 bg-white">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase text-[#95A2B0] mb-4">
              <span>Schematic Trail · Main Gate → KDL</span>
              <span className="tabular-nums">185–230 M Elev.</span>
            </div>

            <div className="relative aspect-[16/9] w-full bg-[#F9F8F4] border border-[#E6E2D8] overflow-hidden">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                <ellipse cx="32" cy="48" rx="22" ry="18" fill="none" stroke="#003366" strokeOpacity="0.06" strokeWidth="0.4" />
                <ellipse cx="69" cy="38" rx="24" ry="19" fill="none" stroke="#003366" strokeOpacity="0.06" strokeWidth="0.4" />
                <path d="M12 74 Q22 58 32 48 T50 60 T69 38 T88 54" fill="none" stroke="#E6E2D8" strokeWidth="1.2" strokeDasharray="2 2" />
                <motion.path
                  d="M12 74 Q22 58 32 48 T50 60 T69 38 T88 54"
                  fill="none"
                  stroke="#C5A059"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: routeIndex / (ROUTE_STOPS.length - 1) }}
                  transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                />
              </svg>

              {ROUTE_STOPS.map((stop, i) => {
                const isActive = i === routeIndex;
                const isPassed = i <= routeIndex;
                return (
                  <button
                    key={stop.id}
                    onClick={() => setRouteIndex(i)}
                    style={{ left: `${stop.x}%`, top: `${stop.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer"
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
                        isActive
                          ? 'bg-[#C5A059] border-[#F9F8F4] scale-125 shadow-[0_0_0_5px_rgba(197,160,89,0.28)]'
                          : isPassed
                          ? 'bg-[#003366] border-white'
                          : 'bg-white border-[#95A2B0]'
                      }`}
                    />
                    <span
                      className={`mt-1.5 px-1.5 py-0.5 font-mono text-[10px] whitespace-nowrap rounded-[4px] border ${
                        isActive
                          ? 'bg-[#003366] border-[#003366] text-white'
                          : 'bg-white border-[#E6E2D8] text-[#334E68]'
                      }`}
                    >
                      {stop.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-[12px] text-[#5F7285]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                {selectedRoute.label}
              </span>
              <span className="tabular-nums">
                {selectedRoute.dist} · {selectedRoute.time} min walk from Gate
              </span>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* ============================================================
          CHAPTER 03: HEAT ARCHITECTURE STATEMENT + PROOF STRIP
         ============================================================ */}
      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        <ChapterMarker index="03" total="05" label="Union Scale & Heritage" />

        <div className="relative bg-[#003366] text-[#F9F8F4] overflow-hidden px-6 py-24 md:py-28 text-center">
          <AsciiTopography
            variant="white-arch"
            className="absolute inset-0 flex items-center justify-center opacity-85"
          />
          <EditorialReveal className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
            <img
              src="/assets/uisu-logo.png"
              alt="University of Ibadan Students' Union emblem"
              className="h-20 w-auto object-contain mb-5 opacity-95"
            />
            <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-white/80 mb-4">
              [ Recte Sapere Fons ]
            </p>
            <h2
              className="font-sans font-medium tracking-[-0.01em] text-white"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
            >
              Built for every hall,
              <br />
              faculty, and voice.
            </h2>
            <p className="text-[16px] text-white/85 mt-4 leading-relaxed">
              Seven decades of independent campus journalism, spirited debate inside Trenchard
              Hall, and principled welfare advocacy across 1,030 hectares.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => onNavigate('about')}
                className="h-9 px-4 rounded-[10px] bg-white text-[#003366] hover:bg-white/90 text-[14px] font-medium transition-colors cursor-pointer"
              >
                Explore 1948–2026 Timeline
              </button>
              <button
                onClick={() => onNavigate('places')}
                className="h-9 px-4 rounded-[10px] border border-white/40 text-white hover:bg-white/10 text-[14px] font-medium transition-colors cursor-pointer"
              >
                Visit the Halls
              </button>
            </div>
          </EditorialReveal>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E2D8]">
          {[
            { num: '1948', label: 'Year Founded', note: 'Nigeria’s premier university' },
            { num: '20', label: 'Academic Faculties', note: 'From Arts to Computing & UCH' },
            { num: '17', label: 'Places & Halls', note: 'Landmarks & residential nations' },
            { num: '8', label: 'Executive Portfolios', note: 'Elected Oct 2026 mandate' },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-7 py-8 ${idx % 2 === 0 ? 'border-r lg:border-r border-[#E6E2D8]' : ''}`}
            >
              <p className="text-[40px] leading-[1.05] font-medium tracking-[-0.01em] text-[#C5A059] tabular-nums">
                {stat.num}
              </p>
              <p className="text-[14px] font-medium text-[#003366] mt-2">{stat.label}</p>
              <p className="text-[13px] text-[#5F7285] mt-0.5">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          CHAPTER 04: UCJ BROADSHEET DISPATCHES
         ============================================================ */}
      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        <ChapterMarker index="04" total="05" label="Press & Chronicles · UCJ-UI" />

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E6E2D8]">
          {[leadArticle, secondaryArticle].map((art) => {
            const saved = bookmarkedArticles.includes(art.id);
            return (
              <EditorialReveal
                key={art.id}
                className="p-7 md:p-9 flex flex-col justify-between group"
              >
                <div
                  onClick={() => onNavigate('journal', { articleId: art.id })}
                  className="cursor-pointer"
                >
                  <div className="flex items-center justify-between font-mono text-[11px] uppercase text-[#5F7285] mb-4">
                    <span>{art.beat} · {art.readTime}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleArticleBookmark(art.id);
                      }}
                      aria-label="Bookmark dispatch"
                      className="p-1 hover:text-[#C5A059] cursor-pointer"
                    >
                      <Bookmark
                        className="w-3.5 h-3.5"
                        fill={saved ? '#C5A059' : 'none'}
                        stroke={saved ? '#C5A059' : 'currentColor'}
                      />
                    </button>
                  </div>

                  <ArchivalFrameImage
                    src={ASSETS[art.imageKey]}
                    alt={art.title}
                    className="aspect-[16/10] w-full border border-[#E6E2D8] rounded-[12px]"
                    imgClassName="group-hover:scale-[1.11]"
                  />

                  <h3 className="text-[22px] md:text-[24px] leading-[1.24] tracking-[-0.01em] font-medium text-[#003366] group-hover:text-[#C5A059] transition-colors mt-5">
                    {art.title}
                  </h3>
                  <p className="text-[14px] text-[#334E68] leading-relaxed mt-2.5 line-clamp-2">
                    {art.deck}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6E2D8] flex items-center justify-between text-[13px]">
                  <span className="font-mono text-[11px] text-[#5F7285]">{art.byline}</span>
                  <button
                    onClick={() => onNavigate('journal', { articleId: art.id })}
                    className="text-[#C5A059] font-medium inline-flex items-center gap-1 hover:opacity-80 cursor-pointer"
                  >
                    <span>Read dispatch</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </EditorialReveal>
            );
          })}
        </div>
      </section>

      {/* ============================================================
          CHAPTER 05: JAW WAR COUNTDOWN + GRAPHIC CLOSING INVITATION
         ============================================================ */}
      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        <ChapterMarker index="05" total="05" label="Traditions & Next Steps" />

        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#E6E2D8] items-center">
          <div className="md:col-span-7 p-7 md:p-9 border-b md:border-b-0 md:border-r border-[#E6E2D8]">
            <p className="font-mono text-[11px] uppercase text-[#C5A059] inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              Next Flagship Tradition · {featuredEvent.venue}
            </p>
            <h3 className="text-[28px] md:text-[32px] font-medium tracking-[-0.01em] text-[#003366] mt-2 leading-tight">
              {featuredEvent.title}
            </h3>
            <p className="text-[14px] text-[#334E68] mt-2">{featuredEvent.summary}</p>
          </div>
          <div className="md:col-span-5 p-7 md:p-9 flex flex-col justify-between gap-5">
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Days', value: countdown.days },
                { label: 'Hours', value: countdown.hours },
                { label: 'Minutes', value: countdown.mins },
              ].map((u) => (
                <div key={u.label}>
                  <p className="text-[36px] font-medium leading-none tracking-[-0.01em] text-[#C5A059] tabular-nums">
                    {String(u.value).padStart(2, '0')}
                  </p>
                  <p className="font-mono text-[11px] uppercase text-[#5F7285] mt-1">{u.label}</p>
                </div>
              ))}
            </div>
            <button onClick={() => onNavigate('events')} className="btn-neutral w-full cursor-pointer">
              <span>View Calendar &amp; RSVP</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="relative min-h-[380px] flex items-center justify-center px-6 py-20 overflow-hidden bg-[#F9F8F4]">
          <RegistrationGridOverlay showStars={false} />
          <AsciiTopography
            variant="orange-plume"
            className="hidden md:block absolute left-0 bottom-0 opacity-85"
          />
          <AsciiTopography
            variant="orange-plume"
            className="hidden md:block absolute right-0 bottom-0 scale-x-[-1] opacity-85"
          />

          <div className="relative z-10 text-center max-w-[500px] mx-auto bg-[#F9F8F4]/85 px-8 py-8 border border-[#E6E2D8]">
            <p className="font-mono text-[12px] uppercase text-[#95A2B0] mb-3">
              [ Welfare &amp; Support ]
            </p>
            <h2 className="text-[38px] md:text-[42px] leading-[1.08] tracking-[-0.01em] font-medium text-[#003366]">
              Ready to reach <span className="text-[#C5A059]">the union?</span>
            </h2>
            <p className="text-[15px] text-[#334E68] mt-3 leading-relaxed">
              Log hostel lighting, water, shuttle, or academic issues directly through the
              Secretariat report desk — with instant tracking codes.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button onClick={() => onNavigate('welfare')} className="btn-heat cursor-pointer">
                <span>Open Welfare Desk</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => onNavigate('governance')} className="btn-neutral cursor-pointer">
                <span>Contact Executives</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
