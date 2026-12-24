import {
  ArchivedReferendum,
  BotanicalSpecimen,
  CampusPlace,
  CampusPoll,
  ConstitutionChapter,
  ExecutiveOfficer,
  FacultyEntry,
  JournalArticle,
  LegislativeBill,
  PlenarySession,
  ShuttleRoute,
  SrcConstituencySeat,
  SrcLeader,
  TimelineMilestone,
  UnionEvent,
} from '../types/uisu';

export const ASSETS = {
  panorama: '/src/assets/images/ui_hero_panorama_1798150973459.jpg',
  sub: '/src/assets/images/ui_sub_kunle_adepeju_1798150974161.jpg',
  debate: '/src/assets/images/ui_jaw_war_debate_1798150975085.jpg',
  halls: '/src/assets/images/ui_halls_courtyard_1798150974674.jpg',
  library: '/src/assets/images/ui_library_modernism_1798150977018.jpg',
  botanical: '/src/assets/images/ui_botanical_specimen_plate_1798150976365.jpg',
} as const;

export const HERO_STATS = {
  coordinates: '7° 26′ 30″ N · 3° 54′ 00″ E',
  elevation: '230 M',
  campusArea: '1,030 HA',
  session: '2026 / 2027',
  founded: '1948',
  motto: 'Recte Sapere Fons',
  biome: 'Tropical Guinea Savanna',
  season: 'Harmattan',
  weather: '31°C',
  wind: '10 km/h',
};

export const EXECUTIVE_COUNCIL: ExecutiveOfficer[] = [
  {
    id: 'president',
    office: 'President',
    name: 'Abiola Olaniyi Isaac',
    department: 'Agricultural Extension & Rural Development',
    level: '400 Level',
    hall: 'Independence Hall',
    email: 'president@uisu.edu.ng',
    officeHours: 'Mon–Thu · 10:00–14:00 (Suite 01, SUB)',
    mandate:
      'Presides over the Central Executive Council, represents the student body before Senate and Council, and anchors welfare advocacy across every hall and faculty.',
    priorities: [
      'Sustainable hostel water and solar backup lighting rollout',
      'Expanded intra-campus shuttle fleet during peak morning lectures',
      'Quarterly open town halls at Trenchard Hall and Kunle Adepeju courtyard',
    ],
    voteShare: 'Elected · Oct 2026',
  },
  {
    id: 'vp',
    office: 'Vice President',
    name: 'Bankole Margret Abidemi',
    department: 'Faculty of Arts',
    level: '400 Level',
    hall: 'Queen Idia Hall',
    email: 'vp@uisu.edu.ng',
    officeHours: 'Tue–Fri · 11:00–15:00 (Suite 02, SUB)',
    mandate:
      'Coordinates union welfare committees, academic support programmes, female hall liaisons, and acts as chief deputy to the President.',
    priorities: [
      'Extended evening study-room lighting and fan repairs across halls',
      'Peer mentorship clinic for incoming 100-level students',
      'Strengthened sanitation inspections with Hall Health Ministers',
    ],
    voteShare: 'Elected · Oct 2026',
  },
  {
    id: 'gen-sec',
    office: 'General Secretary',
    name: 'Yusuf Ibraheem Adeniyi',
    department: 'Faculty of Education',
    level: '400 Level',
    hall: 'Nnamdi Azikiwe Hall',
    email: 'gensec@uisu.edu.ng',
    officeHours: 'Mon–Fri · 09:30–14:30 (Secretariat, SUB)',
    mandate:
      'Custodian of the union secretariat, official resolutions, congress minutes, inter-union correspondence, and public releases.',
    priorities: [
      'Open digital archive of all congress minutes and SRC directives',
      '24-hour resolution tracking log for welfare petitions',
      'Modernised booking calendar for Kunle Adepeju auditorium & lounges',
    ],
    voteShare: 'Elected · Oct 2026',
  },
  {
    id: 'ags',
    office: 'Assistant General Secretary',
    name: 'Olaniyan Abdulsamad',
    department: 'Faculty of Science',
    level: '300 Level',
    hall: 'Sultan Bello Hall',
    email: 'ags@uisu.edu.ng',
    officeHours: 'Mon, Wed, Fri · 12:00–16:00 (Secretariat, SUB)',
    mandate:
      'Supports secretariat operations, manages union correspondence archives, and coordinates notices for faculties and hall noticeboards.',
    priorities: [
      'Unified digital noticeboard bulletin across all 20 faculties',
      'Streamlined correspondence desk for campus societies',
      'Freshers handbook distribution across undergraduate halls',
    ],
    voteShare: '6,815 Votes · Oct 2026',
  },
  {
    id: 'treasurer',
    office: 'Treasurer',
    name: 'Adeife Israel Ayoade',
    department: 'Economics & Management Sciences',
    level: '400 Level',
    hall: 'Mellanby Hall',
    email: 'treasurer@uisu.edu.ng',
    officeHours: 'Tue & Thu · 10:00–14:00 (Finance Desk, SUB)',
    mandate:
      'Safeguards union funds in concert with the Senior Treasurer, maintains transparent ledgers, and publishes semester expenditure statements.',
    priorities: [
      'Semester-by-semester published financial statements',
      'Digital receipting for union dues and auditorium rentals',
      'Timely budget disbursements to union sports and debate delegates',
    ],
    voteShare: 'Elected · Oct 2026',
  },
  {
    id: 'pro',
    office: 'Public Relations Officer',
    name: 'Jedidiah Temitope',
    department: 'Communication & Language Arts',
    level: '300 Level',
    hall: 'Kuti Hall',
    email: 'pro@uisu.edu.ng',
    officeHours: 'Mon–Thu · 11:00–16:00 (Media Wing, SUB)',
    mandate:
      'Official voice of the union, bridging the Executive Council, the Union of Campus Journalists (UCJ), and external media institutions.',
    priorities: [
      'Verified weekly broadsheet briefing every Sunday evening',
      'Direct rumour-debunking desk during exam and registration windows',
      'Structured press briefings following every major management meeting',
    ],
    voteShare: 'Elected · Oct 2026',
  },
  {
    id: 'sports-sec',
    office: 'Sports Secretary',
    name: 'Oladipupo Al-Ameen Korede',
    department: 'Human Kinetics & Health Education',
    level: '300 Level',
    hall: 'Tedder Hall',
    email: 'sports@uisu.edu.ng',
    officeHours: 'Mon–Fri · 14:00–17:00 (Sports Pavilion)',
    mandate:
      'Directs the UI Seals athletic calendar, inter-hall championships, swimming gala, and NUGA preparation squads.',
    priorities: [
      'Revitalised inter-hall football and athletics league tables',
      'Evening floodlight maintenance at the SUB basketball court',
      'Medical readiness partnerships with Jaja Clinic for fixtures',
    ],
    voteShare: 'Elected · Oct 2026',
  },
  {
    id: 'house-sec',
    office: 'House Secretary',
    name: 'Emmanuel O. Akinbusuyi',
    department: 'Faculty of Technology',
    level: '400 Level',
    hall: 'Independence Hall',
    email: 'housesec@uisu.edu.ng',
    officeHours: 'Mon–Fri · 10:00–15:00 (SUB Maintenance)',
    mandate:
      'Oversees the upkeep of the Kunle Adepeju Building, student lounges, butteries, reading spaces, and union physical facilities.',
    priorities: [
      'Restoration of SUB reading room seating and ventilation',
      'Accessible ramps and signage throughout Kunle Adepeju courtyard',
      'Scheduled preventive maintenance for common-room power inverters',
    ],
    voteShare: 'Elected · Oct 2026',
  },
];

export const SRC_LEADERSHIP: SrcLeader[] = [
  {
    id: 'speaker',
    office: 'Speaker of the House',
    titleLabel: 'Rt. Hon. Speaker',
    constituency: 'Presiding Officer · 12th Assembly',
    chamberSeat: 'Chair 01 · Rostrum',
    mandate:
      'Presides over ordinary and emergency plenaries of the Students’ Representative Council, enforces standing orders, and certifies passed bills for executive assent.',
    officeHours: 'Mon & Wed · 11:00–14:00 (SRC Chamber, SUB)',
    email: 'speaker.src@uisu.edu.ng',
  },
  {
    id: 'deputy-speaker',
    office: 'Deputy Speaker',
    titleLabel: 'Hon. Deputy Speaker',
    constituency: 'Committee of the Whole Chair',
    chamberSeat: 'Chair 02 · Rostrum',
    mandate:
      'Chairs the Committee of the Whole during bill mark-ups, deputises for the Speaker, and coordinates standing committee submission deadlines.',
    officeHours: 'Tue & Thu · 10:00–13:00 (SRC Chamber, SUB)',
    email: 'deputyspeaker.src@uisu.edu.ng',
  },
  {
    id: 'clerk',
    office: 'Clerk of the House',
    titleLabel: 'Clerk · Hansard Desk',
    constituency: 'Assembly Secretariat',
    chamberSeat: 'Table of the House',
    mandate:
      'Maintains official Order Papers, records roll-call votes, publishes verified Hansards, and dispatches legislative resolutions to the Executive Council.',
    officeHours: 'Mon–Fri · 10:00–15:00 (Suite 09, SUB)',
    email: 'clerk.src@uisu.edu.ng',
  },
  {
    id: 'chief-whip',
    office: 'Chief Whip',
    titleLabel: 'Hon. Chief Whip',
    constituency: 'Quorum & Order Liaison',
    chamberSeat: 'Front Bench · East',
    mandate:
      'Safeguards attendance across Hall and Faculty constituencies, tracks voting quorum requirements, and fosters bipartisan discipline during heated floor debates.',
    officeHours: 'Wed & Fri · 12:00–15:00 (SRC Lounge, SUB)',
    email: 'whip.src@uisu.edu.ng',
  },
];

