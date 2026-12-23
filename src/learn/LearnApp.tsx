import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ChevronRight, Compass, Lock, MessageSquareQuote, Moon, Sun } from 'lucide-react';
import { chronosContent } from '../../content/chronos';
import type { Journey, KnowledgeCard, Lesson, LessonModule, LessonSection } from '../domains/contracts';
import { isLessonOpenable, unlockPreviewLessonsEnabled } from '../config/runtimeFlags';
import type { LessonPrototypeReview } from '../infrastructure/content/prototypeReview';
import { HistoricalMapModule } from './HistoricalMapModule';
import { ResponsiveMedia } from './ResponsiveMedia';
import { EvidenceModule } from './EvidenceModule';
import { promptDraftKey, UnderstandingCheck } from './UnderstandingCheck';
import { EvidenceViewer } from './EvidenceViewer';
import { createProgressGateway, LocalPreviewGateway, type JourneyProgressSummary, type LearnProgressGateway, type LearnState } from './progress';
import { LessonReviewPanel } from './LessonReviewPanel';
import { PassCelebration } from './PassCelebration';
import { useChronosTheme } from '../theme/useChronosTheme';
import { derivePromptRequirementState } from './prompt-requirements';
import { JourneySwitcher } from '../app/JourneySwitcher';
import { worldSpineRoadmap } from '../../content/world-spine/roadmap';
import { continuation, discoveryAccess, lessonPath } from '../domains/journeys/discoveryAccess';
import { bronzeAgeCase } from '../../content/investigations/bronze-age';
import { canInvestigate, hostLesson } from '../domains/investigations';
import { InvestigationWorkspace } from './InvestigationWorkspace';
import { FirstTablets, tabletStudyIndex } from './FirstTablets';
import { LessonPreview } from './LessonPreview';
import { createJourneyDrawerState, JourneyDrawer, orderedJourneyEntries } from './JourneyDrawer';
import { GlobalNavigation } from '../app/GlobalNavigation';
import { PrototypeMediaIntentions } from './PrototypeMediaIntentions';
import { resolveMediaAsset } from '../media/resolve';
import { LessonOrientation } from './LessonOrientation';
import { orientationMapForLesson } from '../domains/lessonOrientation';
import { splitProseParagraphs, stripTermMarkup, termFieldKey } from '../domains/lessonTerms';
import { KeyTermsPanel, LessonTermsProvider, TermText } from './LessonTerms';
import { focusGuessGate, GuessBeforeReading, GuessLock, GuessPayoff, GuessProvider, useGuess } from './GuessBeforeReading';
import { guessGate, isSincereAttempt } from '../domains/guesses';
import './learn.css';

const lessonById = new Map(chronosContent.lessons.map((item) => [item.id, item]));
const promptById = new Map(chronosContent.prompts.map((item) => [item.id, item]));
const mediaById = new Map(chronosContent.media.map((item) => [item.id, item]));
const cardById = new Map(chronosContent.cards.map((item) => [item.id, item]));
const cardsByLessonId = new Map<string, KnowledgeCard[]>();
for (const card of chronosContent.cards) cardsByLessonId.set(card.unlockLessonId, [...(cardsByLessonId.get(card.unlockLessonId) ?? []), card]);
const sourceById = new Map(chronosContent.sources.map((item) => [item.id, item]));
const firstPublishedLessonId = chronosContent.journeys.filter((journey) => journey.status === 'published').flatMap((item) => item.chapters).sort((a, b) => a.position - b.position).flatMap((chapter) => [...chapter.entries].sort((a, b) => a.position - b.position)).map((entry) => entry.lessonId).find((id) => {
  const lesson = lessonById.get(id);
  return lesson ? isLessonOpenable(lesson) : false;
}) ?? chronosContent.lessons.find((item) => isLessonOpenable(item))?.id ?? '';
const worldHistoryJourney = chronosContent.journeys.find(
  (journey) => journey.id === 'journey.world-history' && journey.status === 'published',
);
const firstPublishedLesson = lessonById.get(firstPublishedLessonId);

const findJourney = (lessonId: string) => chronosContent.journeys.find((item) => item.status === 'published' && item.chapters.some((chapter) => chapter.entries.some((entry) => entry.lessonId === lessonId)));
type ModuleProps = { module: LessonModule; state: LearnState; onAttempt(id: string, response: string): Promise<void> };

