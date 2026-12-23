import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Bookmark, Check, ChevronRight, ClipboardCheck, Compass, MessageSquareQuote, Search } from 'lucide-react';
import { chronosContent } from '../../content/chronos';
import { learningConnectionsByLessonId } from '../../content/learning-connections';
import { searchAliases } from '../../content/search/aliases';
import type { ChronosContentBundle } from '../../content/assemble';
import type { Journey } from '../domains/contracts';
import { createPublishedJourneyCatalog, publishedEntries, type CatalogJourney, type LibraryCategory } from '../domains/journeys/catalog';
import { closeJourney, continueJourney, deriveJourneyProgress, openJourney, saveJourney, selectJourneyNextAction, setInvitationState, type LearnerJourneyState } from '../domains/journeys/state';
import { discoveryAccess } from '../domains/journeys/discoveryAccess';
import { resolveJourneyInvitation } from '../domains/journeys/invitations';
import { createLocalSearchProvider, type SearchProvider, type SearchResult } from '../domains/search/search';
import { knowledgeCardTypeLabel } from '../domains/knowledgeCards';
import { isLessonOpenable, unlockPreviewLessonsEnabled } from '../config/runtimeFlags';
import { createProgressGateway, type JourneyProgressSummary, type LearnProgressGateway, type ReviewInbox } from '../learn/progress';
import { PassCelebration } from '../learn/PassCelebration';
import { KnowledgeCardViewer } from '../learn/KnowledgeCardViewer';
import { createJourneyDrawerState, JourneyDrawer } from '../learn/JourneyDrawer';
import { ResponsiveMedia } from '../learn/ResponsiveMedia';
import { WorldSpineOverview } from './WorldSpineOverview';
import { createJourneyStateGateway, type JourneyStateGateway, type JourneyStateLoad } from '../infrastructure/journeys/gateway';
import { useChronosTheme } from '../theme/useChronosTheme';
import type { ChronosRoute } from './routes';
import { GlobalNavigation } from './GlobalNavigation';
import { tabletStudyHref, tabletStudyAvailable } from '../learn/FirstTablets';
import { bronzeAgeCase } from '../../content/investigations/bronze-age';
import { canInvestigate, caseHref } from '../domains/investigations';
import { CardShelf } from './CardShelf';
import '../learn/learn.css';
import './app.css';
import './family.css';
import './discovery-refresh.css';

type Navigate = (destination: string) => void;
type DiscoveryAppProps = {
  route: Exclude<ChronosRoute, { name: 'learn' | 'legacy' | 'audit' | 'account' | 'review' }>;
  content?: ChronosContentBundle;
  journeyGatewayFactory?: () => Promise<JourneyStateGateway>;
  progressGatewayFactory?: () => Promise<LearnProgressGateway>;
  searchProvider?: SearchProvider;
  navigate?: Navigate;
};

const categoryCopy: Record<LibraryCategory, { title: string; description: string }> = {
  'civilizations-regions': { title: 'Civilizations and Regions', description: 'Follow an authored story through a place, people, or connected region.' },
  'ideas-across-time': { title: 'Ideas Across Time', description: 'Trace a question, invention, or institution across societies and centuries.' },
  investigations: { title: 'Investigations', description: 'Examine evidence, interpretations, and questions historians still debate.' },
};
const kindLabel = (kind: Journey['kind']) => ({ 'world-history': 'World History', 'story-arc': 'Civilization or Region', 'idea-trail': 'Idea Trail', investigation: 'Investigation' }[kind]);

function ProgressLine({ progress }: { progress: ReturnType<typeof deriveJourneyProgress> }) {
  return <div className="progress-line" aria-label={`${progress.completed} of ${progress.total} lessons completed`}><span style={{ width: `${progress.percent}%` }} /><small>{progress.completed} of {progress.total} lessons</small></div>;
}

function JourneyCard({ item, state, progress }: { item: CatalogJourney; state?: LearnerJourneyState['journeys'][string]; progress: ReturnType<typeof deriveJourneyProgress> }) {
  return <article className="journey-card"><p className="label">{kindLabel(item.kind)}</p><h3><a href={`/library/${item.id}`}>{item.title}</a></h3><p>{item.learnerPromise}</p><div className="journey-card-meta"><span>{item.period}</span><span>{item.lessonCount} {item.lessonCount === 1 ? 'lesson' : 'lessons'}</span><b>{progress.isCompleted ? 'Completed' : state?.status === 'saved' ? 'Saved' : state?.status === 'open' ? 'Open' : 'Available'}</b></div><ProgressLine progress={progress} /></article>;
}

