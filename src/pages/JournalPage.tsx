import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Bookmark, ChevronRight } from 'lucide-react';
import { ASSETS, JOURNAL_ARTICLES } from '../data/uisuData';
import { JournalArticle } from '../types/uisu';
import {
  ArchivalFrameImage,
  EDITORIAL_EASE,
  PaperProgressRule,
} from '../components/MotionPrimitives';
import {
  ChapterMarker,
  RegistrationGridOverlay,
} from '../components/WorkbenchPrimitives';

interface JournalPageProps {
  bookmarkedArticles: string[];
  onToggleBookmark: (id: string) => void;
  initialArticleId?: string | null;
  onClearInitialArticle?: () => void;
}

const BEATS: ('All' | JournalArticle['beat'])[] = [
  'All',
  'Campus News',
  'Union Politics',
  'Culture & Arts',
  'Opinion',
  'Sports',
];

export function JournalPage({
  bookmarkedArticles,
  onToggleBookmark,
  initialArticleId,
  onClearInitialArticle,
}: JournalPageProps) {
  const [beat, setBeat] = useState<'All' | JournalArticle['beat']>('All');
  const [reading, setReading] = useState<JournalArticle | null>(null);

  useEffect(() => {
    if (initialArticleId) {
      const match = JOURNAL_ARTICLES.find((a) => a.id === initialArticleId);
      if (match) setReading(match);
      onClearInitialArticle?.();
    }
  }, [initialArticleId, onClearInitialArticle]);

  const filtered = useMemo(
    () => (beat === 'All' ? JOURNAL_ARTICLES : JOURNAL_ARTICLES.filter((a) => a.beat === beat)),
    [beat],
  );

  if (reading) {
    const saved = bookmarkedArticles.includes(reading.id);
    const related = JOURNAL_ARTICLES.filter((a) => a.id !== reading.id).slice(0, 3);

    return (
      <article className="bg-[#F9F8F4] min-h-screen pb-20">
        <PaperProgressRule visible />
        <div className="rail-frame border-x border-b border-[#E6E2D8]">
          <div className="px-6 md:px-10 py-5 border-b border-[#E6E2D8] flex items-center justify-between gap-4">
            <button
              onClick={() => {
                setReading(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="btn-neutral cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to journal</span>
            </button>

            <button
              onClick={() => onToggleBookmark(reading.id)}
              className={`${saved ? 'btn-heat' : 'btn-neutral'} cursor-pointer`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
              <span>{saved ? 'Saved' : 'Save essay'}</span>
            </button>
          </div>

          <header className="p-8 md:p-12 border-b border-[#E6E2D8] max-w-4xl">
            <p className="font-mono text-[12px] uppercase text-[#C5A059]">
              [ {reading.beat} ] · {reading.date} · {reading.readTime}
            </p>
            <h1
              className="font-sans font-medium tracking-[-0.01em] text-[#003366] mt-4"
              style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.1rem)', lineHeight: 1.08 }}
            >
              {reading.title}
            </h1>
            <p className="text-[19px] text-[#334E68] leading-relaxed mt-4">{reading.deck}</p>
            <p className="font-mono text-[12px] text-[#5F7285] mt-5">
              By <span className="text-[#003366]">{reading.byline}</span> · {reading.pressOrg}
            </p>
          </header>

          <div className="p-6 md:p-10 border-b border-[#E6E2D8]">
            <ArchivalFrameImage
              src={ASSETS[reading.imageKey]}
              alt={reading.title}
              className="aspect-[16/9] border border-[#E6E2D8] rounded-[12px]"
            />
            <p className="font-mono text-[11px] text-[#5F7285] mt-2.5">{reading.figureCaption}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 p-8 md:p-12 space-y-6 text-[16px] leading-[1.78] text-[#003366] border-b lg:border-b-0 lg:border-r border-[#E6E2D8]">
              {reading.body.map((para, idx) => (
                <p key={idx} className={`${idx === 0 ? 'drop-cap' : ''} max-w-[66ch]`}>
                  {para}
                </p>
              ))}

              <blockquote className="my-8 py-7 border-y border-[#E6E2D8]">
                <p className="font-serif italic text-[24px] leading-snug text-[#003366]">
                  “{reading.pullQuote}”
                </p>
              </blockquote>

              {reading.footnotes.length > 0 && (
                <div className="pt-6 border-t border-[#E6E2D8] space-y-2 text-[13px] text-[#5F7285]">
                  <p className="font-mono text-[11px] uppercase text-[#C5A059]">Notes</p>
                  {reading.footnotes.map((fn) => (
                    <p key={fn}>{fn}</p>
                  ))}
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 p-8 space-y-8">
              <div>
                <p className="font-mono text-[11px] uppercase text-[#95A2B0]">Editorial Desk</p>
                <p className="text-[14px] text-[#334E68] leading-relaxed mt-2">
                  Suite 14, Kunle Adepeju Building (SUB). Independent student journalism uniting UI
                  hall and faculty press boards since 1987.
                </p>
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase text-[#95A2B0] mb-3">
                  Further Reading
                </p>
                <div className="divide-y divide-[#E6E2D8] border-y border-[#E6E2D8]">
                  {related.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setReading(item);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="py-3.5 text-left block w-full group cursor-pointer"
                    >
                      <p className="font-mono text-[11px] text-[#C5A059]">{item.beat}</p>
                      <p className="text-[15px] font-medium text-[#003366] group-hover:text-[#C5A059] leading-snug mt-1 transition-colors">
                        {item.title}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>
    );
  }

  const lead = filtered[0];
  const rest = filtered.slice(1);

  return (
    <div className="bg-[#F9F8F4] min-h-screen pb-20">
      <section className="relative border-b border-[#E6E2D8] overflow-hidden">
        <RegistrationGridOverlay showStars={false} />
        <div className="rail-frame border-x border-[#E6E2D8] relative z-10">
          <ChapterMarker index="01" total="01" label="Union of Campus Journalists · Est. 1987" />
          <div className="p-8 md:p-12">
            <h1
              className="font-sans font-medium tracking-[-0.01em] text-[#003366]"
              style={{ fontSize: 'clamp(2.4rem, 4vw, 3.35rem)', lineHeight: 1.06 }}
            >
              The Campus <span className="text-[#C5A059]">Journal</span>
            </h1>
            <p className="text-[16px] text-[#334E68] leading-relaxed mt-3 max-w-2xl">
              Essays, investigations, culture features, and union dispatches filed from across
              UI’s halls of residence, faculties, and Suite 14.
            </p>
            <div className="mt-7 flex flex-wrap gap-1.5">
              {BEATS.map((b) => (
                <button
                  key={b}
                  onClick={() => setBeat(b)}
                  className={`h-8 px-3 rounded-[9999px] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    beat === b
                      ? 'bg-[#003366] text-white'
                      : 'bg-[#F0EDE4] text-[#334E68] hover:text-[#003366]'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        {lead && (
          <motion.article
            key={lead.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            onClick={() => {
              setReading(lead);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#E6E2D8] group cursor-pointer hover:bg-white transition-colors"
          >
            <div className="lg:col-span-7 p-6 md:p-8 lg:border-r border-[#E6E2D8]">
              <ArchivalFrameImage
                src={ASSETS[lead.imageKey]}
                alt={lead.title}
                className="aspect-[16/10] border border-[#E6E2D8] rounded-[12px]"
                imgClassName="group-hover:scale-[1.11]"
              />
            </div>
            <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase text-[#C5A059]">
                  Lead · {lead.beat} · {lead.readTime}
                </p>
                <h2 className="text-[28px] leading-[1.18] tracking-[-0.01em] font-medium text-[#003366] group-hover:text-[#C5A059] transition-colors mt-3">
                  {lead.title}
                </h2>
                <p className="text-[15px] text-[#334E68] leading-relaxed mt-3">{lead.deck}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E6E2D8] flex items-center justify-between text-[13px]">
                <span className="font-mono text-[11px] text-[#5F7285]">{lead.byline}</span>
                <span className="text-[#C5A059] font-medium inline-flex items-center gap-1">
                  Read essay <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </motion.article>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((art) => {
            const saved = bookmarkedArticles.includes(art.id);
            return (
              <article
                key={art.id}
                onClick={() => {
                  setReading(art);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="p-6 border-b border-r border-[#E6E2D8] bg-[#F9F8F4] hover:bg-white transition-colors group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative">
                    <ArchivalFrameImage
                      src={ASSETS[art.imageKey]}
                      alt={art.title}
                      className="aspect-[4/3] border border-[#E6E2D8] rounded-[10px]"
                      imgClassName="group-hover:scale-[1.11]"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(art.id);
                      }}
                      aria-label="Bookmark essay"
                      className={`absolute top-2.5 right-2.5 h-8 w-8 rounded-[8px] flex items-center justify-center border transition-colors cursor-pointer ${
                        saved
                          ? 'bg-[#003366] border-[#003366] text-[#F9F8F4]'
                          : 'bg-white/90 border-[#E6E2D8] text-[#003366] hover:bg-[#003366] hover:text-white'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <p className="font-mono text-[11px] uppercase text-[#C5A059] mt-4">
                    {art.beat} · {art.readTime}
                  </p>
                  <h3 className="text-[19px] leading-[1.28] tracking-[-0.01em] font-medium text-[#003366] group-hover:text-[#C5A059] transition-colors mt-1.5">
                    {art.title}
                  </h3>
                  <p className="text-[14px] text-[#334E68] leading-relaxed mt-2 line-clamp-3">
                    {art.deck}
                  </p>
                </div>
                <p className="font-mono text-[11px] text-[#5F7285] mt-5 pt-3 border-t border-[#E6E2D8]">
                  {art.byline} · {art.date}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