export const SRC_SEATS: SrcConstituencySeat[] = [
  { id: 'zik-seat', name: 'Nnamdi Azikiwe Hall', group: 'Halls', seats: 8, standingCommittee: 'Welfare & Security' },
  { id: 'indy-seat', name: 'Independence Hall', group: 'Halls', seats: 8, standingCommittee: 'Finance & Audit' },
  { id: 'awo-seat', name: 'Obafemi Awolowo Hall', group: 'Halls', seats: 9, standingCommittee: 'Hostel Utilities' },
  { id: 'idia-seat', name: 'Queen Idia Hall', group: 'Halls', seats: 7, standingCommittee: 'Academic Affairs' },
  { id: 'queens-seat', name: 'Queen Elizabeth II Hall', group: 'Halls', seats: 6, standingCommittee: 'Health & Sanitation' },
  { id: 'mellanby-seat', name: 'Kenneth Mellanby Hall', group: 'Halls', seats: 6, standingCommittee: 'Standing Orders' },
  { id: 'kuti-seat', name: 'Ransome-Kuti Hall', group: 'Halls', seats: 6, standingCommittee: 'Ethics & Privileges' },
  { id: 'tedder-seat', name: 'Lord Tedder Hall', group: 'Halls', seats: 5, standingCommittee: 'Sports & Culture' },
  { id: 'bello-seat', name: 'Sultan Bello Hall', group: 'Halls', seats: 6, standingCommittee: 'Public Accounts' },
  { id: 'abh-seat', name: 'Alexander Brown Hall (UCH)', group: 'Halls', seats: 5, standingCommittee: 'Clinical Welfare' },
  { id: 'pg-seat', name: 'Tafawa Balewa / PG Hall', group: 'Halls', seats: 4, standingCommittee: 'Research & Grants' },
  { id: 'arts-seat', name: 'Faculty of Arts', group: 'Faculties', seats: 4, standingCommittee: 'Culture & Heritage' },
  { id: 'sci-seat', name: 'Faculty of Science', group: 'Faculties', seats: 4, standingCommittee: 'Digital Archive' },
  { id: 'soc-seat', name: 'Faculty of The Social Sciences', group: 'Faculties', seats: 4, standingCommittee: 'Budget & Planning' },
  { id: 'edu-seat', name: 'Faculty of Education', group: 'Faculties', seats: 4, standingCommittee: 'Academic Affairs' },
  { id: 'law-seat', name: 'Faculty of Law', group: 'Faculties', seats: 4, standingCommittee: 'Constitutional Review' },
  { id: 'tech-seat', name: 'Faculty of Technology', group: 'Faculties', seats: 4, standingCommittee: 'Works & Transport' },
  { id: 'agric-seat', name: 'Faculty of Agriculture & RNR', group: 'Faculties', seats: 4, standingCommittee: 'Food & Buttery' },
  { id: 'ems-seat', name: 'Economics & Management', group: 'Faculties', seats: 3, standingCommittee: 'Public Accounts' },
  { id: 'med-seat', name: 'College of Medicine (UCH)', group: 'Faculties', seats: 5, standingCommittee: 'Health & Clinical' },
  { id: 'cmp-seat', name: 'Computing & EDM', group: 'Faculties', seats: 3, standingCommittee: 'Digital Infrastructure' },
  { id: 'vet-seat', name: 'Vet Medicine & Pharmacy', group: 'Faculties', seats: 3, standingCommittee: 'Jaja Clinic Liaison' },
];

export const SRC_PLENARY_SCHEDULE: PlenarySession[] = [
  {
    id: 'plenary-01',
    sittingCode: 'PLEN-12/04',
    title: 'First Ordinary Sitting · Harmattan Semester',
    date: '16 Jan 2027',
    time: '10:00 AM',
    venue: 'SRC Legislative Chamber, SUB',
    status: 'Upcoming',
    orderPaperItems: [
      'Adoption of minutes from the inauguration sitting',
      'Second Reading: Mandatory Semester Financial Publication Bill',
      'Committee Report: Intra-Campus Shuttle Fare Stabilization Charter',
    ],
  },
  {
    id: 'plenary-02',
    sittingCode: 'PLEN-12/05',
    title: 'Harmattan Budget & Audit Hearing',
    date: '30 Jan 2027',
    time: '11:00 AM',
    venue: 'SRC Legislative Chamber, SUB',
    status: 'Upcoming',
    orderPaperItems: [
      'Executive Council mid-semester expenditure briefing',
      'Question Time for House Secretary & Sports Secretary',
      'Motion on solar walkway lighting phase II verification',
    ],
  },
  {
    id: 'plenary-03',
    sittingCode: 'SPEC-12/01',
    title: 'Special Joint Sitting · Constitutional Archive',
    date: '13 Feb 2027',
    time: '02:00 PM',
    venue: 'Trenchard Hall Annex',
    status: 'Special Sitting',
    orderPaperItems: [
      'Public gallery review of Digital Archive Amendment (SRC/2026/011)',
      'Oral submissions from UCJ-UI and hall press editors',
    ],
  },
  {
    id: 'plenary-00',
    sittingCode: 'PLEN-12/03',
    title: 'Emergency Sitting · Night Safety Directive',
    date: '14 Nov 2026',
    time: '04:00 PM',
    venue: 'SRC Legislative Chamber, SUB',
    status: 'Adjourned',
    orderPaperItems: [
      'Passed: Campus Walkway Illumination & Night Safety Resolution (SRC/2026/004)',
      'Mandated bi-weekly inspection logs across SUB–Queens–Idia corridors',
    ],
  },
];

