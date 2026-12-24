// @vitest-environment jsdom
import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LearnApp } from '../../src/learn/LearnApp';
import type { JourneyProgressSummary, LearnProgressGateway, LearnState, ReviewInbox } from '../../src/learn/progress';

const emptyState = (lessonId: string): LearnState => ({
  learnerId: 'multi-lesson-test', lessonId, status: 'in-progress', attemptedPromptIds: [], exploredSectionIds: [], responses: {}, account: { parentLinked: true }, version: 1,
});

class MultiLessonGateway implements LearnProgressGateway {
  states = new Map([
    ['lesson.uruk.first-city', { ...emptyState('lesson.uruk.first-city'), status: 'completed', completedAt: '2026-01-01T00:00:00.000Z' }],
    ['lesson.writing.early-systems', emptyState('lesson.writing.early-systems')],
    ['lesson.egypt.nile-state', emptyState('lesson.egypt.nile-state')],
    ['lesson.caral.andean-urbanism', emptyState('lesson.caral.andean-urbanism')],
  ]);
  load = vi.fn(async (lessonId: string) => this.states.get(lessonId)!);
  loadJourneySummaries = vi.fn(async (lessonIds: readonly string[]) => Object.fromEntries(lessonIds.map((lessonId) => {
    const state = this.states.get(lessonId);
    return [lessonId, { lessonId, status: state?.status ?? 'in-progress', completedAt: state?.completedAt }];
  })) as Record<string, JourneyProgressSummary>);
  markSection = vi.fn(async (lessonId: string, sectionId: string) => {
    const state = this.states.get(lessonId)!;
    const next = { ...state, resumeSectionId: sectionId, exploredSectionIds: [...new Set([...state.exploredSectionIds, sectionId])] };
    this.states.set(lessonId, next);
    return next;
  });
  saveAttempt = vi.fn(async (lessonId: string, promptId: string, response: string) => {
    const state = this.states.get(lessonId)!;
    const next = { ...state, attemptedPromptIds: [...new Set([...state.attemptedPromptIds, promptId])], responses: { ...state.responses, [promptId]: response } };
    this.states.set(lessonId, next);
    return next;
  });
  saveGuess = vi.fn(async (lessonId: string, guessId: string, guess: string) => {
    const state = this.states.get(lessonId)!;
    const next = { ...state, guesses: { ...(state.guesses ?? {}), [guessId]: guess } };
    this.states.set(lessonId, next);
    return next;
  });
  submit = vi.fn(async (lessonId: string) => {
    const state = this.states.get(lessonId)!;
    const next: LearnState = { ...state, status: 'completed', completedAt: state.completedAt ?? new Date().toISOString(), review: { status: 'submitted', round: 1, submittedAt: '2026-09-25T00:00:00.000Z', cardIds: [] } };
    this.states.set(lessonId, next);
    return next;
  });
  inbox: ReviewInbox = { passes: [], returned: [], waitingForMyReview: 0 };
  loadInbox = vi.fn(async () => this.inbox);
  acknowledgePass = vi.fn(async (lessonId: string) => { this.inbox = { ...this.inbox, passes: this.inbox.passes.filter((notice) => notice.lessonId !== lessonId) }; });
  /** What the database does when a linked parent passes the lesson. */
  pass(lessonId: string, cardIds: string[]) {
    const state = this.states.get(lessonId)!;
    this.states.set(lessonId, { ...state, cardIds, review: { ...state.review!, status: 'passed', reviewedAt: '2026-09-26T00:00:00.000Z', cardIds } });
    this.inbox = { ...this.inbox, passes: [...this.inbox.passes, { lessonId, cardIds }] };
  }
}

beforeEach(() => {
  sessionStorage.clear();
  vi.stubEnv('VITE_MEDIA_PROVIDER', 'repository');
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
  vi.stubGlobal('IntersectionObserver', class { observe() {} disconnect() {} });
  Element.prototype.scrollIntoView = vi.fn();
  vi.stubGlobal('scrollTo', vi.fn());
});
afterEach(() => { cleanup(); vi.unstubAllEnvs(); });

