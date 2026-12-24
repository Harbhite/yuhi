import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Clock,
  Mail,
  MapPin,
  Search,
  Vote,
  X,
} from 'lucide-react';
import {
  ASSETS,
  CAMPUS_POLLS,
  CONSTITUTION_CHAPTERS,
  EXECUTIVE_COUNCIL,
  LEGISLATIVE_BILLS,
} from '../data/uisuData';
import { ExecutiveOfficer, LegislativeBill } from '../types/uisu';
import { ArchivalFrameImage, EDITORIAL_EASE } from '../components/MotionPrimitives';
import { OfficersShowcase } from '../components/OfficersShowcase';
import {
  ChapterMarker,
  RegistrationGridOverlay,
} from '../components/WorkbenchPrimitives';

type GovernanceTab = 'cec' | 'src' | 'polls' | 'constitution';

interface GovernancePageProps {
  pollVotes: Record<string, string>;
  onCastVote: (pollId: string, optionId: string) => void;
}

const TABS: { id: GovernanceTab; label: string }[] = [
  { id: 'cec', label: 'Executive Council' },
  { id: 'src', label: 'SRC Legislation' },
  { id: 'polls', label: 'Student Polls' },
  { id: 'constitution', label: 'Constitution' },
];

const BILL_STAGES: ('All' | LegislativeBill['reading'])[] = [
  'All',
  'Passed',
  'Second Reading',
  'Committee',
  'First Reading',
];

