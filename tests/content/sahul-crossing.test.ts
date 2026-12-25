import { afterEach, describe, expect, it } from 'vitest';
import { chronosContent } from '../../content/chronos';
import { setUnlockPreviewLessonsForTests } from '../../src/config/runtimeFlags';
import { isLessonOpenable } from '../../src/config/runtimeFlags';
import { selectJourneyNextAction } from '../../src/domains/journeys/state';

const LESSON_ID = 'lesson.humans.sahul-crossing';
const world = chronosContent.journeys[0];

describe('Crossing to Sahul published lesson', () => {
  afterEach(() => setUnlockPreviewLessonsForTests(undefined));

  it('opens the published lesson without preview unlock', () => {
    const lesson = chronosContent.lessons.find((item) => item.id === LESSON_ID);
    expect(lesson).toMatchObject({
      status: 'published',
      title: 'Crossing to Sahul',
      heroMediaId: 'media.early-world.scene-3',
      mediaIds: ['media.early-world.scene-3', 'media.humans.sahul-landmass-map', 'media.humans.madjedbebe-grinding-stones'],
    });
    setUnlockPreviewLessonsForTests(false);
    expect(isLessonOpenable(lesson!)).toBe(true);
  });

  it('sits after Migrations and before Living Through the Ice Age', () => {
    const entries = world.chapters[0].entries
      .slice()
      .sort((left, right) => left.position - right.position)
      .map((entry) => entry.lessonId);
    expect(entries).toEqual([
      'lesson.humans.homo-sapiens-origins',
      'lesson.humans.migrations-and-interbreeding',
      LESSON_ID,
      'lesson.humans.ice-age-lifeways',
      'lesson.humans.peopling-americas',
      'lesson.farming.multiple-origins',
      'lesson.farming.settlements',
      'lesson.animals.domestication-and-pastoralism',
    ]);
    const draft = chronosContent.lessons.find(item => item.id === 'lesson.humans.peopling-americas')!;
    expect(draft.status).toBe('draft');
    setUnlockPreviewLessonsForTests(false);
    expect(isLessonOpenable(draft)).toBe(false);
    setUnlockPreviewLessonsForTests(true);
    expect(isLessonOpenable(draft)).toBe(true);
  });

  it('offers Sahul after Migrations in production and preview', () => {
    const migrationsDone = {
      'lesson.humans.homo-sapiens-origins': { lessonId: 'lesson.humans.homo-sapiens-origins', status: 'completed' as const },
      'lesson.humans.migrations-and-interbreeding': { lessonId: 'lesson.humans.migrations-and-interbreeding', status: 'completed' as const },
    };

    setUnlockPreviewLessonsForTests(false);
    expect(selectJourneyNextAction(world, chronosContent.lessons, migrationsDone, 'lesson.humans.migrations-and-interbreeding')).toEqual({
      kind: 'lesson',
      lessonId: LESSON_ID,
      source: 'next',
    });

    setUnlockPreviewLessonsForTests(true);
    expect(isLessonOpenable(chronosContent.lessons.find((item) => item.id === LESSON_ID)!)).toBe(true);
    expect(selectJourneyNextAction(world, chronosContent.lessons, migrationsDone, 'lesson.humans.migrations-and-interbreeding')).toEqual({
      kind: 'lesson',
      lessonId: LESSON_ID,
      source: 'next',
    });
  });
});
