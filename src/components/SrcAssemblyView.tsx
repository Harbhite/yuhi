import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  FileText,
  Mail,
  Search,
  Users,
  X,
} from 'lucide-react';
import {
  LEGISLATIVE_BILLS,
  SRC_LEADERSHIP,
  SRC_PLENARY_SCHEDULE,
  SRC_SEATS,
} from '../data/uisuData';
import { LegislativeBill } from '../types/uisu';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { ChapterMarker, RegistrationGridOverlay } from './WorkbenchPrimitives';
import { ShaderPhoto } from './ShaderPhoto';

const BILL_STAGES: ('All' | LegislativeBill['reading'])[] = [
  'All',
  'Passed',
  'Second Reading',
  'Committee',
  'First Reading',
];

const READING_ORDER: LegislativeBill['reading'][] = [
  'First Reading',
  'Second Reading',
  'Committee',
  'Passed',
];

const SEAT_GROUPS = ['All', 'Halls', 'Faculties'] as const;

export function SrcAssemblyView() {
  const [billFilter, setBillFilter] = useState<'All' | LegislativeBill['reading']>('All');
  const [billQuery, setBillQuery] = useState('');
  const [seatGroup, setSeatGroup] = useState<(typeof SEAT_GROUPS)[number]>('All');
  const [selectedBill, setSelectedBill] = useState<LegislativeBill | null>(null);

  const totalSeats = useMemo(
    () => SRC_SEATS.reduce((sum, item) => sum + item.seats, 0),
    [],
  );

  const filteredSeats = useMemo(
    () =>
      seatGroup === 'All'
        ? SRC_SEATS
        : SRC_SEATS.filter((s) => s.group === seatGroup),
    [seatGroup],
  );

  const maxSeatCount = useMemo(
    () => Math.max(...SRC_SEATS.map((s) => s.seats)),
    [],
  );

  const filteredBills = useMemo(() => {
    const q = billQuery.trim().toLowerCase();
    return LEGISLATIVE_BILLS.filter((bill) => {
      const stageMatch = billFilter === 'All' || bill.reading === billFilter;
      const queryMatch =
        !q ||
        bill.title.toLowerCase().includes(q) ||
        bill.code.toLowerCase().includes(q) ||
        bill.sponsor.toLowerCase().includes(q) ||
        bill.constituency.toLowerCase().includes(q);
      return stageMatch && queryMatch;
    });
  }, [billFilter, billQuery]);

  const passedCount = LEGISLATIVE_BILLS.filter((b) => b.reading === 'Passed').length;

  return (
    <div className="bg-[#F9F8F4] text-[#003366]">
      {/* Masthead */}
      <section className="relative border-b border-[#e6e2d8] overflow-hidden">
        <RegistrationGridOverlay showStars={false} />
        <div className="rail-frame border-x border-[#e6e2d8] relative z-10">
          <ChapterMarker index="02" total="02" label="Legislative Arm · 12th Assembly" />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-[#e6e2d8]">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#967330] mb-3">
                [ Students’ Representative Council · SUB Chamber ]
              </p>
              <h2
                className="font-display font-extrabold uppercase tracking-[-0.02em] text-[#003366]"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)', lineHeight: 0.9 }}
              >
                THE HOUSE
                <br />
                <span className="text-[#C5A059]">ASSEMBLY</span>
              </h2>
              <p className="text-[16px] text-[#334e68] leading-relaxed mt-5 max-w-xl">
                The democratic legislative chamber of the University of Ibadan Students’ Union —
                scrutinising executive budgets, debating bills from every hall and faculty, and
                keeping plenary proceedings open to students and the UCJ press gallery.
              </p>
            </div>

            <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-center">
              <ShaderPhoto
                src="/assets/places/trenchard-hall.jpg"
                alt="Legislative Assembly Hall precinct"
                variant="duotone-oxblood"
                className="aspect-[16/10] w-full border border-[#C5A059]/45 shadow-[0_14px_30px_rgba(0,51,102,0.10)]"
                fallbackTitle="SRC Chamber"
              >
                <div className="absolute inset-0 p-5 flex flex-col justify-between pointer-events-none">
                  <div className="flex items-center justify-between">
                    <img src="/assets/uisu-logo.png" alt="" className="h-6 w-auto opacity-95" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#C5A059]">
                      Open Gallery · Art. 19
                    </span>
                  </div>
                  <p className="font-serif italic text-[20px] text-[#F9F8F4]">
                    Legislative Chamber · Kunle Adepeju Building
                  </p>
                </div>
              </ShaderPhoto>
            </div>
          </div>

          {/* 4-Column Ruled Assembly Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-[#e6e2d8] divide-y lg:divide-y-0 divide-x divide-[#e6e2d8] bg-[#FFFFFF]">
            {[
              { label: 'Chamber Seats', value: String(totalSeats), note: 'Halls & Faculties' },
              { label: 'Residential Halls', value: '11', note: 'Including ABH & PG' },
              { label: 'Active Bills', value: String(LEGISLATIVE_BILLS.length), note: '2026/27 Session' },
              { label: 'Passed Resolutions', value: String(passedCount), note: 'Certified by Speaker' },
            ].map((stat) => (
              <div key={stat.label} className="p-6 md:p-7">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#967330]">
                  {stat.label}
                </p>
                <p className="font-display font-bold text-[42px] leading-none text-[#003366] tabular-nums mt-2">
                  {stat.value}
                </p>
                <p className="font-mono text-[11px] text-[#5f7285] mt-1.5">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal Officers of the House */}
      <section className="rail-frame border-x border-b border-[#e6e2d8] bg-[#F9F8F4]">
        <div className="p-6 md:px-10 py-6 border-b border-[#e6e2d8] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#967330]">
              Principal Officers of the House
            </p>
            <h3 className="text-[22px] font-medium tracking-[-0.01em] text-[#003366] mt-1">
              Presiding &amp; Procedural Leadership
            </h3>
          </div>
          <span className="font-mono text-[11px] text-[#5f7285]">
            Standing Orders · Chapter III
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#e6e2d8]">
          {SRC_LEADERSHIP.map((leader, idx) => (
            <div
              key={leader.id}
              className="p-7 bg-[#FFFFFF] hover:bg-[#F9F8F4] transition-colors flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#967330]">
                  <span>0{idx + 1}</span>
                  <span>{leader.chamberSeat}</span>
                </div>
                <h4 className="font-serif italic text-[26px] text-[#003366] leading-tight mt-3">
                  {leader.office}
                </h4>
                <p className="font-mono text-[11px] text-[#5f7285] mt-1">
                  {leader.constituency}
                </p>
                <p className="text-[14px] text-[#334e68] leading-relaxed mt-4">
                  {leader.mandate}
                </p>
              </div>
              <div className="pt-4 border-t border-[#e6e2d8] space-y-1.5 font-mono text-[11px] text-[#5f7285]">
                <p className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  <span>{leader.officeHours}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                  <span className="truncate">{leader.email}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Searchable Bills & Motions Ledger */}
      <section className="rail-frame border-x border-b border-[#e6e2d8] bg-[#FFFFFF]">
        <div className="p-6 md:px-10 border-b border-[#e6e2d8] space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#967330]">
                Order Paper &amp; Legislative Tracker
              </p>
              <h3 className="text-[24px] font-medium tracking-[-0.01em] text-[#003366] mt-1">
                Bills &amp; Motions Ledger
              </h3>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#95a2b0] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={billQuery}
                onChange={(e) => setBillQuery(e.target.value)}
                placeholder="Search bill code, sponsor..."
                className="w-full h-9 pl-9 pr-3 bg-[#F9F8F4] border border-[#e6e2d8] rounded-[8px] text-[13px] text-[#003366] focus:outline-none focus:border-[#C5A059]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {BILL_STAGES.map((stage) => (
              <button
                key={stage}
                onClick={() => setBillFilter(stage)}
                className={`h-8 px-3 rounded-[7px] text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  billFilter === stage
                    ? 'bg-[#003366] text-[#F9F8F4]'
                    : 'bg-[#F0EDE4] text-[#334e68] hover:text-[#003366]'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#e6e2d8]">
          {filteredBills.map((bill) => {
            const totalVotes = bill.voteSummary
              ? bill.voteSummary.aye + bill.voteSummary.nay + bill.voteSummary.abstain
              : 0;
            const ayePct = totalVotes > 0 ? Math.round(((bill.voteSummary?.aye ?? 0) / totalVotes) * 100) : 0;

            return (
              <button
                key={bill.id}
                onClick={() => setSelectedBill(bill)}
                className="w-full text-left p-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start hover:bg-[#F9F8F4] transition-colors cursor-pointer group"
              >
                <div className="lg:col-span-3 space-y-1.5 font-mono text-[12px]">
                  <p className="text-[#967330] tabular-nums font-medium">{bill.code}</p>
                  <p className="text-[#5f7285]">{bill.date}</p>
                  <span
                    className={`inline-block text-[10.5px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-[4px] border ${
                      bill.reading === 'Passed'
                        ? 'border-[#C5A059] bg-[#F4EFE2] text-[#003366]'
                        : 'border-[#e6e2d8] bg-[#FFFFFF] text-[#334e68]'
                    }`}
                  >
                    {bill.reading}
                  </span>
                </div>

                <div className="lg:col-span-6 space-y-2">
                  <h4 className="text-[19px] font-medium tracking-[-0.01em] text-[#003366] group-hover:text-[#967330] transition-colors flex items-start gap-2">
                    <span>{bill.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C5A059] shrink-0 mt-1" />
                  </h4>
                  <p className="text-[14px] text-[#334e68] leading-relaxed">{bill.summary}</p>
                  {bill.voteSummary && (
                    <div className="pt-1 max-w-xs">
                      <div className="h-1.5 w-full bg-[#e6e2d8] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#003366]"
                          style={{ width: `${ayePct}%` }}
                        />
                      </div>
                      <p className="font-mono text-[10.5px] text-[#5f7285] mt-1 tabular-nums">
                        {bill.voteSummary.aye} Aye · {bill.voteSummary.nay} Nay · {bill.voteSummary.abstain} Abstain
                      </p>
                    </div>
                  )}
                </div>

                <div className="lg:col-span-3 lg:text-right font-mono text-[12px] text-[#5f7285]">
                  <p className="text-[#003366]">{bill.sponsor}</p>
                  <p className="mt-0.5">{bill.constituency}</p>
                  <p className="text-[#967330] uppercase mt-1.5">{bill.category}</p>
                  <p className="text-[11px] text-[#003366] mt-2 group-hover:underline">
                    Open dossier →
                  </p>
                </div>
              </button>
            );
          })}

          {filteredBills.length === 0 && (
            <div className="p-12 text-center text-[14px] text-[#5f7285]">
              No bills match your search filter. Clear the query to view all {LEGISLATIVE_BILLS.length} docket entries.
            </div>
          )}
        </div>
      </section>

      {/* Constituency Seat Matrix */}
      <section className="rail-frame border-x border-b border-[#e6e2d8] bg-[#F9F8F4]">
        <div className="p-6 md:px-10 border-b border-[#e6e2d8] flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#967330]">
              Constituency Representation
            </p>
            <h3 className="text-[22px] font-medium tracking-[-0.01em] text-[#003366] mt-1 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#C5A059]" />
              <span>Seat Allocation Matrix</span>
            </h3>
          </div>
          <div className="flex items-center gap-1.5">
            {SEAT_GROUPS.map((grp) => (
              <button
                key={grp}
                onClick={() => setSeatGroup(grp)}
                className={`h-8 px-3.5 rounded-[7px] text-[12px] font-medium transition-colors cursor-pointer ${
                  seatGroup === grp
                    ? 'bg-[#003366] text-[#F9F8F4]'
                    : 'bg-[#FFFFFF] border border-[#e6e2d8] text-[#334e68] hover:text-[#003366]'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 border-b border-[#e6e2d8]">
          {filteredSeats.map((seat) => {
            const pct = Math.round((seat.seats / maxSeatCount) * 100);
            return (
              <div
                key={seat.id}
                className="p-5 md:px-7 bg-[#FFFFFF] border-b border-r border-[#e6e2d8] space-y-2.5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[14.5px] font-medium text-[#003366]">{seat.name}</p>
                  <span className="font-mono text-[13px] font-semibold text-[#967330] tabular-nums shrink-0">
                    {seat.seats} seats
                  </span>
                </div>
                <div className="h-2 w-full bg-[#F0EDE4] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: pct / 100 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                    style={{ transformOrigin: '0% 50%' }}
                    className={`h-full w-full ${
                      seat.group === 'Halls' ? 'bg-[#003366]' : 'bg-[#C5A059]'
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between font-mono text-[10.5px] text-[#5f7285]">
                  <span>{seat.group}</span>
                  <span className="truncate max-w-[175px]">{seat.standingCommittee}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Plenary Sitting Schedule */}
      <section className="rail-frame border-x border-b border-[#e6e2d8] bg-[#FFFFFF]">
        <div className="p-6 md:px-10 border-b border-[#e6e2d8]">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#967330]">
            Calendar of the House
          </p>
          <h3 className="text-[22px] font-medium tracking-[-0.01em] text-[#003366] mt-1 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#C5A059]" />
            <span>Plenary Sitting Schedule</span>
          </h3>
        </div>

        <div className="divide-y divide-[#e6e2d8]">
          {SRC_PLENARY_SCHEDULE.map((session) => (
            <div
              key={session.id}
              className="p-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
            >
              <div className="lg:col-span-3 space-y-1 font-mono text-[12px]">
                <p className="text-[#967330] font-medium">{session.sittingCode}</p>
                <p className="text-[#003366]">{session.date} · {session.time}</p>
                <span
                  className={`inline-block text-[10px] uppercase tracking-[0.08em] px-2 py-0.5 rounded-[4px] border ${
                    session.status === 'Upcoming'
                      ? 'border-[#C5A059] bg-[#F4EFE2] text-[#003366]'
                      : session.status === 'Special Sitting'
                      ? 'border-[#003366] bg-[#003366] text-[#F9F8F4]'
                      : 'border-[#e6e2d8] bg-[#F9F8F4] text-[#5f7285]'
                  }`}
                >
                  {session.status}
                </span>
              </div>

              <div className="lg:col-span-9">
                <h4 className="text-[18px] font-medium text-[#003366]">{session.title}</h4>
                <p className="font-mono text-[11.5px] text-[#5f7285] mt-1">{session.venue}</p>
                <ul className="mt-3 space-y-1.5">
                  {session.orderPaperItems.map((item, idx) => (
                    <li key={item} className="flex items-baseline gap-2.5 text-[14px] text-[#334e68]">
                      <span className="font-mono text-[10.5px] text-[#C5A059] shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Slide-Over Bill Dossier Drawer */}
      <AnimatePresence>
        {selectedBill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBill(null)}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-xs flex justify-end"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-[#FFFFFF] h-full overflow-y-auto p-8 border-l border-[#e6e2d8]"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#e6e2d8]">
                <div>
                  <p className="font-mono text-[11px] uppercase text-[#967330]">
                    {selectedBill.code} · {selectedBill.category}
                  </p>
                  <h2 className="text-[24px] font-medium tracking-[-0.01em] text-[#003366] mt-1 leading-snug">
                    {selectedBill.title}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedBill(null)}
                  aria-label="Close bill dossier"
                  className="h-8 w-8 rounded-[8px] border border-[#e6e2d8] hover:bg-[#F0EDE4] flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Legislative Stage Stepper */}
              <div className="py-5 border-b border-[#e6e2d8]">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#5f7285] mb-3">
                  Legislative Stage Progress
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {READING_ORDER.map((stage, idx) => {
                    const activeIdx = READING_ORDER.indexOf(selectedBill.reading);
                    const reached = idx <= activeIdx;
                    return (
                      <div key={stage} className="space-y-1.5">
                        <div
                          className={`h-1.5 rounded-full ${
                            reached ? 'bg-[#C5A059]' : 'bg-[#e6e2d8]'
                          }`}
                        />
                        <p
                          className={`font-mono text-[10px] leading-tight flex items-center gap-1 ${
                            reached ? 'text-[#003366] font-medium' : 'text-[#95a2b0]'
                          }`}
                        >
                          {reached && <Check className="w-3 h-3 text-[#C5A059] shrink-0" />}
                          <span>{stage}</span>
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sponsor Meta */}
              <div className="py-5 border-b border-[#e6e2d8] space-y-1.5 text-[14px] text-[#334e68]">
                <p>
                  <strong className="text-[#003366] font-medium">Sponsor:</strong>{' '}
                  {selectedBill.sponsor}
                </p>
                <p>
                  <strong className="text-[#003366] font-medium">Constituency:</strong>{' '}
                  {selectedBill.constituency}
                </p>
                <p>
                  <strong className="text-[#003366] font-medium">Tabled Date:</strong>{' '}
                  {selectedBill.date}
                </p>
              </div>

              {/* Summary & Committee Note */}
              <div className="py-5 space-y-5">
                <div>
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#967330] mb-1.5">
                    Summary of Motion
                  </p>
                  <p className="text-[15px] text-[#003366] leading-relaxed">
                    {selectedBill.summary}
                  </p>
                </div>

                {selectedBill.committeeNote && (
                  <div className="p-4 bg-[#F9F8F4] border border-[#e6e2d8] rounded-[10px]">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#967330] flex items-center gap-1.5 mb-1.5">
                      <FileText className="w-3.5 h-3.5" />
                      <span>Standing Committee Note</span>
                    </p>
                    <p className="text-[13.5px] text-[#334e68] leading-relaxed">
                      {selectedBill.committeeNote}
                    </p>
                  </div>
                )}

                {selectedBill.clauses && selectedBill.clauses.length > 0 && (
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#967330] mb-2.5">
                      Key Clauses
                    </p>
                    <ul className="space-y-2.5">
                      {selectedBill.clauses.map((clause, idx) => (
                        <li key={clause} className="flex items-baseline gap-3 text-[14px] text-[#003366]">
                          <span className="font-mono text-[11px] text-[#C5A059] shrink-0">
                            §{idx + 1}
                          </span>
                          <span>{clause}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedBill.voteSummary && (
                  <div className="pt-3 border-t border-[#e6e2d8]">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#967330] mb-2">
                      Recorded Floor Tally
                    </p>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="p-3 bg-[#F4EFE2] rounded-[8px] border border-[#C5A059]/40">
                        <p className="font-display font-bold text-[26px] text-[#003366] tabular-nums">
                          {selectedBill.voteSummary.aye}
                        </p>
                        <p className="font-mono text-[10px] uppercase text-[#5f7285]">Aye</p>
                      </div>
                      <div className="p-3 bg-[#F9F8F4] rounded-[8px] border border-[#e6e2d8]">
                        <p className="font-display font-bold text-[26px] text-[#334e68] tabular-nums">
                          {selectedBill.voteSummary.nay}
                        </p>
                        <p className="font-mono text-[10px] uppercase text-[#5f7285]">Nay</p>
                      </div>
                      <div className="p-3 bg-[#F9F8F4] rounded-[8px] border border-[#e6e2d8]">
                        <p className="font-display font-bold text-[26px] text-[#5f7285] tabular-nums">
                          {selectedBill.voteSummary.abstain}
                        </p>
                        <p className="font-mono text-[10px] uppercase text-[#5f7285]">Abstain</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
