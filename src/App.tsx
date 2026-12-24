import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useUnionStore } from './hooks/useUnionStore';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { PageTransitionWrapper } from './components/MotionPrimitives';
import { ExplorePage } from './pages/ExplorePage';
import { GovernancePage } from './pages/GovernancePage';
import { PollsPage } from './pages/PollsPage';
import { ConstitutionPage } from './pages/ConstitutionPage';
import { PlacesPage } from './pages/PlacesPage';
import { JournalPage } from './pages/JournalPage';
import { EventsPage } from './pages/EventsPage';
import { WelfarePage } from './pages/WelfarePage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  const store = useUnionStore();

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F4] text-[#003366] selection:bg-[#C5A059]/25">
      <SiteHeader activePage={store.activePage} onNavigate={store.navigate} />

      <main className={`flex-1 w-full ${store.activePage === 'explore' ? '' : 'pt-[72px]'}`}>
        <AnimatePresence mode="wait">
          {store.activePage === 'explore' && (
            <PageTransitionWrapper pageKey="explore">
              <ExplorePage
                onNavigate={store.navigate}
                bookmarkedArticles={store.bookmarkedArticles}
                onToggleArticleBookmark={store.toggleArticleBookmark}
              />
            </PageTransitionWrapper>
          )}

          {store.activePage === 'governance' && (
            <PageTransitionWrapper pageKey="governance">
              <GovernancePage />
            </PageTransitionWrapper>
          )}

          {store.activePage === 'polls' && (
            <PageTransitionWrapper pageKey="polls">
              <PollsPage
                pollVotes={store.pollVotes}
                onCastVote={store.castVote}
                pollProposals={store.pollProposals}
                onSubmitProposal={store.submitPollProposal}
              />
            </PageTransitionWrapper>
          )}

          {store.activePage === 'constitution' && (
            <PageTransitionWrapper pageKey="constitution">
              <ConstitutionPage
                pinnedArticles={store.pinnedArticles}
                onTogglePinArticle={store.togglePinnedArticle}
              />
            </PageTransitionWrapper>
          )}

          {store.activePage === 'places' && (
            <PageTransitionWrapper pageKey="places">
              <PlacesPage
                bookmarkedPlaces={store.bookmarkedPlaces}
                onToggleBookmark={store.togglePlaceBookmark}
                initialSelectedPlaceId={store.selectedPlaceId}
                onClearInitialPlace={() => store.setSelectedPlaceId(null)}
              />
            </PageTransitionWrapper>
          )}

          {store.activePage === 'journal' && (
            <PageTransitionWrapper pageKey="journal">
              <JournalPage
                bookmarkedArticles={store.bookmarkedArticles}
                onToggleBookmark={store.toggleArticleBookmark}
                initialArticleId={store.selectedArticleId}
                onClearInitialArticle={() => store.setSelectedArticleId(null)}
              />
            </PageTransitionWrapper>
          )}

          {store.activePage === 'events' && (
            <PageTransitionWrapper pageKey="events">
              <EventsPage
                eventRsvps={store.eventRsvps}
                onToggleRsvp={store.toggleRsvp}
              />
            </PageTransitionWrapper>
          )}

          {store.activePage === 'welfare' && (
            <PageTransitionWrapper pageKey="welfare">
              <WelfarePage
                tickets={store.welfareTickets}
                onSubmitTicket={store.submitWelfareTicket}
              />
            </PageTransitionWrapper>
          )}

          {store.activePage === 'about' && (
            <PageTransitionWrapper pageKey="about">
              <AboutPage />
            </PageTransitionWrapper>
          )}
        </AnimatePresence>
      </main>

      <SiteFooter onNavigate={store.navigate} />
    </div>
  );
}
