import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  FileText,
  Gavel,
  History,
  Landmark,
  LogIn,
  LogOut,
  Megaphone,
  Printer,
  ShieldCheck,
  Ticket,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  LiveWelfareRecord,
  advanceMemoStatus,
  assignUserRole,
  createLiveSrcBill,
  createMemoDraft,
  createTreasuryEntry,
  fetchAllBroadcasts,
  fetchAllUsers,
  fetchAuditLogs,
  fetchLiveSrcBills,
  fetchMemos,
  fetchTreasuryEntries,
  fetchWelfareTickets,
  publishBroadcast,
  reviewTreasuryEntry,
  toggleBroadcastActive,
  updateLiveSrcBill,
  updateWelfareStatus,
} from '../lib/adminService';
import {
  AuditLogEntry,
  OfficialBroadcast,
  PageId,
  SrcBillRecord,
  TreasuryEntry,
  UnionMemo,
  UnionRole,
  UnionUserProfile,
} from '../types/uisu';
import { EDITORIAL_EASE } from '../components/MotionPrimitives';
import { ChapterMarker, RegistrationGridOverlay } from '../components/WorkbenchPrimitives';

type DeckTab = 'welfare' | 'memos' | 'treasury' | 'src' | 'broadcasts' | 'roles';

interface AdminDeckPageProps {
  onNavigate: (page: PageId) => void;
}

const ROLE_OPTIONS: UnionRole[] = [
  'student',
  'src_rep',
  'house_officer',
  'executive',
  'treasurer',
  'press_editor',
  'admin',
];

const TICKET_STATUSES: LiveWelfareRecord['status'][] = [
  'Received',
  'Assigned to Desk',
  'In Review',
  'Escalated',
  'Resolved',
];

const BILL_READINGS: SrcBillRecord['reading'][] = [
  'First Reading',
  'Second Reading',
  'Committee',
  'Passed',
];

