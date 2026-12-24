import React from 'react';
import { HERO_STATS } from '../data/uisuData';
import { PageId } from '../types/uisu';
import { AsciiTopography } from './WorkbenchPrimitives';

interface SiteFooterProps {
  onNavigate: (page: PageId) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const columns: { heading: string; links: { label: string; page: PageId }[] }[] = [
    {
      heading: 'Governance',
      links: [
        { label: 'Executive Council', page: 'governance' },
        { label: 'SRC Bills & Motions', page: 'governance' },
        { label: 'Student Pulse Polls', page: 'governance' },
        { label: 'Constitution', page: 'governance' },
      ],
    },
    {
      heading: 'Campus Atlas',
      links: [
        { label: 'Tower Court & Gate', page: 'places' },
        { label: 'Halls of Residence', page: 'places' },
        { label: 'Kenneth Dike Library', page: 'places' },
        { label: 'Botanical Garden', page: 'places' },
      ],
    },
    {
      heading: 'Chronicles',
      links: [
        { label: 'UCJ Broadsheet', page: 'journal' },
        { label: 'Jaw War Almanac', page: 'events' },
        { label: 'Union Heritage', page: 'about' },
        { label: 'Campus Botanicals', page: 'about' },
      ],
    },
    {
      heading: 'Services',
      links: [
        { label: 'Welfare Report Desk', page: 'welfare' },
        { label: 'Shuttle Corridors', page: 'welfare' },
        { label: 'Emergency Lines', page: 'welfare' },
        { label: '20 Faculties Index', page: 'welfare' },
      ],
    },
  ];

  return (
    <footer className="bg-[#003366] text-[#F9F8F4] border-t border-[#C5A059]/30">
      <div className="rail-frame border-x border-[#C5A059]/20">
        <div className="relative flex items-center gap-3 font-mono text-[12px] leading-[16px] uppercase tracking-[0.04em] border-b border-[#C5A059]/20 py-4 px-5 md:px-7">
          <span aria-hidden="true" className="w-[2px] h-3.5 bg-[#C5A059] absolute left-0 top-1/2 -translate-y-1/2" />
          <span className="tabular-nums whitespace-nowrap shrink-0">
            <span className="text-[#F9F8F4]/45">[ </span>
            <span className="text-[#C5A059] font-medium">∞</span>
            <span className="text-[#F9F8F4]/45"> / UI ]</span>
          </span>
          <span aria-hidden="true" className="w-4 h-[1px] bg-[#C5A059]/30 shrink-0" />
          <span className="text-[#F9F8F4]/65 truncate">Directory &amp; Secretariat</span>
        </div>

        {/* Brand / Graphic Left + Assurance Right */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#C5A059]/20">
          <div className="md:col-span-6 p-7 md:p-9 border-b md:border-b-0 md:border-r border-[#C5A059]/20 flex flex-col justify-between min-h-[260px] overflow-hidden relative">
            <div className="relative z-10 max-w-sm">
              <div className="flex items-center gap-3 text-[15px] font-medium text-[#F9F8F4]">
                <img
                  src="/assets/uisu-logo.png"
                  alt="University of Ibadan Students' Union official logo"
                  className="h-9 w-auto object-contain shrink-0"
                />
                <span>UI Students’ Union</span>
              </div>
              <p className="text-[20px] leading-[1.4] tracking-[-0.005em] text-[#F9F8F4] mt-4">
                The civic platform for{' '}
                <span className="text-[#C5A059]">
                  Nigeria’s premier university — Recte Sapere Fons.
                </span>
              </p>
            </div>
            <AsciiTopography
              variant="orange-landscape"
              className="mt-8 -mx-4 -mb-4 leading-[1]"
            />
          </div>

          <div className="md:col-span-6 grid grid-cols-2 divide-y divide-[#C5A059]/20">
            <div className="p-7 border-r border-[#C5A059]/20 flex flex-col justify-between">
              <p className="font-mono text-[11px] uppercase text-[#C5A059]/75">Headquarters</p>
              <div className="mt-8">
                <p className="text-[14px] font-medium text-[#ffffff]">Kunle Adepeju Building</p>
                <p className="text-[13px] text-[#F9F8F4]/70 mt-1">Oduduwa Road, Ibadan</p>
              </div>
            </div>
            <div className="p-7 flex flex-col justify-between">
              <p className="font-mono text-[11px] uppercase text-[#C5A059]/75">Coordinates</p>
              <div className="mt-8">
                <p className="font-mono text-[13px] text-[#ffffff] tabular-nums">7° 26′ 30″ N</p>
                <p className="font-mono text-[13px] text-[#F9F8F4]/70 tabular-nums mt-0.5">3° 54′ 00″ E · {HERO_STATS.elevation}</p>
              </div>
            </div>
            <div className="p-7 border-r border-[#C5A059]/20 flex flex-col justify-between">
              <p className="font-mono text-[11px] uppercase text-[#C5A059]/75">Established</p>
              <p className="text-[28px] font-medium tracking-[-0.01em] text-[#C5A059] tabular-nums mt-4">
                1948
              </p>
            </div>
            <div className="p-7 flex flex-col justify-between">
              <p className="font-mono text-[11px] uppercase text-[#C5A059]/75">Active Session</p>
              <p className="text-[20px] font-medium tracking-[-0.01em] text-[#ffffff] tabular-nums mt-4">
                2026 / 2027
              </p>
            </div>
          </div>
        </div>

        {/* Four Equal Ruled Directory Columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#C5A059]/20">
          {columns.map((col, colIdx) => (
            <div
              key={col.heading}
              className={`${
                colIdx < columns.length - 1 ? 'lg:border-r border-[#C5A059]/20' : ''
              } ${colIdx % 2 === 0 ? 'border-r lg:border-r border-[#C5A059]/20' : ''} border-b lg:border-b-0`}
            >
              <div className="px-7 py-5 border-b border-[#C5A059]/20">
                <p className="text-[14px] font-medium text-[#C5A059]">{col.heading}</p>
              </div>
              <div className="divide-y divide-[#C5A059]/14">
                {col.links.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => onNavigate(link.page)}
                    className="w-full h-[52px] px-7 flex items-center text-left text-[14px] tracking-[0.01em] text-[#F9F8F4]/80 hover:text-[#C5A059] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Legal Row + Operational Status Signal */}
        <div className="px-7 h-[84px] flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => onNavigate('welfare')}
            className="h-9 px-3 rounded-[10px] inline-flex items-center gap-2 text-[14px] font-medium text-[#C5A059] hover:bg-white/[0.06] transition-colors cursor-pointer"
          >
            <span className="w-[6px] h-[6px] rounded-full bg-[#C5A059]" aria-hidden="true" />
            <span>Secretariat open · Mon–Fri 09:00–17:00</span>
          </button>

          <p className="font-mono text-[12px] text-[#F9F8F4]/65">
            © 2026 University of Ibadan Students’ Union
          </p>
        </div>
      </div>
    </footer>
  );
}
