import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Bus, CheckCircle2, Phone, Search, Send } from 'lucide-react';
import {
  EMERGENCY_CONTACTS,
  FACULTIES_DIRECTORY,
  SHUTTLE_ROUTES,
} from '../data/uisuData';
import { WelfareTicket } from '../types/uisu';
import {
  ChapterMarker,
  RegistrationGridOverlay,
} from '../components/WorkbenchPrimitives';

interface WelfarePageProps {
  tickets: WelfareTicket[];
  onSubmitTicket: (
    input: Omit<WelfareTicket, 'id' | 'reference' | 'submittedAt' | 'status'>,
  ) => WelfareTicket;
}

const CATEGORIES: WelfareTicket['category'][] = [
  'Hostel Water & Power',
  'Campus Transport',
  'Security & Lighting',
  'Academic Grievance',
  'Bursary & Dues',
  'Sanitation',
];

export function WelfarePage({ tickets, onSubmitTicket }: WelfarePageProps) {
  const [category, setCategory] = useState<WelfareTicket['category']>('Hostel Water & Power');
  const [location, setLocation] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [hallOrFaculty, setHallOrFaculty] = useState('');
  const [error, setError] = useState('');
  const [lastRef, setLastRef] = useState<string | null>(null);
  const [facultyQuery, setFacultyQuery] = useState('');

  const filteredFaculties = useMemo(() => {
    const q = facultyQuery.trim().toLowerCase();
    if (!q) return FACULTIES_DIRECTORY;
    return FACULTIES_DIRECTORY.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.wing.toLowerCase().includes(q) ||
        f.pressOrg.toLowerCase().includes(q),
    );
  }, [facultyQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim() || !subject.trim() || !description.trim()) {
      setError('Please complete location, subject, and issue details.');
      return;
    }
    setError('');
    const created = onSubmitTicket({
      category,
      location: location.trim(),
      subject: subject.trim(),
      description: description.trim(),
      reporterName: reporterName.trim() || 'Anonymous Student',
      hallOrFaculty: hallOrFaculty.trim() || 'University of Ibadan',
    });
    setLastRef(created.reference);
    setLocation('');
    setSubject('');
    setDescription('');
    setReporterName('');
    setHallOrFaculty('');
  };

  return (
    <div className="bg-[#F9F8F4] min-h-screen pb-20">
      <section className="relative border-b border-[#E6E2D8] overflow-hidden">
        <RegistrationGridOverlay showStars={false} />
        <div className="rail-frame border-x border-[#E6E2D8] relative z-10">
          <ChapterMarker index="01" total="03" label="Student Support & Welfare Desk" />
          <div className="p-8 md:p-12">
            <h1
              className="font-sans font-medium tracking-[-0.01em] text-[#003366]"
              style={{ fontSize: 'clamp(2.4rem, 4vw, 3.35rem)', lineHeight: 1.06 }}
            >
              Welfare &amp; <span className="text-[#C5A059]">report desk</span>
            </h1>
            <p className="text-[16px] text-[#334E68] leading-relaxed mt-3 max-w-2xl">
              File campus issues with instant tracking codes, check approved intra-campus shuttle
              fares, access emergency lines, and browse all 20 UI faculties.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Log */}
      <section className="rail-frame border-x border-b border-[#E6E2D8] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-[#E6E2D8]">
          <form onSubmit={handleSubmit} className="floating-instrument p-6 md:p-8 space-y-5">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase text-[#95A2B0] pb-3 border-b border-[#E6E2D8]">
              <span>New Welfare Ticket</span>
              <span className="text-[#C5A059]">Local Tracker</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-medium text-[#003366] mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as WelfareTicket['category'])}
                  className="w-full h-9 px-3 bg-white border border-black/[0.08] rounded-[8px] text-[13.5px] focus:outline-none focus:border-[#C5A059]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#003366] mb-1.5">
                  Location *
                </label>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Zik Hall Block B"
                  className="w-full h-9 px-3 bg-white border border-black/[0.08] rounded-[8px] text-[13.5px] focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#003366] mb-1.5">
                Subject *
              </label>
              <input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of the issue"
                className="w-full h-9 px-3 bg-white border border-black/[0.08] rounded-[8px] text-[13.5px] focus:outline-none focus:border-[#C5A059]"
              />
            </div>

            <div>
              <label className="block text-[12px] font-medium text-[#003366] mb-1.5">
                Details *
              </label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="When did this start and how does it affect students?"
                className="w-full px-3 py-2 bg-white border border-black/[0.08] rounded-[8px] text-[13.5px] focus:outline-none focus:border-[#C5A059] resize-y"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-medium text-[#003366] mb-1.5">
                  Your name (optional)
                </label>
                <input
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  placeholder="Anonymous if blank"
                  className="w-full h-9 px-3 bg-white border border-black/[0.08] rounded-[8px] text-[13.5px] focus:outline-none focus:border-[#C5A059]"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#003366] mb-1.5">
                  Hall / Faculty (optional)
                </label>
                <input
                  value={hallOrFaculty}
                  onChange={(e) => setHallOrFaculty(e.target.value)}
                  placeholder="e.g. Queen Idia / Arts"
                  className="w-full h-9 px-3 bg-white border border-black/[0.08] rounded-[8px] text-[13.5px] focus:outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>

            {error && <p className="text-[13px] text-[#C5A059]">{error}</p>}
            {lastRef && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-[10px] bg-[#F4EFE2] border border-[#C5A059]/25 text-[13px] text-[#003366] flex items-center gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>
                  Logged under reference{' '}
                  <strong className="font-mono">{lastRef}</strong>.
                </span>
              </motion.div>
            )}

            <button type="submit" className="btn-heat cursor-pointer">
              <Send className="w-3.5 h-3.5" />
              <span>Submit report</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 divide-y divide-[#E6E2D8]">
          <div className="p-8">
            <p className="font-mono text-[11px] uppercase text-[#95A2B0] mb-4">
              Recent Report Log ({tickets.length})
            </p>
            <div className="divide-y divide-[#E6E2D8] max-h-[300px] overflow-y-auto pr-1">
              {tickets.map((t) => (
                <div key={t.id} className="py-3.5 first:pt-0">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#C5A059] tabular-nums">{t.reference}</span>
                    <span className="text-[#5F7285]">{t.status}</span>
                  </div>
                  <p className="text-[14px] font-medium text-[#003366] mt-1">{t.subject}</p>
                  <p className="text-[12px] text-[#5F7285] mt-0.5">
                    {t.location} · {t.submittedAt}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-8">
            <p className="font-mono text-[11px] uppercase text-[#C5A059] mb-4">
              Emergency &amp; Support Lines
            </p>
            <div className="divide-y divide-[#E6E2D8]">
              {EMERGENCY_CONTACTS.map((c) => (
                <div key={c.unit} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-[14px] font-medium text-[#003366]">{c.unit}</p>
                  <p className="font-mono text-[12px] text-[#334E68] mt-0.5 flex items-center gap-1.5 tabular-nums">
                    <Phone className="w-3 h-3 text-[#C5A059]" />
                    {c.line}
                  </p>
                  <p className="font-mono text-[11px] text-[#95A2B0] mt-0.5">
                    {c.hours} · {c.location}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Shuttle Corridors */}
      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        <ChapterMarker index="02" total="03" label="Approved Shuttle Corridors" />
        <div className="grid grid-cols-1 md:grid-cols-2">
          {SHUTTLE_ROUTES.map((route) => (
            <div key={route.id} className="p-7 border-b border-r border-[#E6E2D8] hover:bg-white transition-colors">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-[17px] font-medium text-[#003366]">
                  <Bus className="w-4 h-4 text-[#C5A059]" />
                  {route.corridor}
                </span>
                <span className="text-[20px] font-medium text-[#C5A059] tabular-nums shrink-0">
                  {route.fare}
                </span>
              </div>
              <p className="text-[13.5px] text-[#334E68] mt-2.5 leading-relaxed">
                {route.stops.join(' → ')}
              </p>
              <p className="font-mono text-[11px] text-[#5F7285] mt-3 tabular-nums">
                Est. {route.duration} · Peak: {route.peakHours}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 20 Faculties Directory */}
      <section className="rail-frame border-x border-b border-[#E6E2D8]">
        <ChapterMarker index="03" total="03" label="Academic Faculties Directory (20)" />
        <div className="p-5 md:px-8 border-b border-[#E6E2D8] flex flex-wrap items-center justify-between gap-4">
          <p className="text-[14px] text-[#334E68]">
            Complete listing of UI faculties and their accredited press organizations.
          </p>
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#95A2B0] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={facultyQuery}
              onChange={(e) => setFacultyQuery(e.target.value)}
              placeholder="Search faculty or press..."
              className="w-full h-9 pl-9 pr-3 bg-white border border-black/[0.08] rounded-[8px] text-[13px] focus:outline-none focus:border-[#C5A059]"
            />
          </div>
        </div>
        <div className="divide-y divide-[#E6E2D8]">
          {filteredFaculties.map((fac) => (
            <div
              key={fac.name}
              className="px-6 md:px-8 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-center text-[14px] hover:bg-white transition-colors"
            >
              <span className="sm:col-span-1 font-mono text-[12px] text-[#C5A059]">
                {fac.abbreviation}
              </span>
              <span className="sm:col-span-5 font-medium text-[#003366]">{fac.name}</span>
              <span className="sm:col-span-3 text-[#334E68]">{fac.wing}</span>
              <span className="sm:col-span-2 font-mono text-[12px] text-[#334E68]">
                {fac.pressOrg}
              </span>
              <span className="sm:col-span-1 font-mono text-[12px] text-[#95A2B0] sm:text-right tabular-nums">
                {fac.established}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
