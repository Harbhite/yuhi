import { useCallback, useEffect, useState } from 'react';
import { PageId, PollProposal, WelfareTicket } from '../types/uisu';

const STORAGE_KEYS = {
  votes: 'uisu_poll_votes_v1',
  rsvps: 'uisu_event_rsvps_v1',
  bookmarkedPlaces: 'uisu_places_bookmarks_v1',
  bookmarkedArticles: 'uisu_articles_bookmarks_v1',
  tickets: 'uisu_welfare_tickets_v1',
  pinnedArticles: 'uisu_constitution_pins_v1',
  pollProposals: 'uisu_poll_proposals_v1',
};

const VALID_PAGES: PageId[] = [
  'explore',
  'governance',
  'polls',
  'constitution',
  'places',
  'journal',
  'events',
  'welfare',
  'admin',
  'about',
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getPageFromHash(): PageId {
  const hash = window.location.hash.replace('#/', '').replace('#', '').split('?')[0] as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'explore';
}

export function useUnionStore() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);

  const [pollVotes, setPollVotes] = useState<Record<string, string>>(() =>
    readJson(STORAGE_KEYS.votes, {}),
  );
  const [eventRsvps, setEventRsvps] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.rsvps, ['evt-jaw-war-finals']),
  );
  const [bookmarkedPlaces, setBookmarkedPlaces] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.bookmarkedPlaces, ['kunle-adepeju', 'kdl-library']),
  );
  const [bookmarkedArticles, setBookmarkedArticles] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.bookmarkedArticles, ['art-jaw-war-season']),
  );
  const [pinnedArticles, setPinnedArticles] = useState<string[]>(() =>
    readJson(STORAGE_KEYS.pinnedArticles, ['Article 16', 'Article 24']),
  );
  const [pollProposals, setPollProposals] = useState<PollProposal[]>(() =>
    readJson(STORAGE_KEYS.pollProposals, [
      {
        id: 'prop-seed-1',
        title: 'Dedicated Night Shuttle Loop During Exam Weeks',
        category: 'Welfare',
        rationale:
          'Coordinating hourly late-evening shuttles between KDL, Trenchard reading halls, and outer residences improves student safety during examinations.',
        submittedBy: 'Hall Representative · Independence Hall',
        submittedAt: '16 Dec 2026',
      },
    ]),
  );
  const [welfareTickets, setWelfareTickets] = useState<WelfareTicket[]>(() =>
    readJson(STORAGE_KEYS.tickets, [
      {
        id: 'seed-1',
        reference: 'UISU-2026-4108',
        category: 'Security & Lighting',
        location: 'Walkway between Queens Hall & SUB',
        subject: 'Two solar lamps flickering after 8 PM',
        description:
          'Lamp posts near the curve opposite the Faculty of Arts annex switch off intermittently after rainfall.',
        reporterName: 'Sample Entry (Editable)',
        hallOrFaculty: 'Queen Elizabeth II Hall',
        submittedAt: '18 Dec 2026',
        status: 'Assigned to Desk',
      },
    ]),
  );

  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.votes, JSON.stringify(pollVotes));
  }, [pollVotes]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.rsvps, JSON.stringify(eventRsvps));
  }, [eventRsvps]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.bookmarkedPlaces, JSON.stringify(bookmarkedPlaces));
  }, [bookmarkedPlaces]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.bookmarkedArticles, JSON.stringify(bookmarkedArticles));
  }, [bookmarkedArticles]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.pinnedArticles, JSON.stringify(pinnedArticles));
  }, [pinnedArticles]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.pollProposals, JSON.stringify(pollProposals));
  }, [pollProposals]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.tickets, JSON.stringify(welfareTickets));
  }, [welfareTickets]);

  const navigate = useCallback((page: PageId, opts?: { placeId?: string; articleId?: string }) => {
    setActivePage(page);
    if (opts?.placeId !== undefined) setSelectedPlaceId(opts.placeId);
    if (opts?.articleId !== undefined) setSelectedArticleId(opts.articleId);
    window.location.hash = page === 'explore' ? '/' : `/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const castVote = useCallback((pollId: string, optionId: string) => {
    setPollVotes((prev) => ({ ...prev, [pollId]: optionId }));
  }, []);

  const toggleRsvp = useCallback((eventId: string) => {
    setEventRsvps((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId],
    );
  }, []);

  const togglePlaceBookmark = useCallback((placeId: string) => {
    setBookmarkedPlaces((prev) =>
      prev.includes(placeId) ? prev.filter((id) => id !== placeId) : [...prev, placeId],
    );
  }, []);

  const toggleArticleBookmark = useCallback((articleId: string) => {
    setBookmarkedArticles((prev) =>
      prev.includes(articleId) ? prev.filter((id) => id !== articleId) : [...prev, articleId],
    );
  }, []);

  const togglePinnedArticle = useCallback((articleNumber: string) => {
    setPinnedArticles((prev) =>
      prev.includes(articleNumber)
        ? prev.filter((id) => id !== articleNumber)
        : [...prev, articleNumber],
    );
  }, []);

  const submitPollProposal = useCallback(
    (input: Omit<PollProposal, 'id' | 'submittedAt'>) => {
      const created: PollProposal = {
        ...input,
        id: `prop-${Date.now()}`,
        submittedAt: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      };
      setPollProposals((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  const submitWelfareTicket = useCallback(
    (input: Omit<WelfareTicket, 'id' | 'reference' | 'submittedAt' | 'status'>) => {
      const refNum = Math.floor(1000 + Math.random() * 8999);
      const created: WelfareTicket = {
        ...input,
        id: `ticket-${Date.now()}`,
        reference: `UISU-2026-${refNum}`,
        submittedAt: new Date().toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
        status: 'Received',
      };
      setWelfareTickets((prev) => [created, ...prev]);
      return created;
    },
    [],
  );

  return {
    activePage,
    navigate,
    selectedPlaceId,
    setSelectedPlaceId,
    selectedArticleId,
    setSelectedArticleId,
    pollVotes,
    castVote,
    eventRsvps,
    toggleRsvp,
    bookmarkedPlaces,
    togglePlaceBookmark,
    bookmarkedArticles,
    toggleArticleBookmark,
    pinnedArticles,
    togglePinnedArticle,
    pollProposals,
    submitPollProposal,
    welfareTickets,
    submitWelfareTicket,
  };
}