export function AdminDeckPage({ onNavigate }: AdminDeckPageProps) {
  const { user, profile, authReady, authError, isOfficer, isAdmin, signInWithGoogle, signOut } =
    useAuth();

  const [tab, setTab] = useState<DeckTab>('welfare');
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Live collections
  const [tickets, setTickets] = useState<LiveWelfareRecord[]>([]);
  const [memos, setMemos] = useState<UnionMemo[]>([]);
  const [treasury, setTreasury] = useState<TreasuryEntry[]>([]);
  const [bills, setBills] = useState<SrcBillRecord[]>([]);
  const [broadcasts, setBroadcasts] = useState<OfficialBroadcast[]>([]);
  const [users, setUsers] = useState<UnionUserProfile[]>([]);
  const [logs, setLogs] = useState<AuditLogEntry[]>([]);

  // Print preview modal
  const [printMemo, setPrintMemo] = useState<UnionMemo | null>(null);

  // Forms
  const [memoForm, setMemoForm] = useState({
    recipient: '',
    subject: '',
    body: '',
    category: 'Internal Memo' as UnionMemo['category'],
  });
  const [treasuryForm, setTreasuryForm] = useState({
    title: '',
    portfolio: 'Welfare & Utilities',
    kind: 'Disbursement' as TreasuryEntry['kind'],
    amountNgn: '',
    vendorOrSource: '',
  });
  const [billForm, setBillForm] = useState({
    title: '',
    sponsor: '',
    constituency: '',
    category: 'Welfare' as SrcBillRecord['category'],
    summary: '',
  });
  const [broadcastForm, setBroadcastForm] = useState({
    message: '',
    category: 'Notice' as OfficialBroadcast['category'],
  });

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3500);
  };

  const loadDeckData = useCallback(async () => {
    if (!user) return;
    setBusy(true);
    try {
      const tRows = await fetchWelfareTickets(isOfficer);
      setTickets(tRows);
      if (isOfficer) {
        const [mRows, trRows, bRows, brRows] = await Promise.all([
          fetchMemos(),
          fetchTreasuryEntries(),
          fetchLiveSrcBills(),
          fetchAllBroadcasts(),
        ]);
        setMemos(mRows);
        setTreasury(trRows);
        setBills(bRows);
        setBroadcasts(brRows);
      }
      if (isAdmin) {
        const [uRows, lRows] = await Promise.all([fetchAllUsers(), fetchAuditLogs()]);
        setUsers(uRows);
        setLogs(lRows);
      }
    } catch (err) {
      console.error(err);
      flash('Could not sync one or more collections. Verify rules and permissions.');
    } finally {
      setBusy(false);
    }
  }, [user, isOfficer, isAdmin]);

  useEffect(() => {
    if (authReady && user) {
      void loadDeckData();
    }
  }, [authReady, user, loadDeckData]);

  const approvedBalance = useMemo(() => {
    return treasury
      .filter((e) => e.status === 'Approved')
      .reduce((acc, e) => acc + (e.kind === 'Income' ? e.amountNgn : -e.amountNgn), 0);
  }, [treasury]);

  const pendingApprovalsCount = useMemo(
    () => treasury.filter((e) => e.status === 'Pending Approval').length,
    [treasury],
  );

  const openTicketsCount = useMemo(
    () => tickets.filter((t) => t.status !== 'Resolved').length,
    [tickets],
  );

  if (!authReady) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center bg-[#F9F8F4] text-[#003366]">
        <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-[#967330]">
          Initializing Secretariat Session…
        </p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="bg-[#F9F8F4] min-h-screen pb-20">
        <section className="relative border-b border-[#e6e2d8] overflow-hidden">
          <RegistrationGridOverlay showStars={false} />
          <div className="rail-frame border-x border-[#e6e2d8] relative z-10">
            <ChapterMarker index="OS" total="01" label="Secretariat & Officer Command Deck" />
            <div className="p-8 md:p-16 max-w-2xl mx-auto text-center space-y-6">
              <img
                src="/assets/uisu-logo.png"
                alt="UI'SU Crest"
                className="h-14 w-auto mx-auto"
                style={{
                  filter:
                    'brightness(0) saturate(100%) invert(14%) sepia(63%) saturate(2100%) hue-rotate(192deg) brightness(93%) contrast(103%)',
                }}
              />
              <h1
                className="font-display font-extrabold uppercase tracking-[-0.02em] text-[#003366]"
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', lineHeight: 0.92 }}
              >
                UNION <span className="text-[#C5A059]">COMMAND</span>
              </h1>
              <p className="text-[15.5px] text-[#334e68] leading-relaxed">
                Sign in with Google to access your verified student ticket tracker, ballot sync,
                or—for accredited executives, SRC officers, and treasury stewards—the live
                Secretariat Memo, Welfare Triage, SRC Clerk, and Dual-Approval Ledger engines.
              </p>

              <div className="pt-2 flex flex-col items-center gap-3">
                <button
                  onClick={() => void signInWithGoogle()}
                  className="btn-heat cursor-pointer !h-11 !px-6 inline-flex items-center gap-2.5"
                >
                  <LogIn className="w-4 h-4 text-[#C5A059]" />
                  <span>Sign in with Google</span>
                </button>
                {authError && (
                  <p className="font-mono text-[11.5px] text-[#967330] max-w-md">{authError}</p>
                )}
              </div>

              <div className="pt-6 border-t border-[#e6e2d8] grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                {[
                  ['Welfare Triage', 'Auto-routed queues & live ticket tracking'],
                  ['Memos & Treasury', 'Letterhead builder & dual-signatory ledger'],
                  ['SRC & Broadcasts', 'Live bills, roll-call tallies & verified bulletins'],
                ].map(([title, copy]) => (
                  <div key={title} className="p-4 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[10px]">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#967330]">
                      {title}
                    </p>
                    <p className="text-[13px] text-[#334e68] mt-1">{copy}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const tabs: { id: DeckTab; label: string; icon: React.ComponentType<{ className?: string }> }[] =
    [
      { id: 'welfare', label: 'Welfare Triage', icon: Ticket },
      ...(isOfficer
        ? ([
            { id: 'memos', label: 'Memos & Letters', icon: FileText },
            { id: 'treasury', label: 'Treasury Ledger', icon: Landmark },
            { id: 'src', label: 'SRC Clerk', icon: Gavel },
            { id: 'broadcasts', label: 'Broadcasts', icon: Megaphone },
          ] as { id: DeckTab; label: string; icon: React.ComponentType<{ className?: string }> }[])
        : []),
      ...(isAdmin
        ? ([
            { id: 'roles', label: 'Roles & Audit', icon: Users },
          ] as { id: DeckTab; label: string; icon: React.ComponentType<{ className?: string }> }[])
        : []),
    ];

  return (
    <div className="bg-[#F9F8F4] text-[#003366] min-h-screen pb-20">
      {/* Masthead */}
      <section className="relative border-b border-[#e6e2d8] overflow-hidden">
        <RegistrationGridOverlay showStars={false} />
        <div className="rail-frame border-x border-[#e6e2d8] relative z-10">
          <ChapterMarker index="OS" total="06" label="Live Firestore Command Deck · 2026 / 2027" />
          <div className="p-6 md:p-10 flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#967330]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{profile?.role?.replace('_', ' ') ?? 'student'}</span>
              </div>
              <h1 className="font-display font-extrabold uppercase text-[38px] md:text-[50px] leading-[0.95] text-[#003366] mt-1">
                {profile?.displayName || 'Union Member'}
              </h1>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => void loadDeckData()}
                className="btn-neutral cursor-pointer !h-9"
              >
                {busy ? 'Syncing…' : 'Refresh'}
              </button>
              <button
                onClick={() => void signOut()}
                className="h-9 px-3.5 rounded-[8px] border border-[#e6e2d8] bg-[#FFFFFF] text-[#003366] hover:border-[#C5A059] text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-[#e6e2d8] divide-x divide-[#e6e2d8] bg-[#FFFFFF]">
            <div className="p-5 md:px-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#967330]">
                Open Tickets
              </p>
              <p className="font-display font-bold text-[34px] text-[#003366] tabular-nums leading-none mt-1.5">
                {openTicketsCount}
              </p>
            </div>
            <div className="p-5 md:px-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#967330]">
                Memos Queued
              </p>
              <p className="font-display font-bold text-[34px] text-[#003366] tabular-nums leading-none mt-1.5">
                {memos.length}
              </p>
            </div>
            <div className="p-5 md:px-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#967330]">
                Pending Approvals
              </p>
              <p className="font-display font-bold text-[34px] text-[#003366] tabular-nums leading-none mt-1.5">
                {pendingApprovalsCount}
              </p>
            </div>
            <div className="p-5 md:px-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#967330]">
                Approved Balance
              </p>
              <p className="font-display font-bold text-[28px] md:text-[32px] text-[#003366] tabular-nums leading-none mt-2">
                ₦{approvedBalance.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Engine Tabs */}
          <div className="p-3 md:px-6 border-t border-[#e6e2d8] bg-[#F9F8F4] flex items-center gap-1.5 overflow-x-auto">
            {tabs.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setTab(item.id)}
                  className={`h-9 px-3.5 rounded-[8px] text-[13px] font-medium inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#003366] text-[#F9F8F4]'
                      : 'text-[#334e68] hover:text-[#003366] hover:bg-[#FFFFFF]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#C5A059]' : 'text-[#95a2b0]'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
            {toast && (
              <span className="ml-auto font-mono text-[11px] text-[#967330] whitespace-nowrap px-2">
                {toast}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Engine Body */}
      <section className="rail-frame border-x border-b border-[#e6e2d8] bg-[#FFFFFF]">
        <AnimatePresence mode="wait">
          {/* ENGINE 2: WELFARE TRIAGE */}
          {tab === 'welfare' && (
            <motion.div
              key="welfare"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="divide-y divide-[#e6e2d8]"
            >
              <div className="p-6 md:px-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-[20px] font-medium text-[#003366]">
                    {isOfficer ? 'Campus Welfare Triage Queue' : 'Your Submitted Welfare Tickets'}
                  </h2>
                  <p className="text-[13.5px] text-[#5f7285]">
                    {isOfficer
                      ? 'Auto-routed by issue category. Advance statuses cleanly to maintain SLA accountability.'
                      : 'Track real-time progress on reports you submitted via the Welfare Desk.'}
                  </p>
                </div>
                <button
                  onClick={() => onNavigate('welfare')}
                  className="btn-heat cursor-pointer !h-9"
                >
                  File New Ticket
                </button>
              </div>

              {tickets.length === 0 ? (
                <div className="p-12 text-center text-[14px] text-[#5f7285]">
                  No live Firestore tickets yet. Submit a report from the Welfare Desk to test auto-routing.
                </div>
              ) : (
                tickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="p-6 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
                  >
                    <div className="lg:col-span-3 space-y-1 font-mono text-[11.5px]">
                      <p className="text-[#967330] font-medium">{ticket.reference}</p>
                      <p className="text-[#5f7285]">{ticket.submittedAt}</p>
                      <p className="text-[#003366]">{ticket.assignedDesk}</p>
                    </div>
                    <div className="lg:col-span-6 space-y-1">
                      <h3 className="text-[17px] font-medium text-[#003366]">{ticket.subject}</h3>
                      <p className="text-[13.5px] text-[#334e68]">{ticket.description}</p>
                      <p className="font-mono text-[11px] text-[#5f7285]">
                        {ticket.category} · {ticket.location} ({ticket.hallOrFaculty})
                      </p>
                    </div>
                    <div className="lg:col-span-3 flex lg:justify-end">
                      {isOfficer ? (
                        <select
                          value={ticket.status}
                          disabled={ticket.status === 'Resolved' && !isAdmin}
                          onChange={async (e) => {
                            const next = e.target.value as LiveWelfareRecord['status'];
                            await updateWelfareStatus(ticket.id, next, ticket.assignedDesk);
                            flash(`Updated ${ticket.reference} → ${next}`);
                            void loadDeckData();
                          }}
                          className="h-9 px-3 bg-[#F9F8F4] border border-[#e6e2d8] rounded-[8px] text-[13px] text-[#003366] focus:outline-none focus:border-[#C5A059]"
                        >
                          {TICKET_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="h-7 px-3 rounded-[6px] border border-[#C5A059]/45 bg-[#F4EFE2] font-mono text-[11px] text-[#003366] inline-flex items-center">
                          {ticket.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}

          {/* ENGINE 1: SECRETARIAT MEMOS & LETTERHEAD */}
          {tab === 'memos' && isOfficer && (
            <motion.div
              key="memos"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e6e2d8]"
            >
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!memoForm.recipient.trim() || !memoForm.subject.trim() || memoForm.body.trim().length < 10) return;
                  await createMemoDraft({
                    ...memoForm,
                    authorName: profile?.displayName || 'Union Officer',
                  });
                  setMemoForm({ recipient: '', subject: '', body: '', category: 'Internal Memo' });
                  flash('Memo draft saved with official reference number.');
                  void loadDeckData();
                }}
                className="lg:col-span-5 p-6 md:p-8 space-y-4 bg-[#F9F8F4]"
              >
                <h2 className="text-[19px] font-medium text-[#003366]">Draft Official Memo</h2>
                <select
                  value={memoForm.category}
                  onChange={(e) => setMemoForm((f) => ({ ...f, category: e.target.value as UnionMemo['category'] }))}
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                >
                  <option value="Internal Memo">Internal Memo</option>
                  <option value="Management Letter">Management Letter</option>
                  <option value="Congress Notice">Congress Notice</option>
                  <option value="Press Statement">Press Statement</option>
                </select>
                <input
                  required
                  value={memoForm.recipient}
                  onChange={(e) => setMemoForm((f) => ({ ...f, recipient: e.target.value }))}
                  placeholder="Recipient (e.g. Dean of Students)"
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <input
                  required
                  value={memoForm.subject}
                  onChange={(e) => setMemoForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Subject line"
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <textarea
                  required
                  rows={5}
                  value={memoForm.body}
                  onChange={(e) => setMemoForm((f) => ({ ...f, body: e.target.value }))}
                  placeholder="Write official correspondence body (min 10 characters)..."
                  className="w-full p-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <button type="submit" className="btn-heat cursor-pointer">
                  Save Draft Memo
                </button>
              </form>

              <div className="lg:col-span-7 divide-y divide-[#e6e2d8]">
                {memos.length === 0 ? (
                  <p className="p-10 text-[14px] text-[#5f7285]">
                    No memos drafted yet. Create your first correspondence item on the left.
                  </p>
                ) : (
                  memos.map((m) => (
                    <div key={m.id} className="p-6 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="text-[#967330]">{m.refCode} · {m.category}</span>
                        <span className="px-2 py-0.5 rounded-[4px] border border-[#e6e2d8] bg-[#F9F8F4] text-[#003366]">
                          {m.status}
                        </span>
                      </div>
                      <h3 className="text-[17px] font-medium text-[#003366]">{m.subject}</h3>
                      <p className="text-[13px] text-[#5f7285]">To: {m.recipient}</p>
                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <button
                          onClick={() => setPrintMemo(m)}
                          className="h-8 px-3 rounded-[7px] border border-[#e6e2d8] bg-[#F9F8F4] text-[12px] text-[#003366] inline-flex items-center gap-1.5 cursor-pointer hover:border-[#C5A059]"
                        >
                          <Printer className="w-3.5 h-3.5 text-[#C5A059]" />
                          <span>Letterhead Preview</span>
                        </button>
                        {(profile?.role === 'executive' || isAdmin) && m.status !== 'Dispatched' && (
                          <button
                            onClick={async () => {
                              const next: UnionMemo['status'] =
                                m.status === 'Draft'
                                  ? 'In Review'
                                  : m.status === 'In Review'
                                  ? 'Signed'
                                  : 'Dispatched';
                              await advanceMemoStatus(m.id, next, profile?.displayName || 'Executive');
                              flash(`Memo moved to ${next}`);
                              void loadDeckData();
                            }}
                            className="h-8 px-3 rounded-[7px] bg-[#003366] text-[#F9F8F4] text-[12px] font-medium cursor-pointer"
                          >
                            Advance →{' '}
                            {m.status === 'Draft'
                              ? 'Review'
                              : m.status === 'In Review'
                              ? 'Sign'
                              : 'Dispatch'}
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {/* ENGINE 4: TREASURY DUAL-APPROVAL LEDGER */}
          {tab === 'treasury' && isOfficer && (
            <motion.div
              key="treasury"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e6e2d8]"
            >
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const amt = Number(treasuryForm.amountNgn);
                  if (!treasuryForm.title.trim() || !amt || amt <= 0) return;
                  await createTreasuryEntry({
                    title: treasuryForm.title,
                    portfolio: treasuryForm.portfolio,
                    kind: treasuryForm.kind,
                    amountNgn: amt,
                    vendorOrSource: treasuryForm.vendorOrSource || 'Union Account',
                    createdByName: profile?.displayName || 'Officer',
                  });
                  setTreasuryForm({
                    title: '',
                    portfolio: 'Welfare & Utilities',
                    kind: 'Disbursement',
                    amountNgn: '',
                    vendorOrSource: '',
                  });
                  flash('Entry logged for dual-signatory approval.');
                  void loadDeckData();
                }}
                className="lg:col-span-4 p-6 md:p-8 space-y-4 bg-[#F9F8F4]"
              >
                <h2 className="text-[19px] font-medium text-[#003366]">Log Voucher</h2>
                <select
                  value={treasuryForm.kind}
                  onChange={(e) => setTreasuryForm((f) => ({ ...f, kind: e.target.value as TreasuryEntry['kind'] }))}
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                >
                  <option value="Disbursement">Disbursement (Outflow)</option>
                  <option value="Income">Income (Inflow)</option>
                </select>
                <input
                  required
                  value={treasuryForm.title}
                  onChange={(e) => setTreasuryForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="Purpose / Line Item"
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <input
                  required
                  value={treasuryForm.portfolio}
                  onChange={(e) => setTreasuryForm((f) => ({ ...f, portfolio: e.target.value }))}
                  placeholder="Portfolio (e.g. Sports, SUB Upkeep)"
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <input
                  required
                  type="number"
                  min="1"
                  value={treasuryForm.amountNgn}
                  onChange={(e) => setTreasuryForm((f) => ({ ...f, amountNgn: e.target.value }))}
                  placeholder="Amount (NGN)"
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <input
                  required
                  value={treasuryForm.vendorOrSource}
                  onChange={(e) => setTreasuryForm((f) => ({ ...f, vendorOrSource: e.target.value }))}
                  placeholder="Vendor or Funding Source"
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <button type="submit" className="btn-heat cursor-pointer">
                  Submit for Co-Sign
                </button>
              </form>

              <div className="lg:col-span-8 divide-y divide-[#e6e2d8]">
                {treasury.length === 0 ? (
                  <p className="p-10 text-[14px] text-[#5f7285]">
                    No ledger entries yet. Log your first income or disbursement voucher.
                  </p>
                ) : (
                  treasury.map((entry) => {
                    const canCoSign =
                      entry.status === 'Pending Approval' &&
                      (isAdmin ||
                        ((profile?.role === 'treasurer' || profile?.role === 'executive') &&
                          entry.createdBy !== user.uid));
                    return (
                      <div key={entry.id} className="p-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="space-y-1">
                          <p className="font-mono text-[11px] text-[#967330]">
                            {entry.refCode} · {entry.portfolio} · {entry.status}
                          </p>
                          <p className="text-[16px] font-medium text-[#003366]">{entry.title}</p>
                          <p className="text-[12.5px] text-[#5f7285]">
                            {entry.vendorOrSource} · Logged by {entry.createdByName}
                          </p>
                        </div>
                        <div className="text-right space-y-2">
                          <p className="font-display font-bold text-[24px] tabular-nums text-[#003366]">
                            {entry.kind === 'Income' ? '+' : '−'}₦{entry.amountNgn.toLocaleString()}
                          </p>
                          {canCoSign && (
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={async () => {
                                  await reviewTreasuryEntry(entry.id, 'Approved');
                                  flash(`Approved ${entry.refCode}`);
                                  void loadDeckData();
                                }}
                                className="h-7 px-2.5 rounded-[6px] bg-[#003366] text-[#F9F8F4] text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3 h-3 text-[#C5A059]" /> Approve
                              </button>
                              <button
                                onClick={async () => {
                                  await reviewTreasuryEntry(entry.id, 'Rejected');
                                  flash(`Rejected ${entry.refCode}`);
                                  void loadDeckData();
                                }}
                                className="h-7 px-2.5 rounded-[6px] border border-[#e6e2d8] text-[11px] text-[#5f7285] cursor-pointer"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          )}

          {/* ENGINE 3: SRC CLERK CONSOLE */}
          {tab === 'src' && isOfficer && (
            <motion.div
              key="src"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e6e2d8]"
            >
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!billForm.title.trim() || !billForm.summary.trim()) return;
                  await createLiveSrcBill({
                    title: billForm.title,
                    sponsor: billForm.sponsor || profile?.displayName || 'Hon. Member',
                    constituency: billForm.constituency || 'Union Assembly',
                    category: billForm.category,
                    summary: billForm.summary,
                  });
                  setBillForm({ title: '', sponsor: '', constituency: '', category: 'Welfare', summary: '' });
                  flash('Bill filed to live SRC docket.');
                  void loadDeckData();
                }}
                className="lg:col-span-4 p-6 md:p-8 space-y-4 bg-[#F9F8F4]"
              >
                <h2 className="text-[19px] font-medium text-[#003366]">Table New Bill</h2>
                <input
                  required
                  value={billForm.title}
                  onChange={(e) => setBillForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder="Bill / Motion Title"
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <input
                  required
                  value={billForm.sponsor}
                  onChange={(e) => setBillForm((f) => ({ ...f, sponsor: e.target.value }))}
                  placeholder="Sponsor (e.g. Hon. A. Bello)"
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <input
                  required
                  value={billForm.constituency}
                  onChange={(e) => setBillForm((f) => ({ ...f, constituency: e.target.value }))}
                  placeholder="Hall or Faculty Constituency"
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <select
                  value={billForm.category}
                  onChange={(e) => setBillForm((f) => ({ ...f, category: e.target.value as SrcBillRecord['category'] }))}
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                >
                  <option value="Welfare">Welfare</option>
                  <option value="Finance">Finance</option>
                  <option value="Constitutional">Constitutional</option>
                  <option value="Academic">Academic</option>
                </select>
                <textarea
                  required
                  rows={4}
                  value={billForm.summary}
                  onChange={(e) => setBillForm((f) => ({ ...f, summary: e.target.value }))}
                  placeholder="Summary of proposed resolution..."
                  className="w-full p-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <button type="submit" className="btn-heat cursor-pointer">
                  File Bill to Docket
                </button>
              </form>

              <div className="lg:col-span-8 divide-y divide-[#e6e2d8]">
                {bills.length === 0 ? (
                  <p className="p-10 text-[14px] text-[#5f7285]">
                    No live bills tabled yet. File one on the left to manage readings and floor roll-call counts.
                  </p>
                ) : (
                  bills.map((bill) => (
                    <div key={bill.id} className="p-6 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="text-[#967330]">{bill.code} · {bill.category}</span>
                        <span className="text-[#5f7285]">{bill.sponsor} · {bill.constituency}</span>
                      </div>
                      <h3 className="text-[17px] font-medium text-[#003366]">{bill.title}</h3>
                      <p className="text-[13.5px] text-[#334e68]">{bill.summary}</p>
                      {(isAdmin || profile?.role === 'house_officer') && (
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <select
                            value={bill.reading}
                            onChange={async (e) => {
                              await updateLiveSrcBill(bill.id, {
                                reading: e.target.value as SrcBillRecord['reading'],
                                ayeCount: bill.ayeCount,
                                nayCount: bill.nayCount,
                                abstainCount: bill.abstainCount,
                              });
                              flash(`Updated ${bill.code}`);
                              void loadDeckData();
                            }}
                            className="h-8 px-2.5 bg-[#F9F8F4] border border-[#e6e2d8] rounded-[7px] text-[12px]"
                          >
                            {BILL_READINGS.map((r) => (
                              <option key={r} value={r}>{r}</option>
                            ))}
                          </select>
                          <button
                            onClick={async () => {
                              await updateLiveSrcBill(bill.id, {
                                reading: bill.reading,
                                ayeCount: bill.ayeCount + 1,
                                nayCount: bill.nayCount,
                                abstainCount: bill.abstainCount,
                              });
                              void loadDeckData();
                            }}
                            className="h-8 px-2.5 rounded-[7px] bg-[#F4EFE2] border border-[#C5A059]/45 font-mono text-[11px] cursor-pointer"
                          >
                            + Aye ({bill.ayeCount})
                          </button>
                          <button
                            onClick={async () => {
                              await updateLiveSrcBill(bill.id, {
                                reading: bill.reading,
                                ayeCount: bill.ayeCount,
                                nayCount: bill.nayCount + 1,
                                abstainCount: bill.abstainCount,
                              });
                              void loadDeckData();
                            }}
                            className="h-8 px-2.5 rounded-[7px] bg-[#F9F8F4] border border-[#e6e2d8] font-mono text-[11px] cursor-pointer"
                          >
                            + Nay ({bill.nayCount})
                          </button>
                          <button
                            onClick={async () => {
                              await updateLiveSrcBill(bill.id, {
                                reading: bill.reading,
                                ayeCount: bill.ayeCount,
                                nayCount: bill.nayCount,
                                abstainCount: bill.abstainCount + 1,
                              });
                              void loadDeckData();
                            }}
                            className="h-8 px-2.5 rounded-[7px] bg-[#F9F8F4] border border-[#e6e2d8] font-mono text-[11px] cursor-pointer"
                          >
                            + Abstain ({bill.abstainCount})
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {/* ENGINE 6: VERIFIED BROADCASTS */}
          {tab === 'broadcasts' && isOfficer && (
            <motion.div
              key="broadcasts"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e6e2d8]"
            >
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (broadcastForm.message.trim().length < 4) return;
                  await publishBroadcast({
                    message: broadcastForm.message,
                    category: broadcastForm.category,
                    authorName: profile?.displayName || 'PRO Desk',
                  });
                  setBroadcastForm({ message: '', category: 'Notice' });
                  flash('Official bulletin pushed live across portal.');
                  void loadDeckData();
                }}
                className="lg:col-span-5 p-6 md:p-8 space-y-4 bg-[#F9F8F4]"
              >
                <h2 className="text-[19px] font-medium text-[#003366]">Publish Official Bulletin</h2>
                <select
                  value={broadcastForm.category}
                  onChange={(e) => setBroadcastForm((f) => ({ ...f, category: e.target.value as OfficialBroadcast['category'] }))}
                  className="w-full h-9 px-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                >
                  <option value="Notice">Notice</option>
                  <option value="Schedule">Schedule</option>
                  <option value="Urgent">Urgent</option>
                </select>
                <textarea
                  required
                  maxLength={280}
                  rows={3}
                  value={broadcastForm.message}
                  onChange={(e) => setBroadcastForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Concise verified announcement for all students..."
                  className="w-full p-3 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px] text-[13.5px]"
                />
                <button type="submit" className="btn-heat cursor-pointer">
                  Publish Live
                </button>
              </form>

              <div className="lg:col-span-7 divide-y divide-[#e6e2d8]">
                {broadcasts.length === 0 ? (
                  <p className="p-10 text-[14px] text-[#5f7285]">
                    No official bulletins published yet.
                  </p>
                ) : (
                  broadcasts.map((br) => (
                    <div key={br.id} className="p-6 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-mono text-[10.5px] uppercase text-[#967330]">
                          {br.category} · {br.active ? 'Live on Portal' : 'Archived'}
                        </p>
                        <p className="text-[14.5px] text-[#003366] mt-1">{br.message}</p>
                        <p className="font-mono text-[10.5px] text-[#5f7285] mt-1">
                          Issued by {br.authorName}
                        </p>
                      </div>
                      <button
                        onClick={async () => {
                          await toggleBroadcastActive(br.id, !br.active);
                          void loadDeckData();
                        }}
                        className="h-8 px-3 rounded-[7px] border border-[#e6e2d8] bg-[#F9F8F4] text-[12px] cursor-pointer shrink-0"
                      >
                        {br.active ? 'Archive' : 'Activate'}
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}

          {/* ADMIN ROLES & AUDIT TRAIL */}
          {tab === 'roles' && isAdmin && (
            <motion.div
              key="roles"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#e6e2d8]"
            >
              <div className="lg:col-span-6 p-6 md:p-8 space-y-4">
                <h2 className="text-[19px] font-medium text-[#003366] flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#C5A059]" />
                  <span>Member Roles ({users.length})</span>
                </h2>
                <div className="divide-y divide-[#e6e2d8] border border-[#e6e2d8] rounded-[10px]">
                  {users.map((u) => (
                    <div key={u.uid} className="p-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[14.5px] font-medium text-[#003366] truncate">
                          {u.displayName}
                        </p>
                        <p className="font-mono text-[10px] text-[#5f7285] truncate">{u.uid}</p>
                      </div>
                      <select
                        value={u.role}
                        onChange={async (e) => {
                          await assignUserRole(u.uid, e.target.value as UnionRole);
                          flash(`Role updated for ${u.displayName}`);
                          void loadDeckData();
                        }}
                        className="h-8 px-2.5 bg-[#F9F8F4] border border-[#e6e2d8] rounded-[7px] font-mono text-[11px]"
                      >
                        {ROLE_OPTIONS.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6 p-6 md:p-8 space-y-4 bg-[#F9F8F4]">
                <h2 className="text-[19px] font-medium text-[#003366] flex items-center gap-2">
                  <History className="w-4 h-4 text-[#C5A059]" />
                  <span>Append-Only Audit Stream</span>
                </h2>
                <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                  {logs.map((entry) => (
                    <div key={entry.id} className="p-3.5 bg-[#FFFFFF] border border-[#e6e2d8] rounded-[8px]">
                      <div className="flex justify-between font-mono text-[10px] text-[#967330]">
                        <span>{entry.action}</span>
                        <span className="text-[#5f7285]">{entry.createdAtLabel}</span>
                      </div>
                      <p className="text-[13px] text-[#003366] mt-1">{entry.summary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Official Letterhead Print Preview Modal */}
      <AnimatePresence>
        {printMemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrintMemo(null)}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#FFFFFF] text-[#003366] border border-[#e6e2d8] rounded-[12px] p-8 md:p-10 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between pb-6 border-b-2 border-[#003366]">
                <div className="flex items-center gap-3">
                  <img
                    src="/assets/uisu-logo.png"
                    alt=""
                    className="h-12 w-auto"
                    style={{
                      filter:
                        'brightness(0) saturate(100%) invert(14%) sepia(63%) saturate(2100%) hue-rotate(192deg) brightness(93%) contrast(103%)',
                    }}
                  />
                  <div>
                    <p className="font-display font-bold uppercase text-[20px] leading-tight">
                      University of Ibadan Students’ Union
                    </p>
                    <p className="font-serif italic text-[13px] text-[#967330]">
                      Recte Sapere Fons · Kunle Adepeju Building, Ibadan
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setPrintMemo(null)}
                  className="h-8 w-8 rounded-[8px] border border-[#e6e2d8] flex items-center justify-center cursor-pointer print:hidden"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="py-5 flex justify-between font-mono text-[11px] text-[#5f7285] border-b border-[#e6e2d8]">
                <span>REF: {printMemo.refCode}</span>
                <span>{printMemo.createdAtLabel}</span>
              </div>

              <div className="py-6 space-y-4">
                <p className="text-[13.5px]">
                  <strong className="font-mono uppercase text-[11px] text-[#967330] mr-2">To:</strong>
                  {printMemo.recipient}
                </p>
                <h3 className="font-serif text-[22px] underline underline-offset-4 decoration-[#C5A059]">
                  {printMemo.subject}
                </h3>
                <p className="text-[14.5px] leading-[1.75] whitespace-pre-wrap text-[#1e3550]">
                  {printMemo.body}
                </p>
              </div>

              <div className="pt-8 mt-4 border-t border-[#e6e2d8] flex items-end justify-between">
                <div>
                  <p className="font-serif italic text-[18px] text-[#003366]">
                    {printMemo.signatoryName || printMemo.authorName}
                  </p>
                  <p className="font-mono text-[10.5px] uppercase text-[#5f7285]">
                    {printMemo.status} · UI’SU Secretariat
                  </p>
                </div>
                <button
                  onClick={() => window.print()}
                  className="btn-heat cursor-pointer print:hidden inline-flex items-center gap-2"
                >
                  <Printer className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
