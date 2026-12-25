import React, { useEffect, useState } from 'react';
import { Megaphone, X } from 'lucide-react';
import { fetchActiveBroadcasts } from '../lib/adminService';
import { OfficialBroadcast } from '../types/uisu';

export function BroadcastRibbon() {
  const [bulletin, setBulletin] = useState<OfficialBroadcast | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let active = true;
    fetchActiveBroadcasts()
      .then((rows) => {
        if (active && rows.length > 0) setBulletin(rows[0]);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (!bulletin || dismissed) return null;

  return (
    <div className="bg-[#003366] text-[#F9F8F4] border-b border-[#C5A059]/45 px-4 py-2 relative z-40">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-3 text-[12.5px]">
        <div className="flex items-center gap-2.5 min-w-0">
          <Megaphone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#C5A059] shrink-0">
            {bulletin.category}
          </span>
          <p className="truncate text-[#F9F8F4]/95">{bulletin.message}</p>
        </div>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Dismiss official bulletin"
          className="text-[#F9F8F4]/70 hover:text-white cursor-pointer shrink-0 p-0.5"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