function ReviewNotices({ content, inbox }: { content: ChronosContentBundle; inbox?: ReviewInbox }) {
  if (!inbox) return null;
  const lessonById = new Map(content.lessons.map((lesson) => [lesson.id, lesson]));
  const returned = inbox.returned.filter((notice) => lessonById.has(notice.lessonId));
  const pending = (inbox.pending ?? []).filter((notice) => lessonById.has(notice.lessonId));
  if (!returned.length && !pending.length && !inbox.waitingForMyReview) return null;

  return <div className="review-notices">
    {returned.map((notice) => <a key={notice.lessonId} className="review-notice" href={`/learn/${notice.lessonId}#completion-title`}>
      <MessageSquareQuote aria-hidden="true" />
      <span><strong>{lessonById.get(notice.lessonId)?.title}</strong>{' '}<span className="notice-action">Read the note</span></span>
      <ChevronRight aria-hidden="true" />
    </a>)}
    {pending.map((notice) => <p key={notice.lessonId} className="review-notice">
      <ClipboardCheck aria-hidden="true" />
      <span><strong>{lessonById.get(notice.lessonId)?.title}</strong>{' '}<span className="notice-action">Sent for review</span></span>
    </p>)}
    {inbox.waitingForMyReview > 0 && <a className="review-notice" href="/review"><ClipboardCheck aria-hidden="true" /><span><strong>{inbox.waitingForMyReview} {inbox.waitingForMyReview === 1 ? 'lesson is' : 'lessons are'} waiting for your review.</strong></span><ChevronRight aria-hidden="true" /></a>}
  </div>;
}

const originsId = 'lesson.humans.homo-sapiens-origins';

