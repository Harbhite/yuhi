export type PageId =
  | 'explore'
  | 'governance'
  | 'places'
  | 'journal'
  | 'events'
  | 'welfare'
  | 'about';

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
}

export interface CampusPollOption {
  id: string;
  label: string;
  baseVotes: number;
}

export interface CampusPoll {
  id: string;
  title: string;
  question: string;
  closesLabel: string;
  options: CampusPollOption[];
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
  status: 'Received' | 'Assigned to Desk' | 'In Review';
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
