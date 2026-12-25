import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db } from './firebase';
import { OperationType, handleFirestoreError } from './firestoreErrors';
import {
  AuditLogEntry,
  OfficialBroadcast,
  SrcBillRecord,
  TreasuryEntry,
  UnionMemo,
  UnionRole,
  UnionUserProfile,
  WelfareTicket,
} from '../types/uisu';

function formatTs(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }
  return 'Just now';
}

function autoRouteDesk(category: WelfareTicket['category']): string {
  switch (category) {
    case 'Hostel Water & Power':
      return 'VP & Hostel Utilities Desk';
    case 'Campus Transport':
      return 'Transport Monitoring Committee';
    case 'Security & Lighting':
      return 'House Secretary & Security';
    case 'Academic Grievance':
      return 'VP & Academic Affairs';
    case 'Bursary & Dues':
      return 'Treasurer & Finance Desk';
    case 'Sanitation':
      return 'Hall Health Ministers';
    default:
      return 'Secretariat Desk';
  }
}

export async function logAudit(
  action: string,
  targetCollection: string,
  targetId: string,
  summary: string,
) {
  const uid = auth.currentUser?.uid;
  if (!uid) return;
  try {
    await addDoc(collection(db, 'auditLogs'), {
      actorId: uid,
      action: action.slice(0, 80),
      targetCollection: targetCollection.slice(0, 64),
      targetId: targetId.slice(0, 128),
      summary: summary.slice(0, 280),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'auditLogs');
  }
}

// ---------- WELFARE TICKETS ----------
export async function submitLiveWelfareTicket(
  input: Omit<WelfareTicket, 'id' | 'reference' | 'submittedAt' | 'status'>,
): Promise<WelfareTicket> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Please sign in to submit a tracked welfare ticket.');
  const refNum = Math.floor(1000 + Math.random() * 8999);
  const reference = `UISU-2026-${refNum}`;
  const assignedDesk = autoRouteDesk(input.category);

  const payload = {
    reference,
    category: input.category,
    location: input.location.trim().slice(0, 160),
    subject: input.subject.trim().slice(0, 180),
    description: input.description.trim().slice(0, 2000),
    hallOrFaculty: (input.hallOrFaculty.trim() || 'University of Ibadan').slice(0, 120),
    reporterName: (input.reporterName.trim() || 'Verified Student').slice(0, 120),
    assignedDesk,
    status: 'Received' as const,
    ownerId: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const docRef = await addDoc(collection(db, 'welfareTickets'), payload);
    void logAudit('CREATE_TICKET', 'welfareTickets', docRef.id, `Filed ${reference}: ${payload.subject}`);
    return {
      id: docRef.id,
      reference,
      category: input.category,
      location: payload.location,
      subject: payload.subject,
      description: payload.description,
      hallOrFaculty: payload.hallOrFaculty,
      reporterName: payload.reporterName,
      submittedAt: 'Just now',
      status: 'Received',
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'welfareTickets');
  }
}

export interface LiveWelfareRecord extends WelfareTicket {
  assignedDesk: string;
  ownerId: string;
}

export async function fetchWelfareTickets(isOfficer: boolean): Promise<LiveWelfareRecord[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  try {
    const q = isOfficer
      ? query(collection(db, 'welfareTickets'), orderBy('createdAt', 'desc'), limit(40))
      : query(
          collection(db, 'welfareTickets'),
          where('ownerId', '==', uid),
          orderBy('createdAt', 'desc'),
          limit(40),
        );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        reference: data.reference,
        category: data.category,
        location: data.location,
        subject: data.subject,
        description: data.description,
        reporterName: data.reporterName,
        hallOrFaculty: data.hallOrFaculty,
        assignedDesk: data.assignedDesk || 'Secretariat Desk',
        ownerId: data.ownerId,
        submittedAt: formatTs(data.createdAt),
        status: data.status,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'welfareTickets');
  }
}

export async function updateWelfareStatus(
  ticketId: string,
  status: LiveWelfareRecord['status'],
  assignedDesk: string,
) {
  try {
    await updateDoc(doc(db, 'welfareTickets', ticketId), {
      status,
      assignedDesk: assignedDesk.slice(0, 120),
      updatedAt: serverTimestamp(),
    });
    void logAudit('TRIAGE_TICKET', 'welfareTickets', ticketId, `Set status to ${status} (${assignedDesk})`);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `welfareTickets/${ticketId}`);
  }
}

// ---------- SECRETARIAT MEMOS ----------
export async function fetchMemos(): Promise<UnionMemo[]> {
  try {
    const q = query(collection(db, 'memos'), orderBy('createdAt', 'desc'), limit(35));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        refCode: data.refCode,
        recipient: data.recipient,
        subject: data.subject,
        body: data.body,
        category: data.category,
        status: data.status,
        authorId: data.authorId,
        authorName: data.authorName,
        signatoryName: data.signatoryName || '',
        createdAtLabel: formatTs(data.createdAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'memos');
  }
}