export function GovernancePage({ pollVotes, onCastVote }: GovernancePageProps) {
  const [activeTab, setActiveTab] = useState<GovernanceTab>('cec');
  const [selectedOfficer, setSelectedOfficer] = useState<ExecutiveOfficer | null>(null);
  const [billFilter, setBillFilter] = useState<'All' | LegislativeBill['reading']>('All');
  const [constQuery, setConstQuery] = useState('');

  const filteredBills = useMemo(
    () =>
      billFilter === 'All'
        ? LEGISLATIVE_BILLS
        : LEGISLATIVE_BILLS.filter((b) => b.reading === billFilter),
    [billFilter],
  );

  const filteredChapters = useMemo(() => {
    const q = constQuery.trim().toLowerCase();
    if (!q) return CONSTITUTION_CHAPTERS;
    return CONSTITUTION_CHAPTERS.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.excerpt.toLowerCase().includes(q) ||
        c.articles.some(
          (a) => a.heading.toLowerCase().includes(q) || a.text.toLowerCase().includes(q),
        ),
    );
  }, [constQuery]);

  return (
    <div className={activeTab === 'cec' ? 'bg-[#003366] min-h-screen' : 'bg-[#F9F8F4] min-h-screen pb-20'}>
      {/* Compact Sticky Mode Bar when viewing the full-bleed Officers Showcase */}
      {activeTab === 'cec' ? (
        <div className="sticky top-[72px] z-30 bg-[#002244]/95 backdrop-blur-md border-b border-[#C5A059]">
          <div className="max-w-[1280px] mx-auto px-4 md:px-12 h-13 flex items-center justify-between gap-4 overflow-x-auto">
            <div className="flex items-center gap-1.5 shrink-0">
              {TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative h-8 px-3.5 rounded-[7px] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'text-[#003366]' : 'text-[#F9F8F4] hover:text-white'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="gov-tab-pill-cec"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 bg-[#C5A059] rounded-[7px]"
                      />
                    )}
                    <span className={`relative z-10 ${active ? 'text-white' : ''}`}>{tab.label}</span>
                  </button>
                );
              })}
            </div>
            <span className="hidden sm:inline font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#C5A059] whitespace-nowrap">
              {EXECUTIVE_COUNCIL.length} Elected Officers · 2026/27
            </span>
          </div>
        </div>
      ) : (
        /* Standard Workbench Masthead for SRC, Polls, and Constitution */
        <section className="relative border-b border-[#E6E2D8] overflow-hidden">
          <RegistrationGridOverlay showStars={false} />
          <div className="rail-frame border-x border-[#E6E2D8] relative z-10">
            <ChapterMarker index="01" total="04" label="Union Governance · 2026 / 2027" />
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#E6E2D8]">
                <h1
                  className="font-sans font-medium tracking-[-0.01em] text-[#003366]"
                  style={{ fontSize: 'clamp(2.4rem, 4vw, 3.35rem)', lineHeight: 1.06 }}
                >
                  The Union <span className="text-[#C5A059]">Council</span>
                </h1>
                <p className="text-[16px] text-[#334E68] leading-relaxed mt-4 max-w-xl">
                  Meet the elected 2026/2027 Central Executive Council, track SRC legislative bills,
                  cast your ballot on active welfare polls, and search the abridged UI’SU Constitution.
                </p>

                <div className="mt-8 flex flex-wrap gap-1.5">
                  {TABS.map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative h-9 px-3.5 rounded-[8px] text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          active ? 'text-[#003366]' : 'text-[#5F7285] hover:text-[#003366]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="gov-tab-pill-light"
                            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                            className="absolute inset-0 bg-[#E8E3D5] rounded-[8px]"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-center">
                <ArchivalFrameImage
                  src={ASSETS.sub}
                  alt="Kunle Adepeju Students' Union Building courtyard"
                  className="aspect-[16/10] border border-[#E6E2D8] rounded-[12px]"
                />
                <p className="font-mono text-[11px] text-[#5F7285] mt-2.5">
                  Kunle Adepeju Building (SUB) — Permanent Seat of the Union
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Active Tab Content */}
      <section className={activeTab === 'cec' ? '' : 'rail-frame border-x border-b border-[#E6E2D8]'}>
        <AnimatePresence mode="wait">
          {activeTab === 'cec' && (
            <motion.div
              key="cec"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            >
              <OfficersShowcase onSelectOfficer={setSelectedOfficer} />
            </motion.div>
          )}

          {activeTab === 'src' && (
            <motion.div
              key="src"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            >
              <div className="p-6 md:px-8 border-b border-[#E6E2D8] flex flex-wrap items-center justify-between gap-4">
                <p className="text-[14px] text-[#334E68]">
                  Filter active motions and bills tabled before the Students’ Representative Council.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {BILL_STAGES.map((stage) => (
                    <button
                      key={stage}
                      onClick={() => setBillFilter(stage)}
                      className={`h-7 px-3 rounded-[6px] text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        billFilter === stage
                          ? 'bg-[#003366] text-white'
                          : 'bg-[#F0EDE4] text-[#334E68] hover:text-[#003366]'
                      }`}
                    >
                      {stage}
                    </button>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[#E6E2D8]">
                {filteredBills.map((bill) => (
                  <div
                    key={bill.id}
                    className="p-7 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start hover:bg-white transition-colors"
                  >
                    <div className="lg:col-span-3 space-y-1 font-mono text-[12px]">
                      <p className="text-[#C5A059] tabular-nums">{bill.code}</p>
                      <p className="text-[#5F7285]">{bill.reading} · {bill.date}</p>
                    </div>
                    <div className="lg:col-span-6 space-y-1.5">
                      <h3 className="text-[18px] font-medium tracking-[-0.01em] text-[#003366]">
                        {bill.title}
                      </h3>
                      <p className="text-[14px] text-[#334E68] leading-relaxed">{bill.summary}</p>
                    </div>
                    <div className="lg:col-span-3 lg:text-right text-[12px] font-mono text-[#5F7285]">
                      <p className="text-[#003366]">{bill.sponsor}</p>
                      <p className="mt-0.5">{bill.constituency}</p>
                      <p className="text-[#C5A059] uppercase mt-1">{bill.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'polls' && (
            <motion.div
              key="polls"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#E6E2D8]"
            >
              {CAMPUS_POLLS.map((poll) => {
                const chosen = pollVotes[poll.id];
                const total =
                  poll.options.reduce((s, o) => s + o.baseVotes, 0) + (chosen ? 1 : 0);

                return (
                  <div key={poll.id} className="p-8 md:p-10 flex flex-col justify-between bg-[#F9F8F4]">
                    <div>
                      <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase text-[#5F7285]">
                        <span className="text-[#C5A059]">{poll.title}</span>
                        <span>{poll.closesLabel}</span>
                      </div>
                      <h3 className="text-[22px] leading-[1.3] font-medium tracking-[-0.01em] text-[#003366] mt-3">
                        {poll.question}
                      </h3>

                      <div className="mt-6 space-y-2.5">
                        {poll.options.map((opt) => {
                          const selected = chosen === opt.id;
                          const votes = opt.baseVotes + (selected ? 1 : 0);
                          const pct = total > 0 ? Math.round((votes / total) * 100) : 0;
                          return (
                            <button
                              key={opt.id}
                              onClick={() => onCastVote(poll.id, opt.id)}
                              className={`w-full text-left border rounded-[10px] p-3.5 relative overflow-hidden cursor-pointer transition-colors ${
                                selected
                                  ? 'border-[#C5A059] bg-[#F4EFE2]'
                                  : 'border-[#E6E2D8] bg-white hover:border-[#CFC8B6]'
                              }`}
                            >
                              {chosen && (
                                <motion.div
                                  initial={{ scaleX: 0 }}
                                  animate={{ scaleX: pct / 100 }}
                                  transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
                                  style={{ transformOrigin: '0% 50%' }}
                                  className={`absolute inset-y-0 left-0 w-full ${
                                    selected ? 'bg-[#C5A059]/20' : 'bg-[#E6E2D8]/65'
                                  }`}
                                />
                              )}
                              <div className="relative z-10 flex items-center justify-between gap-4 text-[14px]">
                                <span className="flex items-center gap-2 text-[#003366] font-medium">
                                  {selected && <Check className="w-4 h-4 text-[#C5A059]" />}
                                  {opt.label}
                                </span>
                                {chosen && (
                                  <span className="font-mono text-[12px] text-[#003366] tabular-nums shrink-0">
                                    {pct}%
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-7 pt-4 border-t border-[#E6E2D8] flex items-center justify-between font-mono text-[12px] text-[#5F7285]">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Vote className="w-3.5 h-3.5 text-[#C5A059]" />
                        {total.toLocaleString()} ballots
                      </span>
                      <span>{chosen ? 'Saved locally' : 'Select option to vote'}</span>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'constitution' && (
            <motion.div
              key="constitution"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            >
              <div className="p-6 md:px-8 border-b border-[#E6E2D8] flex flex-wrap items-center justify-between gap-4">
                <p className="text-[14px] text-[#334E68]">
                  Abridged reference chapters governing union powers and student rights.
                </p>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#95A2B0] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={constQuery}
                    onChange={(e) => setConstQuery(e.target.value)}
                    placeholder="Search articles..."
                    className="w-full h-9 pl-9 pr-3 bg-white border border-black/[0.08] rounded-[8px] text-[13px] focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="divide-y divide-[#E6E2D8]">
                {filteredChapters.map((chap) => (
                  <div key={chap.chapter} className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-4">
                      <p className="font-mono text-[12px] uppercase text-[#C5A059]">
                        [ {chap.chapter} ]
                      </p>
                      <h3 className="text-[22px] font-medium tracking-[-0.01em] text-[#003366] mt-2">
                        {chap.title}
                      </h3>
                      <p className="text-[14px] text-[#5F7285] mt-2 leading-relaxed">
                        {chap.excerpt}
                      </p>
                    </div>
                    <div className="lg:col-span-8 divide-y divide-[#E6E2D8]">
                      {chap.articles.map((art) => (
                        <div key={art.number} className="py-4 first:pt-0 last:pb-0">
                          <p className="font-mono text-[11px] uppercase text-[#5F7285]">
                            {art.number} · {art.heading}
                          </p>
                          <p className="text-[15px] text-[#003366] leading-relaxed mt-1.5 max-w-[65ch]">
                            {art.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Officer Slide-Over */}
      <AnimatePresence>
        {selectedOfficer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedOfficer(null)}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-xs flex justify-end"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white h-full overflow-y-auto p-8 border-l border-[#E6E2D8]"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E6E2D8]">
                <div>
                  <p className="font-mono text-[11px] uppercase text-[#C5A059]">
                    {selectedOfficer.office} · {selectedOfficer.voteShare}
                  </p>
                  <h2 className="text-[28px] font-medium tracking-[-0.01em] text-[#003366] mt-1 leading-tight">
                    {selectedOfficer.name}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedOfficer(null)}
                  aria-label="Close officer details"
                  className="h-8 w-8 rounded-[8px] border border-[#E6E2D8] hover:bg-[#F0EDE4] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-5 space-y-2.5 text-[14px] text-[#334E68] border-b border-[#E6E2D8]">
                <p>
                  <strong className="text-[#003366] font-medium">Department:</strong>{' '}
                  {selectedOfficer.department} ({selectedOfficer.level})
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>{selectedOfficer.hall}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>{selectedOfficer.officeHours}</span>
                </p>
                <p className="flex items-center gap-2 font-mono text-[12px]">
                  <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>{selectedOfficer.email}</span>
                </p>
              </div>

              <div className="py-6 space-y-4">
                <p className="font-mono text-[11px] uppercase text-[#95A2B0]">Mandate</p>
                <p className="text-[15px] text-[#003366] leading-relaxed">
                  {selectedOfficer.mandate}
                </p>

                <p className="font-mono text-[11px] uppercase text-[#95A2B0] pt-3">
                  2026 / 2027 Priorities
                </p>
                <ul className="space-y-2.5">
                  {selectedOfficer.priorities.map((p, i) => (
                    <li key={p} className="flex items-baseline gap-3 text-[14px] text-[#003366]">
                      <span className="font-mono text-[11px] text-[#C5A059] tabular-nums shrink-0">
                        0{i + 1}
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