export const LEGISLATIVE_BILLS: LegislativeBill[] = [
  {
    id: 'bill-01',
    code: 'SRC/2026/004',
    title: 'Campus Walkway Illumination & Night Safety Resolution',
    sponsor: 'Hon. Toluwani Adebayo',
    constituency: 'Queen Elizabeth II Hall',
    reading: 'Passed',
    date: '14 Nov 2026',
    summary:
      'Mandates joint weekly audits of solar streetlamps along the SUB–Queens–Idia–Abadina corridors and a public repair log maintained by the House Secretary.',
    category: 'Welfare',
    committeeNote:
      'Joint Welfare & Security Committee endorsed rapid replacement of 18 priority luminaire poles before Harmattan examination reading weeks.',
    voteSummary: { aye: 82, nay: 4, abstain: 6 },
    clauses: [
      'Weekly evening lighting audit submitted jointly by House Secretary and hall security reps.',
      'Public digital fault-log board updated every Friday before 16:00 at the SUB.',
      'Immediate escalation memo to Maintenance whenever a primary corridor remains unlit for 72 hours.',
    ],
  },
  {
    id: 'bill-02',
    code: 'SRC/2026/007',
    title: 'Mandatory Semester Financial Publication Bill',
    sponsor: 'Hon. Chidi Nwosu',
    constituency: 'Faculty of Economics',
    reading: 'Second Reading',
    date: '02 Dec 2026',
    summary:
      'Requires the Executive Council to table itemised receipts and budget variances at the Assembly floor 14 days before the end of every semester.',
    category: 'Finance',
    committeeNote:
      'Public Accounts Committee recommended standardising voucher reference formats alongside the Treasurer’s summary sheet.',
    voteSummary: { aye: 64, nay: 11, abstain: 13 },
    clauses: [
      'Line-item publication of hall sports grants, debate sponsorships, and secretariat upkeep.',
      'Mandatory variance explanation for any line exceeding approved budget by more than 10%.',
      'Open copies deposited at UCJ Suite 14 and Kenneth Dike Library reserve desk.',
    ],
  },
  {
    id: 'bill-03',
    code: 'SRC/2026/009',
    title: 'Intra-Campus Shuttle Fare Stabilization Charter',
    sponsor: 'Hon. Ibrahim Yusuf',
    constituency: 'Nnamdi Azikiwe Hall',
    reading: 'Committee',
    date: '09 Dec 2026',
    summary:
      'Establishes a transparent transport monitoring committee composed of hall representatives and campus transport operators to prevent unapproved fare hikes.',
    category: 'Welfare',
    committeeNote:
      'Works & Transport Committee currently reconciling fuel benchmark figures with the Main Gate and Awo Hall driver unions.',
    clauses: [
      'Clear fare plates displayed visibly at Main Gate, SUB, Zik, and Awo shuttle stands.',
      'Two-week notice and SRC hearing required prior to any proposed fare band review.',
      'Dedicated student complaint channel linked directly to the Welfare Desk ticket queue.',
    ],
  },
  {
    id: 'bill-04',
    code: 'SRC/2026/011',
    title: 'Digital Archive & Constitution Accessibility Amendment',
    sponsor: 'Hon. Oyindamola Lawal',
    constituency: 'Faculty of Law',
    reading: 'First Reading',
    date: '18 Dec 2026',
    summary:
      'Amends standing orders to recognise verified electronic copies of the UISU Constitution and SRC Hansards hosted on the union portal as official reference texts.',
    category: 'Constitutional',
    committeeNote:
      'Referred to Constitutional Review Committee for alignment with Chapter IV authentication clauses.',
    clauses: [
      'Every passed amendment published electronically within 10 academic days of certification.',
      'Searchable chapter numbering synced with the printed secretariat compendium.',
      'Archival timestamps verified by the Clerk of the House and Speaker.',
    ],
  },
  {
    id: 'bill-05',
    code: 'SRC/2026/012',
    title: 'Library Reading Room Extended Hours Petition',
    sponsor: 'Hon. Farouk Suleiman',
    constituency: 'Faculty of Computing',
    reading: 'Second Reading',
    date: '20 Dec 2026',
    summary:
      'Advocates for overnight reading wings at Kenneth Dike Library and faculty annexes during the three-week examination period with dedicated shuttle pickups.',
    category: 'Academic',
    committeeNote:
      'Academic Affairs Committee conducting power-backup capacity check with KDL and Faculty of Technology annexes.',
    voteSummary: { aye: 71, nay: 3, abstain: 9 },
    clauses: [
      'Designated 24-hour quiet wings during the 21-day Harmattan and Rain exam calendar.',
      'Coordinated security patrol rotations connecting KDL to Queens, Mellanby, and SUB.',
      'Scheduled 11:00 PM and 01:00 AM return loops to outer northern residences.',
    ],
  },
  {
    id: 'bill-06',
    code: 'SRC/2026/014',
    title: 'Hostel Water Pumping Schedule Transparency Act',
    sponsor: 'Hon. Zainab Olatunji',
    constituency: 'Obafemi Awolowo Hall',
    reading: 'Committee',
    date: '21 Dec 2026',
    summary:
      'Standardises morning and evening borehole pumping bulletins across undergraduate halls and creates a rapid escalation workflow for pump outages.',
    category: 'Welfare',
    committeeNote:
      'Hostel Utilities Committee collecting baseline daily tank reserve readings from all 11 residential halls.',
    clauses: [
      'Published pumping windows posted on hall noticeboards and welfare dispatch channels.',
      'Reserve tanker contingency trigger if any hall faces 36 hours without reticulated water.',
    ],
  },
  {
    id: 'bill-07',
    code: 'SRC/2026/016',
    title: 'Campus Press Access & Open Gallery Guarantee',
    sponsor: 'Hon. Daniel Adeyemi',
    constituency: 'Ransome-Kuti Hall',
    reading: 'Passed',
    date: '23 Dec 2026',
    summary:
      'Reaffirms unhindered seating, recording rights, and timely Order Paper access for accredited UCJ-UI and hall press journalists during ordinary SRC sittings.',
    category: 'Constitutional',
    committeeNote:
      'Unanimously seconded during December sitting to strengthen institutional openness under Article 19.',
    voteSummary: { aye: 88, nay: 1, abstain: 2 },
    clauses: [
      'Order Papers shared digitally with accredited press desks 24 hours ahead of ordinary sittings.',
      'Dedicated front-row press gallery reserved inside the Kunle Adepeju Legislative Chamber.',
    ],
  },
];

export const CAMPUS_POLLS: CampusPoll[] = [
  {
    id: 'poll-reading-hours',
    title: 'Union Welfare Pulse · Harmattan Semester',
    category: 'Welfare',
    question: 'Which campus facility upgrade should receive the next priority advocacy push from the Executive Council?',
    summary: 'Results feed directly into the CEC’s January capital priority memo tabled before University Management and the SRC Welfare Committee.',
    closesLabel: 'Closes 31 Jan 2027',
    options: [
      { id: 'solar-lighting', label: 'Solar lighting across night walkways & reading rooms', baseVotes: 418 },
      { id: 'shuttle-buses', label: 'Expanded morning shuttle fleet from Main Gate & Agbowo', baseVotes: 364 },
      { id: 'water-reticulation', label: 'Hostel borehole pumping schedules & water storage tanks', baseVotes: 292 },
      { id: 'sub-wifi', label: 'High-speed student Wi-Fi hub at Kunle Adepeju Building', baseVotes: 247 },
    ],
  },
  {
    id: 'poll-union-week',
    title: 'Culture & Traditions Advisory',
    category: 'Campus Life',
    question: 'Which anchor event would you most like expanded during the 2027 Union Week?',
    summary: 'Helps the planning committee balance venue capacity at Trenchard Hall and the SUB courtyard across the five-day flagship week.',
    closesLabel: 'Closes 12 Feb 2027',
    options: [
      { id: 'jaw-war-showcase', label: 'Inter-Hall Spoken Word & Exhibition Debate Night', baseVotes: 381 },
      { id: 'career-symposium', label: 'Alumni Mentorship & Tech Career Fair at Trenchard Hall', baseVotes: 312 },
      { id: 'food-heritage', label: 'Campus Cultural Carnival & Heritage Tasting Courtyard', baseVotes: 276 },
    ],
  },
  {
    id: 'poll-kdl-hours',
    title: 'Exam Period Study Survey',
    category: 'Academic',
    question: 'Which evening study space extension would benefit your faculty most during Harmattan exams?',
    summary: 'Informs the Academic Affairs Committee supporting SRC/2026/012 on extended reading-room hours and overnight security patrols.',
    closesLabel: 'Closes 24 Jan 2027',
    options: [
      { id: 'kdl-main-overnight', label: 'Kenneth Dike Library Ground & Mezzanine overnight wings', baseVotes: 504 },
      { id: 'faculty-annexes', label: 'Faculty lecture theatre annexes kept open till 12 midnight', baseVotes: 329 },
      { id: 'sub-reading-room', label: 'Inverter-backed Kunle Adepeju Building reading lounges', baseVotes: 288 },
    ],
  },
  {
    id: 'poll-town-hall-format',
    title: 'Accountability & Civic Dialogue',
    category: 'Governance',
    question: 'How should quarterly Executive & SRC open accountability town halls be scheduled?',
    summary: 'Guides the General Secretary and Speaker’s Office in setting accessible dialogue windows across main campus and UCH.',
    closesLabel: 'Closes 08 Feb 2027',
    options: [
      { id: 'hybrid-trenchard', label: 'Hybrid Trenchard Hall forum + live Q&A transcript archive', baseVotes: 356 },
      { id: 'rotating-halls', label: 'Rotating evening clinics hosted inside major halls & ABH', baseVotes: 421 },
      { id: 'faculty-roundtables', label: 'Smaller afternoon roundtables grouped by academic faculty', baseVotes: 198 },
    ],
  },
];

export const ARCHIVED_REFERENDA: ArchivedReferendum[] = [
  {
    id: 'ref-2026-01',
    session: '2025 / 2026',
    category: 'Welfare',
    title: 'Standardized Shuttle Queue & Fare Card Display Referendum',
    outcome: 'Adopted into Executive Policy',
    turnout: '4,812 students',
    winningOption: 'Approve mandatory visible fare boards at all stands',
    winningPct: 86,
    closedDate: '14 Jun 2026',
  },
  {
    id: 'ref-2026-02',
    session: '2025 / 2026',
    category: 'Governance',
    title: 'Digital Release of SRC Ordinary Sitting Hansards',
    outcome: 'Referred to Constitutional Review (SRC/2026/011)',
    turnout: '3,940 students',
    winningOption: 'Publish verified Hansards within 10 academic days',
    winningPct: 91,
    closedDate: '02 May 2026',
  },
  {
    id: 'ref-2025-03',
    session: '2024 / 2025',
    category: 'Campus Life',
    title: 'SUB Basketball Court Floodlight Restoration Allocation',
    outcome: 'Completed · Courts Active',
    turnout: '3,218 students',
    winningOption: 'Prioritise solar-hybrid floodlights for evening fixtures',
    winningPct: 74,
    closedDate: '21 Feb 2025',
  },
];

