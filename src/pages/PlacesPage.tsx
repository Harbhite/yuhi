import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bookmark, ChevronRight, MapPin, Search, X } from 'lucide-react';
import { ASSETS, CAMPUS_PLACES } from '../data/uisuData';
import { CampusPlace, PlaceCategory } from '../types/uisu';
import { ArchivalFrameImage, EDITORIAL_EASE } from '../components/MotionPrimitives';
import { ShaderPhoto } from '../components/ShaderPhoto';
import {
  ChapterMarker,
  RegistrationGridOverlay,
} from '../components/WorkbenchPrimitives';

interface PlacesPageProps {
  bookmarkedPlaces: string[];
  onToggleBookmark: (id: string) => void;
  initialSelectedPlaceId?: string | null;
  onClearInitialPlace?: () => void;
}

const CATEGORIES: ('All' | PlaceCategory)[] = [
  'All',
  'Landmarks',
  'Male Halls',
  'Female Halls',
  'Postgraduate',
  'Clinical',
];

export function PlacesPage({
  bookmarkedPlaces,
  onToggleBookmark,
  initialSelectedPlaceId,
  onClearInitialPlace,
}: PlacesPageProps) {
  const [category, setCategory] = useState<'All' | PlaceCategory>('All');
  const [onlySaved, setOnlySaved] = useState(false);
  const [query, setQuery] = useState('');
  const [activePlace, setActivePlace] = useState<CampusPlace | null>(null);
  const [dossierMedia, setDossierMedia] = useState<'photo' | 'illustration'>('photo');

  useEffect(() => {
    setDossierMedia('photo');
  }, [activePlace?.id]);

  useEffect(() => {
    if (initialSelectedPlaceId) {
      const match = CAMPUS_PLACES.find((p) => p.id === initialSelectedPlaceId);
      if (match) setActivePlace(match);
      onClearInitialPlace?.();
    }
  }, [initialSelectedPlaceId, onClearInitialPlace]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CAMPUS_PLACES.filter((place) => {
      if (category !== 'All' && place.category !== category) return false;
      if (onlySaved && !bookmarkedPlaces.includes(place.id)) return false;
      if (!q) return true;
      return (
        place.name.toLowerCase().includes(q) ||
        (place.nickname?.toLowerCase().includes(q) ?? false) ||
        place.summary.toLowerCase().includes(q)
      );
    });
  }, [category, onlySaved, query, bookmarkedPlaces]);

  return (
    <div className="bg-[#F9F8F4] min-h-screen pb-20">
      <section className="relative border-b border-[#E6E2D8] overflow-hidden">
        <RegistrationGridOverlay showStars={false} />
        <div className="rail-frame border-x border-[#E6E2D8] relative z-10">
          <ChapterMarker index="01" total="01" label="Campus Atlas · 17 Landmarks & Halls" />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#E6E2D8]">
              <h1
                className="font-sans font-medium tracking-[-0.01em] text-[#003366]"
                style={{ fontSize: 'clamp(2.4rem, 4vw, 3.35rem)', lineHeight: 1.06 }}
              >
                Places &amp; <span className="text-[#C5A059]">the Nations</span>
              </h1>
              <p className="text-[16px] text-[#334E68] leading-relaxed mt-4 max-w-xl">
                Iconic tropical modernist landmarks and the storied residential halls of residence
                spanning Ibadan’s main campus and the College of Medicine.
              </p>
            </div>
            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-center">
              <ShaderPhoto
                src="/assets/places/main-gate.jpg"
                alt="University of Ibadan Main Gate circular modernist turret"
                variant="editorial"
                className="aspect-[16/10] w-full border border-[#E6E2D8] rounded-[12px]"
              />
              <p className="font-mono text-[10.5px] text-[#5F7285] mt-2">
                University Main Gate — archival campus photography blended with tonal grain
              </p>
            </div>
          </div>

          {/* Filter Toolbar */}
          <div className="p-5 md:px-8 border-t border-[#E6E2D8] flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#F9F8F4]">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`h-8 px-3 rounded-[9999px] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#003366] text-white'
                      : 'bg-[#F0EDE4] text-[#334E68] hover:text-[#003366]'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button
                onClick={() => setOnlySaved((v) => !v)}
                className={`h-8 px-3 rounded-[9999px] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                  onlySaved
                    ? 'bg-[#003366] text-[#F9F8F4]'
                    : 'bg-[#F0EDE4] text-[#334E68] hover:text-[#003366]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={onlySaved ? 'currentColor' : 'none'} />
                <span>Saved ({bookmarkedPlaces.length})</span>
              </button>
            </div>

            <div className="relative w-full lg:w-64">
              <Search className="w-4 h-4 text-[#95A2B0] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hall or landmark..."
                className="w-full h-9 pl-9 pr-3 bg-white border border-black/[0.08] rounded-[8px] text-[13px] focus:outline-none focus:border-[#C5A059]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contiguous Ruled Atlas Grid */}
      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((place) => {
              const saved = bookmarkedPlaces.includes(place.id);
              return (
                <motion.article
                  key={place.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                  onClick={() => setActivePlace(place)}
                  className="p-6 border-b border-r border-[#E6E2D8] bg-[#F9F8F4] hover:bg-white transition-colors group cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="relative">
                      {place.photoUrl ? (
                        <ShaderPhoto
                          src={place.photoUrl}
                          alt={place.name}
                          variant="editorial"
                          className="aspect-[4/3] border border-[#E6E2D8] rounded-[10px]"
                          fallbackTitle={place.name}
                        />
                      ) : (
                        <ArchivalFrameImage
                          src={ASSETS[place.imageKey]}
                          alt={place.name}
                          className="aspect-[4/3] border border-[#E6E2D8] rounded-[10px]"
                          imgClassName="group-hover:scale-[1.11]"
                        />
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleBookmark(place.id);
                        }}
                        aria-label={`Save ${place.name}`}
                        className={`absolute top-2.5 right-2.5 h-8 w-8 rounded-[8px] flex items-center justify-center border transition-colors cursor-pointer ${
                          saved
                            ? 'bg-[#003366] border-[#003366] text-[#F9F8F4]'
                            : 'bg-white/90 border-[#E6E2D8] text-[#003366] hover:bg-[#003366] hover:text-white'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 font-mono text-[11px] uppercase">
                      <span className="text-[#C5A059]">
                        {place.category} · {place.founded}
                      </span>
                      <span className="text-[#5F7285] tabular-nums">{place.walkFromGate}</span>
                    </div>

                    <h2 className="text-[20px] font-medium tracking-[-0.01em] text-[#003366] group-hover:text-[#C5A059] transition-colors mt-1.5">
                      {place.name}
                    </h2>
                    {place.nickname && (
                      <p className="text-[13px] text-[#5F7285] mt-0.5">{place.nickname}</p>
                    )}
                    <p className="text-[14px] text-[#334E68] leading-relaxed mt-2.5 line-clamp-3">
                      {place.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[#E6E2D8] flex items-center justify-between text-[13px] font-medium text-[#C5A059]">
                    <span>Inspect dossier</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-[15px] text-[#5F7285]">
              No landmarks or halls match your current filter.
            </p>
            <button
              onClick={() => {
                setCategory('All');
                setOnlySaved(false);
                setQuery('');
              }}
              className="btn-neutral mt-4 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </section>

      {/* Dossier Drawer */}
      <AnimatePresence>
        {activePlace && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePlace(null)}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-xs flex justify-end"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white h-full overflow-y-auto p-8 border-l border-[#E6E2D8]"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6E2D8]">
                <div>
                  <p className="font-mono text-[11px] uppercase text-[#C5A059]">
                    {activePlace.category} · Est. {activePlace.founded}
                  </p>
                  <h2 className="text-[28px] font-medium tracking-[-0.01em] text-[#003366] mt-1 leading-tight">
                    {activePlace.name}
                  </h2>
                  {activePlace.nickname && (
                    <p className="text-[14px] text-[#5F7285] mt-0.5">{activePlace.nickname}</p>
                  )}
                </div>
                <button
                  onClick={() => setActivePlace(null)}
                  aria-label="Close place dossier"
                  className="h-8 w-8 rounded-[8px] border border-[#E6E2D8] hover:bg-[#F0EDE4] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6">
                {activePlace.photoUrl ? (
                  <>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono text-[10.5px] uppercase text-[#5F7285]">
                        {dossierMedia === 'photo'
                          ? activePlace.photoCredit || 'Real campus photography'
                          : 'Illustrated archival plate'}
                      </span>
                      <div className="inline-flex rounded-[8px] border border-[#E6E2D8] p-0.5 bg-[#F9F8F4]">
                        <button
                          onClick={() => setDossierMedia('photo')}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded-[6px] cursor-pointer transition-colors ${
                            dossierMedia === 'photo'
                              ? 'bg-[#003366] text-white'
                              : 'text-[#334E68] hover:text-[#003366]'
                          }`}
                        >
                          Photo
                        </button>
                        <button
                          onClick={() => setDossierMedia('illustration')}
                          className={`px-2.5 py-1 text-[11px] font-medium rounded-[6px] cursor-pointer transition-colors ${
                            dossierMedia === 'illustration'
                              ? 'bg-[#003366] text-white'
                              : 'text-[#334E68] hover:text-[#003366]'
                          }`}
                        >
                          Illustration
                        </button>
                      </div>
                    </div>
                    {dossierMedia === 'photo' ? (
                      <ShaderPhoto
                        src={activePlace.photoUrl}
                        alt={activePlace.name}
                        variant="warm-grain"
                        className="aspect-[16/10] w-full border border-[#E6E2D8] rounded-[12px]"
                        fallbackTitle={activePlace.name}
                      />
                    ) : (
                      <ArchivalFrameImage
                        src={ASSETS[activePlace.imageKey]}
                        alt={activePlace.name}
                        className="aspect-[16/10] w-full border border-[#E6E2D8] rounded-[12px]"
                      />
                    )}
                  </>
                ) : (
                  <ArchivalFrameImage
                    src={ASSETS[activePlace.imageKey]}
                    alt={activePlace.name}
                    className="aspect-[16/10] w-full border border-[#E6E2D8] rounded-[12px]"
                  />
                )}
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-4 py-4 border-y border-[#E6E2D8] font-mono text-[12px]">
                <div>
                  <dt className="text-[#95A2B0] uppercase text-[10px]">Coordinates</dt>
                  <dd className="text-[#003366] mt-1 tabular-nums">{activePlace.coordinates}</dd>
                </div>
                <div>
                  <dt className="text-[#95A2B0] uppercase text-[10px]">From Main Gate</dt>
                  <dd className="text-[#003366] mt-1 tabular-nums">
                    {activePlace.distanceKm} km · {activePlace.walkFromGate}
                  </dd>
                </div>
                {activePlace.motto && (
                  <div className="col-span-2 pt-2 border-t border-[#E6E2D8]">
                    <dt className="text-[#95A2B0] uppercase text-[10px]">Motto</dt>
                    <dd className="font-serif italic text-[16px] text-[#003366] mt-0.5">
                      “{activePlace.motto}”
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 space-y-4 text-[15px] text-[#003366] leading-relaxed">
                <p>{activePlace.summary}</p>
                <p className="text-[#334E68]">{activePlace.history}</p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E6E2D8]">
                <p className="font-mono text-[11px] uppercase text-[#95A2B0] mb-3">
                  Notable Features
                </p>
                <ul className="space-y-2">
                  {activePlace.highlights.map((h, i) => (
                    <li key={h} className="flex items-baseline gap-3 text-[14px] text-[#003366]">
                      <span className="font-mono text-[11px] text-[#C5A059] tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activePlace.rivalryNote && (
                <div className="mt-5 p-4 bg-[#F4EFE2] border border-[#C5A059]/35 rounded-[10px] text-[13.5px] text-[#003366] flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <span>
                    <strong className="font-medium">Tradition:</strong> {activePlace.rivalryNote}
                  </span>
                </div>
              )}

              <button
                onClick={() => onToggleBookmark(activePlace.id)}
                className={`${
                  bookmarkedPlaces.includes(activePlace.id) ? 'btn-neutral' : 'btn-heat'
                } w-full mt-7 cursor-pointer`}
              >
                <Bookmark
                  className="w-4 h-4"
                  fill={bookmarkedPlaces.includes(activePlace.id) ? 'currentColor' : 'none'}
                />
                <span>
                  {bookmarkedPlaces.includes(activePlace.id)
                    ? 'Saved to your atlas'
                    : 'Save landmark'}
                </span>
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
