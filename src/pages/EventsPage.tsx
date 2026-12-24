import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, Check, Clock, MapPin } from 'lucide-react';
import { ASSETS, UNION_EVENTS } from '../data/uisuData';
import { UnionEvent } from '../types/uisu';
import { ArchivalFrameImage, EDITORIAL_EASE } from '../components/MotionPrimitives';
import {
  AsciiTopography,
  ChapterMarker,
  RegistrationGridOverlay,
} from '../components/WorkbenchPrimitives';

interface EventsPageProps {
  eventRsvps: string[];
  onToggleRsvp: (id: string) => void;
}

function downloadIcs(event: UnionEvent) {
  const start = new Date(event.dateISO);
  const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//UI Students Union//Almanac//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}@uisu.edu.ng`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.venue}, University of Ibadan`,
    `DESCRIPTION:${event.summary}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function EventsPage({ eventRsvps, onToggleRsvp }: EventsPageProps) {
  const [semester, setSemester] = useState<'All' | 'Harmattan' | 'Rain'>('All');
  const [category, setCategory] = useState<'All' | UnionEvent['category']>('All');

  const filtered = useMemo(
    () =>
      UNION_EVENTS.filter((e) => {
        if (semester !== 'All' && e.semester !== semester) return false;
        if (category !== 'All' && e.category !== category) return false;
        return true;
      }),
    [semester, category],
  );

  const featured = UNION_EVENTS.find((e) => e.id === 'evt-jaw-war-finals')!;

  return (
    <div className="bg-[#F9F8F4] min-h-screen pb-20">
      <section className="relative border-b border-[#E6E2D8] overflow-hidden">
        <RegistrationGridOverlay showStars={false} />
        <div className="rail-frame border-x border-[#E6E2D8] relative z-10">
          <ChapterMarker index="01" total="01" label="Union Almanac · Harmattan & Rain" />

          <div className="p-8 md:p-12 border-b border-[#E6E2D8]">
            <h1
              className="font-sans font-medium tracking-[-0.01em] text-[#003366]"
              style={{ fontSize: 'clamp(2.4rem, 4vw, 3.35rem)', lineHeight: 1.06 }}
            >
              Events &amp; <span className="text-[#C5A059]">traditions</span>
            </h1>
            <p className="text-[16px] text-[#334E68] leading-relaxed mt-3 max-w-2xl">
              Save seats for Jaw War, Kunle Adepeju Memorial, SRC plenaries, and Union Week, or
              export any fixture directly to your calendar.
            </p>
          </div>

          {/* Spotlight Band with Concentrated Heat Right Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#E6E2D8]">
            <div className="lg:col-span-7 p-6 md:p-8 lg:border-r border-[#E6E2D8]">
              <ArchivalFrameImage
                src={ASSETS.debate}
                alt={featured.title}
                className="aspect-[16/10] w-full border border-[#E6E2D8] rounded-[12px]"
              />
            </div>
            <div className="lg:col-span-5 relative bg-[#003366] text-[#F9F8F4] p-8 md:p-10 flex flex-col justify-between overflow-hidden">
              <AsciiTopography
                variant="white-arch"
                className="absolute inset-0 opacity-35 pointer-events-none"
              />
              <div className="relative z-10">
                <p className="font-mono text-[11px] uppercase text-[#C5A059]">
                  [ Season Spotlight ]
                </p>
                <h2 className="text-[30px] leading-[1.12] font-medium tracking-[-0.01em] mt-3">
                  {featured.title}
                </h2>
                <p className="text-[14px] text-[#F9F8F4]/85 leading-relaxed mt-3">
                  {featured.summary}
                </p>
                <div className="mt-5 space-y-1.5 font-mono text-[12px] text-[#F9F8F4]">
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                    {featured.displayDate} · {featured.time}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                    {featured.venue}
                  </p>
                </div>
              </div>

              <div className="relative z-10 mt-8 flex flex-wrap gap-2.5">
                <button
                  onClick={() => onToggleRsvp(featured.id)}
                  className="h-9 px-4 rounded-[10px] bg-white text-[#003366] hover:bg-white/90 text-[14px] font-medium cursor-pointer inline-flex items-center gap-1.5"
                >
                  {eventRsvps.includes(featured.id) && <Check className="w-4 h-4 text-[#C5A059]" />}
                  <span>{eventRsvps.includes(featured.id) ? 'Seat saved' : 'RSVP now'}</span>
                </button>
                <button
                  onClick={() => downloadIcs(featured)}
                  className="h-9 px-3.5 rounded-[10px] border border-white/40 text-white hover:bg-white/10 text-[14px] font-medium cursor-pointer inline-flex items-center gap-1.5"
                >
                  <CalendarPlus className="w-4 h-4" />
                  <span>.ics</span>
                </button>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="p-5 md:px-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Harmattan', 'Rain'] as const).map((sem) => (
                <button
                  key={sem}
                  onClick={() => setSemester(sem)}
                  className={`h-8 px-3 rounded-[9999px] text-[13px] font-medium cursor-pointer whitespace-nowrap ${
                    semester === sem
                      ? 'bg-[#003366] text-white'
                      : 'bg-[#F0EDE4] text-[#334E68] hover:text-[#003366]'
                  }`}
                >
                  {sem === 'All' ? 'All semesters' : `${sem} semester`}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Tradition', 'Debate', 'Governance', 'Academic', 'Sports'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`h-7 px-3 rounded-[6px] text-[12px] font-medium cursor-pointer whitespace-nowrap ${
                      category === cat
                        ? 'bg-[#E8E3D5] text-[#003366]'
                        : 'text-[#5F7285] hover:text-[#003366]'
                    }`}
                  >
                    {cat}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="rail-frame border-x border-b border-[#E6E2D8] divide-y divide-[#E6E2D8]">
        {filtered.map((evt) => {
          const going = eventRsvps.includes(evt.id);
          return (
            <motion.article
              key={evt.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="p-7 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center hover:bg-white transition-colors"
            >
              <div className="lg:col-span-2">
                <p className="text-[18px] font-medium text-[#003366] tabular-nums">
                  {evt.displayDate}
                </p>
                <p className="font-mono text-[11px] text-[#C5A059] mt-0.5">
                  {evt.time} · {evt.semester}
                </p>
              </div>
              <div className="lg:col-span-7 space-y-1.5">
                <p className="font-mono text-[11px] uppercase text-[#95A2B0]">
                  {evt.category} · {evt.host}
                </p>
                <h3 className="text-[20px] font-medium tracking-[-0.01em] text-[#003366]">
                  {evt.title}
                </h3>
                <p className="text-[14px] text-[#334E68] leading-relaxed">{evt.summary}</p>
                <p className="font-mono text-[12px] text-[#5F7285] inline-flex items-center gap-1.5 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                  {evt.venue}
                </p>
              </div>
              <div className="lg:col-span-3 flex lg:justify-end gap-2">
                <button
                  onClick={() => onToggleRsvp(evt.id)}
                  className={`${going ? 'btn-heat' : 'btn-neutral'} cursor-pointer`}
                >
                  {going && <Check className="w-3.5 h-3.5" />}
                  <span>{going ? 'Going' : 'RSVP'}</span>
                </button>
                <button
                  onClick={() => downloadIcs(evt)}
                  aria-label={`Export ${evt.title}`}
                  className="btn-neutral !px-3 cursor-pointer"
                >
                  <CalendarPlus className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          );
        })}
      </section>
    </div>
  );
}