export const CONSTITUTION_CHAPTERS: ConstitutionChapter[] = [
  {
    chapter: 'Chapter I',
    title: 'Supremacy, Name & Motto',
    excerpt:
      'Establishes the University of Ibadan Students’ Union as the single democratic body representing all matriculated students of the premier university.',
    articles: [
      {
        number: 'Article 1',
        heading: 'Name & Seat',
        text: 'The Union shall be known as the University of Ibadan Students’ Union (UI’SU), with its permanent secretariat domiciled at the Adekunle Adepeju Memorial Building, University of Ibadan.',
      },
      {
        number: 'Article 2',
        heading: 'Guiding Aims',
        text: 'To protect and advance the academic, cultural, and material welfare of students, foster intellectual freedom, and uphold the university motto: Recte Sapere Fons.',
      },
      {
        number: 'Article 4',
        heading: 'Supremacy of the Constitution',
        text: 'This Constitution stands supreme over hall, faculty, and society bye-laws insofar as union representation is concerned. Any inconsistent provision shall be void to the extent of its inconsistency.',
      },
    ],
  },
  {
    chapter: 'Chapter II',
    title: 'The Executive Council (CEC)',
    excerpt:
      'Defines the powers, collective responsibility, and accountability of the elected eight-member Central Executive Council led by the President.',
    articles: [
      {
        number: 'Article 8',
        heading: 'Composition',
        text: 'The Executive Council consists of the President, Vice President, General Secretary, Assistant General Secretary, Treasurer, House Secretary, Public Relations Officer, and Sports Secretary.',
      },
      {
        number: 'Article 11',
        heading: 'Accountability to Congress & SRC',
        text: 'All executive resolutions touching union finances or student-wide negotiations shall be reported to the Students’ Representative Council and remain subject to parliamentary oversight.',
      },
      {
        number: 'Article 13',
        heading: 'Tenure & Transition',
        text: 'Officers hold office for one academic session following free campus-wide elections and shall execute an open handover audit of secretariat keys, accounts, and pending welfare files.',
      },
    ],
  },
  {
    chapter: 'Chapter III',
    title: 'Students’ Representative Council (SRC)',
    excerpt:
      'The legislative assembly representing every hall of residence and faculty constituency across the campus and the College of Medicine.',
    articles: [
      {
        number: 'Article 16',
        heading: 'Legislative Authority',
        text: 'Chaired by the Speaker, the SRC deliberates bills, scrutinises executive budgets, passes binding resolutions, and approves appointments to electoral and audit commissions.',
      },
      {
        number: 'Article 19',
        heading: 'Public Gallery',
        text: 'Ordinary sittings of the Council remain open to every matriculated student and accredited campus journalists of the UCJ-UI, except during strictly defined disciplinary closed sessions.',
      },
      {
        number: 'Article 21',
        heading: 'Three-Reading Procedure',
        text: 'Every substantive bill shall pass a First Reading, a Second Reading debate on general principles, Standing Committee scrutiny, and a final counted floor vote before executive assent.',
      },
    ],
  },
  {
    chapter: 'Chapter IV',
    title: 'Judicial Arm & Electoral Integrity',
    excerpt:
      'Guarantees constitutional interpretation, impartial dispute resolution, and free, transparent elections conducted by the independent Electoral Commission.',
    articles: [
      {
        number: 'Article 24',
        heading: 'Independence of the Bench',
        text: 'The Judicial Council interprets this Constitution independently and hears petitions concerning election disputes, hall constitutional conflicts, and executive overreach.',
      },
      {
        number: 'Article 29',
        heading: 'Right to Peaceful Assembly',
        text: 'Congress may be convened by constitutional notice to debate urgent campus matters, adopting democratic voice and counted votes under strict order and mutual respect.',
      },
      {
        number: 'Article 32',
        heading: 'Electoral Commission Neutrality',
        text: 'Members of the Independent Electoral Commission may neither hold executive office nor endorse candidates during the election cycle they supervise.',
      },
    ],
  },
  {
    chapter: 'Chapter V',
    title: 'Finances, Union Dues & Audit',
    excerpt:
      'Safeguards student funds through dual-signatory controls, transparent budgeting, semester expenditure publication, and independent audit review.',
    articles: [
      {
        number: 'Article 35',
        heading: 'Custody & Signatories',
        text: 'Union accounts shall be maintained in authorised institutional banks with transparent signatory mandates shared across the President, Treasurer, and Senior Treasurer as applicable.',
      },
      {
        number: 'Article 38',
        heading: 'Semester Financial Statements',
        text: 'The Treasurer shall submit a comprehensive statement of receipts, disbursements, and reserve balances to the SRC at least fourteen days before the close of each semester.',
      },
      {
        number: 'Article 40',
        heading: 'Independent Audit Commission',
        text: 'An independent Audit Committee appointed by the SRC may inspect vouchers, receipts, and asset registers of any union organ or standing committee at reasonable notice.',
      },
    ],
  },
  {
    chapter: 'Chapter VI',
    title: 'Halls, Press Freedom & Student Rights',
    excerpt:
      'Protects the autonomy of residential nations, guarantees editorial independence for campus journalists, and affirms equal dignity for every student.',
    articles: [
      {
        number: 'Article 44',
        heading: 'Autonomy of Residential Halls',
        text: 'Each recognised Hall of Residence retains democratic stewardship over its internal hall congress, buttery welfare, and hall week traditions within the bounds of this Constitution.',
      },
      {
        number: 'Article 47',
        heading: 'Press Freedom & Fair Criticism',
        text: 'Accredited boards under the Union of Campus Journalists (UCJ-UI) enjoy editorial independence to report union affairs, publish fair comment, and demand accountability from public officers.',
      },
      {
        number: 'Article 51',
        heading: 'Non-Discrimination & Accessibility',
        text: 'Every matriculated student holds equal rights to vote, attend congress, access the Kunle Adepeju Building, and seek welfare representation regardless of background, hall, or faculty.',
      },
    ],
  },
];