function HomePage({ content, snapshot, summaries, inbox, onCommit }: { content: ChronosContentBundle; snapshot: JourneyStateLoad; summaries: Record<string, JourneyProgressSummary>; inbox?: ReviewInbox; onCommit(next: LearnerJourneyState, destination?: string): void }) {
  const catalog = createPublishedJourneyCatalog(content.journeys, content.lessons);
  const state = snapshot.state;
  const activeJourney = content.journeys.find((journey) => journey.id === state.activeJourneyId && journey.status === 'published');
  const record = activeJourney ? state.journeys[activeJourney.id] : undefined;
  const nextAction = activeJourney ? selectJourneyNextAction(activeJourney, content.lessons, summaries, record?.activeLessonId) : { kind: 'blocked' as const };
  const activeLesson = nextAction.kind === 'lesson' ? content.lessons.find((lesson) => lesson.id === nextAction.lessonId && isLessonOpenable(lesson)) : undefined;
  const chapter = activeJourney?.chapters.find((candidate) => candidate.entries.some((entry) => entry.lessonId === activeLesson?.id));
  const connection = activeLesson ? learningConnectionsByLessonId[activeLesson.id] : undefined;
  const retrieveLesson = connection?.retrieve && summaries[connection.retrieve.lessonId]?.status === 'completed' ? content.lessons.find((lesson) => lesson.id === connection.retrieve!.lessonId && lesson.status === 'published') : undefined;
  const wasStarted = activeLesson && summaries[activeLesson.id]?.started;
  const openItems = [catalog.worldHistory, ...Object.values(catalog.groups).flat()].filter((item): item is CatalogJourney => Boolean(item && state.journeys[item.id]?.status === 'open')).sort((left, right) => (state.journeys[right.id]?.lastVisitedAt ?? '').localeCompare(state.journeys[left.id]?.lastVisitedAt ?? '') || left.id.localeCompare(right.id)).slice(0, 3);
  const invitation = resolveJourneyInvitation(content.invitations, content.journeys, content.lessons, state, { placement: 'home', sourceLessonId: activeLesson?.id });
  const cards = snapshot.ownedCards.slice(0, 4).flatMap(({ cardId }) => content.cards.filter((card) => card.id === cardId));
  const [viewingCardId, setViewingCardId] = useState<string>();
  const viewingCard = viewingCardId ? content.cards.find((card) => card.id === viewingCardId) : undefined;

  useEffect(() => { document.title = 'Home · Chronos'; }, []);
  if (!activeJourney || !record) return <Recovery title="Your next lesson is unavailable." body="Open the Library to explore a lesson." action="Open Library" href="/library" />;

  const activeProgress = deriveJourneyProgress(activeJourney, content.lessons, summaries);
  const hasProgress = activeProgress.completed > 0 || Boolean(wasStarted);
  const firstDiscovery = activeLesson?.id === originsId && !hasProgress;
  const completed = nextAction.kind === 'complete';
  const revisitLesson = completed
    ? publishedEntries(activeJourney, content.lessons).map(({ entry }) => content.lessons.find((lesson) => lesson.id === entry.lessonId)).find((lesson) => lesson && summaries[lesson.id]?.status === 'completed')
    : undefined;
  const featuredLesson = activeLesson ?? revisitLesson;
  const hero = content.media.find((media) => media.id === featuredLesson?.heroMediaId);
  const title = firstDiscovery ? 'A skull in a Moroccan mine' : completed ? 'You’ve finished this journey' : activeLesson?.title ?? 'The next lesson is waiting';
  const actionLabel = wasStarted ? 'Continue lesson' : activeProgress.completed ? 'Start next lesson' : 'Start lesson';

  return <main className="discovery-main home-page discovery-home">
    {Boolean(inbox?.returned.length) && <ReviewNotices content={content} inbox={inbox} />}
    <section className={`discovery-hero${hero ? ' has-art' : ''}`} aria-labelledby="continue-title">
      <div className="discovery-hero-copy">
        <p className="label">{activeJourney.title}</p>
        <h1 id="continue-title">{title}</h1>
        {firstDiscovery
          ? <p className="discovery-hook">At first, researchers thought it was 40,000 years old. Then they tested burnt flint buried beside it. How far back would it take them?</p>
          : completed && revisitLesson?.id === originsId
            ? <p className="discovery-hook">What did a piece of burnt flint reveal about our species?</p>
            : featuredLesson && <p className="discovery-hook">{featuredLesson.significance}</p>}
        {firstDiscovery && <p className="discovery-destination">{activeLesson?.title}</p>}
        {chapter && hasProgress && <p className="chapter-context">Chapter {chapter.position + 1} · {chapter.title}</p>}
        {activeLesson
          ? <a className="primary-action" href={`/learn/${activeLesson.id}`} onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            onCommit(continueJourney(state, activeJourney, content.lessons, summaries), `/learn/${activeLesson.id}`);
          }}>{actionLabel} <ArrowRight aria-hidden="true" /></a>
          : revisitLesson
            ? <a className="primary-action" href={`/learn/${revisitLesson.id}`}>Revisit a discovery <ArrowRight aria-hidden="true" /></a>
            : <a className="primary-action" href={`/library/${activeJourney.id}`}>View journey <ArrowRight aria-hidden="true" /></a>}
        {completed && <a className="discovery-path-link" href={`/library/${activeJourney.id}`}>View journey</a>}
      </div>
      {hero && <figure className="discovery-hero-art">
        <ResponsiveMedia media={hero} alt={hero.alt} sizes="(max-width: 760px) 100vw, 55vw" loading="eager" fetchPriority="high" />
        <figcaption>
          {hero.id === 'media.humans.jebel-irhoud-landscape-reconstruction'
            ? `Jebel Irhoud reconstruction · ${hero.rightsLabel}`
            : [hero.depictionLabel, hero.rightsLabel].filter(Boolean).join(' · ')}
        </figcaption>
      </figure>}
    </section>
    {!inbox?.returned.length && <ReviewNotices content={content} inbox={inbox} />}
    {snapshot.staleJourneyIds.length > 0 && <p className="quiet-notice" role="status">A saved journey has been removed from your list because it is no longer available. Your progress is saved.</p>}
    {retrieveLesson && connection?.retrieve && <section className="home-revisit" aria-labelledby="revisit-title"><h2 id="revisit-title">{connection.retrieve.prompt}</h2><p>{connection.extend}</p><a href={`/learn/${retrieveLesson.id}`}>Revisit {retrieveLesson.title} <ChevronRight aria-hidden="true" /></a></section>}
    {openItems.length > 1 && <section className="dashboard-section" aria-labelledby="open-title">
      <div className="section-title"><h2 id="open-title">Open journeys</h2></div>
      <div className="journey-grid">{openItems.map((item) => <JourneyCard key={item.id} item={item} state={state.journeys[item.id]} progress={deriveJourneyProgress(content.journeys.find((journey) => journey.id === item.id)!, content.lessons, summaries)} />)}</div>
    </section>}
    {invitation && (() => { const destination = content.journeys.find((journey) => journey.id === invitation.destinationJourneyId && journey.status === 'published')!; return <section className="invitation-card"><h2>{destination.title}</h2><p>{invitation.reason}</p><div className="invitation-actions"><a href={'/learn/' + invitation.entryLessonId} onClick={(event) => { event.preventDefault(); const opened = continueJourney(state, destination, content.lessons, summaries); onCommit(setInvitationState(opened, invitation.id, 'opened'), '/learn/' + invitation.entryLessonId); }}>Open journey <ArrowRight /></a><button onClick={() => onCommit(setInvitationState(saveJourney(state, destination, content.lessons), invitation.id, 'saved'))}>Save for later</button><button onClick={() => onCommit(setInvitationState(state, invitation.id, 'dismissed'))}>Not now</button></div></section>; })()}
    <div className="discovery-direct-links">
      <a href="/library#your-cards"><Bookmark aria-hidden="true" />Your cards<ChevronRight aria-hidden="true" /></a>
      <a href="/library"><Search aria-hidden="true" />Find a story<ChevronRight aria-hidden="true" /></a>
    </div>
    {cards.length > 0 && <section className="discovered discovery-recent" aria-label="Recent cards">
      <div className="discovered-grid">{cards.map((card) => {
        const media = content.media.find((item) => item.id === card.mediaId);
        return <button type="button" key={card.id} className="mini-card" aria-haspopup="dialog" onClick={() => setViewingCardId(card.id)}>
          {media && <ResponsiveMedia media={media} alt="" sizes="180px" loading="lazy" />}
          <span>{knowledgeCardTypeLabel(card.category)}</span><strong>{card.title}</strong>
        </button>;
      })}</div>
    </section>}
    {viewingCard && <KnowledgeCardViewer content={content} card={viewingCard} onClose={() => setViewingCardId(undefined)} />}
  </main>;
}

