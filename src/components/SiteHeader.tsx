import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Shield, X } from 'lucide-react';
import { PageId } from '../types/uisu';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface SiteHeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'governance', label: 'Council' },
  { id: 'polls', label: 'Polls' },
  { id: 'constitution', label: 'Constitution' },
  { id: 'places', label: 'Places' },
  { id: 'journal', label: 'Journal' },
  { id: 'events', label: 'Events' },
  { id: 'about', label: 'About' },
];

const ALL_PAGES: { id: PageId; label: string; subtitle: string }[] = [
  { id: 'explore', label: 'Explore Campus', subtitle: 'Full-bleed panorama, quick search & atlas' },
  { id: 'governance', label: 'Council & Assembly', subtitle: 'EXCO roster & SRC legislative chamber' },
  { id: 'polls', label: 'Student Polls', subtitle: 'Active consultations, referenda archive & proposals' },
  { id: 'constitution', label: 'Constitution', subtitle: 'Searchable 6-chapter compendium with pins & citations' },
  { id: 'places', label: 'Places & Halls', subtitle: '17 landmarks & residential nations' },
  { id: 'journal', label: 'Journal & Press', subtitle: 'UCJ-UI broadsheet dispatches & essays' },
  { id: 'events', label: 'Events & Traditions', subtitle: 'Jaw War, Union Week & semester almanac' },
  { id: 'welfare', label: 'Welfare Desk', subtitle: 'Report tickets, shuttles, faculties & emergency lines' },
  { id: 'admin', label: 'Command Deck', subtitle: 'Officer workspace: memos, treasury, SRC clerk & triage' },
  { id: 'about', label: 'About & Heritage', subtitle: '1948–2026 timeline, botanicals & union seal' },
];

export function SiteHeader({ activePage, onNavigate }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activePage]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const overHero = activePage === 'explore' && !scrolled && !menuOpen;

  const handleLinkClick = (id: PageId) => {
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          overHero
            ? 'bg-gradient-to-b from-[#003366]/65 via-[#003366]/24 to-transparent border-b border-transparent text-[#F9F8F4]'
            : 'bg-[#F9F8F4] md:bg-[#F9F8F4]/95 md:backdrop-blur-md border-b border-[#e6e2d8] text-[#003366]'
        }`}
      >
        <div className="rail-frame px-4 md:px-6 h-[72px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark with Real UI'SU Logo */}
          <button
            onClick={() => handleLinkClick('explore')}
            className={`text-[15px] font-medium tracking-[-0.015em] whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2.5 transition-opacity hover:opacity-80 ${
              overHero ? 'text-[#F9F8F4]' : 'text-[#003366]'
            }`}
          >
            <img
              src="/assets/uisu-logo.png"
              alt="University of Ibadan Students' Union official logo"
              className={`h-7 w-auto object-contain shrink-0 transition-all duration-300 ${
                overHero ? 'brightness-100 drop-shadow-[0_1px_4px_rgba(0,0,0,0.3)]' : 'brightness-0'
              }`}
              style={overHero ? undefined : { filter: 'brightness(0) saturate(100%) invert(14%) sepia(63%) saturate(2100%) hue-rotate(192deg) brightness(93%) contrast(103%)' }}
            />
            <span>UI Students’ Union</span>
          </button>

          {/* Zone 2: Centered Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 shrink-0">
            {NAV_LINKS.map((link) => {
              const active = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`h-8 px-2.5 rounded-[8px] text-[13.5px] leading-[20px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    overHero
                      ? active
                        ? 'bg-white/20 text-white'
                        : 'text-[#F9F8F4]/90 hover:text-white hover:bg-white/10'
                      : active
                      ? 'bg-[#003366] text-[#F9F8F4]'
                      : 'text-[#334e68] hover:text-[#003366] hover:bg-[#C5A059]/14'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Command Deck Shortcut + Tactile Action + Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => handleLinkClick('admin')}
              aria-label="Open Union Command Deck"
              title="Union Command Deck"
              className={`hidden sm:inline-flex h-9 w-9 rounded-[8px] border items-center justify-center cursor-pointer transition-colors ${
                overHero
                  ? 'border-white/30 bg-[#003366]/35 text-[#F9F8F4] hover:bg-white/15'
                  : activePage === 'admin'
                  ? 'border-[#C5A059] bg-[#003366] text-[#C5A059]'
                  : 'border-[#e6e2d8] bg-white text-[#003366] hover:border-[#C5A059]'
              }`}
            >
              <Shield className="w-4 h-4" strokeWidth={1.7} />
            </button>

            <button
              onClick={() => handleLinkClick('welfare')}
              className="btn-heat cursor-pointer hidden sm:inline-flex"
            >
              <span>Welfare Desk</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" strokeWidth={1.8} />
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`lg:hidden h-9 w-9 rounded-[8px] border flex items-center justify-center cursor-pointer transition-colors ${
                overHero
                  ? 'border-white/35 bg-[#003366]/35 text-white hover:bg-white/15'
                  : 'border-[#e6e2d8] bg-white text-[#003366] hover:bg-[#f0ede4]'
              }`}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full Directory Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-black/25 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-[#F9F8F4] border-l border-[#e6e2d8] pt-24 pb-8 px-6 overflow-y-auto flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#967330] mb-4">
                  [ Directory · 2026/2027 ]
                </p>
                <div className="divide-y divide-[#e6e2d8] border-y border-[#e6e2d8]">
                  {ALL_PAGES.map((item, idx) => (
                    <button
                      key={item.id}
                      onClick={() => handleLinkClick(item.id)}
                      className="w-full py-3.5 flex items-baseline justify-between gap-4 text-left group cursor-pointer"
                    >
                      <div>
                        <span
                          className={`text-[16px] font-medium block transition-colors ${
                            activePage === item.id
                              ? 'text-[#C5A059]'
                              : 'text-[#003366] group-hover:text-[#967330]'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="text-[13px] text-[#5f7285] mt-0.5 block">
                          {item.subtitle}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-[#C5A059] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#e6e2d8] mt-6 space-y-1.5 text-[12px] font-mono text-[#5f7285]">
                <p className="text-[#003366]">Recte Sapere Fons</p>
                <p>7° 26′ 30″ N · 3° 54′ 00″ E</p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