export const CAMPUS_PLACES: CampusPlace[] = [
  {
    id: 'tower-court',
    name: 'Tower Court',
    nickname: 'The Administrative Heart',
    category: 'Landmarks',
    founded: '1954',
    motto: 'Recte Sapere Fons',
    coordinates: '7° 26′ 36″ N · 3° 53′ 48″ E',
    walkFromGate: '9 min walk',
    distanceKm: 0.75,
    imageKey: 'panorama',
    summary:
      'Anchored by the iconic white perforated-lattice clock tower designed by Maxwell Fry and Jane Drew, Tower Court marks the architectural spine of Nigeria’s oldest university.',
    history:
      'Completed in the mid-1950s as part of the pioneering tropical modernist campus plan, the clock tower’s delicate breeze-block geometry naturally ventilates the interior while standing watch over convocations, rallies, and quiet evening walks.',
    highlights: [
      'Iconic perforated clock tower facade',
      'Direct axial link to Trenchard Hall and Senate',
      'Flanked by mature flamboyant and royal palm canopies',
    ],
    hotspot: { xPercent: 11.5, yPercent: 56, label: 'Tower Court' },
  },
  {
    id: 'trenchard-hall',
    name: 'Trenchard Hall',
    nickname: 'The Grand Assembly',
    category: 'Landmarks',
    founded: '1954',
    coordinates: '7° 26′ 37″ N · 3° 53′ 55″ E',
    walkFromGate: '10 min walk',
    distanceKm: 0.85,
    imageKey: 'debate',
    photoUrl: '/assets/places/trenchard-hall.jpg',
    photoCredit: 'Archival photo · Wikimedia Commons',
    summary:
      'The storied multi-purpose auditorium where matriculations, convocation lectures, theatre productions, and the unforgettable finals of Jaw War unfold.',
    history:
      'Named after Lord Trenchard, this timber-roofed hall has welcomed Nobel laureates, presidents, student orators, and packed evening crowds for over seven decades. When its louvered doors swing open, the echo of finger-snaps and applause defines UI intellectual culture.',
    highlights: [
      'Historic host of Jaw War grand finals',
      'Classic acoustic timber arches and high louvers',
      'Venue for inaugural lectures & Union Town Halls',
    ],
    hotspot: { xPercent: 26, yPercent: 69, label: 'Trenchard Hall' },
  },
  {
    id: 'main-gate',
    name: 'University Main Gate',
    nickname: 'The First Threshold',
    category: 'Landmarks',
    founded: '1948',
    coordinates: '7° 26′ 28″ N · 3° 53′ 25″ E',
    walkFromGate: '0 min',
    distanceKm: 0,
    imageKey: 'panorama',
    photoUrl: '/assets/places/main-gate.jpg',
    photoCredit: 'Campus photo · Wikimedia Commons',
    summary:
      'The unmistakable blue-gray circular-turret gateway welcoming scholars, alumni, and visitors off Oyo Road into 1,030 hectares of shaded woodland.',
    history:
      'Emblazoned with the University crest and circular guard turret, the Main Gate serves as both the symbolic start of every student’s journey and the bustling interchange connecting Agbowo, Ojoo, and Mokola routes.',
    highlights: [
      'Signature circular modernist crest turret',
      'Primary campus shuttle & pedestrian gateway',
      'Framing avenue lined with flowering bougainvillea',
    ],
    hotspot: { xPercent: 62.5, yPercent: 68, label: 'Main Gate' },
  },
  {
    id: 'kdl-library',
    name: 'Kenneth Dike Library',
    nickname: 'KDL',
    category: 'Landmarks',
    founded: '1954',
    coordinates: '7° 26′ 47″ N · 3° 53′ 48″ E',
    walkFromGate: '14 min walk',
    distanceKm: 1.15,
    imageKey: 'library',
    photoUrl: '/assets/places/kdl-library.jpg',
    photoCredit: 'Archival photo · Wikimedia Commons',
    summary:
      'Celebrated worldwide as a triumph of tropical modernism, its rhythmic brise-soleil concrete screens shield rare manuscripts, research archives, and quiet exam-season scholars.',
    history:
      'Renamed in honor of Professor Kenneth Onwuka Dike, UI’s first indigenous Principal and Vice-Chancellor, KDL pioneered passive solar cooling in West Africa while housing one of the continent’s richest Africana collections.',
    highlights: [
      'Maxwell Fry & Jane Drew geometric sunscreen facade',
      'Historic Africana special collections wing',
      'Quiet reading terraces surrounded by palms',
    ],
    hotspot: { xPercent: 89.5, yPercent: 67, label: 'Kenneth Dike Library' },
  },
  {
    id: 'kunle-adepeju',
    name: 'Kunle Adepeju Building',
    nickname: 'Students’ Union Building (SUB)',
    category: 'Landmarks',
    founded: '1971',
    coordinates: '7° 26′ 40″ N · 3° 53′ 59″ E',
    walkFromGate: '12 min walk',
    distanceKm: 1.4,
    imageKey: 'sub',
    summary:
      'The living headquarters of student unionism, housing the CEC Secretariat, SRC Assembly Chamber, UCJ Press Suite 14, reading rooms, and bustling butteries.',
    history:
      'Named in enduring tribute to Adekunle Adepeju, the student leader killed during the February 1, 1971 campus protest, the SUB remains a monument to solidarity, free speech, and student-led democracy.',
    highlights: [
      'Central Executive Council & Secretariat suites',
      'Suite 14 · Union of Campus Journalists (UCJ-UI)',
      'Courtyard steps hosting congresses and cultural nights',
    ],
    hotspot: { xPercent: 45, yPercent: 72, label: 'Kunle Adepeju SUB' },
  },
  {
    id: 'botanical-garden',
    name: 'UI Botanical Garden',
    nickname: 'The Living Herbarium',
    category: 'Landmarks',
    founded: '1948',
    coordinates: '7° 26′ 31″ N · 3° 54′ 04″ E',
    walkFromGate: '16 min walk',
    distanceKm: 1.6,
    imageKey: 'botanical',
    photoUrl: '/assets/places/botanical-garden.jpg',
    photoCredit: 'UI Love Garden · Wikimedia Commons',
    summary:
      'A serene tropical sanctuary preserving rare West African trees, medicinal shrubs, flowering jacarandas, and shaded study trails.',
    history:
      'Established alongside the founding college to support botany research and conservation, the garden cools the eastern academic core and offers generations of students a tranquil escape from lecture halls.',
    highlights: [
      'Mature Delonix regia (Flamboyant) canopy',
      'Guided botanical research trails & conservatory',
      'Popular reading and sketching sanctuary',
    ],
  },
  {
    id: 'mellanby-hall',
    name: 'Kenneth Mellanby Hall',
    nickname: 'Mellanbites · The Premier Hall',
    category: 'Male Halls',
    founded: '1952',
    motto: 'Premier Hall of the Premier University',
    coordinates: '7° 26′ 42″ N · 3° 53′ 51″ E',
    walkFromGate: '13 min walk',
    distanceKm: 1.2,
    imageKey: 'halls',
    summary:
      'The very first hall of residence opened at the University of Ibadan, famed for its heritage quadrangle, dignified architecture, and formidable debate lineage.',
    history:
      'Named after Principal Kenneth Mellanby, the hall pioneered residential collegiate life in Nigeria and continues to anchor the annual rivalry against Tedder and Sultan Bello during Jaw War and inter-hall athletics.',
    highlights: [
      'Historic 1952 pioneer courtyard architecture',
      'Iconic dining hall and heritage common room',
      'Multi-time Jaw War semi-finalists & finalists',
    ],
    rivalryNote: 'Storied intellectual rivalry with Tedder Hall and Zik Hall.',
  },
  {
    id: 'zik-hall',
    name: 'Nnamdi Azikiwe Hall',
    nickname: 'Zikites · Great Zik Hall',
    category: 'Male Halls',
    founded: '1962',
    motto: 'Show the Light and the People Will Find the Way',
    coordinates: '7° 26′ 55″ N · 3° 53′ 44″ E',
    walkFromGate: '21 min walk',
    distanceKm: 2.1,
    imageKey: 'sub',
    photoUrl: '/assets/places/zik-hall.jpg',
    photoCredit: 'Nnamdi Azikiwe Hall · Wikimedia Commons',
    summary:
      'Renowned across Nigeria for its electrifying student union spirit, solidarity chants, sharp political consciousness, and unmatched crowd energy at Jaw War.',
    history:
      'Named after Dr. Nnamdi Azikiwe, Nigeria’s first President, Zik Hall has produced generations of union presidents, legislators, journalists, and public intellectuals.',
    highlights: [
      'Legendary Maracana football turf',
      'Electric Aroism & campus solidarity culture',
      'Deep roots in student press and union activism',
    ],
    rivalryNote: 'Classic friendly derby against Independence (Katanga) Hall.',
  },
  {
    id: 'independence-hall',
    name: 'Independence Hall',
    nickname: 'Katangites · Great Indy',
    category: 'Male Halls',
    founded: '1961',
    motto: 'Unity, Service & Excellence',
    coordinates: '7° 26′ 51″ N · 3° 53′ 41″ E',
    walkFromGate: '19 min walk',
    distanceKm: 1.9,
    imageKey: 'halls',
    summary:
      'Built to commemorate Nigeria’s independence, “The Republic of Katanga” blends proud hall traditions with civic leadership and competitive sportsmanship.',
    history:
      'Standing beside Zik Hall along the lively northern corridor, Katanga prides itself on outspoken congress voices, vibrant hall weeks, and tight-knit alumni mentorship.',
    highlights: [
      'Vibrant annual Indy Week celebrations',
      'Home to numerous UISU Presidents & SRC Speakers',
      'Active inter-hall chess and track programmes',
    ],
    rivalryNote: 'Twin-corridor camaraderie and rivalry with Zik Hall.',
  },
  {
    id: 'kuti-hall',
    name: 'Ransome-Kuti Hall',
    nickname: 'Kutites · The Home of Stars',
    category: 'Male Halls',
    founded: '1954',
    motto: 'Not How Far, But How Well',
    coordinates: '7° 26′ 45″ N · 3° 53′ 56″ E',
    walkFromGate: '15 min walk',
    distanceKm: 1.45,
    imageKey: 'halls',
    summary:
      'Named after educationist Rev. Israel Oludotun Ransome-Kuti, Kuti Hall unites calm leafy walkways with historic distinction in music, drama, and campus journalism.',
    history:
      'One of the earliest halls designed with cross-ventilated timber verandas, Kuti nurtures generations of writers, musicians, and student leaders.',
    highlights: [
      'Lush shade trees and quiet reading quadrangles',
      'Rich heritage of campus arts and acoustic nights',
      'Close proximity to Kenneth Dike Library',
    ],
  },
  {
    id: 'tedder-hall',
    name: 'Lord Tedder Hall',
    nickname: 'Tedderites',
    category: 'Male Halls',
    founded: '1952',
    motto: 'Onward Ever',
    coordinates: '7° 26′ 41″ N · 3° 53′ 47″ E',
    walkFromGate: '12 min walk',
    distanceKm: 1.15,
    imageKey: 'library',
    summary:
      'Tucked near the central library spine, Tedder Hall pairs classic mid-century courtyard grace with formidable oratory and sporting heritage.',
    history:
      'Named in honor of Lord Arthur Tedder, the hall shares an enduring founding-era brotherhood with Mellanby and Kuti.',
    highlights: [
      'Two-minute walk to Kenneth Dike Library',
      'Strong basketball and volleyball squads',
      'Active hall press and literary circle',
    ],
  },
  {
    id: 'sultan-bello',
    name: 'Sultan Bello Hall',
    nickname: 'Bellites · The Dome',
    category: 'Male Halls',
    founded: '1962',
    motto: 'For Service and Humanity',
    coordinates: '7° 26′ 48″ N · 3° 53′ 59″ E',
    walkFromGate: '17 min walk',
    distanceKm: 1.65,
    imageKey: 'sub',
    photoUrl: '/assets/places/sultan-bello.jpg',
    photoCredit: 'Sultan Bello Hall · Wikimedia Commons',
    summary:
      'Recognizable by its sweeping domed assembly space and poised residents, Sultan Bello Hall commands respect in debate, leadership, and philanthropy.',
    history:
      'Named after the renowned scholar and statesman Sultan Muhammad Bello, the hall preserves a proud reputation for eloquence and civic discipline.',
    highlights: [
      'Iconic Sultan Bello Dome gathering hall',
      'Distinguished alumni in public service & law',
      'Close to the Arts Theatre & SUB',
    ],
  },
  {
    id: 'queen-idia',
    name: 'Queen Idia Hall',
    nickname: 'Idiates',
    category: 'Female Halls',
    founded: '1975',
    motto: 'In Unity We Stand',
    coordinates: '7° 26′ 49″ N · 3° 53′ 32″ E',
    walkFromGate: '18 min walk',
    distanceKm: 1.75,
    imageKey: 'halls',
    photoUrl: '/assets/places/queen-idia.jpg',
    photoCredit: 'Queen Idia Hall · Wikimedia Commons',
    summary:
      'Named after the celebrated warrior queen of the ancient Benin Kingdom, Queen Idia Hall is a powerhouse of female leadership, oratory, and cultural elegance.',
    history:
      'Consistently at the forefront of UISU executive leadership and Jaw War victories, Idiates carry a fierce tradition of intellectual rigor and mutual solidarity.',
    highlights: [
      'Renowned female debate and Jaw War champions',
      'Vibrant Idia Week and women’s leadership summit',
      'Well-kept botanical courtyards and reading spaces',
    ],
  },
  {
    id: 'queens-hall',
    name: 'Queen Elizabeth II Hall',
    nickname: 'Queensites',
    category: 'Female Halls',
    founded: '1956',
    motto: 'Nobility and Grace',
    coordinates: '7° 26′ 38″ N · 3° 53′ 38″ E',
    walkFromGate: '11 min walk',
    distanceKm: 0.95,
    imageKey: 'halls',
    summary:
      'The first female hall of residence at the University of Ibadan, famed for its serene gardens, central proximity to Lecture Theatres, and enduring poise.',
    history:
      'Opened during the historic 1956 royal visit, Queens Hall sits just minutes from Trenchard Hall and the SUB, anchoring decades of pioneering women graduates.',
    highlights: [
      'Historic 1956 premier female hall quadrangle',
      'Walking distance to SUB and Trenchard Hall',
      'Celebrated choir, arts, and literary society',
    ],
  },
  {
    id: 'obafemi-awolowo',
    name: 'Obafemi Awolowo Hall',
    nickname: 'Awoites · The Great Obafemi',
    category: 'Female Halls',
    founded: '1976',
    motto: 'Wisdom & Integrity',
    coordinates: '7° 27′ 04″ N · 3° 53′ 47″ E',
    walkFromGate: '24 min walk',
    distanceKm: 2.45,
    imageKey: 'sub',
    summary:
      'UI’s largest female residential community, energized by bright student entrepreneurs, outspoken union voices, and warm collective solidarity.',
    history:
      'Named in honor of Chief Obafemi Awolowo, Awo Hall stands proudly on the northern edge of campus with a lively internal market and shuttle terminus.',
    highlights: [
      'Major shuttle terminus connecting campus corridors',
      'Thriving student creative & entrepreneurship scene',
      'Active annual Awo Hall Symposium & Gala',
    ],
  },
  {
    id: 'tafawa-balewa',
    name: 'Tafawa Balewa Hall',
    nickname: 'Postgraduate Heritage',
    category: 'Postgraduate',
    founded: '1968',
    coordinates: '7° 26′ 58″ N · 3° 54′ 05″ E',
    walkFromGate: '22 min walk',
    distanceKm: 2.2,
    imageKey: 'library',
    summary:
      'A calm, scholarly residential community for doctoral researchers and postgraduate fellows drawn from across Nigeria and the continent.',
    history:
      'Named after Sir Abubakar Tafawa Balewa, Nigeria’s first Prime Minister, the hall fosters cross-disciplinary dialogue and quiet research focus.',
    highlights: [
      'Quiet postgraduate reading annexes',
      'International scholar exchange community',
      'Shaded walkways bordering the eastern greenbelt',
    ],
  },
  {
    id: 'alexander-brown',
    name: 'Alexander Brown Hall',
    nickname: 'Brownites · UCH Clinical Hall',
    category: 'Clinical',
    founded: '1957',
    motto: 'Pro Patria et Humanitate',
    coordinates: '7° 24′ 08″ N · 3° 54′ 06″ E',
    walkFromGate: '18 min drive (UCH)',
    distanceKm: 5.4,
    imageKey: 'library',
    summary:
      'The proud clinical students’ residence situated inside the University College Hospital (UCH) campus, uniting medical rigor with unmistakable literary flair.',
    history:
      'Named after Professor Alexander Brown, founding head of Medicine, ABH maintains deep ties to the main campus union while running its iconic Brownites Week and medical outreach missions.',
    highlights: [
      'Direct clinical access to University College Hospital',
      'Storied public health & rural medical outreach',
      'Award-winning campus press (UIMSA Press)',
    ],
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'art-jaw-war-season',
    beat: 'Culture & Arts',
    title: 'When Trenchard Hall Holds Its Breath: Inside the Unrivalled Theatre of Jaw War',
    deck: 'For one electrifying evening each season, halls of residence and faculties trade textbooks for rhetoric, turning West Africa’s oldest campus into a cathedral of spoken argument.',
    byline: 'Adebayo Olawale',
    pressOrg: 'Union of Campus Journalists (UCJ-UI)',
    date: '19 Dec 2026',
    readTime: '6 min read',
    featuredTier: 'lead',
    imageKey: 'debate',
    figureCaption: 'Fig. 1 — Illustrated evening round inside the timber-arched assembly hall during the inter-hall debate season.',
    pullQuote:
      'A single well-timed rebuttal at Trenchard Hall travels further than any megaphone; it echoes in buttery conversations for weeks.',
    body: [
      'Long before the stage spotlight warms the carved lectern, the steps leading toward Trenchard Hall pulse with the unmistakable choreography of university pride. Contingents arrive in disciplined waves from Nnamdi Azikiwe Hall, Queen Idia, Mellanby, and the faculties—each bearing chants honed in nocturnal common-room rehearsals.',
      'Organised annually by the University of Ibadan Literary and Debating Society, Jaw War has grown well beyond a campus fixture into Sub-Saharan Africa’s largest inter-hall and inter-faculty public speaking tournament. Its secret is not merely eloquence, but stakes: pride of hall, sharpness of wit, and the rare democratic thrill of winning over a thousand discerning peers purely with reasoned speech.',
      'Across prelims, quarter-finals, and the breathless grand finale, judges score structure, rebuttal discipline, poise, and factual rigor. Yet the audience maintains its own unwritten rubric—rewarding sudden silence with thunderous finger-snaps whenever a speaker turns an opponent’s metaphor cleanly back upon them.',
      'For the Students’ Union, the tournament remains living proof of the motto etched into every letterhead: Recte Sapere Fons. Here, disagreement is elevated into craft, and future legislators, journalists, and advocates discover the power of listening closely before they rise to speak.',
    ],
    footnotes: [
      '1. The Literary and Debating Society (TLDS-UI) coordinates the official annual Jaw War fixtures between the Halls of Residence and the academic faculties.',
      '2. Trenchard Hall, completed in 1954, traditionally hosts the culminating stages of the inter-hall competition.',
    ],
  },
  {
    id: 'art-sub-renaissance',
    beat: 'Union Politics',
    title: 'Inside the New Session: Priorities Set by the 2026/2027 Executive Council',
    deck: 'Following the October 31 polls and inauguration, officers outline a measured roadmap anchored in walkway lighting, shuttle reliability, and transparent budgeting.',
    byline: 'Damilola Salami',
    pressOrg: 'Indy Press Editorial Board',
    date: '14 Dec 2026',
    readTime: '5 min read',
    featuredTier: 'secondary',
    imageKey: 'sub',
    figureCaption: 'Fig. 2 — Morning briefings and student consultations along the steps of the Kunle Adepeju Building.',
    pullQuote:
      'Trust is built one resolved ticket at a time—not only in speeches at congress, but in bright walkways and working water taps.',
    body: [
      'Early morning light spills across the breeze-block screens of the Kunle Adepeju Building as students queue beneath the colonnade with letters, society proposals, and quick greetings for newly sworn-in officers. Behind Suite 01, the pace of the 2026/2027 administration has shifted rapidly from campaign manifestos to committee schedules.',
      'President Abiola Olaniyi Isaac and General Secretary Yusuf Ibraheem Adeniyi have emphasised steady institutional follow-through: publishing semester financial summaries ahead of SRC recess, expanding joint security audits on dark evening corridors, and streamlining welfare complaints into verifiable reference logs.',
      'Students across Zik, Idia, Awo, and Alexander Brown Halls say they are watching execution closely. With exam preparation looming in the Harmattan semester, transport fares and stable reading-room power remain top priorities in every courtyard conversation.',
    ],
    footnotes: [
      '1. The 2026 UI’SU Executive Elections were conducted on October 31, 2026 across physical and digital accreditation desks.',
    ],
  },
  {
    id: 'art-kdl-architecture',
    beat: 'Campus News',
    title: 'Built for the Sun and Breeze: Why Kenneth Dike Library Still Teaches Modern Architects',
    deck: 'Over seven decades after Maxwell Fry and Jane Drew drew its rhythmic screens, UI’s central library remains a masterclass in humane, climate-responsive design.',
    byline: 'Chisom Okafor',
    pressOrg: 'UCJ Feature Desk',
    date: '08 Dec 2026',
    readTime: '4 min read',
    featuredTier: 'secondary',
    imageKey: 'library',
    figureCaption: 'Fig. 3 — Geometric concrete brise-soleil screens filtering golden morning sun across the library walkway.',
    pullQuote:
      'Shade is not an afterthought in Ibadan architecture—it is the generous structure that invites scholars to linger.',
    body: [
      'Walk past Kenneth Dike Library shortly after noon during Harmattan and notice how the temperature softens almost immediately beneath the concrete overhang. Rather than seal out the tropical climate behind glass curtains, its architects folded perforated geometric screens directly into the facade.',
      'Those interlocking patterns slice harsh midday glare into calm cross-breezes, casting crisp shadow rhythms across wooden desks and stacks of bound journals inside. Generations of UI scholars have revised for finals to the quiet rustle of palms framed through those open galleries.',
      'Today, as Nigerian campuses confront rising energy costs, preservationists argue that caring for KDL’s passive-cooling heritage offers practical lessons for every new lecture theatre planned on campus.',
    ],
    footnotes: [
      '1. Renamed for Prof. Kenneth Onwuka Dike, UI’s first Nigerian Principal (1960) and Vice-Chancellor (1962).',
    ],
  },
  {
    id: 'art-halls-nations',
    beat: 'Opinion',
    title: 'Why UI’s Halls of Residence Still Feel Like Small Democracies',
    deck: 'From hall ministers to late-night corridor debates, residential life remains the university’s sharpest classroom in civic responsibility.',
    byline: 'Favour Adeyemi',
    pressOrg: 'Queen Idia Press',
    date: '02 Dec 2026',
    readTime: '4 min read',
    featuredTier: 'archive',
    imageKey: 'halls',
    figureCaption: 'Fig. 4 — Morning sunlight crossing a landscaped residential quadrangle framed by jacaranda blossoms.',
    pullQuote:
      'Before a student ever addresses the SRC chamber, they learn how to negotiate a hostel budget and defend a motion at hall congress.',
    body: [
      'Ask any alumnus what shaped their leadership instincts most at Ibadan and the answer rarely begins in a lecture note. More often, it starts in a quadrangle after dusk—watching hall chairmen, health ministers, and spirited freshmen debate water pumping schedules and hall week priorities.',
      'Known affectionately across campus as distinct “nations”, UI’s halls hold proud mottos, fierce inter-hall sports rivalries, and independent press boards that keep hall executives sharply accountable.',
    ],
    footnotes: [],
  },
  {
    id: 'art-botanical-notes',
    beat: 'Culture & Arts',
    title: 'Harmattan to Rain: A Field Guide to the Flowering Trees Lining Our Daily Walk',
    deck: 'How Jacaranda, Flamboyant, and Allamanda blooms quietly mark the turning of every academic semester between Tower Court and the Botanical Garden.',
    byline: 'Teniola Ajayi',
    pressOrg: 'UCJ Arts & Heritage',
    date: '25 Nov 2026',
    readTime: '3 min read',
    featuredTier: 'archive',
    imageKey: 'botanical',
    figureCaption: 'Fig. 5 — Archival botanical study depicting Flamboyant, Jacaranda, Allamanda, and Bird of Paradise specimens.',
    pullQuote:
      'When the flamboyant canopy catches fire along Main Gate road, every finalist knows Rain semester is around the corner.',
    body: [
      'Newcomers often learn to tell the academic calendar not by wall charts, but by color. Dry Harmattan mornings carry crisp dust and silver skies over the oil palms; by March, bursts of violet jacaranda and scarlet flamboyant blossoms transform the campus avenues into painted corridors.',
      'Maintained alongside the historic 1948 Botanical Garden, these mature canopies drop ambient temperatures along pedestrian routes and give the University of Ibadan its unmistakable pastoral calm.',
    ],
    footnotes: [],
  },
  {
    id: 'art-seals-fixtures',
    beat: 'Sports',
    title: 'Inter-Hall League Resumes With Packed Touchlines at the SUB Courts',
    deck: 'Basketball, athletics, and five-a-side football return this January as halls sharpen rivalries ahead of the University Sports Festival.',
    byline: 'Kemi Ogunleye',
    pressOrg: 'Zik Press Sports',
    date: '21 Nov 2026',
    readTime: '3 min read',
    featuredTier: 'archive',
    imageKey: 'panorama',
    figureCaption: 'Fig. 6 — Morning conditioning route along the central lawn corridor.',
    pullQuote:
      'Evening tip-off at the SUB court draws crowds that rival any weekend fixture in Ibadan.',
    body: [
      'Under cooler late-afternoon skies, captains from eight residential halls gathered at the Sports Pavilion to confirm fixtures for the Harmattan Inter-Hall League. Enhanced first-aid coverage coordinated with Jaja Clinic will accompany every scheduled matchday.',
    ],
    footnotes: [],
  },
];

