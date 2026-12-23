import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { chronosContent as content } from '../../content/chronos';
import { searchAliases } from '../../content/search/aliases';
import { worldSpineRoadmap } from '../../content/world-spine/roadmap';
import { setUnlockPreviewLessonsForTests } from '../../src/config/runtimeFlags';
import { publishedEntries } from '../../src/domains/journeys/catalog';
import { continuation, discoveryAccess, lessonPath } from '../../src/domains/journeys/discoveryAccess';
import { createLocalSearchProvider } from '../../src/domains/search/search';
import type { JourneyProgressSummary } from '../../src/learn/progress';

const world = content.journeys.find(item => item.kind === 'world-history')!;
const diplomacy = 'lesson.bronze-age.diplomacy-and-rivalry';
const tin = 'lesson.bronze-age.exchange-networks';
const wheels = 'lesson.technology.wheels-metals-and-work';
const nile = 'lesson.egypt.nile-state';
const writing = 'lesson.writing.early-systems';
const uruk = 'lesson.uruk.first-city';
const done = (...ids: string[]): Record<string, JourneyProgressSummary> =>
  Object.fromEntries(ids.map(lessonId => [lessonId, { lessonId, status: 'completed' as const }]));

describe('ordinary access, including detours', () => {
  beforeEach(() => setUnlockPreviewLessonsForTests(false));
  afterEach(() => setUnlockPreviewLessonsForTests(undefined));

  it('routes to a usable prerequisite and returns through the remaining steps without changing progress', () => {
    const fresh = Object.freeze({});
    expect(discoveryAccess(content, fresh, diplomacy).steps.map(s => s.id)).toEqual([wheels, tin]);
    expect(continuation(world, content, fresh, wheels, diplomacy).lesson?.id).toBe(tin);
    expect(continuation(world, content, done(wheels, tin), tin, diplomacy).lesson?.id).toBe(diplomacy);
    expect(discoveryAccess(content, fresh, nile).steps.map(s => s.id)).toEqual([uruk]);
    expect(continuation(world, content, fresh, uruk, nile).lesson?.id).toBe(nile);
    expect(lessonPath(nile, nile)).toBe('/learn/' + nile);
    expect(continuation(world, content, fresh, uruk, 'https://example.org').goal).toBeUndefined();
  });

  it('makes the first step of each preview playable and never routes to a locked successor', () => {
    for (const target of content.lessons.filter(l => l.status === 'published')) {
      const first = discoveryAccess(content, {}, target.id);
      const completed: Record<string, JourneyProgressSummary> = {};
      for (const step of first.steps) {
        expect(discoveryAccess(content, completed, step.id).accessible).toBe(true);
        Object.assign(completed, done(step.id));
      }
      expect(discoveryAccess(content, completed, target.id).accessible).toBe(true);
    }
    const partial = done(uruk, writing, nile);
    const next = continuation(world, content, partial, nile).lesson!;
    expect(next.id).not.toBe('lesson.caral.andean-urbanism');
    expect(discoveryAccess(content, partial, next.id).accessible).toBe(true);
    const last = publishedEntries(world, content.lessons).filter(({ entry }) => entry.required).at(-1)!.entry.lessonId;
    expect(continuation(world, content, done(last), last).lesson?.id).toBe(world.entryLessonId);
  });

  it('opens the Late Bronze Age transformation after Diplomacy but keeps a fresh visit read-only', () => {
    const transformation = 'lesson.bronze-age.transformation';
    expect(discoveryAccess(content, {}, transformation).accessible).toBe(false);
    expect(continuation(world, content, done(diplomacy), diplomacy).lesson?.id).toBe(transformation);
    expect(discoveryAccess(content, done(diplomacy), transformation).accessible).toBe(true);
  });

  it('refuses to invent a path through missing and cyclic prerequisites', () => {
    for (const blocker of ['lesson.missing', diplomacy]) {
      const broken = worldSpineRoadmap.map(c => ({ ...c, nodes: c.nodes.map(n =>
        n.id === tin ? { ...n, prerequisiteIds: [blocker] } : n) }));
      expect(discoveryAccess(content, {}, diplomacy, broken)).toMatchObject({ accessible: false, steps: [] });
    }
  });

  it('finds the central Egypt lesson ahead of incidental place matches', async () => {
    const search = createLocalSearchProvider(content, searchAliases);
    expect((await search.search('Egypt'))[0].id).toBe(nile);
    const matches = await search.search('Catalhoyuk');
    expect(matches[0].id).toBe('card.place.catalhoyuk');
    expect(matches.find(result => result.kind === 'lesson')?.id).toBe('lesson.farming.settlements');
    expect(matches[0].destination).toBe('/learn/lesson.farming.settlements');
  });
});