function Module({ module, state, onAttempt }: ModuleProps) {
  if (module.type === 'prose') {
    const paragraphs = splitProseParagraphs(module.body);
    return <div className="prose-module">{paragraphs.map((paragraph, index) => <p key={paragraph.slice(0, 48)}><TermText field={termFieldKey.proseParagraph(module.id, index)} text={paragraph} /></p>)}</div>;
  }
  if (module.type === 'knowledge') return <aside className="knowledge-block"><div className="module-heading"><span>{module.eyebrow}</span><p className="module-lead"><TermText field={termFieldKey.body(module.id)} text={module.body} /></p></div><dl data-count={module.items.length}>{module.items.map((item, index) => <div key={item.label}><dt>{item.label}</dt><dd><TermText field={termFieldKey.knowledgeItem(module.id, index)} text={item.detail} /></dd></div>)}</dl></aside>;
  if (module.type === 'scene') {
    const media = mediaById.get(module.mediaId)!;
    return <details className="scene-module"><summary><span className="scene-thumb"><ResponsiveMedia media={media} alt="" sizes="96px" loading="lazy" /></span><span><small>Visual field guide</small><strong>{module.title}</strong><em>{stripTermMarkup(module.body)}</em></span><ChevronRight /></summary><div className="scene-details"><ResponsiveMedia media={media} alt={media.alt} sizes="(max-width: 800px) 100vw, 50vw" loading="lazy" /><ol>{module.hotspots.map((spot, index) => <li key={spot.label}><span>{index + 1}</span><div><strong>{spot.label}</strong><p>{spot.detail}</p></div></li>)}</ol></div></details>;
  }
  if (module.type === 'evidence') {
    const media = mediaById.get(module.mediaId)!;
    const source = media.sourceIds.map((id) => sourceById.get(id)).find(Boolean);
    return <EvidenceModule module={module} media={media} source={source} sources={chronosContent.sources} comparisonMedia={module.comparison ? mediaById.get(module.comparison.mediaId) : undefined} />;
  }
  if (module.type === 'historical-map') {
    const media = mediaById.get(module.mediaId)!;
    return <HistoricalMapModule module={module} media={media} sources={module.sourceIds.map((id) => sourceById.get(id)!).filter(Boolean)} />;
  }
  if (module.type === 'guess') return <GuessBeforeReading module={module} />;
  const prompt = promptById.get(module.promptId)!;
  const answer = state.responses[prompt.id] ?? '';
  const lesson = lessonById.get(prompt.lessonId);
  const evidence = (prompt.evidenceModuleIds ?? []).flatMap((id) => lesson?.sections.flatMap((section) => section.modules).filter((candidate) => candidate.id === id && (candidate.type === 'evidence' || candidate.type === 'historical-map')) ?? []);
  // Sent back: written answers open for editing, filled with what was sent.
  const reopen = state.review?.status === 'returned';
  return <UnderstandingCheck key={`${state.learnerId}:${prompt.id}:${reopen ? 'reopened' : 'open'}`} prompt={prompt} answer={answer} learnerId={state.learnerId} reopen={reopen} onAttempt={onAttempt} evidence={evidence.length ? evidence.map((item) => {
    if (item.type !== 'evidence' && item.type !== 'historical-map') return null;
    const media = mediaById.get(item.mediaId)!;
    return <figure key={item.id} className="prompt-evidence-image"><div><ResponsiveMedia media={media} alt={media.alt} sizes="(max-width: 800px) 100vw, 700px" loading="lazy" /><EvidenceViewer media={media} title={item.title} summary={item.type === 'historical-map' ? item.accessibleSummary : stripTermMarkup(item.body)} /></div><figcaption><strong>{item.title}</strong><p>{item.type === 'historical-map' ? item.accessibleSummary : stripTermMarkup(item.body)}</p><small>{media.depictionLabel}</small></figcaption></figure>;
  }) : undefined} />;
}