function LibraryPage({ content, snapshot, summaries, onOpenWorldHistory, drawerOpen }: { content: ChronosContentBundle; snapshot: JourneyStateLoad; summaries: Record<string, JourneyProgressSummary>; onOpenWorldHistory(event: React.MouseEvent<HTMLButtonElement>): void; drawerOpen: boolean }) {
  const catalog = createPublishedJourneyCatalog(content.journeys, content.lessons);
  const categories = Object.keys(categoryCopy) as LibraryCategory[];
  const lessons = content.lessons.filter((lesson) => lesson.status === 'published');
  const world = content.journeys.find((journey) => journey.id === catalog.worldHistory?.id);
  const orderedIds = world?.chapters.flatMap((chapter) => chapter.entries.map((entry) => entry.lessonId)) ?? [];
  const lessonPosition = (lessonId: string) => orderedIds.indexOf(lessonId) === -1 ? Infinity : orderedIds.indexOf(lessonId);
  const subjects = [...lessons].sort((a, b) => lessonPosition(a.id) - lessonPosition(b.id));
  useEffect(() => { document.title = 'Library · Chronos'; }, []);

  return <main className="discovery-main library-page discovery-library">
    <header className="page-intro"><h1>Library</h1></header>
    <div className="library-tools">
      {catalog.worldHistory && world && <button className="library-path" onClick={onOpenWorldHistory} aria-haspopup="dialog" aria-expanded={drawerOpen}>
        <Compass aria-hidden="true" /><strong>{catalog.worldHistory.title}</strong>{' '}<span>View path</span><ChevronRight aria-hidden="true" />
      </button>}
      <div className="library-quick-links">
        {tabletStudyAvailable(content.lessons) && <a href={tabletStudyHref()}><Compass aria-hidden="true" />Investigate the first tablets</a>}
        <a href="/search"><Search aria-hidden="true" />Find a subject</a>
        <a href="#your-cards"><Bookmark aria-hidden="true" />Your cards</a>
      </div>
    </div>
    {canInvestigate(bronzeAgeCase, content) && <a className="case-feature" href={caseHref}>
      <div><span>Investigation · Five sources</span><strong>{bronzeAgeCase.title}</strong>
        <span>Test a theory <ArrowRight size={17} aria-hidden="true" /></span></div>
      <ResponsiveMedia media={content.media.find(m => m.id === bronzeAgeCase.openingMediaId)!} alt="" sizes="(max-width: 620px) 30vw, 380px" />
    </a>}
    <section className="dashboard-section library-subjects" aria-labelledby="subjects-title">
      <div className="section-title"><h2 id="subjects-title">People, places, and evidence</h2></div>
      <div className="subject-grid">{subjects.map((lesson) => {
        const evidence = lesson.sections.flatMap((section) => section.modules).find((module) => module.type === 'evidence');
        const evidenceMedia = evidence?.type === 'evidence' && lesson.id === originsId ? content.media.find((item) => item.id === evidence.mediaId) : undefined;
        const media = evidenceMedia ?? content.media.find((item) => item.id === lesson.heroMediaId);
        const access = discoveryAccess(content, summaries, lesson.id);
        return <article className="subject-card" key={lesson.id}>
          {evidenceMedia ? <figure className="subject-evidence">
            <ResponsiveMedia media={evidenceMedia} alt={evidenceMedia.alt} sizes="(max-width: 620px) 100vw, (max-width: 1100px) 45vw, 30vw" loading="lazy" />
            <figcaption>{evidenceMedia.rightsLabel}</figcaption>
          </figure> : media && <ResponsiveMedia media={media} alt="" sizes="(max-width: 620px) 100vw, (max-width: 1100px) 45vw, 30vw" loading="lazy" />}
          <div>
            <p id={`access-${lesson.id}`} className={`access-label${access.accessible ? ' is-open' : ''}`}>{access.label}</p>
            <h3><a href={`/learn/${lesson.id}`} aria-describedby={`access-${lesson.id}`}>{lesson.title}</a></h3>
            <p>{evidenceMedia ? 'What can the shape of a skull tell us about the earliest people?' : lesson.significance}</p>
            {evidence?.type === 'evidence' && <p className="subject-object">{evidence.artifactLabel}</p>}
          </div>
        </article>;
      })}</div>
    </section>
    {categories.filter((category) => catalog.groups[category].length > 0).map((category) => <section key={category} className="dashboard-section library-category"><h2>{categoryCopy[category].title}</h2><p>{categoryCopy[category].description}</p><div className="journey-grid">{catalog.groups[category].map((item) => <JourneyCard key={item.id} item={item} state={snapshot.state.journeys[item.id]} progress={deriveJourneyProgress(content.journeys.find((journey) => journey.id === item.id)!, content.lessons, summaries)} />)}</div></section>)}
    <CardShelf content={content} ownedCards={snapshot.ownedCards} />
    {world && <a className="library-plan-link" href={`/library/${world.id}`}>View the full World History plan <ArrowRight aria-hidden="true" /></a>}
  </main>;
}

