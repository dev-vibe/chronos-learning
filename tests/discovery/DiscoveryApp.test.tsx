// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { chronosContent } from '../../content/chronos';
import type { ChronosContentBundle } from '../../content/assemble';
import type { Journey, JourneyInvitation } from '../../src/domains/contracts';
import { publishedRequiredLessonIds } from '../../src/domains/journeys/catalog';
import { DiscoveryApp } from '../../src/app/ChronosApp';
import { createDefaultJourneyState, openJourney } from '../../src/domains/journeys/state';
import type { JourneyStateGateway, JourneyStateLoad } from '../../src/infrastructure/journeys/gateway';
import type { LearnProgressGateway } from '../../src/learn/progress';
import { setUnlockPreviewLessonsForTests } from '../../src/config/runtimeFlags';
import type { SearchProvider, SearchResult } from '../../src/domains/search/search';

const world = chronosContent.journeys.find((journey) => journey.id === 'journey.world-history')!;
const fixtureJourney: Journey = {
  ...world,
  id: 'journey.fixture.rivers',
  title: 'Rivers and Cities',
  kind: 'story-arc',
  learnerPromise: 'Compare how rivers shaped published city stories.',
  openingQuestion: 'How did rivers create opportunities and constraints?',
  description: 'A non-production test fixture.',
  period: 'Early cities',
  region: 'Southwest Asia',
  approximateMinutes: 20,
  featured: true,
  prerequisiteJourneyIds: [],
  relatedJourneyIds: [],
  entryLessonId: 'lesson.uruk.first-city',
  chapters: [{
    id: 'chapter.fixture.rivers',
    title: 'River Worlds',
    position: 0,
    entries: [{
      id: 'entry.fixture.rivers.uruk',
      lessonId: 'lesson.uruk.first-city',
      position: 0,
      required: true,
      framing: 'Compare a city and its environment.',
    }],
  }],
};
const fixtureInvitation: JourneyInvitation = {
  id: 'invitation.fixture.rivers',
  sourceLessonId: 'lesson.humans.homo-sapiens-origins',
  destinationJourneyId: fixtureJourney.id,
  entryLessonId: 'lesson.uruk.first-city',
  placements: ['home'],
  reason: 'You saw how our species began across Africa. Compare a city and its river setting in another authored path.',
  optional: true,
  status: 'published',
  priority: 10,
};

const multiContent: ChronosContentBundle = {
  ...chronosContent,
  journeys: [...chronosContent.journeys, fixtureJourney], invitations: [fixtureInvitation],
};

function makeHarness(content: ChronosContentBundle = chronosContent, multiple = false) {
  const initial = createDefaultJourneyState(content.journeys, content.lessons, '2026-01-01T00:00:00.000Z');
  const state = multiple ? openJourney(initial, fixtureJourney, content.lessons, '2026-01-02T00:00:00.000Z') : initial;
  let snapshot: JourneyStateLoad = { state, staleJourneyIds: [], ownedCards: [] };
  const journeyGateway: JourneyStateGateway = {
    load: vi.fn(async () => snapshot),
    save: vi.fn(async (next) => {
      snapshot = { ...snapshot, state: next };
      return snapshot;
    }),
  };
  const progressGateway = {
    loadJourneySummaries: vi.fn(async () => ({})),
    loadInbox: vi.fn(async () => ({ passes: [], returned: [], waitingForMyReview: 0 })),
    acknowledgePass: vi.fn(async () => undefined),
  } as unknown as LearnProgressGateway;
  return { journeyGateway, progressGateway, snapshot: () => snapshot };
}

beforeEach(() => {
  const storage = new Map<string, string>();
  const localStorageStub = {
    getItem: vi.fn((key: string) => storage.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => storage.set(key, value)),
    removeItem: vi.fn((key: string) => storage.delete(key)),
    clear: vi.fn(() => storage.clear()),
  };
  vi.stubGlobal('localStorage', localStorageStub);
  Object.defineProperty(window, 'localStorage', { configurable: true, value: localStorageStub });
  window.history.replaceState(null, '', '/');
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  setUnlockPreviewLessonsForTests(undefined);
});

