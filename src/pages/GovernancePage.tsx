import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Clock, Mail, MapPin, X } from 'lucide-react';
import { ExecutiveOfficer } from '../types/uisu';
import { EDITORIAL_EASE } from '../components/MotionPrimitives';
import { OfficersShowcase } from '../components/OfficersShowcase';
import { SrcAssemblyView } from '../components/SrcAssemblyView';
import { ChamberMode, SeparationToggle } from '../components/SeparationToggle';

export function GovernancePage() {
  const [chamber, setChamber] = useState<ChamberMode>('cec');
  const [selectedOfficer, setSelectedOfficer] = useState<ExecutiveOfficer | null>(null);

  const handleChamberChange = (next: ChamberMode) => {
    setChamber(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F9F8F4] text-[#003366] min-h-screen">
      {/* Crisp Off-White Sticky Chamber Bar with Conceptual Physics Fulcrum Toggle */}
      <div className="sticky top-[72px] z-30 bg-[#F9F8F4] md:bg-[#F9F8F4]/95 md:backdrop-blur-md border-b border-[#e6e2d8]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-10 py-2 sm:py-3 flex flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-[2px] h-5 bg-[#C5A059] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.12em] text-[#967330] leading-none">
                Separation of Powers · 2026/27
              </p>
              <p className="text-[13px] sm:text-[14.5px] font-medium text-[#003366] leading-tight sm:mt-0.5 truncate">
                <span className="sm:hidden">
                  {chamber === 'cec' ? 'EXCO · 2026/27' : 'SRC · 12th Assembly'}
                </span>
                <span className="hidden sm:inline">
                  {chamber === 'cec'
                    ? 'Central Executive Council'
                    : 'Students’ Representative Council'}
                </span>
              </p>
            </div>
          </div>

          <SeparationToggle value={chamber} onChange={handleChamberChange} />
        </div>
      </div>

      {/* Switchable EXCO & SRC Sections */}
      <AnimatePresence mode="wait">
        {chamber === 'cec' ? (
          <motion.div
            key="cec"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          >
            <OfficersShowcase onSelectOfficer={setSelectedOfficer} />
          </motion.div>
        ) : (
          <motion.div
            key="src"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          >
            <SrcAssemblyView />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Officer Slide-Over Drawer */}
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
              className="w-full max-w-md bg-[#FFFFFF] h-full overflow-y-auto p-8 border-l border-[#e6e2d8]"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#e6e2d8]">
                <div>
                  <p className="font-mono text-[11px] uppercase text-[#967330]">
                    {selectedOfficer.office} · {selectedOfficer.voteShare}
                  </p>
                  <h2 className="text-[28px] font-medium tracking-[-0.01em] text-[#003366] mt-1 leading-tight">
                    {selectedOfficer.name}
                  </h2>
                </div>
                <button
                  onClick={() => setSelectedOfficer(null)}
                  aria-label="Close officer details"
                  className="h-8 w-8 rounded-[8px] border border-[#e6e2d8] hover:bg-[#f0ede4] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-5 space-y-2.5 text-[14px] text-[#334e68] border-b border-[#e6e2d8]">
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
                <p className="font-mono text-[11px] uppercase text-[#95a2b0]">Mandate</p>
                <p className="text-[15px] text-[#003366] leading-relaxed">
                  {selectedOfficer.mandate}
                </p>

                <p className="font-mono text-[11px] uppercase text-[#95a2b0] pt-3">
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