export async function createMemoDraft(input: {
  recipient: string;
  subject: string;
  body: string;
  category: UnionMemo['category'];
  authorName: string;
}) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  const seq = Math.floor(100 + Math.random() * 899);
  const refCode = `UISU/SEC/2026/${seq}`;

  try {
    const docRef = await addDoc(collection(db, 'memos'), {
      refCode,
      recipient: input.recipient.trim().slice(0, 160),
      subject: input.subject.trim().slice(0, 200),
      body: input.body.trim().slice(0, 6000),
      category: input.category,
      status: 'Draft',
      authorId: uid,
      authorName: input.authorName.slice(0, 120),
      signatoryName: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    void logAudit('CREATE_MEMO', 'memos', docRef.id, `Drafted ${refCode}: ${input.subject}`);
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'memos');
  }
}

export async function advanceMemoStatus(
  memoId: string,
  status: UnionMemo['status'],
  signatoryName: string,
) {
  try {
    await updateDoc(doc(db, 'memos', memoId), {
      status,
      signatoryName: signatoryName.slice(0, 120),
      updatedAt: serverTimestamp(),
    });
    void logAudit('ADVANCE_MEMO', 'memos', memoId, `Memo moved to ${status}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `memos/${memoId}`);
  }
}

// ---------- TREASURY LEDGER ----------
export async function fetchTreasuryEntries(): Promise<TreasuryEntry[]> {
  try {
    const q = query(collection(db, 'treasuryLedger'), orderBy('createdAt', 'desc'), limit(40));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        refCode: data.refCode,
        title: data.title,
        portfolio: data.portfolio,
        kind: data.kind,
        amountNgn: Number(data.amountNgn) || 0,
        vendorOrSource: data.vendorOrSource,
        status: data.status,
        createdBy: data.createdBy,
        createdByName: data.createdByName,
        approvedBy: data.approvedBy || '',
        createdAtLabel: formatTs(data.createdAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'treasuryLedger');
  }
}

export async function createTreasuryEntry(input: {
  title: string;
  portfolio: string;
  kind: TreasuryEntry['kind'];
  amountNgn: number;
  vendorOrSource: string;
  createdByName: string;
}) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  const seq = Math.floor(100 + Math.random() * 899);
  const refCode = `TR/2026/${seq}`;

  try {
    const docRef = await addDoc(collection(db, 'treasuryLedger'), {
      refCode,
      title: input.title.trim().slice(0, 180),
      portfolio: input.portfolio.trim().slice(0, 100),
      kind: input.kind,
      amountNgn: Math.max(1, Math.min(100000000, Math.round(input.amountNgn))),
      vendorOrSource: input.vendorOrSource.trim().slice(0, 140),
      status: 'Pending Approval',
      createdBy: uid,
      createdByName: input.createdByName.slice(0, 120),
      approvedBy: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    void logAudit('CREATE_TREASURY', 'treasuryLedger', docRef.id, `Logged ${refCode}: ₦${input.amountNgn.toLocaleString()}`);
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'treasuryLedger');
  }
}

export async function reviewTreasuryEntry(
  entryId: string,
  status: 'Approved' | 'Rejected',
) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  try {
    await updateDoc(doc(db, 'treasuryLedger', entryId), {
      status,
      approvedBy: uid,
      updatedAt: serverTimestamp(),
    });
    void logAudit('REVIEW_TREASURY', 'treasuryLedger', entryId, `Treasury item marked ${status}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `treasuryLedger/${entryId}`);
  }
}

// ---------- SRC CLERK CONSOLE ----------
export async function fetchLiveSrcBills(): Promise<SrcBillRecord[]> {
  try {
    const q = query(collection(db, 'srcBills'), orderBy('updatedAt', 'desc'), limit(40));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        code: data.code,
        title: data.title,
        sponsor: data.sponsor,
        constituency: data.constituency,
        reading: data.reading,
        category: data.category,
        summary: data.summary,
        ayeCount: Number(data.ayeCount) || 0,
        nayCount: Number(data.nayCount) || 0,
        abstainCount: Number(data.abstainCount) || 0,
        updatedBy: data.updatedBy,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'srcBills');
  }
}

export async function createLiveSrcBill(input: {
  title: string;
  sponsor: string;
  constituency: string;
  category: SrcBillRecord['category'];
  summary: string;
}) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  const seq = String(Math.floor(20 + Math.random() * 89)).padStart(3, '0');
  const code = `SRC/2026/${seq}`;

  try {
    const docRef = await addDoc(collection(db, 'srcBills'), {
      code,
      title: input.title.trim().slice(0, 200),
      sponsor: input.sponsor.trim().slice(0, 120),
      constituency: input.constituency.trim().slice(0, 120),
      reading: 'First Reading',
      category: input.category,
      summary: input.summary.trim().slice(0, 1500),
      ayeCount: 0,
      nayCount: 0,
      abstainCount: 0,
      updatedBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    void logAudit('CREATE_BILL', 'srcBills', docRef.id, `Tabled ${code}: ${input.title}`);
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'srcBills');
  }
}