describe('Home, Library, preview, and search composition', () => {
  it('lets a learner pick up a card they own in place, without leaving Home', async () => {
    const harness = makeHarness();
    (harness.journeyGateway.load as ReturnType<typeof vi.fn>).mockResolvedValue({ ...harness.snapshot(), ownedCards: [{ cardId: 'card.place.uruk', acquiredAt: '2026-01-03T00:00:00.000Z' }] });
    render(<DiscoveryApp route={{ name: 'home' }} journeyGatewayFactory={async () => harness.journeyGateway} progressGatewayFactory={async () => harness.progressGateway} />);
    const tile = await screen.findByRole('button', { name: /Uruk/ });
    await userEvent.click(tile);
    const dialog = screen.getByRole('dialog', { name: 'Uruk' });
    expect(within(dialog).getByRole('button', { name: /Turn over to try remembering/ })).toBeTruthy();
    expect(within(dialog).getByRole('link', { name: /Revisit the lesson/ }).getAttribute('href')).toBe('/learn/lesson.uruk.first-city');
    expect(window.location.pathname).toBe('/');
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog', { name: 'Uruk' })).toBeNull();
    expect(document.activeElement).toBe(tile);
  });

  it('points a learner to sent-back work and a parent to waiting reviews, and celebrates a new pass', async () => {
    const harness = makeHarness();
    (harness.progressGateway.loadInbox as ReturnType<typeof vi.fn>).mockResolvedValue({
      passes: [{ lessonId: 'lesson.uruk.first-city', cardIds: ['card.place.uruk'], feedback: 'Proud of you!' }],
      returned: [{ lessonId: 'lesson.writing.early-systems', feedback: 'Add one example.' }],
      waitingForMyReview: 2,
    });
    render(<DiscoveryApp route={{ name: 'home' }} journeyGatewayFactory={async () => harness.journeyGateway} progressGatewayFactory={async () => harness.progressGateway} />);
    const dialog = await screen.findByRole('dialog', { name: 'Uruk: Life in an Early City' });
    expect(within(dialog).getByText('“Proud of you!”')).toBeTruthy();
    await userEvent.click(within(dialog).getByRole('button', { name: /Add it to my collection/ }));
    expect(harness.progressGateway.acknowledgePass).toHaveBeenCalledWith('lesson.uruk.first-city');
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Uruk: Life in an Early City' })).toBeNull());
    expect(screen.getByRole('link', { name: /From Marks to Proto-Cuneiform Read the note/ }).getAttribute('href')).toBe('/learn/lesson.writing.early-systems#completion-title');
    expect(screen.getByRole('link', { name: /2 lessons are waiting for your review/ }).getAttribute('href')).toBe('/review');
  });

  it('opens on a historical question with one clear Start action on a fresh profile', async () => {
    const harness = makeHarness();
    const navigate = vi.fn();
    render(<DiscoveryApp
      route={{ name: 'home' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
      navigate={navigate}
    />);
    const continueLink = await screen.findByRole('link', { name: /^Start lesson$/i });
    expect(continueLink.getAttribute('href')).toBe('/learn/lesson.humans.homo-sapiens-origins');
    expect(screen.getByRole('heading', { name: 'A skull in a Moroccan mine' })).toBeTruthy();
    expect(screen.getByText(/tested burnt flint/)).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Your cards' }).getAttribute('href')).toBe('/library#your-cards');
    expect(screen.queryByRole('heading', { name: 'Open journeys' })).toBeNull();
    expect(screen.queryByText(/recommended for you/i)).toBeNull();
    await userEvent.click(continueLink);
    await waitFor(() => expect(navigate).toHaveBeenCalledWith('/learn/lesson.humans.homo-sapiens-origins'));
    expect(harness.journeyGateway.save).toHaveBeenCalledTimes(1);
  });

  it('continues into draft lessons when VITE_UNLOCK_PREVIEW_LESSONS is enabled', async () => {
    const { setUnlockPreviewLessonsForTests } = await import('../../src/config/runtimeFlags');
    const { createDefaultJourneyState: unlockedDefault } = await import('../../src/domains/journeys/state');
    setUnlockPreviewLessonsForTests(true);
    const initial = unlockedDefault(chronosContent.journeys, chronosContent.lessons, '2026-01-01T00:00:00.000Z');
    let snapshot: JourneyStateLoad = { state: initial, staleJourneyIds: [], ownedCards: [] };
    const journeyGateway: JourneyStateGateway = {
      load: vi.fn(async () => snapshot),
      save: vi.fn(async (next) => {
        snapshot = { ...snapshot, state: next };
        return snapshot;
      }),
    };
    const progressGateway = { loadJourneySummaries: vi.fn(async () => ({})), loadInbox: vi.fn(async () => ({ passes: [], returned: [], waitingForMyReview: 0 })) } as unknown as LearnProgressGateway;
    render(<DiscoveryApp
      route={{ name: 'home' }}
      journeyGatewayFactory={async () => journeyGateway}
      progressGatewayFactory={async () => progressGateway}
    />);
    const continueLink = await screen.findByRole('link', { name: /^Start lesson$/i });
    expect(continueLink.getAttribute('href')).toBe('/learn/lesson.humans.homo-sapiens-origins');
    expect(within(screen.getByRole('region', { name: 'A skull in a Moroccan mine' })).getByText('Our Species Begins in Africa')).toBeTruthy();
    expect(screen.queryByText(/next required lesson is not available yet/i)).toBeNull();
  });

  it('derives Home and journey-detail Continue from completion and access state', async () => {
    const harness = makeHarness();
    vi.mocked(harness.progressGateway.loadJourneySummaries).mockResolvedValue({
      'lesson.humans.homo-sapiens-origins': { lessonId: 'lesson.humans.homo-sapiens-origins', status: 'completed' },
      'lesson.humans.migrations-and-interbreeding': { lessonId: 'lesson.humans.migrations-and-interbreeding', status: 'completed' },
      'lesson.farming.settlements': { lessonId: 'lesson.farming.settlements', status: 'completed' },
      'lesson.uruk.first-city': { lessonId: 'lesson.uruk.first-city', status: 'completed' },
    });
    vi.mocked(harness.progressGateway.loadInbox).mockResolvedValue({
      passes: [],
      returned: [],
      waitingForMyReview: 0,
      pending: [{ lessonId: 'lesson.humans.homo-sapiens-origins' }],
    });
    render(<DiscoveryApp
      route={{ name: 'home' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
    />);
    expect((await screen.findByRole('link', { name: /Start next lesson/i })).getAttribute('href')).toBe('/learn/lesson.humans.sahul-crossing');

    expect(await screen.findByText('Sent for review')).toBeTruthy();

    cleanup();
    render(<DiscoveryApp
      route={{ name: 'journey', journeyId: 'journey.world-history' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
    />);
    expect((await screen.findByRole('link', { name: /Continue journey/i })).getAttribute('href')).toBe('/learn/lesson.humans.sahul-crossing');
  });

  it('offers Continue for a lesson the learner has started', async () => {
    const harness = makeHarness();
    const lessonId = 'lesson.humans.homo-sapiens-origins';
    vi.mocked(harness.progressGateway.loadJourneySummaries).mockResolvedValue({
      [lessonId]: { lessonId, status: 'in-progress', started: true },
    });
    render(<DiscoveryApp
      route={{ name: 'home' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
    />);
    expect((await screen.findByRole('link', { name: 'Continue lesson' })).getAttribute('href')).toBe(`/learn/${lessonId}`);
    expect(screen.getByRole('heading', { name: 'Our Species Begins in Africa' })).toBeTruthy();
    expect(screen.queryByRole('link', { name: 'Start lesson' })).toBeNull();
  });

  it('renders an honest completed state when no published required lesson remains', async () => {
    const harness = makeHarness();
    vi.mocked(harness.progressGateway.loadJourneySummaries).mockResolvedValue(
      Object.fromEntries(publishedRequiredLessonIds(world, chronosContent.lessons).map((lessonId) => [lessonId, { lessonId, status: 'completed' }])),
    );
    render(<DiscoveryApp
      route={{ name: 'home' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
    />);
    expect(await screen.findByRole('heading', { name: 'You’ve finished this journey' })).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Revisit a discovery' }).getAttribute('href')).toBe('/learn/lesson.humans.homo-sapiens-origins');
    expect(screen.queryByRole('link', { name: /Continue lesson/i })).toBeNull();
    expect(screen.getByRole('link', { name: /View journey/i }).getAttribute('href')).toBe('/library/journey.world-history');
  });
  it('shows multiple open fixture journeys without publishing them in production', async () => {
    const harness = makeHarness(multiContent, true);
    render(<DiscoveryApp
      route={{ name: 'home' }}
      content={multiContent}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
    />);
    expect((await screen.findAllByRole('heading', { name: 'Rivers and Cities' })).length).toBeGreaterThan(0);
    expect(screen.queryByText(/only published journey right now/i)).toBeNull();
    expect(document.querySelectorAll('.journey-card')).toHaveLength(2);
  });

  it('persists authored invitation save and open actions without changing lesson completion', async () => {
    const saveHarness = makeHarness(multiContent);
    render(<DiscoveryApp
      route={{ name: 'home' }}
      content={multiContent}
      journeyGatewayFactory={async () => saveHarness.journeyGateway}
      progressGatewayFactory={async () => saveHarness.progressGateway}
    />);
    expect(await screen.findByText(fixtureInvitation.reason)).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Save for later' }));
    await waitFor(() => expect(screen.queryByText(fixtureInvitation.reason)).toBeNull());
    expect(saveHarness.snapshot().state.journeys[fixtureJourney.id].status).toBe('saved');
    expect(saveHarness.snapshot().state.invitationStates[fixtureInvitation.id].action).toBe('saved');

    cleanup();
    const openHarness = makeHarness(multiContent);
    const navigate = vi.fn();
    render(<DiscoveryApp
      route={{ name: 'home' }}
      content={multiContent}
      journeyGatewayFactory={async () => openHarness.journeyGateway}
      progressGatewayFactory={async () => openHarness.progressGateway}
      navigate={navigate}
    />);
    await screen.findByText(fixtureInvitation.reason);
    await userEvent.click(screen.getByRole('link', { name: /Open journey/i }));
    await waitFor(() => expect(navigate).toHaveBeenCalledWith('/learn/lesson.uruk.first-city'));
    expect(openHarness.snapshot().state.activeJourneyId).toBe(fixtureJourney.id);
    expect(openHarness.snapshot().state.invitationStates[fixtureInvitation.id].action).toBe('opened');
  });

  it('leads Library with published subjects and keeps the full plan a separate action', async () => {
    const harness = makeHarness();
    render(<DiscoveryApp
      route={{ name: 'library' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
    />);
    expect(await screen.findByRole('heading', { name: 'Library' })).toBeTruthy();
    const subjects = screen.getByRole('region', { name: 'People, places, and evidence' });
    const links = within(subjects).getAllByRole('link').filter((link) => link.getAttribute('href')?.startsWith('/learn/'));
    expect(links).toHaveLength(chronosContent.lessons.filter((lesson) => lesson.status === 'published').length);
    expect(within(subjects).getByRole('link', { name: 'Our Species Begins in Africa' }).getAttribute('href')).toBe('/learn/lesson.humans.homo-sapiens-origins');
    const plans = screen.getByRole('link', { name: 'View the full World History plan' });
    expect(plans.getAttribute('href')).toBe('/library/journey.world-history');
    expect(subjects.compareDocumentPosition(plans) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(within(subjects).getAllByText('Open now').length).toBeGreaterThan(0);
    expect(within(subjects).getAllByText(/^Preview/).length).toBeGreaterThan(0);
    expect(screen.queryByRole('link', { name: /Open lesson companions/ })).toBeNull();
    expect(within(subjects).getByRole('link', { name: 'Farming and Settlements' }).getAttribute('href')).toBe('/learn/lesson.farming.settlements');
    const open = screen.getByRole('button', { name: 'World History View path' });
    await userEvent.click(open);
    const drawer = screen.getByRole('dialog', { name: 'World History' });
    expect(within(drawer).getByRole('heading', { name: 'World History' })).toBeTruthy();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(open).toBe(document.activeElement);
  });

  it('never lists a draft subject as available in Library', async () => {
    const content = { ...chronosContent, lessons: chronosContent.lessons.map((lesson) => lesson.id === 'lesson.farming.settlements' ? { ...lesson, status: 'draft' as const } : lesson) };
    const harness = makeHarness(content);
    render(<DiscoveryApp route={{ name: 'library' }} content={content} journeyGatewayFactory={async () => harness.journeyGateway} progressGatewayFactory={async () => harness.progressGateway} />);
    const subjects = await screen.findByRole('region', { name: 'People, places, and evidence' });
    expect(within(subjects).queryByRole('link', { name: 'Farming and Settlements' })).toBeNull();
    expect(within(subjects).getByRole('link', { name: 'Our Species Begins in Africa' })).toBeTruthy();
  });

  it('offers an authored Home revisit only after its earlier lesson is complete', async () => {
    const harness = makeHarness();
    vi.mocked(harness.progressGateway.loadJourneySummaries).mockResolvedValue({
      'lesson.humans.homo-sapiens-origins': { lessonId: 'lesson.humans.homo-sapiens-origins', status: 'completed' },
    });
    render(<DiscoveryApp route={{ name: 'home' }} journeyGatewayFactory={async () => harness.journeyGateway} progressGatewayFactory={async () => harness.progressGateway} />);
    expect((await screen.findByRole('link', { name: /Start next lesson/ })).getAttribute('href')).toBe('/learn/lesson.humans.migrations-and-interbreeding');
    expect(screen.getByRole('link', { name: 'Revisit Our Species Begins in Africa' }).getAttribute('href')).toBe('/learn/lesson.humans.homo-sapiens-origins');
    expect(screen.getByText(/Chapter 1 · Human Beginnings and Food Systems/)).toBeTruthy();
    expect(harness.journeyGateway.save).not.toHaveBeenCalled();
    cleanup();
    const fresh = makeHarness();
    render(<DiscoveryApp route={{ name: 'home' }} journeyGatewayFactory={async () => fresh.journeyGateway} progressGatewayFactory={async () => fresh.progressGateway} />);
    await screen.findByRole('link', { name: /^Start lesson$/ });
    expect(screen.queryByRole('link', { name: /^Revisit / })).toBeNull();
  });

  it('fails closed for invalid and unpublished journey destinations', async () => {
    const harness = makeHarness();
    render(<DiscoveryApp
      route={{ name: 'journey', journeyId: 'journey.unpublished' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
    />);
    expect(await screen.findByRole('heading', { name: /journey.*available/i })).toBeTruthy();
    expect(screen.getByText(/Only reviewed journeys can be opened here/i)).toBeTruthy();
  });

  it('shows state-dependent preview actions without allowing World History to close', async () => {
    const harness = makeHarness();
    render(<DiscoveryApp
      route={{ name: 'journey', journeyId: 'journey.world-history' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
    />);
    expect(await screen.findByRole('heading', { name: 'World History' })).toBeTruthy();
    expect(screen.getByRole('link', { name: /Continue journey/i })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
    expect(within(document.querySelector('.world-spine-chapters')!).getByText('Farming and Settlements')).toBeTruthy(); expect(document.querySelectorAll('.world-spine-chapters .preparing')).not.toHaveLength(0);
  });

  it('uses a stable query URL, typed results, announcements, and keyboard selection', async () => {
    const harness = makeHarness();
    const provider: SearchProvider = {
      search: vi.fn(async (): Promise<SearchResult[]> => [
        { id: 'lesson.uruk.first-city', kind: 'lesson', title: 'Uruk: Life in an Early City', context: 'Lesson · Uruk period', destination: '/learn/lesson.uruk.first-city', score: 800 },
        { id: 'card.place.uruk', kind: 'knowledge-card', title: 'Uruk', context: 'Knowledge Card · Place', destination: '/learn/lesson.uruk.first-city', score: 700 },
      ]),
    };
    render(<DiscoveryApp
      route={{ name: 'search', query: '' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
      searchProvider={provider}
    />);
    const input = await screen.findByRole('searchbox');
    expect(screen.getByRole('search')).toBeTruthy();
    expect(document.activeElement).toBe(input);
    expect(input.getAttribute('role')).toBeNull();
    expect(input.hasAttribute('aria-activedescendant')).toBe(false);
    await userEvent.type(input, 'uruk');
    await screen.findByText('2 results');
    expect(screen.getAllByText('Open now')).toHaveLength(2);
    expect(window.location.search).toBe('?q=uruk');
    expect(screen.getByRole('heading', { name: 'Lessons' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Knowledge Cards' })).toBeTruthy();
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(screen.queryByRole('option')).toBeNull();
    const firstResult = screen.getByRole('link', { name: /Uruk: Life in an Early City/ });
    fireEvent.keyDown(input, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(firstResult);
    await userEvent.tab();
    expect(document.activeElement).toBe(screen.getByRole('link', { name: /knowledge card.*Uruk/i }));
  });

  it('persists an intentional dark theme and exposes compact primary navigation', async () => {
    const harness = makeHarness();
    render(<DiscoveryApp
      route={{ name: 'home' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
    />);
    await screen.findByRole('heading', { name: 'A skull in a Moroccan mine' });
    await userEvent.click(screen.getByRole('button', { name: 'Use dark theme' }));
    expect(document.querySelector('.discovery-app')?.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('chronos.theme.v1')).toBe('dark');
    expect(screen.getAllByLabelText('Chronos navigation')).toHaveLength(2);
    expect(document.querySelector('.mobile-nav')).toBeTruthy();
    expect(screen.queryByRole('link', { name: 'Learn' })).toBeNull(); expect(document.querySelectorAll('.global-rail nav a')).toHaveLength(4); expect(document.querySelectorAll('.mobile-nav a')).toHaveLength(4);
    expect(within(screen.getByRole('complementary', { name: 'Chronos navigation' })).getByRole('button', { name: 'World History' })).toBeTruthy();
    expect(within(document.querySelector('.mobile-nav')!).getByRole('button', { name: 'World History' })).toBeTruthy();
  });

  it('offers retry after a transient navigation-state load failure', async () => {
    const harness = makeHarness();
    vi.mocked(harness.journeyGateway.load).mockRejectedValueOnce(new Error('offline'));
    render(<DiscoveryApp
      route={{ name: 'home' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
    />);
    expect(await screen.findByRole('heading', { name: /couldn.*open your journeys/i })).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Retry' }));
    expect(await screen.findByRole('heading', { name: 'A skull in a Moroccan mine' })).toBeTruthy();
    expect(harness.journeyGateway.load).toHaveBeenCalledTimes(2);
  });

  it('reports failed discovery actions without losing lesson completion', async () => {
    const harness = makeHarness();
    const summaries = {
      'lesson.humans.homo-sapiens-origins': { lessonId: 'lesson.humans.homo-sapiens-origins', status: 'completed' as const },
      'lesson.humans.migrations-and-interbreeding': { lessonId: 'lesson.humans.migrations-and-interbreeding', status: 'completed' as const },
      'lesson.farming.settlements': { lessonId: 'lesson.farming.settlements', status: 'completed' as const },
      'lesson.uruk.first-city': { lessonId: 'lesson.uruk.first-city', status: 'completed' as const },
    };
    vi.mocked(harness.progressGateway.loadJourneySummaries).mockResolvedValue(summaries);
    vi.mocked(harness.journeyGateway.save).mockRejectedValueOnce(new Error('offline'));
    const navigate = vi.fn();
    render(<DiscoveryApp
      route={{ name: 'home' }}
      journeyGatewayFactory={async () => harness.journeyGateway}
      progressGatewayFactory={async () => harness.progressGateway}
      navigate={navigate}
    />);
    const continueLink = await screen.findByRole('link', { name: /^Start next lesson$/i });
    expect(continueLink.getAttribute('href')).toBe('/learn/lesson.humans.sahul-crossing');
    await userEvent.click(continueLink);
    expect((await screen.findByRole('alert')).textContent).toMatch(/lesson completion is safe/i);
    expect(navigate).not.toHaveBeenCalled();
    expect(summaries['lesson.uruk.first-city'].status).toBe('completed');
  });
});