describe('multi-lesson Learn runtime', () => {
  it('resolves the published writing lesson with ordered journey navigation', async () => {
    const gateway = new MultiLessonGateway();
    render(<LearnApp lessonId="lesson.writing.early-systems" gatewayFactory={async () => gateway} />);
    expect(await screen.findByRole('heading', { name: 'From Marks to Proto-Cuneiform' })).toBeTruthy();
    expect(document.title).toContain('From Marks to Proto-Cuneiform');
    expect(document.querySelectorAll('[data-section-id]')).toHaveLength(8);
    expect((document.querySelector('.hero-media') as HTMLImageElement).src).toContain('/images/optimized/early-writing/record-keeper.optimized.jpg');
    const evidence = document.querySelector<HTMLElement>('.evidence-module')!;
    const tablet = within(evidence).getByRole('img', { name: /Small clay tablet with incised signs/i });
    expect((tablet as HTMLImageElement).src).toContain('/images/optimized/early-writing/proto-cuneiform-tablet.optimized.webp');
    expect(screen.getByText('Public Domain · The Met Open Access')).toBeTruthy();
    const sourceLink = screen.getByRole('link', { name: 'The Metropolitan Museum of Art' });
    expect(sourceLink.getAttribute('href')).toBe('https://www.metmuseum.org/art/collection/search/329081');
    expect(screen.queryByText('Review state')).toBeNull();
    expect(screen.queryByText(/^approved$/i)).toBeNull();
    expect(screen.queryByRole('link', { name: /Previous:/ })).toBeNull();
    await userEvent.click(within(screen.getByRole('complementary', { name: 'Chronos navigation' })).getByRole('button', { name: 'World History' }));
    const journey = screen.getByRole('dialog', { name: 'World History' });
    const publishedLinks = within(journey).getAllByRole('link').map((link) => link.getAttribute('href')).filter((href) => href?.startsWith('/learn/'));
    expect(publishedLinks).toEqual([
      '/learn/lesson.humans.homo-sapiens-origins',
      '/learn/lesson.humans.migrations-and-interbreeding',
      '/learn/lesson.humans.sahul-crossing',
      '/learn/lesson.humans.ice-age-lifeways',
      '/learn/lesson.farming.multiple-origins',
      '/learn/lesson.farming.settlements',
      '/learn/lesson.animals.domestication-and-pastoralism',
      '/learn/lesson.technology.wheels-metals-and-work',
      '/learn/lesson.uruk.first-city',
      '/learn/lesson.writing.early-systems',
      '/learn/lesson.egypt.nile-state',
    ]);
    expect(within(journey).getByText('Farming and Settlements').closest('.spine-node')?.classList.contains('preparing')).toBe(false);
    expect(gateway.load).toHaveBeenCalledTimes(1);
    expect(gateway.load).toHaveBeenCalledWith('lesson.writing.early-systems');
    expect(gateway.loadJourneySummaries).toHaveBeenCalledTimes(1);
    expect(gateway.loadJourneySummaries).toHaveBeenCalledWith([
      'lesson.humans.homo-sapiens-origins',
      'lesson.humans.migrations-and-interbreeding',
      'lesson.humans.sahul-crossing',
      'lesson.humans.ice-age-lifeways',
      'lesson.farming.multiple-origins',
      'lesson.farming.settlements',
      'lesson.animals.domestication-and-pastoralism',
      'lesson.technology.wheels-metals-and-work',
      'lesson.uruk.first-city',
      'lesson.writing.early-systems',
      'lesson.egypt.nile-state',
      'lesson.caral.andean-urbanism',
      'lesson.egypt.pyramids-and-state-labor',
      'lesson.indus.cities-and-signs',
      'lesson.nubia.kerma-and-nile-world',
      'lesson.mesopotamia.akkadian-empire',
      'lesson.bronze-age.exchange-networks',
      'lesson.steppe.chariots-and-mobility',
      'lesson.mesopotamia.law-and-kingship',
      'lesson.china.shang-bronze-and-writing',
      'lesson.bronze-age.diplomacy-and-rivalry',
      'lesson.mesoamerica.olmec-world',
      'lesson.alphabets.mediterranean-transmission',
      'lesson.china.zhou-mandate-and-order',
      'lesson.assyria.empire-and-deportation',
      'lesson.greece.epic-law-and-public-argument',
    ]);
  });

  it('sends writing for review once, grants its card only on a parent pass, and keeps Uruk isolated', async () => {
    const gateway = new MultiLessonGateway();
    render(<LearnApp lessonId="lesson.writing.early-systems" gatewayFactory={async () => gateway} />);
    await screen.findByRole('heading', { name: 'From Marks to Proto-Cuneiform' });
    await userEvent.click(screen.getByRole('radio', { name: /^Someone counted goods, but the tablet never says who gave them or why\.$/i }));
    expect(gateway.saveAttempt).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole('button', { name: 'Check my answer' }));
    const explanation = screen.getByRole('textbox', { name: /Name one job a clay record could do/ });
    await userEvent.type(explanation, 'Writing made allocations durable, but surviving administrative tablets omit many voices.');
    fireEvent.blur(explanation);
    expect(gateway.saveAttempt).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Answer the checks above' }).hasAttribute('disabled')).toBe(true);
    await userEvent.click(screen.getByRole('button', { name: 'Save my answer' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Finish and send for review' }).hasAttribute('disabled')).toBe(false));
    await userEvent.click(screen.getByRole('button', { name: 'Finish and send for review' }));
    expect(await screen.findByText('Waiting for review')).toBeTruthy();
    expect(document.querySelector('.card-reveal')).toBeNull();
    expect(gateway.states.get('lesson.uruk.first-city')?.status).toBe('completed');
    expect(gateway.states.get('lesson.uruk.first-city')?.review).toBeUndefined();
    expect(gateway.submit).toHaveBeenCalledTimes(1);

    gateway.pass('lesson.writing.early-systems', ['card.artifact.proto-cuneiform-tablet']);
    cleanup();
    render(<LearnApp lessonId="lesson.writing.early-systems" gatewayFactory={async () => gateway} />);
    const dialog = await screen.findByRole('dialog', { name: 'From Marks to Proto-Cuneiform' });
    expect(within(dialog).getByRole('heading', { name: 'Proto-Cuneiform Tablet' })).toBeTruthy();
    await userEvent.click(within(dialog).getByRole('button', { name: /Add it to my collection/ }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(screen.getByText('In your Knowledge Cards')).toBeTruthy();
    expect(document.querySelector('.card-class')?.textContent).toContain('Artifact');

    cleanup();
    render(<LearnApp lessonId="lesson.writing.early-systems" gatewayFactory={async () => gateway} />);
    await screen.findByRole('heading', { name: 'Lesson passed' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Proto-Cuneiform Tablet' })).toBeTruthy();
  });

  it('opens the published Egypt lesson once Early Writing is complete', async () => {
    const gateway = new MultiLessonGateway();
    gateway.states.set('lesson.writing.early-systems', {
      ...emptyState('lesson.writing.early-systems'),
      status: 'completed',
      completedAt: '2026-01-02T00:00:00.000Z',
    });
    render(<LearnApp lessonId="lesson.egypt.nile-state" gatewayFactory={async () => gateway} />);
    expect(await screen.findByRole('heading', { name: 'The Nile and an Early Egyptian State' })).toBeTruthy();
    expect(document.querySelectorAll('[data-section-id]')).toHaveLength(6);
    expect(document.querySelector('.lesson-orientation .orientation-map>img')).toBeTruthy();
    expect(document.querySelectorAll('.lesson-section .historical-map')).toHaveLength(0);
    expect(screen.getByRole('button', { name: 'Answer the checks above' }).hasAttribute('disabled')).toBe(true);
  });
  it('opens the published Caral lesson once Egypt is complete', async () => {
    const gateway = new MultiLessonGateway();
    gateway.states.set('lesson.farming.multiple-origins', {
      ...emptyState('lesson.farming.multiple-origins'),
      status: 'completed',
      completedAt: '2026-01-02T00:00:00.000Z',
    });
    gateway.states.set('lesson.egypt.nile-state', {
      ...emptyState('lesson.egypt.nile-state'),
      status: 'completed',
      completedAt: '2026-01-03T00:00:00.000Z',
    });
    render(<LearnApp lessonId="lesson.caral.andean-urbanism" gatewayFactory={async () => gateway} />);
    expect(await screen.findByRole('heading', { name: 'Caral and Early Andean Urbanism' })).toBeTruthy();
    expect(document.querySelectorAll('[data-section-id]')).toHaveLength(6);
    expect(screen.getByText('Illustrated ruins')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Answer the checks above' }).hasAttribute('disabled')).toBe(true);
  });
  it('always permits revisiting a completed lesson even when its prerequisite is incomplete', async () => {
    const gateway = new MultiLessonGateway();
    gateway.states.set('lesson.uruk.first-city', emptyState('lesson.uruk.first-city'));
    gateway.states.set('lesson.writing.early-systems', {
      ...emptyState('lesson.writing.early-systems'),
      status: 'completed',
      completedAt: '2026-01-02T00:00:00.000Z',
    });
    render(<LearnApp lessonId="lesson.writing.early-systems" gatewayFactory={async () => gateway} />);
    expect(await screen.findByRole('heading', { name: 'From Marks to Proto-Cuneiform' })).toBeTruthy();
    expect(screen.queryByRole('heading', { name: 'This lesson is still locked.' })).toBeNull();
  });
  it('blocks a later published lesson until its canonical prerequisite is complete', async () => { const gateway = new MultiLessonGateway(); gateway.states.set('lesson.uruk.first-city', emptyState('lesson.uruk.first-city')); render(<LearnApp lessonId="lesson.writing.early-systems" gatewayFactory={async () => gateway} />); expect(await screen.findByText('Finish this lesson first')).toBeTruthy(); expect(screen.getByRole('link', { name: /Start Uruk: Life in an Early City/ })).toBeTruthy(); expect(document.querySelector('[data-section-id]')).toBeNull(); })
});