function Section({ section, state, onAttempt, openingMapId }: { section: LessonSection; state: LearnState; onAttempt(id: string, response: string): Promise<void>; openingMapId?: string }) {
  // Until a guess is saved, the modules after it stay hidden.
  const guess = useGuess();
  const lockIndex = guess?.locked && guess.guess ? section.modules.findIndex((module) => module.id === guess.guess!.id) : -1;
  const modules = lockIndex >= 0 ? section.modules.slice(0, lockIndex + 1) : section.modules;
  return <section id={section.id} className={`lesson-section section-${section.modules[0].type}`} data-section-id={section.id} tabIndex={-1}><header className="section-heading"><h2>{section.heading}</h2></header><div className="section-modules">{modules.map((module, index) => {
    const nextModule = modules[index + 1];
    const previousModule = modules[index - 1];

    if (module.type === 'knowledge' && nextModule?.type === 'historical-map' && nextModule.id !== openingMapId) return null;

    if (module.type === 'historical-map') {
      // The map and its references are already inspectable at the opening.
      // Keep the section's teaching text and stable progress anchor in place.
      if (module.id === openingMapId) return previousModule?.type === 'knowledge' ? null : <div className="prose-module" key={module.id}><p>{module.body}</p></div>;
      const mapMedia = mediaById.get(module.mediaId);
      const resolvedMap = mapMedia ? resolveMediaAsset(mapMedia) : undefined;
      const portraitMap = resolvedMap ? resolvedMap.height > resolvedMap.width * 1.2 : false;
      return <div className={`historical-map-pair${module.introLayout === 'dense' ? ' historical-map-pair-dense' : ''}${portraitMap ? ' historical-map-pair-portrait' : ''}`} key={module.id}>
        {previousModule?.type === 'knowledge'
          ? <Module module={previousModule} state={state} onAttempt={onAttempt} />
          : <aside className="historical-map-intro">
              <div className="module-heading"><span>{module.eyebrow}</span><h3>{module.title}</h3><p>{module.body}</p></div>
            </aside>}
        <Module module={module} state={state} onAttempt={onAttempt} />
      </div>;
    }

    return <React.Fragment key={module.id}><Module module={module} state={state} onAttempt={onAttempt} /><GuessPayoff targetId={module.id} /></React.Fragment>;
  })}{lockIndex >= 0 && <GuessLock />}<GuessPayoff targetId={section.id} /></div></section>;
}

type LearnStatusShellProps = {
  theme: 'light' | 'dark';
  onTheme(): void;
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  body: string;
  actions?: React.ReactNode;
  steps?: Lesson[];
  busy?: boolean;
  lesson?: Lesson;
  journey?: Journey;
  state?: LearnState;
  summaries?: Record<string, JourneyProgressSummary>;
};

function LearnStatusShell({
  theme,
  onTheme,
  icon,
  eyebrow,
  title,
  body,
  actions,
  steps,
  busy,
  lesson,
  journey,
  state,
  summaries = {},
}: LearnStatusShellProps) {
  const [drawer, setDrawer] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const hasJourneyContext = Boolean(lesson && journey && state);
  const drawerLesson = lesson ?? firstPublishedLesson;
  const drawerJourney = worldHistoryJourney;
  const drawerState = drawerLesson
    ? state?.lessonId === drawerLesson.id
      ? state
      : createJourneyDrawerState(drawerLesson.id, summaries[drawerLesson.id])
    : undefined;
  const openDrawer = (event: React.MouseEvent<HTMLButtonElement>) => {
    menuRef.current = event.currentTarget;
    setDrawer(true);
  };
  return <div className="learn-app learn-status-shell" data-theme={theme}>
    <GlobalNavigation
      theme={theme}
      onTheme={onTheme}
      onWorldHistory={drawerLesson && drawerJourney ? openDrawer : undefined}
      worldHistoryOpen={drawer}
      auditMode={unlockPreviewLessonsEnabled()}
    />
    {drawerLesson && drawerJourney && drawerState && <JourneyDrawer
      open={drawer}
      onClose={() => setDrawer(false)}
      onNavigate={() => undefined}
      lesson={drawerLesson}
      journey={drawerJourney}
      summaries={summaries}
      currentState={drawerState}
      currentSectionId={drawerLesson.sections[0]?.id}
      showCurrentSections={false}
      returnFocus={menuRef}
    />}
    {hasJourneyContext && <header className="mobile-progress">
      <span className="mobile-progress-spacer" aria-hidden="true" />
      <div><strong>{lesson!.title}</strong><span>Lesson preview</span></div>
      <button className="icon-button" onClick={onTheme} aria-label={`Use ${theme === 'light' ? 'dark' : 'light'} theme`}>{theme === 'light' ? <Moon /> : <Sun />}</button>
    </header>}
    <main className={`lesson learn-status-lesson ${hasJourneyContext ? '' : 'without-journey'}`}>
      {hasJourneyContext && <div className="lesson-toolbar">
        <span className="lesson-breadcrumb">{journey!.title} <ChevronRight /> {lesson!.title}</span>
      </div>}
      <div className="learn-status-frame" aria-busy={busy || undefined}>
        <section className="learn-status-card">
          {lesson && steps ? <LessonPreview lesson={lesson} steps={steps} /> : <>
          <span className="learn-status-icon" aria-hidden="true">{icon}</span>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          </>}
          {body && <p>{body}</p>}
          {actions && <div className="learn-status-actions">{actions}</div>}
        </section>
      </div>
    </main>
  </div>;
}