function JourneyDetailPage({ journeyId, content, state, summaries, busy, onCommit }: { journeyId: string; content: ChronosContentBundle; state: LearnerJourneyState; summaries: Record<string, JourneyProgressSummary>; busy: boolean; onCommit(next: LearnerJourneyState, destination?: string): void }) {
  const catalog = createPublishedJourneyCatalog(content.journeys, content.lessons); const item = [catalog.worldHistory, ...Object.values(catalog.groups).flat()].find((entry) => entry?.id === journeyId);
  const journey = content.journeys.find((entry) => entry.id === journeyId && entry.status === 'published'); const record = state.journeys[journeyId];
  useEffect(() => { document.title = item ? `${item.title} · Chronos` : 'Journey unavailable · Chronos'; }, [item]);
  if (!item || !journey) return <Recovery title="This journey isn’t available." body="The address may be incorrect, or the journey may not be available. Only reviewed journeys can be opened here." action="Return to Library" href="/library" />;
  const progress = deriveJourneyProgress(journey, content.lessons, summaries); const entries = publishedEntries(journey, content.lessons); const lessonById = new Map(content.lessons.map((lesson) => [lesson.id, lesson]));
  const nextAction = selectJourneyNextAction(journey, content.lessons, summaries, record?.activeLessonId);
  const activeLessonId = nextAction.kind === 'lesson' ? nextAction.lessonId : record?.activeLessonId ?? journey.entryLessonId;
  const continueState = continueJourney(state, journey, content.lessons, summaries);
  return <main className="discovery-main detail-page"><a className="back-link" href="/library">← Back to Library</a><header className="detail-hero"><p className="label">{kindLabel(journey.kind)}</p><h1>{journey.title}</h1><p className="detail-question">{journey.openingQuestion}</p><p>{journey.description}</p><div className="feature-meta"><span>{journey.period}</span>{journey.region && <span>{journey.region}</span>}<span>{item.lessonCount} published lessons</span></div><ProgressLine progress={progress} /><div className="detail-actions">{nextAction.kind === 'lesson' ? <a className="primary-action" href={`/learn/${nextAction.lessonId}`} onClick={(event) => { event.preventDefault(); onCommit(continueState, `/learn/${nextAction.lessonId}`); }}>{record?.status === 'open' ? 'Continue journey' : 'Start journey'} <ArrowRight /></a> : <p className="journey-next-state" role="status">{nextAction.kind === 'complete' ? 'All published required lessons are complete.' : 'The next required lesson is waiting on an earlier curriculum prerequisite.'}</p>}{journey.id !== 'journey.world-history' && record?.status === 'open' && <button disabled={busy} onClick={() => onCommit(closeJourney(state, journey.id))}>Close</button>}{record?.status === 'saved' ? <button disabled={busy} onClick={() => onCommit(openJourney(state, journey, content.lessons))}>Open journey</button> : journey.id !== 'journey.world-history' && record?.status !== 'open' && <button disabled={busy} onClick={() => onCommit(saveJourney(state, journey, content.lessons))}>Save for later</button>}</div></header>
    {journey.kind !== 'world-history' && <section className="detail-layout"><div><p className="label">What this journey promises</p><h2>{journey.learnerPromise}</h2><p>Required lessons define the authored path; optional entries add depth without blocking completion.</p></div><dl><div><dt>Scope</dt><dd>Optional authored journey</dd></div><div><dt>Prerequisites</dt><dd>{journey.prerequisiteJourneyIds.length ? `${journey.prerequisiteJourneyIds.length} curated prerequisite` : 'None'}</dd></div><div><dt>Status</dt><dd>{progress.isCompleted ? 'Completed' : record?.status === 'saved' ? 'Saved' : record?.status === 'open' ? 'Open' : 'Available'}</dd></div></dl></section>}
    {journey.kind === 'world-history'
      ? <WorldSpineOverview lessons={content.lessons} summaries={summaries} currentLessonId={activeLessonId} />
      : <section className="chapter-list" aria-labelledby="chapters-title"><p className="label">Published structure</p><h2 id="chapters-title">Chapters and lessons</h2>{[...journey.chapters].sort((left, right) => left.position - right.position).map((chapter) => { const chapterEntries = entries.filter((entry) => entry.chapter.id === chapter.id); if (!chapterEntries.length) return null; return <article key={chapter.id}><div><span>Chapter {chapter.position + 1}</span><h3>{chapter.title}</h3></div><ol>{chapterEntries.map(({ entry }) => { const lesson = lessonById.get(entry.lessonId)!; const complete = summaries[lesson.id]?.status === 'completed'; return <li key={entry.id}><span className={complete ? 'complete' : ''}>{complete ? <Check /> : entry.position + 1}</span><div><small>{lesson.masthead} · {entry.required ? 'Required' : 'Optional'}</small><a href={`/learn/${lesson.id}`}>{lesson.title}</a><p>{entry.framing}</p></div></li>; })}</ol></article>; })}</section>}
    {!journey.relatedJourneyIds.length && journey.kind !== 'world-history' && <div className="quiet-notice">Related journeys will appear only when an editor has published and connected them.</div>}
  </main>;
}