export async function updateLiveSrcBill(
  billId: string,
  patch: {
    reading: SrcBillRecord['reading'];
    ayeCount: number;
    nayCount: number;
    abstainCount: number;
  },
) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  try {
    await updateDoc(doc(db, 'srcBills', billId), {
      reading: patch.reading,
      ayeCount: Math.max(0, Math.min(500, Math.round(patch.ayeCount))),
      nayCount: Math.max(0, Math.min(500, Math.round(patch.nayCount))),
      abstainCount: Math.max(0, Math.min(500, Math.round(patch.abstainCount))),
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
    void logAudit('UPDATE_BILL', 'srcBills', billId, `Updated reading to ${patch.reading}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `srcBills/${billId}`);
  }
}

// ---------- BROADCAST BULLETINS ----------
export async function fetchActiveBroadcasts(): Promise<OfficialBroadcast[]> {
  try {
    const q = query(
      collection(db, 'broadcasts'),
      where('active', '==', true),
      limit(3),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        message: data.message,
        category: data.category,
        active: !!data.active,
        authorId: data.authorId,
        authorName: data.authorName,
      };
    });
  } catch {
    return [];
  }
}

export async function fetchAllBroadcasts(): Promise<OfficialBroadcast[]> {
  try {
    const q = query(collection(db, 'broadcasts'), orderBy('createdAt', 'desc'), limit(15));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        message: data.message,
        category: data.category,
        active: !!data.active,
        authorId: data.authorId,
        authorName: data.authorName,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'broadcasts');
  }
}

export async function publishBroadcast(input: {
  message: string;
  category: OfficialBroadcast['category'];
  authorName: string;
}) {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in required.');
  try {
    const docRef = await addDoc(collection(db, 'broadcasts'), {
      message: input.message.trim().slice(0, 280),
      category: input.category,
      active: true,
      authorId: uid,
      authorName: input.authorName.slice(0, 120),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    void logAudit('PUBLISH_BROADCAST', 'broadcasts', docRef.id, input.message.slice(0, 120));
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'broadcasts');
  }
}

export async function toggleBroadcastActive(id: string, active: boolean) {
  try {
    await updateDoc(doc(db, 'broadcasts', id), {
      active,
      updatedAt: serverTimestamp(),
    });
    void logAudit('TOGGLE_BROADCAST', 'broadcasts', id, `Broadcast active=${active}`);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `broadcasts/${id}`);
  }
}

// ---------- POLL VOTES (VERIFIED ONE-STUDENT-ONE-VOTE) ----------
export async function recordVerifiedVote(pollId: string, optionId: string) {
  const uid = auth.currentUser?.uid;
  if (!uid) return;
  const voteKey = `${pollId}_${uid}`;
  const ref = doc(db, 'pollVotes', voteKey);
  try {
    await setDoc(
      ref,
      {
        pollId,
        optionId,
        voterId: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: false },
    );
  } catch {
    // If already exists, update only optionId & updatedAt
    try {
      await updateDoc(ref, {
        optionId,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `pollVotes/${voteKey}`);
    }
  }
}

export async function fetchUserPollVotes(): Promise<Record<string, string>> {
  const uid = auth.currentUser?.uid;
  if (!uid) return {};
  try {
    const q = query(
      collection(db, 'pollVotes'),
      where('voterId', '==', uid),
      limit(30),
    );
    const snap = await getDocs(q);
    const result: Record<string, string> = {};
    snap.docs.forEach((d) => {
      const data = d.data();
      if (data.pollId && data.optionId) {
        result[data.pollId] = data.optionId;
      }
    });
    return result;
  } catch {
    return {};
  }
}

// ---------- ADMIN: ROLES & AUDIT ----------
export async function fetchAllUsers(): Promise<UnionUserProfile[]> {
  try {
    const q = query(collection(db, 'users'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: data.uid,
        displayName: data.displayName,
        role: data.role as UnionRole,
        hallOrFaculty: data.hallOrFaculty || '',
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'users');
  }
}

export async function assignUserRole(targetUid: string, role: UnionRole) {
  try {
    await updateDoc(doc(db, 'users', targetUid), {
      role,
      updatedAt: serverTimestamp(),
    });
    void logAudit('ASSIGN_ROLE', 'users', targetUid, `Assigned role "${role}"`);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${targetUid}`);
  }
}

export async function fetchAuditLogs(): Promise<AuditLogEntry[]> {
  try {
    const q = query(collection(db, 'auditLogs'), orderBy('createdAt', 'desc'), limit(40));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        actorId: data.actorId,
        action: data.action,
        targetCollection: data.targetCollection,
        targetId: data.targetId,
        summary: data.summary,
        createdAtLabel: formatTs(data.createdAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, 'auditLogs');
  }
}