export const UNION_EVENTS: UnionEvent[] = [
  {
    id: 'evt-kunle-adepeju',
    title: 'Kunle Adepeju Memorial Lecture & Wreath Laying',
    semester: 'Harmattan',
    category: 'Tradition',
    dateISO: '2027-02-01T09:00:00+01:00',
    displayDate: '01 Feb 2027',
    time: '09:00 AM',
    venue: 'Kunle Adepeju Building Courtyard',
    host: 'Central Executive Council & SRC',
    summary:
      'Annual solemn commemoration honoring Adekunle Adepeju and reflecting on principled student leadership, democratic rights, and campus welfare.',
    imageKey: 'sub',
    featured: true,
  },
  {
    id: 'evt-jaw-war-finals',
    title: 'Jaw War Inter-Hall & Faculty Quarter-Finals',
    semester: 'Harmattan',
    category: 'Debate',
    dateISO: '2027-01-29T16:00:00+01:00',
    displayDate: '29 Jan 2027',
    time: '04:00 PM',
    venue: 'Trenchard Hall',
    host: 'Literary & Debating Society (TLDS-UI)',
    summary:
      'Sub-Saharan Africa’s largest inter-hall public speaking tournament returns under the arches of Trenchard Hall as top speakers clash for semi-final berths.',
    imageKey: 'debate',
    featured: true,
  },
  {
    id: 'evt-src-plenary',
    title: 'SRC First Ordinary Plenary Sitting',
    semester: 'Harmattan',
    category: 'Governance',
    dateISO: '2027-01-16T10:00:00+01:00',
    displayDate: '16 Jan 2027',
    time: '10:00 AM',
    venue: 'SRC Legislative Chamber, SUB',
    host: 'Office of the Speaker',
    summary:
      'Open legislative assembly covering semester budget allocations, shuttle fare stabilization committee briefings, and library reading-hour motions.',
    imageKey: 'sub',
  },
  {
    id: 'evt-freshers-orientation',
    title: 'Freshers’ Campus Walk & Heritage Orientation',
    semester: 'Harmattan',
    category: 'Academic',
    dateISO: '2027-01-23T08:30:00+01:00',
    displayDate: '23 Jan 2027',
    time: '08:30 AM',
    venue: 'UI Main Gate → Tower Court',
    host: 'Office of the Vice President',
    summary:
      'Guided architectural and academic tour introducing newly matriculated students to Kenneth Dike Library, Trenchard Hall, Jaja Clinic, and the SUB.',
    imageKey: 'panorama',
  },
  {
    id: 'evt-inter-hall-games',
    title: 'Harmattan Inter-Hall Athletics & Basketball Finals',
    semester: 'Harmattan',
    category: 'Sports',
    dateISO: '2027-02-13T15:30:00+01:00',
    displayDate: '13 Feb 2027',
    time: '03:30 PM',
    venue: 'SUB Basketball Court & Main Bowl',
    host: 'Office of the Sports Secretary',
    summary:
      'Track relays, finals night tip-off, and medal presentations across all undergraduate halls of residence.',
    imageKey: 'halls',
  },
  {
    id: 'evt-union-week',
    title: 'UI’SU Annual Union Week & Cultural Carnival',
    semester: 'Rain',
    category: 'Tradition',
    dateISO: '2027-05-10T10:00:00+01:00',
    displayDate: '10 May 2027',
    time: '10:00 AM',
    venue: 'Trenchard Hall & Heritage Park',
    host: 'UI’SU Central Executive Council',
    summary:
      'A five-day flagship celebration pairing policy symposia, career clinics, alumni dialogues, cultural performances, and the grand union gala.',
    imageKey: 'halls',
  },
  {
    id: 'evt-kdl-symposium',
    title: 'Tropical Modernism & Campus Heritage Colloquium',
    semester: 'Rain',
    category: 'Academic',
    dateISO: '2027-05-22T11:00:00+01:00',
    displayDate: '22 May 2027',
    time: '11:00 AM',
    venue: 'Kenneth Dike Library Foyer',
    host: 'UCJ-UI & Faculty of Environmental Design',
    summary:
      'Archival exhibition and public dialogue studying Maxwell Fry and Jane Drew’s enduring architectural imprint on Ibadan.',
    imageKey: 'library',
  },
  {
    id: 'evt-ucj-awards',
    title: 'UCJ-UI Annual Campus Journalism Awards',
    semester: 'Rain',
    category: 'Tradition',
    dateISO: '2027-06-18T17:00:00+01:00',
    displayDate: '18 Jun 2027',
    time: '05:00 PM',
    venue: 'Trenchard Hall',
    host: 'Union of Campus Journalists',
    summary:
      'Celebrating investigative rigor, editorial essays, photojournalism, and press excellence across hall and faculty boards.',
    imageKey: 'debate',
  },
];