function SearchPage({ provider, initialQuery, content, summaries, navigate }: { provider: SearchProvider; initialQuery: string; content: ChronosContentBundle; summaries: Record<string, JourneyProgressSummary>; navigate: Navigate }) {
  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { document.title = 'Search · Chronos'; inputRef.current?.focus(); }, []);
  useEffect(() => {
    let current = true;
    const normalized = query.trim();
    const params = normalized ? `?q=${encodeURIComponent(normalized)}` : '';
    window.history.replaceState(null, '', `/search${params}`);
    setResults([]);
    setFailed(false);
    setLoading(Boolean(normalized));
    if (!normalized) return;
    provider.search(normalized).then(
      (items) => { if (current) { setResults(items); setLoading(false); } },
      () => { if (current) { setFailed(true); setLoading(false); } },
    );
    return () => { current = false; };
  }, [provider, query]);

  const groups = new Map<SearchResult['kind'], SearchResult[]>();
  for (const result of results) {
    if (!groups.has(result.kind)) groups.set(result.kind, []);
    groups.get(result.kind)?.push(result);
  }
  const displayedResults = [...groups.values()].flat();
  const status = loading ? 'Searching…'
    : failed ? 'Search could not load. Try again in a moment.'
    : query.trim() ? `${results.length} ${results.length === 1 ? 'result' : 'results'}`
    : '';
  const openFirstResult = () => { if (displayedResults[0]) navigate(displayedResults[0].destination); };
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' && displayedResults.length) {
      event.preventDefault();
      document.getElementById('search-result-0')?.focus();
    }
  };

  return <main className="discovery-main search-page discovery-search">
    <header className="page-intro"><h1>Search history</h1></header>
    <form className="search-box" role="search" onSubmit={(event) => { event.preventDefault(); openFirstResult(); }}>
      <Search aria-hidden="true" />
      <label className="sr-only" htmlFor="global-search">Search history</label>
      <input ref={inputRef} id="global-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={onKeyDown} placeholder="Find a place, person, or object" aria-describedby="search-status" />
    </form>
    {!query.trim() && <div className="search-suggestions" aria-label="Suggested searches">
      {['Egypt', 'Cuneiform', 'Chariot'].map((term) => <button key={term} type="button" onClick={() => { setQuery(term); inputRef.current?.focus(); }}>{term}</button>)}
    </div>}
    <p id="search-status" className="result-announcement" aria-live="polite">{status}</p>
    {query.trim() && !loading && !failed && results.length === 0 && <p className="search-no-matches">Try a different spelling or a broader topic.</p>}
    <div id="search-results" className="search-results">{[...groups].map(([kind, items]) => <section key={kind}>
      <h2>{kind === 'knowledge-card' ? 'Knowledge Cards' : kind === 'journey' ? 'Journeys' : 'Lessons'}</h2>
      <div>{items.map((result) => {
        const index = displayedResults.indexOf(result);
        const lessonId = result.destination.match(/^\/learn\/([^/?#]+)/)?.[1];
        const access = lessonId ? discoveryAccess(content, summaries, lessonId) : undefined;
        return <a key={result.id} id={`search-result-${index}`} href={result.destination}>
          <span className="sr-only">{kind === 'knowledge-card' ? 'Knowledge Card ' : ''}</span>
          <strong>{result.title}</strong>
          <small>{result.context.replace(/^(Lesson|Knowledge Card) · /, '')}</small>
          {access && <span className={`access-label${access.accessible ? ' is-open' : ''}`}>{access.label}</span>}
          <ArrowRight aria-hidden="true" />
        </a>;
      })}</div>
    </section>)}</div>
  </main>;
}

function Recovery({ title, body, action = 'Return Home', href = '/home', retry }: { title: string; body: string; action?: string; href?: string; retry?: () => void }) { return <main className="recovery"><Compass /><p className="label">Chronos archive</p><h1>{title}</h1><p>{body}</p>{retry ? <button className="primary-action" onClick={retry}>Retry</button> : <a className="primary-action" href={href}>{action}</a>}</main>; }

function resolveWorldHistoryDrawer(
  content: ChronosContentBundle,
  state: LearnerJourneyState | undefined,
  summaries: Record<string, JourneyProgressSummary>,
) {
  const journey = content.journeys.find(
    (candidate) => candidate.id === 'journey.world-history' && candidate.status === 'published',
  );
  if (!journey) return undefined;
  const record = state?.journeys[journey.id];
  const nextAction = state
    ? selectJourneyNextAction(journey, content.lessons, summaries, record?.activeLessonId)
    : undefined;
  const candidateIds = [
    nextAction?.kind === 'lesson' ? nextAction.lessonId : undefined,
    record?.activeLessonId,
    journey.entryLessonId,
  ];
  const lesson = candidateIds
    .map((id) => content.lessons.find((candidate) => candidate.id === id && isLessonOpenable(candidate)))
    .find(Boolean)
    ?? content.lessons.find((candidate) => isLessonOpenable(candidate));
  if (!lesson) return undefined;
  return {
    journey,
    lesson,
    state: createJourneyDrawerState(lesson.id, summaries[lesson.id]),
  };
}

export function DiscoveryApp({ route, content = chronosContent, journeyGatewayFactory = createJourneyStateGateway, progressGatewayFactory = createProgressGateway, searchProvider, navigate = (destination) => window.location.assign(destination) }: DiscoveryAppProps) {
  const [snapshot, setSnapshot] = useState<JourneyStateLoad>(); const [progressGateway, setProgressGateway] = useState<LearnProgressGateway>(); const [inbox, setInbox] = useState<ReviewInbox>(); const [summaries, setSummaries] = useState<Record<string, JourneyProgressSummary>>({}); const [loadError, setLoadError] = useState(''); const [actionError, setActionError] = useState(''); const [busy, setBusy] = useState(false); const [attempt, setAttempt] = useState(0); const [drawer, setDrawer] = useState(false); const gatewayRef = useRef<JourneyStateGateway | undefined>(undefined); const menuRef = useRef<HTMLElement>(null);
  const { theme, toggleTheme } = useChronosTheme();
  const provider = useMemo(() => searchProvider ?? createLocalSearchProvider(content, searchAliases), [content, searchProvider]);
  useEffect(() => { const onKey = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); window.location.assign('/search'); } }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, []);
  useEffect(() => { let current = true; setLoadError(''); Promise.all([journeyGatewayFactory(), progressGatewayFactory()]).then(async ([journeyGateway, progressGateway]) => { gatewayRef.current = journeyGateway; const openableIds = content.lessons.filter((lesson) => isLessonOpenable(lesson)).map((lesson) => lesson.id); const [loaded, progress] = await Promise.all([journeyGateway.load(), progressGateway.loadJourneySummaries(openableIds)]); if (current) { setSnapshot(loaded); setSummaries(progress); setProgressGateway(progressGateway); } progressGateway.loadInbox().then((loadedInbox) => { if (current) setInbox(loadedInbox); }).catch(() => undefined); }).catch(() => { if (current) setLoadError('Your navigation state could not be loaded. Check the connection and retry.'); }); return () => { current = false; }; }, [attempt, content, journeyGatewayFactory, progressGatewayFactory]);
  const commit = async (next: LearnerJourneyState, destination?: string) => { if (!gatewayRef.current) return; setBusy(true); setActionError(''); try { const loaded = await gatewayRef.current.save(next); setSnapshot(loaded); if (destination) navigate(destination); } catch { setActionError('That journey action could not be saved. Your lesson completion is safe; please retry.'); } finally { setBusy(false); } };
  const drawerContext = resolveWorldHistoryDrawer(content, snapshot?.state, summaries);
  const openWorldHistory = (event: React.MouseEvent<HTMLButtonElement>) => {
    menuRef.current = event.currentTarget;
    setDrawer(true);
  };
  const navigation = <GlobalNavigation
    active={route.name === 'home' ? 'home' : route.name === 'library' || route.name === 'journey' ? 'library' : route.name === 'search' ? 'search' : undefined}
    theme={theme}
    onTheme={toggleTheme}
    onWorldHistory={drawerContext ? openWorldHistory : undefined}
    worldHistoryOpen={drawer}
    auditMode={unlockPreviewLessonsEnabled()}
  />;
  const worldHistoryDrawer = drawerContext ? <JourneyDrawer
    open={drawer}
    onClose={() => setDrawer(false)}
    onNavigate={() => navigate(`/learn/${drawerContext.lesson.id}`)}
    lesson={drawerContext.lesson}
    journey={drawerContext.journey}
    lessons={content.lessons}
    summaries={summaries}
    currentState={drawerContext.state}
    currentSectionId={drawerContext.lesson.sections[0]?.id}
    showCurrentSections={false}
    returnFocus={menuRef}
  /> : null;
  if (loadError) return <div className="discovery-app" data-theme={theme}>{navigation}{worldHistoryDrawer}<Recovery title="We couldn’t open your journeys." body={loadError} retry={() => { setSnapshot(undefined); setAttempt((value) => value + 1); }} /></div>;
  if (!snapshot) return <div className="discovery-app" data-theme={theme}>{navigation}{worldHistoryDrawer}<main className="discovery-loading" aria-busy="true">Opening your Chronos library…</main></div>;
  return <div className="discovery-app" data-theme={theme}>{navigation}{worldHistoryDrawer}{actionError && <div className="action-error" role="alert">{actionError}</div>}{route.name === 'home' && <HomePage content={content} snapshot={snapshot} summaries={summaries} inbox={inbox} onCommit={commit} />}{route.name === 'library' && <LibraryPage content={content} snapshot={snapshot} summaries={summaries} onOpenWorldHistory={openWorldHistory} drawerOpen={drawer} />}{route.name === 'journey' && <JourneyDetailPage journeyId={route.journeyId} content={content} state={snapshot.state} summaries={summaries} busy={busy} onCommit={commit} />}{route.name === 'search' && <SearchPage provider={provider} initialQuery={route.query} content={content} summaries={summaries} navigate={navigate} />}{route.name === 'not-found' && <Recovery title="That page isn’t in the archive." body="Check the address or return to a published Chronos destination." />}{inbox && <PassCelebration gateway={progressGateway} passes={inbox.passes} />}</div>;
}