export function LearnApp({ lessonId, gatewayFactory = createProgressGateway }: { lessonId: string; gatewayFactory?: () => Promise<LearnProgressGateway> }) {
  const studyIndex = tabletStudyIndex(lessonId, window.location.search);
  const investigation = lessonId === hostLesson && new URLSearchParams(window.location.search).get('study') === 'bronze-age' &&
    canInvestigate(bronzeAgeCase, chronosContent);
  const optionalStudy = investigation || studyIndex >= 0;
  const lesson = lessonById.get(lessonId);
  const journey = lesson ? findJourney(lesson.id) : undefined;
  const entries = journey ? orderedJourneyEntries(journey) : [];
  const currentIndex = entries.findIndex((item) => item.lesson.id === lessonId);
  const toward = new URLSearchParams(window.location.search).get("toward");
  const [currentProgress, setCurrentProgress] = useState<LearnState | null>(null);
  const [journeySummaries, setJourneySummaries] = useState<Record<string, JourneyProgressSummary>>({});
  const state = currentProgress?.lessonId === lessonId ? currentProgress : null;
  const [drawer, setDrawer] = useState(false);
  const { theme, toggleTheme } = useChronosTheme();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [celebrationGateway, setCelebrationGateway] = useState<LearnProgressGateway>();
  const [prototypeReview, setPrototypeReview] = useState<LessonPrototypeReview>();
  const [sectionId, setSectionId] = useState<string>();
  const guessLocked = Boolean(lesson && state && guessGate(lesson, state.guesses, state.status === 'completed').locked);
  const gatewayRef = useRef<LearnProgressGateway>(new LocalPreviewGateway());
  const menuRef = useRef<HTMLElement>(null);
  const retryLoad = useCallback(() => { setCurrentProgress(null); setJourneySummaries({}); setError(''); setLoadAttempt((value) => value + 1); }, []);
  const openDrawer = (event: React.MouseEvent<HTMLButtonElement>) => {
    menuRef.current = event.currentTarget;
    setDrawer(true);
  };

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [lessonId]);

  useEffect(() => {
    let active = true;
    setPrototypeReview(undefined);
    setSectionId(undefined);
    if (!import.meta.env.DEV || !unlockPreviewLessonsEnabled()) return () => { active = false; };
    import('../../content/prototype-reviews').then(({ chronosPrototypeReviews }) => {
      if (active) setPrototypeReview(chronosPrototypeReviews.find((review) => review.lessonId === lessonId));
    });
    return () => { active = false; };
  }, [lessonId]);

  useEffect(() => {
    if (!lesson || !isLessonOpenable(lesson) || !journey) return;
    document.title = `${lesson.title} · Chronos`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', lesson.significance);
  }, [lesson, journey]);

  useEffect(() => {
    if (!lesson || !isLessonOpenable(lesson) || !journey) return;
    let active = true;
    gatewayFactory().then(async (selected) => {
      gatewayRef.current = selected;
      const publishedIds = orderedJourneyEntries(journey).map((item) => item.lesson).filter((item) => isLessonOpenable(item)).map((item) => item.id);
      // Loading a signed-in lesson creates progress. A preview must be read-only.
      const summaries = await selected.loadJourneySummaries(publishedIds);
      if (!active) return;
      const locked = journey.kind === 'world-history' && !discoveryAccess(chronosContent, summaries, lessonId).accessible;
      const detailed = locked || optionalStudy ? createJourneyDrawerState(lessonId) : await selected.load(lessonId);
      if (active) {
        setCurrentProgress(detailed);
        setJourneySummaries(summaries);
        setCelebrationGateway(selected);
      }
    }).catch(() => { if (active) setError('Progress could not be loaded. Check your connection and retry.'); });
    return () => { active = false; };
  }, [lessonId, lesson, journey, loadAttempt, gatewayFactory, optionalStudy]);

  const access = useMemo(() => journey?.kind === 'world-history'
    ? discoveryAccess(chronosContent, journeySummaries, lessonId)
    : { accessible: true, steps: [] }, [journey, journeySummaries, lessonId]);
  const [viewportHeight, setViewportHeight] = useState(() => window.innerHeight);
  useEffect(() => {
    const measure = () => setViewportHeight(window.innerHeight);
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    if (!state || !access.accessible || optionalStudy) return;
    let active = true;
    const timers = new Map<string, number>();
    const recorded = new Set(state.exploredSectionIds);
    // Measure the reading band from viewport height. Percentage margins can
    // collapse to zero on wide screens when resolved against the root width.
    const inset = (fraction: number) => '-' + Math.round(viewportHeight * fraction) + 'px';
    const observer = new IntersectionObserver((items) => items.forEach((item) => {
      if (!active) return;
      const id = (item.target as HTMLElement).dataset.sectionId!;
      if (!item.isIntersecting) {
        window.clearTimeout(timers.get(id));
        timers.delete(id);
        return;
      }
      setSectionId(id);
      if (recorded.has(id) || timers.has(id)) return;
      timers.set(id, window.setTimeout(async () => {
        timers.delete(id);
        recorded.add(id);
        try {
          const updated = await gatewayRef.current.markSection(lessonId, id);
          // A late visibility response must never roll back newer answers or a submission.
          if (active) setCurrentProgress(prev => prev?.lessonId === lessonId
            ? { ...prev, exploredSectionIds: [...new Set([...prev.exploredSectionIds, ...updated.exploredSectionIds])] }
            : prev);
        } catch {
          recorded.delete(id);
          if (active) setError('Section progress could not be saved. Your lesson remains open.');
        }
      }, 900));
    }), { rootMargin: [inset(.15), '0px', inset(.65), '0px'].join(' '), threshold: [0, .01] });
    document.querySelectorAll('[data-section-id]').forEach((node) => observer.observe(node));
    return () => { active = false; observer.disconnect(); timers.forEach(timer => window.clearTimeout(timer)); };
  }, [lessonId, Boolean(state), guessLocked, optionalStudy, access.accessible, viewportHeight]);

  const navigate = (id: string) => { const target = document.getElementById(id); if (!target) { focusGuessGate(); return; } target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); target.focus({ preventScroll: true }); };
  const requirement = useMemo(() => derivePromptRequirementState(lesson?.promptIds ?? [], promptById, state?.responses ?? {}), [lesson, state?.responses]);
  const worldSpineChapter = worldSpineRoadmap.find((chapter) => chapter.nodes.some((node) => node.id === lessonId));
  const breadcrumbChapter = journey?.kind === 'world-history' ? worldSpineChapter?.title : entries[currentIndex]?.chapter.title;
  if (!lesson) return <LearnStatusShell theme={theme} onTheme={toggleTheme} icon={<BookOpen />} eyebrow="Lesson not found" title="This archive entry isn’t available." body="Check the lesson address or return to the first published World History lesson." actions={<><a className="primary" href={`/learn/${firstPublishedLessonId}`}>Open World History</a><a className="secondary" href="/home">Return Home</a></>} />;
  if (!isLessonOpenable(lesson) || !journey) return <LearnStatusShell theme={theme} onTheme={toggleTheme} icon={<BookOpen />} eyebrow="Lesson unavailable" title="This archive entry is not available." body="The address may refer to material that has not been published for learners." actions={<><a className="primary" href={'/learn/' + firstPublishedLessonId}>Open World History</a><a className="secondary" href="/home">Return Home</a></>} />;
  if (!state) return error
    ? <LearnStatusShell theme={theme} onTheme={toggleTheme} icon={<BookOpen />} eyebrow="Progress unavailable" title="We couldn’t open your progress." body={error} actions={<button className="primary" onClick={retryLoad}>Retry loading progress</button>} />
    : <LearnStatusShell theme={theme} onTheme={toggleTheme} icon={<Compass />} eyebrow="Opening lesson" title={`Opening ${lesson.title}…`} body="Gathering your journey and saved progress." busy />;
  if (optionalStudy) {
    return <div className="learn-app" data-theme={theme}>
      <GlobalNavigation theme={theme} onTheme={toggleTheme} onWorldHistory={openDrawer}
        worldHistoryOpen={drawer} auditMode={unlockPreviewLessonsEnabled()} />
      <JourneyDrawer open={drawer} onClose={() => setDrawer(false)} onNavigate={() => undefined} showCurrentSections={false}
        lesson={lesson} journey={journey} summaries={journeySummaries} currentState={createJourneyDrawerState(lessonId, journeySummaries[lessonId])} returnFocus={menuRef} />
      <header className="mobile-progress"><span className="mobile-progress-spacer" aria-hidden="true" /><div>{investigation ? <><strong>Bronze Age</strong><span>Investigation</span></> : <><strong>The first tablets</strong><span>Object {studyIndex + 1} of 2</span></>}</div><button className="icon-button" onClick={toggleTheme} aria-label={'Use ' + (theme === 'light' ? 'dark' : 'light') + ' theme'}>{theme === 'light' ? <Moon /> : <Sun />}</button></header>
      <main className="lesson">
        {investigation
          ? <InvestigationWorkspace key={gatewayRef.current.workspaceProfile} profile={gatewayRef.current.workspaceProfile ?? 'guest'} />
          : <FirstTablets key={lesson.id} lesson={lesson} index={studyIndex} returnHref="/home" />}
      </main>
    </div>;
  }
  if (!access.accessible) {
    const first = access.steps[0];
    return <LearnStatusShell theme={theme} onTheme={toggleTheme} icon={<Lock />}
      eyebrow="World History" title={lesson.title}
      body={first ? '' : 'The earlier lessons in this path are still being prepared.'}
      lesson={lesson} journey={journey} state={state} steps={access.steps} summaries={journeySummaries}
      actions={<>{first && <a className="primary" href={lessonPath(first.id, lesson.id)}>{journeySummaries[first.id]?.started ? 'Continue' : 'Start'} {first.title}</a>}
        <a className="secondary" href="/library">Browse lessons</a></>}
    />;
  }
  const next = continuation(journey, chronosContent, journeySummaries, lessonId, toward);
  const currentSection = Math.max(0, lesson.sections.findIndex(section => section.id === sectionId));

  const attempt = async (id: string, response: string) => {
    const nextState = await gatewayRef.current.saveAttempt(lessonId, id, response);
    setCurrentProgress(nextState);
  };
  const submit = async () => {
    setBusy(true); setError('');
    try {
      // Save written answers that were changed but not saved yet, so what is sent is what is on screen.
      for (const prompt of lesson.promptIds.map((id) => promptById.get(id))) {
        if (prompt?.kind !== 'concise-explanation') continue;
        let draft: string | null = null;
        try { draft = sessionStorage.getItem(promptDraftKey(state.learnerId, lessonId, prompt.id)); } catch { /* no drafts in this browser */ }
        const text = draft?.trim() ?? '';
        if (!text || text === (state.responses[prompt.id] ?? '')) continue;
        if (!isSincereAttempt(text, prompt.minimumResponseLength)) { setError(`Add a little more to “${prompt.question}” before sending.`); return; }
        setCurrentProgress(await gatewayRef.current.saveAttempt(lessonId, prompt.id, text));
      }
      setCurrentProgress(await gatewayRef.current.submit(lessonId));
    } catch { setError('Your answers could not be sent. They are still saved here; please retry.'); }
    finally { setBusy(false); }
  };
  const saveGuess = async (guessId: string, text: string) => {
    setCurrentProgress(await gatewayRef.current.saveGuess(lessonId, guessId, text));
  };
  const reloadAfterPass = (passedLessonId: string) => {
    if (passedLessonId !== lessonId) return;
    gatewayRef.current.load(lessonId).then(setCurrentProgress).catch(() => undefined);
  };

  const openingMap = orientationMapForLesson(lesson);
  const openingMapId = openingMap?.id;
  const heroMedia = lesson.heroMediaId ? mediaById.get(lesson.heroMediaId) : undefined;
  // A map hero is already shown in "Time and place" when the lesson has no locator map of its own; do not show it twice.
  const orientationMediaId = (openingMap?.type === 'historical-map' ? openingMap.mediaId : undefined) ?? lesson.heroMediaId;
  const hero = heroMedia?.depictionMode === 'map' && heroMedia.id === orientationMediaId ? undefined : heroMedia;
  const configuredCards = cardsByLessonId.get(lesson.id) ?? [];
  const ownedCards = [...new Set(state.cardIds ?? [])].map((id) => cardById.get(id)).filter((card): card is KnowledgeCard => Boolean(card));
  const lessonPrompts = lesson.promptIds.map((id) => promptById.get(id)).filter((prompt): prompt is NonNullable<typeof prompt> => Boolean(prompt));
  // A guess before reading holds back the rest of the lesson until the learner saves one.
  const gate = guessGate(lesson, state.guesses, state.status === 'completed');
  const guessSectionIndex = gate.guess ? lesson.sections.findIndex((section) => section.modules.some((module) => module.id === gate.guess!.id)) : -1;
  const orientationIndex = lesson.orientationPlacement === 'after-opening' ? 0
    : lesson.orientationPlacement === 'after-first-evidence' ? lesson.sections.findIndex(section => section.modules.some(item => item.type === 'evidence'))
    : -1;
  const orientation = <>
    <LessonOrientation lesson={lesson} journey={journey} />
    <KeyTermsPanel lesson={lesson} />
  </>;
  const visibleSections = gate.locked && guessSectionIndex >= 0 ? lesson.sections.slice(0, guessSectionIndex + 1) : lesson.sections;
  return <div className="learn-app" data-theme={theme}>
    <GlobalNavigation
      theme={theme}
      onTheme={toggleTheme}
      onWorldHistory={openDrawer}
      worldHistoryOpen={drawer}
      auditMode={unlockPreviewLessonsEnabled()}
    />
    <JourneyDrawer open={drawer} onClose={() => setDrawer(false)} onNavigate={navigate} lesson={lesson} journey={journey} summaries={journeySummaries} currentState={state} currentSectionId={lesson.sections[currentSection].id} returnFocus={menuRef} />
    <header className="mobile-progress"><span className="mobile-progress-spacer" aria-hidden="true" /><div><strong>{lesson.title}</strong><span>{state.status === 'completed' ? 'Lesson finished' : 'Section ' + (currentSection + 1) + ' of ' + lesson.sections.length}</span></div><button className="icon-button" onClick={toggleTheme} aria-label={'Use ' + (theme === 'light' ? 'dark' : 'light') + ' theme'}>{theme === 'light' ? <Moon /> : <Sun />}</button></header>
    <main className="lesson"><div className="lesson-toolbar"><JourneySwitcher currentJourneyId={journey.id} currentLessonId={lesson.id} /><span className="lesson-breadcrumb">{breadcrumbChapter} <ChevronRight /> {lesson.title}</span>{state.review?.status === 'returned' && <a className="review-chip" href="#completion-title"><MessageSquareQuote aria-hidden="true" /> Sent back · see the note</a>}</div>
      <GuessProvider value={{ ...gate, sharedOnReview: Boolean(state.account), learnerId: state.learnerId, lessonId, onSave: saveGuess }}><LessonTermsProvider lesson={lesson}><article><header className="masthead"><div className="masthead-copy"><p className="eyebrow">{lesson.masthead} <span>·</span> {lesson.place}</p><h1>{lesson.title}</h1><p className="dek">{lesson.significance}</p></div>{hero && <figure className="hero"><div className={'hero-image hero-image-' + hero.depictionMode}><ResponsiveMedia className={`hero-media hero-${hero.depictionMode}`} media={hero} data-media-id={hero.id} alt={hero.alt} sizes="(max-width: 800px) 100vw, 60vw" loading="eager" decoding="async" /><span className="depiction-label">{lesson.heroLabel}</span></div><figcaption><span>{hero.depictionLabel}</span><span>{lesson.heroCaption}</span></figcaption></figure>}</header>
        {orientationIndex < 0 && orientation}
        {visibleSections.map((section, index) => <React.Fragment key={section.id}>
          <Section section={section} state={state} onAttempt={attempt} openingMapId={openingMapId} />
          <PrototypeMediaIntentions lesson={lesson} review={prototypeReview} sectionId={section.id} />
          {index === orientationIndex && orientation}
        </React.Fragment>)}
        {!gate.locked && <LessonReviewPanel lesson={lesson} state={state} prompts={lessonPrompts} configuredCards={configuredCards} ownedCards={ownedCards} next={next.lesson} goal={next.goal} ready={requirement.ready} answeredIds={requirement.answeredIds} busy={busy} error={error} onSubmit={submit} />}
      </article></LessonTermsProvider></GuessProvider>
    </main>
    <PassCelebration gateway={celebrationGateway} onAcknowledged={reloadAfterPass} />
  </div>;
}