export const SHUTTLE_ROUTES: ShuttleRoute[] = [
  {
    id: 'route-gate-sub',
    corridor: 'Main Gate — SUB — Faculties',
    stops: ['Main Gate', 'Tower Court', 'Trenchard Hall', 'SUB', 'KDL', 'Tech'],
    fare: '₦100',
    duration: '10 min',
    peakHours: '07:30–10:30 AM',
  },
  {
    id: 'route-sub-halls',
    corridor: 'SUB — Zik / Indy / Awo Loop',
    stops: ['SUB', 'Queen’s Hall', 'Idia Hall', 'Indy Hall', 'Zik Hall', 'Awo Hall'],
    fare: '₦100',
    duration: '12 min',
    peakHours: '08:00–11:00 AM · 04:00–06:30 PM',
  },
  {
    id: 'route-gate-vet',
    corridor: 'Main Gate — Vet / Agric / Abadina',
    stops: ['Main Gate', 'Chapel', 'Agric', 'Forestry', 'Vet Medicine', 'Abadina'],
    fare: '₦150',
    duration: '15 min',
    peakHours: '08:00–10:00 AM',
  },
  {
    id: 'route-sub-uch',
    corridor: 'Campus — UCH / Alexander Brown Hall',
    stops: ['SUB', 'Main Gate', 'Mokola Roundabout', 'UCH Gate', 'ABH'],
    fare: '₦250',
    duration: '22 min',
    peakHours: '07:00–09:00 AM · 05:00–07:00 PM',
  },
];

