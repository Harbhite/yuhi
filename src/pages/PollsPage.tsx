import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Archive, Check, MessageSquarePlus, Vote } from 'lucide-react';
import { ARCHIVED_REFERENDA, CAMPUS_POLLS } from '../data/uisuData';
import { CampusPoll, PollProposal } from '../types/uisu';
import { EDITORIAL_EASE } from '../components/MotionPrimitives';
import { ChapterMarker, RegistrationGridOverlay } from '../components/WorkbenchPrimitives';

interface PollsPageProps {
  pollVotes: Record<string, string>;
  onCastVote: (pollId: string, optionId: string) => void;
  pollProposals: PollProposal[];
  onSubmitProposal: (input: Omit<PollProposal, 'id' | 'submittedAt'>) => PollProposal;
}

const CATEGORIES: ('All' | CampusPoll['category'])[] = [
  'All',
  'Welfare',
  'Academic',
  'Campus Life',
  'Governance',
];

export function PollsPage({
  pollVotes,
  onCastVote,
  pollProposals,
  onSubmitProposal,
}: PollsPageProps) {
  const [category, setCategory] = useState<'All' | CampusPoll['category']>('All');
  const [title, setTitle] = useState('');
  const [proposalCat, setProposalCat] = useState<CampusPoll['category']>('Welfare');
  const [rationale, setRationale] = useState('');
  const [submittedBy, setSubmittedBy] = useState('');
  const [notice, setNotice] = useState('');

  const filteredPolls = useMemo(
    () =>
      category === 'All'
        ? CAMPUS_POLLS
        : CAMPUS_POLLS.filter((p) => p.category === category),
    [category],
  );

  const totalBallotsCast = useMemo(
    () =>
      CAMPUS_POLLS.reduce(
        (sum, poll) =>
          sum +
          poll.options.reduce((s, o) => s + o.baseVotes, 0) +
          (pollVotes[poll.id] ? 1 : 0),
        0,
      ),
    [pollVotes],
  );

  const votedCount = Object.keys(pollVotes).filter((id) =>
    CAMPUS_POLLS.some((p) => p.id === id),
  ).length;

  const handleProposalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !rationale.trim()) return;
    onSubmitProposal({
      title: title.trim(),
      category: proposalCat,
      rationale: rationale.trim(),
      submittedBy: submittedBy.trim() || 'Matriculated Student',
    });
    setTitle('');
    setRationale('');
    setSubmittedBy('');
    setNotice('Proposal added to your local queue for review.');
    window.setTimeout(() => setNotice(''), 4000);
  };

  return (
    <div className="bg-[#F9F8F4] text-[#003366] min-h-screen pb-20">
      {/* Masthead */}
      <section className="relative border-b border-[#e6e2d8] overflow-hidden">
        <RegistrationGridOverlay showStars={false} />
        <div className="rail-frame border-x border-[#e6e2d8] relative z-10">
          <ChapterMarker index="01" total="03" label="Civic Pulse · Student Polls & Referenda" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#e6e2d8]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#967330] mb-3">
                [ Direct Student Consultation · 2026 / 2027 ]
              </p>
              <h1
                className="font-display font-extrabold uppercase tracking-[-0.02em] text-[#003366]"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5rem)', lineHeight: 0.9 }}
              >
                STUDENT <span className="text-[#C5A059]">POLLS</span>
              </h1>
              <p className="text-[16px] text-[#334e68] leading-relaxed mt-4 max-w-2xl">
                Register your voice on active Harmattan welfare priorities, exam reading hours,
                Union Week programming, and accountability town halls. Results are stored locally
                in this browser and mirror active campus consultation rounds.
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 divide-x lg:divide-x-0 lg:divide-y divide-[#e6e2d8] bg-[#FFFFFF]">
              <div className="p-7 flex flex-col justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#967330]">
                  Total Ballots Logged
                </span>
                <span className="font-display font-bold text-[42px] leading-none text-[#003366] tabular-nums mt-3">
                  {totalBallotsCast.toLocaleString()}
                </span>
              </div>
              <div className="p-7 flex flex-col justify-between">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#967330]">
                  Your Participation
                </span>
                <span className="font-display font-bold text-[36px] leading-none text-[#003366] tabular-nums mt-3">
                  {votedCount} / {CAMPUS_POLLS.length}
                </span>
              </div>
            </div>
          </div>

          {/* Filter Rail */}
          <div className="p-5 md:px-10 border-t border-[#e6e2d8] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`h-8 px-3.5 rounded-[7px] text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#003366] text-[#F9F8F4]'
                      : 'bg-[#F0EDE4] text-[#334e68] hover:text-[#003366]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] text-[#5f7285]">
              Showing {filteredPolls.length} active consultation{filteredPolls.length === 1 ? '' : 's'}
            </span>
          </div>
        </div>
      </section>

      {/* Active Polls Grid */}
      <section className="rail-frame border-x border-b border-[#e6e2d8]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {filteredPolls.map((poll) => {
            const chosen = pollVotes[poll.id];
            const total =
              poll.options.reduce((s, o) => s + o.baseVotes, 0) + (chosen ? 1 : 0);

            return (
              <div
                key={poll.id}
                className="p-8 md:p-10 bg-[#FFFFFF] border-b border-r border-[#e6e2d8] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase">
                    <span className="text-[#967330]">{poll.category} · {poll.title}</span>
                    <span className="text-[#5f7285] shrink-0">{poll.closesLabel}</span>
                  </div>
                  <h2 className="text-[22px] leading-[1.3] font-medium tracking-[-0.01em] text-[#003366] mt-3">
                    {poll.question}
                  </h2>
                  <p className="text-[14px] text-[#5f7285] leading-relaxed mt-2">
                    {poll.summary}
                  </p>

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
                              : 'border-[#e6e2d8] bg-[#F9F8F4] hover:border-[#CFC8B6]'
                          }`}
                        >
                          {chosen && (
                            <motion.div
                              initial={{ scaleX: 0 }}
                              animate={{ scaleX: pct / 100 }}
                              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                              style={{ transformOrigin: '0% 50%' }}
                              className={`absolute inset-y-0 left-0 w-full ${
                                selected ? 'bg-[#C5A059]/25' : 'bg-[#e6e2d8]/70'
                              }`}
                            />
                          )}
                          <div className="relative z-10 flex items-center justify-between gap-4 text-[14px]">
                            <span className="flex items-center gap-2 text-[#003366] font-medium">
                              {selected && <Check className="w-4 h-4 text-[#967330] shrink-0" />}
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

                <div className="mt-7 pt-4 border-t border-[#e6e2d8] flex items-center justify-between font-mono text-[12px] text-[#5f7285]">
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Vote className="w-3.5 h-3.5 text-[#C5A059]" />
                    {total.toLocaleString()} ballots
                  </span>
                  <span>{chosen ? 'Vote recorded · click to change' : 'Select option to vote'}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Archived Referenda Ledger */}
      <section className="rail-frame border-x border-b border-[#e6e2d8] bg-[#F9F8F4]">
        <div className="p-6 md:px-10 border-b border-[#e6e2d8]">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#967330]">
            Closed Sessions Archive
          </p>
          <h2 className="text-[22px] font-medium tracking-[-0.01em] text-[#003366] mt-1 flex items-center gap-2">
            <Archive className="w-5 h-5 text-[#C5A059]" />
            <span>Past Referenda Outcomes</span>
          </h2>
        </div>

        <div className="divide-y divide-[#e6e2d8]">
          {ARCHIVED_REFERENDA.map((ref) => (
            <div
              key={ref.id}
              className="p-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center bg-[#FFFFFF]"
            >
              <div className="lg:col-span-3 font-mono text-[11.5px] space-y-1">
                <p className="text-[#967330]">{ref.session} · {ref.category}</p>
                <p className="text-[#5f7285]">Closed {ref.closedDate}</p>
                <p className="text-[#003366] tabular-nums">{ref.turnout}</p>
              </div>
              <div className="lg:col-span-6 space-y-1.5">
                <h3 className="text-[18px] font-medium text-[#003366]">{ref.title}</h3>
                <p className="text-[13.5px] text-[#334e68]">{ref.winningOption}</p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <span className="font-display font-bold text-[34px] text-[#003366] tabular-nums leading-none">
                  {ref.winningPct}%
                </span>
                <p className="font-mono text-[10.5px] text-[#967330] mt-1">{ref.outcome}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Propose a Referendum Topic */}
      <section className="rail-frame border-x border-b border-[#e6e2d8] bg-[#FFFFFF]">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e6e2d8]">
          <form onSubmit={handleProposalSubmit} className="lg:col-span-6 p-8 md:p-10 space-y-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#967330]">
                Agenda Setting
              </p>
              <h2 className="text-[22px] font-medium tracking-[-0.01em] text-[#003366] mt-1 flex items-center gap-2">
                <MessageSquarePlus className="w-5 h-5 text-[#C5A059]" />
                <span>Propose a Poll Topic</span>
              </h2>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-[11px] uppercase text-[#5f7285]">
                Topic Title
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Extended Weekend Hours at Faculty Libraries"
                className="w-full h-10 px-3.5 bg-[#F9F8F4] border border-[#e6e2d8] rounded-[8px] text-[14px] text-[#003366] focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5f7285]">
                  Category
                </label>
                <select
                  value={proposalCat}
                  onChange={(e) => setProposalCat(e.target.value as CampusPoll['category'])}
                  className="w-full h-10 px-3 bg-[#F9F8F4] border border-[#e6e2d8] rounded-[8px] text-[14px] text-[#003366] focus:outline-none focus:border-[#C5A059]"
                >
                  <option value="Welfare">Welfare</option>
                  <option value="Academic">Academic</option>
                  <option value="Campus Life">Campus Life</option>
                  <option value="Governance">Governance</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="font-mono text-[11px] uppercase text-[#5f7285]">
                  Your Hall or Faculty (Optional)
                </label>
                <input
                  value={submittedBy}
                  onChange={(e) => setSubmittedBy(e.target.value)}
                  placeholder="e.g. Sultan Bello Hall"
                  className="w-full h-10 px-3.5 bg-[#F9F8F4] border border-[#e6e2d8] rounded-[8px] text-[14px] text-[#003366] focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-[11px] uppercase text-[#5f7285]">
                Rationale
              </label>
              <textarea
                required
                rows={3}
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
                placeholder="Explain why students should vote on this question..."
                className="w-full p-3.5 bg-[#F9F8F4] border border-[#e6e2d8] rounded-[8px] text-[14px] text-[#003366] focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button type="submit" className="btn-heat cursor-pointer">
                <span>Submit Topic</span>
              </button>
              {notice && (
                <span className="font-mono text-[11.5px] text-[#967330]">{notice}</span>
              )}
            </div>
          </form>

          <div className="lg:col-span-6 p-8 md:p-10 bg-[#F9F8F4]">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#967330] mb-4">
              Recent Local Proposals ({pollProposals.length})
            </p>
            <div className="space-y-3">
              {pollProposals.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[10px] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase text-[#967330]">
                    <span>{item.category}</span>
                    <span className="text-[#5f7285]">{item.submittedAt}</span>
                  </div>
                  <h3 className="text-[15.5px] font-medium text-[#003366]">{item.title}</h3>
                  <p className="text-[13.5px] text-[#334e68] leading-relaxed">{item.rationale}</p>
                  <p className="font-mono text-[11px] text-[#5f7285] pt-1">
                    — {item.submittedBy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
