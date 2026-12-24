import React, { useMemo, useState } from 'react';
import { Bookmark, Check, Copy, Search } from 'lucide-react';
import { CONSTITUTION_CHAPTERS } from '../data/uisuData';
import { ChapterMarker, RegistrationGridOverlay } from '../components/WorkbenchPrimitives';

interface ConstitutionPageProps {
  pinnedArticles: string[];
  onTogglePinArticle: (articleNumber: string) => void;
}

export function ConstitutionPage({
  pinnedArticles,
  onTogglePinArticle,
}: ConstitutionPageProps) {
  const [query, setQuery] = useState('');
  const [pinnedOnly, setPinnedOnly] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeChapterId, setActiveChapterId] = useState<string>(CONSTITUTION_CHAPTERS[0].chapter);

  const totalArticles = useMemo(
    () => CONSTITUTION_CHAPTERS.reduce((sum, ch) => sum + ch.articles.length, 0),
    [],
  );

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CONSTITUTION_CHAPTERS.map((chap) => {
      const matchingArticles = chap.articles.filter((art) => {
        const pinMatch = !pinnedOnly || pinnedArticles.includes(art.number);
        const queryMatch =
          !q ||
          chap.title.toLowerCase().includes(q) ||
          art.number.toLowerCase().includes(q) ||
          art.heading.toLowerCase().includes(q) ||
          art.text.toLowerCase().includes(q);
        return pinMatch && queryMatch;
      });
      return { ...chap, articles: matchingArticles };
    }).filter((chap) => chap.articles.length > 0);
  }, [query, pinnedOnly, pinnedArticles]);

  const matchedArticleCount = useMemo(
    () => filteredChapters.reduce((sum, ch) => sum + ch.articles.length, 0),
    [filteredChapters],
  );

  const handleCopyCitation = (chapter: string, number: string, heading: string) => {
    const citation = `UI’SU Constitution, ${chapter}, ${number} (${heading})`;
    navigator.clipboard?.writeText(citation).catch(() => {});
    setCopiedId(number);
    window.setTimeout(() => setCopiedId(null), 2000);
  };

  const scrollToChapter = (chapter: string) => {
    setActiveChapterId(chapter);
    const id = `const-${chapter.toLowerCase().replace(/\s+/g, '-')}`;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#F9F8F4] text-[#003366] min-h-screen pb-20">
      {/* Masthead */}
      <section className="relative border-b border-[#e6e2d8] overflow-hidden">
        <RegistrationGridOverlay showStars={false} />
        <div className="rail-frame border-x border-[#e6e2d8] relative z-10">
          <ChapterMarker index="01" total="06" label="Fundamental Law · Digital Reference Edition" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#e6e2d8]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#967330] mb-3">
                [ University of Ibadan Students’ Union · Compendium ]
              </p>
              <h1
                className="font-display font-extrabold uppercase tracking-[-0.02em] text-[#003366]"
                style={{ fontSize: 'clamp(2.7rem, 5.8vw, 4.9rem)', lineHeight: 0.9 }}
              >
                THE <span className="text-[#C5A059]">CONSTITUTION</span>
              </h1>
              <p className="text-[16px] text-[#334e68] leading-relaxed mt-4 max-w-2xl">
                Searchable reference edition of the governing chapters of the UI’SU — covering
                union supremacy, Executive accountability, SRC legislation, judicial independence,
                audit rules, hall autonomy, and campus press freedom.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 divide-x lg:divide-x-0 lg:divide-y divide-[#e6e2d8] bg-[#FFFFFF]">
              <div className="p-7 flex flex-col justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#967330]">
                  Indexed Chapters
                </span>
                <span className="font-display font-bold text-[42px] leading-none text-[#003366] tabular-nums mt-3">
                  0{CONSTITUTION_CHAPTERS.length}
                </span>
              </div>
              <div className="p-7 flex flex-col justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#967330]">
                  Pinned Articles
                </span>
                <span className="font-display font-bold text-[36px] leading-none text-[#003366] tabular-nums mt-3">
                  {pinnedArticles.length} / {totalArticles}
                </span>
              </div>
            </div>
          </div>

          {/* Search & Pinned Filter Bar */}
          <div className="p-5 md:px-10 border-t border-[#e6e2d8] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-4">
            <div className="relative w-full sm:w-96">
              <Search className="w-4 h-4 text-[#95a2b0] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search keywords (audit, press, Speaker, hall)..."
                className="w-full h-9 pl-9 pr-3 bg-[#F9F8F4] border border-[#e6e2d8] rounded-[8px] text-[13.5px] text-[#003366] focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setPinnedOnly((v) => !v)}
                className={`h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                  pinnedOnly
                    ? 'bg-[#003366] text-[#F9F8F4]'
                    : 'bg-[#F0EDE4] text-[#334e68] hover:text-[#003366]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Pinned Only ({pinnedArticles.length})</span>
              </button>
              <span className="font-mono text-[11px] text-[#5f7285] tabular-nums hidden sm:inline">
                {matchedArticleCount} article{matchedArticleCount === 1 ? '' : 's'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Reader: Sticky TOC Rail + Chapters */}
      <section className="rail-frame border-x border-b border-[#e6e2d8] bg-[#FFFFFF]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#e6e2d8] bg-[#F9F8F4]">
            <div className="lg:sticky lg:top-[88px] p-6 space-y-2">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#967330] mb-3">
                Table of Contents
              </p>
              {CONSTITUTION_CHAPTERS.map((chap) => {
                const isPresent = filteredChapters.some((f) => f.chapter === chap.chapter);
                const isActive = activeChapterId === chap.chapter;
                return (
                  <button
                    key={chap.chapter}
                    onClick={() => scrollToChapter(chap.chapter)}
                    disabled={!isPresent}
                    className={`w-full text-left px-3 py-2.5 rounded-[8px] transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                      isActive
                        ? 'bg-[#003366] text-[#F9F8F4]'
                        : 'hover:bg-[#FFFFFF] text-[#003366]'
                    }`}
                  >
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.08em] block ${
                        isActive ? 'text-[#C5A059]' : 'text-[#967330]'
                      }`}
                    >
                      {chap.chapter}
                    </span>
                    <span className="text-[13.5px] font-medium block mt-0.5 leading-snug">
                      {chap.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Chapters & Articles */}
          <div className="lg:col-span-9 divide-y divide-[#e6e2d8]">
            {filteredChapters.map((chap) => {
              const anchorId = `const-${chap.chapter.toLowerCase().replace(/\s+/g, '-')}`;
              return (
                <article key={chap.chapter} id={anchorId} className="p-7 md:p-10 scroll-mt-24">
                  <div className="pb-6 border-b border-[#e6e2d8]">
                    <p className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-[#967330]">
                      [ {chap.chapter} ]
                    </p>
                    <h2 className="font-serif text-[28px] md:text-[32px] text-[#003366] leading-tight mt-1">
                      {chap.title}
                    </h2>
                    <p className="text-[14.5px] text-[#5f7285] leading-relaxed mt-2 max-w-[66ch]">
                      {chap.excerpt}
                    </p>
                  </div>

                  <div className="divide-y divide-[#e6e2d8]">
                    {chap.articles.map((art) => {
                      const pinned = pinnedArticles.includes(art.number);
                      const copied = copiedId === art.number;
                      return (
                        <div key={art.number} className="py-6 first:pt-6 last:pb-0">
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#967330]">
                              {art.number} · {art.heading}
                            </p>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => onTogglePinArticle(art.number)}
                                aria-label={pinned ? `Unpin ${art.number}` : `Pin ${art.number}`}
                                className={`h-7 px-2.5 rounded-[6px] text-[11px] font-mono inline-flex items-center gap-1 border transition-colors cursor-pointer ${
                                  pinned
                                    ? 'border-[#C5A059] bg-[#F4EFE2] text-[#003366]'
                                    : 'border-[#e6e2d8] bg-[#F9F8F4] text-[#5f7285] hover:text-[#003366]'
                                }`}
                              >
                                <Bookmark
                                  className={`w-3 h-3 ${pinned ? 'fill-[#C5A059] text-[#C5A059]' : ''}`}
                                />
                                <span>{pinned ? 'Pinned' : 'Pin'}</span>
                              </button>
                              <button
                                onClick={() =>
                                  handleCopyCitation(chap.chapter, art.number, art.heading)
                                }
                                aria-label={`Copy citation for ${art.number}`}
                                className="h-7 px-2.5 rounded-[6px] text-[11px] font-mono inline-flex items-center gap-1 border border-[#e6e2d8] bg-[#F9F8F4] text-[#5f7285] hover:text-[#003366] transition-colors cursor-pointer"
                              >
                                {copied ? (
                                  <>
                                    <Check className="w-3 h-3 text-[#C5A059]" />
                                    <span className="text-[#003366]">Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Cite</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                          <p className="text-[15.5px] text-[#003366] leading-[1.72] mt-2.5 max-w-[68ch]">
                            {art.text}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}

            {filteredChapters.length === 0 && (
              <div className="p-16 text-center space-y-2">
                <p className="text-[15px] text-[#003366] font-medium">
                  No matching articles found.
                </p>
                <p className="text-[13.5px] text-[#5f7285]">
                  Try clearing your search filter or disabling the Pinned Only view.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