export const FACULTIES_DIRECTORY: FacultyEntry[] = [
  { name: 'Faculty of Agriculture', established: '1949', wing: 'Agric & Renewable Core', pressOrg: 'NAAS Press', abbreviation: 'AGR' },
  { name: 'Faculty of Arts', established: '1948', wing: 'Central Academic Spine', pressOrg: 'AFAS Press', abbreviation: 'ART' },
  { name: 'Faculty of Basic Medical Sciences', established: '1948', wing: 'College of Medicine', pressOrg: 'UIMSA Press', abbreviation: 'BMS' },
  { name: 'Faculty of Basic Clinical Sciences', established: '1980', wing: 'UCH Campus', pressOrg: 'UIMSA Press', abbreviation: 'BCS' },
  { name: 'Faculty of Clinical Sciences', established: '1957', wing: 'UCH Campus', pressOrg: 'UIMSA Press', abbreviation: 'CLI' },
  { name: 'Faculty of Computing', established: '2025', wing: 'Science & Tech Corridor', pressOrg: 'Computing Press', abbreviation: 'CMP' },
  { name: 'Faculty of Dentistry', established: '1975', wing: 'UCH Campus', pressOrg: 'UDSAS Press', abbreviation: 'DEN' },
  { name: 'Faculty of Economics & Management Sciences', established: '2018', wing: 'Social Sciences Avenue', pressOrg: 'NESA Press', abbreviation: 'EMS' },
  { name: 'Faculty of Education', established: '1965', wing: 'Education Quadrangle', pressOrg: 'NUESA Press', abbreviation: 'EDU' },
  { name: 'Faculty of Environmental Design & Management', established: '2021', wing: 'Eastern Annex', pressOrg: 'EDM Press', abbreviation: 'EDM' },
  { name: 'Faculty of Law', established: '1984', wing: 'Law Complex', pressOrg: 'Law Press', abbreviation: 'LAW' },
  { name: 'Faculty of Multidisciplinary Studies', established: '2019', wing: 'Central Spine', pressOrg: 'FMS Press', abbreviation: 'FMS' },
  { name: 'Faculty of Nursing Sciences', established: '2021', wing: 'College of Medicine', pressOrg: 'NUNSA Press', abbreviation: 'NUR' },
  { name: 'Faculty of Pharmacy', established: '1980', wing: 'Pharmacy Complex', pressOrg: 'PANS Press', abbreviation: 'PHM' },
  { name: 'Faculty of Public Health', established: '2002', wing: 'UCH Campus', pressOrg: 'PH Press', abbreviation: 'PBH' },
  { name: 'Faculty of Renewable Natural Resources', established: '2017', wing: 'Botanical Greenbelt', pressOrg: 'RNR Press', abbreviation: 'RNR' },
  { name: 'Faculty of Science', established: '1948', wing: 'Science Quadrangle', pressOrg: 'FASSA Press', abbreviation: 'SCI' },
  { name: 'Faculty of Technology', established: '1972', wing: 'Technology Corridor', pressOrg: 'TESA Press', abbreviation: 'TEC' },
  { name: 'Faculty of The Social Sciences', established: '1960', wing: 'Social Sciences Avenue', pressOrg: 'FATSSSA Press', abbreviation: 'SOC' },
  { name: 'Faculty of Veterinary Medicine', established: '1963', wing: 'Veterinary Wing', pressOrg: 'AVMS Press', abbreviation: 'VET' },
];

export const HERITAGE_TIMELINE: TimelineMilestone[] = [
  {
    year: '1948',
    title: 'Founding of University College Ibadan',
    era: 'The Pioneer Era',
    description:
      'Founded in special relationship with the University of London as Nigeria’s premier institution of higher learning, establishing the foundational student body and campus greenbelt.',
    location: 'Main Campus · Eleyele & Oyo Road',
  },
  {
    year: '1952',
    title: 'Mellanby & Tedder Open Their Doors',
    era: 'The Halls Begin',
    description:
      'Residential collegiate culture takes root with the opening of Kenneth Mellanby Hall and Lord Tedder Hall, giving rise to the “nations” tradition.',
    location: 'Central Quadrangle',
  },
  {
    year: '1954',
    title: 'Tower Court, Trenchard Hall & KDL',
    era: 'Tropical Modernism',
    description:
      'Architects Maxwell Fry and Jane Drew complete the iconic perforated clock tower, assembly hall, and brise-soleil library defining Ibadan’s visual identity.',
    location: 'Tower Court Spine',
  },
  {
    year: '1962',
    title: 'Full University Autonomy & New Halls',
    era: 'Independence Generation',
    description:
      'University of Ibadan becomes a fully autonomous degree-awarding university as Independence, Nnamdi Azikiwe, and Sultan Bello Halls shape vibrant unionism.',
    location: 'Senate & Northern Corridor',
  },
  {
    year: '1971',
    title: 'The Kunle Adepeju Memorial',
    era: 'A Turning Point in Activism',
    description:
      'Following the tragic events of February 1, 1971, the Students’ Union Building is dedicated to Adekunle Adepeju as an enduring beacon for welfare and free expression.',
    location: 'Kunle Adepeju Building (SUB)',
  },
  {
    year: '1987',
    title: 'Union of Campus Journalists (UCJ-UI)',
    era: 'Chronicles of Accountability',
    description:
      'Hall and faculty press boards unite under UCJ-UI at Suite 14, SUB, codifying editorial independence and investigative student journalism.',
    location: 'Suite 14, SUB',
  },
  {
    year: '2026',
    title: 'The Digital Union Broadsheet Era',
    era: 'Present Session',
    description:
      'The 2026/2027 administration brings legislative tracking, welfare ticketing, and heritage archiving together in one accessible student platform.',
    location: 'Campus-Wide · 2026/2027',
  },
];

export const BOTANICAL_SPECIMENS: BotanicalSpecimen[] = [
  {
    id: 'flamboyant',
    commonName: 'Flamboyant Tree',
    scientificName: 'Delonix regia',
    bloomSeason: 'March – July',
    campusHabitat: 'Main Gate Avenue & SUB Courtyard',
    status: 'Signature Canopy',
    notes: 'Broad fern-like crowns erupting in fiery scarlet-orange blossoms at the turning of Rain semester, offering cool midday pools of shade.',
    accentHex: '#a8522d',
  },
  {
    id: 'jacaranda',
    commonName: 'Jacaranda',
    scientificName: 'Jacaranda mimosifolia',
    bloomSeason: 'March – May',
    campusHabitat: 'Tower Court & Residential Quads',
    status: 'Ornamental Mature',
    notes: 'Delicate violet-lavender trumpet clusters drifting softly across stone pathways between Mellanby and Queens Hall.',
    accentHex: '#6c68a3',
  },
  {
    id: 'allamanda',
    commonName: 'Golden Allamanda',
    scientificName: 'Allamanda cathartica',
    bloomSeason: 'Year-Round (Peak Rain)',
    campusHabitat: 'Hall Borders & Gate Roundabout',
    status: 'Perennial Hedge',
    notes: 'Bright butter-yellow trumpet blooms lining pedestrian curbs along the sweeping approach road past the circular crest turret.',
    accentHex: '#c8a252',
  },
  {
    id: 'bird-of-paradise',
    commonName: 'Bird of Paradise',
    scientificName: 'Strelitzia reginae',
    bloomSeason: 'April – September',
    campusHabitat: 'Kenneth Dike Library & Botanical Garden',
    status: 'Specimen Planting',
    notes: 'Sculpted emerald paddle leaves echoing the crisp modernist lines of Maxwell Fry and Jane Drew’s concrete overhangs.',
    accentHex: '#3e6b42',
  },
];

export const EMERGENCY_CONTACTS = [
  { unit: 'Jaja Clinic (University Health Service)', hours: '24 Hours · Daily', line: '+234 (0) 802 555 0141', location: 'Behind Queen Elizabeth II Hall' },
  { unit: 'Campus Security Control Room (Abefele)', hours: '24 Hours · Daily', line: '+234 (0) 803 555 0199', location: 'Main Gate Watchhouse' },
  { unit: 'Students’ Welfare & Union Secretariat', hours: 'Mon–Fri · 09:00–17:00', line: '+234 (0) 809 555 0128', location: 'Kunle Adepeju Building (SUB)' },
  { unit: 'Students’ Affairs Division', hours: 'Mon–Fri · 08:30–16:00', line: '+234 (0) 812 555 0164', location: 'Behind Trenchard Hall' },
  { unit: 'Guidance & Counselling Unit', hours: 'Mon–Fri · 09:00–15:30', line: '+234 (0) 805 555 0172', location: 'Faculty of Education Annex' },
];
