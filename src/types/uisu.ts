export type PageId =
  | 'explore'
  | 'governance'
  | 'polls'
  | 'constitution'
  | 'places'
  | 'journal'
  | 'events'
  | 'welfare'
  | 'admin'
  | 'about';

export type UnionRole =
  | 'student'
  | 'src_rep'
  | 'house_officer'
  | 'executive'
  | 'treasurer'
  | 'press_editor'
  | 'admin';

export interface UnionUserProfile {
  uid: string;
  displayName: string;
  role: UnionRole;
  hallOrFaculty?: string;
}

export interface UnionMemo {
  id: string;
  refCode: string;
  recipient: string;
  subject: string;
  body: string;
  category: 'Internal Memo' | 'Management Letter' | 'Congress Notice' | 'Press Statement';
  status: 'Draft' | 'In Review' | 'Signed' | 'Dispatched';
  authorId: string;
  authorName: string;
  signatoryName?: string;
  createdAtLabel: string;
}

export interface TreasuryEntry {
  id: string;
  refCode: string;
  title: string;
  portfolio: string;
  kind: 'Income' | 'Disbursement';
  amountNgn: number;
  vendorOrSource: string;
  status: 'Pending Approval' | 'Approved' | 'Rejected';
  createdBy: string;
  createdByName: string;
  approvedBy?: string;
  createdAtLabel: string;
}

export interface SrcBillRecord {
  id: string;
  code: string;
  title: string;
  sponsor: string;
  constituency: string;
  reading: 'First Reading' | 'Second Reading' | 'Committee' | 'Passed';
  category: 'Welfare' | 'Finance' | 'Constitutional' | 'Academic';
  summary: string;
  ayeCount: number;
  nayCount: number;
  abstainCount: number;
  updatedBy: string;
}

export interface OfficialBroadcast {
  id: string;
  message: string;
  category: 'Notice' | 'Urgent' | 'Schedule';
  active: boolean;
  authorId: string;
  authorName: string;
}

export interface AuditLogEntry {
  id: string;
  actorId: string;
  action: string;
  targetCollection: string;
  targetId: string;
  summary: string;
  createdAtLabel: string;
}

export interface ExecutiveOfficer {
  id: string;
  office: string;
  name: string;
  department: string;
  level: string;
  hall: string;
  email: string;
  officeHours: string;
  mandate: string;
  priorities: string[];
  voteShare: string;
}

export interface SrcLeader {
  id: string;
  office: string;
  titleLabel: string;
  constituency: string;
  chamberSeat: string;
  mandate: string;
  officeHours: string;
  email: string;
}

export interface SrcConstituencySeat {
  id: string;
  name: string;
  group: 'Halls' | 'Faculties';
  seats: number;
  standingCommittee: string;
}

export interface PlenarySession {
  id: string;
  sittingCode: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  status: 'Upcoming' | 'Adjourned' | 'Special Sitting';
  orderPaperItems: string[];
}

export interface LegislativeBill {
  id: string;
  code: string;
  title: string;
  sponsor: string;
  constituency: string;
  reading: 'First Reading' | 'Second Reading' | 'Committee' | 'Passed';
  date: string;
  summary: string;
  category: 'Welfare' | 'Finance' | 'Constitutional' | 'Academic';
  committeeNote?: string;
  voteSummary?: { aye: number; nay: number; abstain: number };
  clauses?: string[];
}

export interface CampusPollOption {
  id: string;
  label: string;
  baseVotes: number;
}

export interface CampusPoll {
  id: string;
  title: string;
  category: 'Welfare' | 'Academic' | 'Campus Life' | 'Governance';
  question: string;
  summary: string;
  closesLabel: string;
  options: CampusPollOption[];
}

export interface ArchivedReferendum {
  id: string;
  session: string;
  category: 'Welfare' | 'Academic' | 'Campus Life' | 'Governance';
  title: string;
  outcome: string;
  turnout: string;
  winningOption: string;
  winningPct: number;
  closedDate: string;
}

export interface PollProposal {
  id: string;
  title: string;
  category: CampusPoll['category'];
  rationale: string;
  submittedBy: string;
  submittedAt: string;
}

export interface ConstitutionChapter {
  chapter: string;
  title: string;
  excerpt: string;
  articles: { number: string; heading: string; text: string }[];
}

export type PlaceCategory =
  | 'Landmarks'
  | 'Male Halls'
  | 'Female Halls'
  | 'Postgraduate'
  | 'Clinical';

export interface CampusPlace {
  id: string;
  name: string;
  nickname?: string;
  category: PlaceCategory;
  founded: string;
  motto?: string;
  coordinates: string;
  walkFromGate: string;
  distanceKm: number;
  imageKey: 'panorama' | 'sub' | 'halls' | 'library' | 'debate' | 'botanical';
  photoUrl?: string;
  photoCredit?: string;
  summary: string;
  history: string;
  highlights: string[];
  rivalryNote?: string;
  hotspot?: { xPercent: number; yPercent: number; label: string };
}

export interface JournalArticle {
  id: string;
  beat: 'Campus News' | 'Union Politics' | 'Opinion' | 'Culture & Arts' | 'Sports';
  title: string;
  deck: string;
  byline: string;
  pressOrg: string;
  date: string;
  readTime: string;
  featuredTier: 'lead' | 'secondary' | 'archive';
  imageKey: 'sub' | 'debate' | 'halls' | 'library' | 'panorama' | 'botanical';
  figureCaption: string;
  pullQuote: string;
  body: string[];
  footnotes: string[];
}

export interface UnionEvent {
  id: string;
  title: string;
  semester: 'Harmattan' | 'Rain';
  category: 'Debate' | 'Governance' | 'Tradition' | 'Sports' | 'Academic';
  dateISO: string;
  displayDate: string;
  time: string;
  venue: string;
  host: string;
  summary: string;
  imageKey: 'debate' | 'sub' | 'halls' | 'library' | 'panorama';
  featured?: boolean;
}

export interface WelfareTicket {
  id: string;
  reference: string;
  category:
    | 'Hostel Water & Power'
    | 'Campus Transport'
    | 'Academic Grievance'
    | 'Security & Lighting'
    | 'Bursary & Dues'
    | 'Sanitation';
  location: string;
  subject: string;
  description: string;
  reporterName: string;
  hallOrFaculty: string;
  submittedAt: string;
  status: 'Received' | 'Assigned to Desk' | 'In Review' | 'Escalated' | 'Resolved';
}

export interface ShuttleRoute {
  id: string;
  corridor: string;
  stops: string[];
  fare: string;
  duration: string;
  peakHours: string;
}

export interface FacultyEntry {
  name: string;
  established: string;
  wing: string;
  pressOrg: string;
  abbreviation: string;
}

export interface TimelineMilestone {
  year: string;
  title: string;
  era: string;
  description: string;
  location: string;
}

export interface BotanicalSpecimen {
  id: string;
  commonName: string;
  scientificName: string;
  bloomSeason: string;
  campusHabitat: string;
  status: string;
  notes: string;
  accentHex: string;
}
