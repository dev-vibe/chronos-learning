import { describe, expect, it } from 'vitest';
import { chronosContent } from '../../content/chronos';
import { planLessonPublication, publicationNextSteps } from '../../scripts/lesson/publication-plan';

describe('lesson publication plan', () => {
  it('derives a no-card World History lesson from authored content', () => {
    const plan = planLessonPublication(chronosContent, 'lesson.farming.multiple-origins');
    expect(plan).toMatchObject({
      journeyId: 'journey.world-history',
      entryId: 'entry.world-history.multiple-origins',
      journeyPosition: 5,
      required: true,
      requiredPromptIds: ['prompt.farming.multi.what-regions-show', 'prompt.farming.multi.one-region-evidence'],
      cardIds: [],
    });
  });

  it('lists the Caral Place card that a parent’s pass awards', () => {
    expect(planLessonPublication(chronosContent, 'lesson.caral.andean-urbanism').cardIds).toEqual(['card.place.caral']);
  });

  it('refuses a lesson without a required prompt', () => {
    const bundle = structuredClone(chronosContent);
    for (const prompt of bundle.prompts) if (prompt.lessonId === 'lesson.caral.andean-urbanism') prompt.required = false;
    expect(() => planLessonPublication(bundle, 'lesson.caral.andean-urbanism')).toThrow('requires at least one required prompt');
  });

  it('routes the scoped media list to the release guide without prescribing an upload', () => {
    const plan = planLessonPublication(chronosContent, 'lesson.animals.domestication-and-pastoralism');
    const steps = publicationNextSteps(plan).join('\n');
    expect(steps).toContain('docs/architecture/media-publishing.md#lesson-releases');
    expect(steps).toContain('Vercel Blob');
    expect(steps).toContain('media.animals.herding-regions-map');
    expect(steps).not.toMatch(/media:publish|assets -- publish/);
  });

  it('skips uploads entirely for a lesson with no images', () => {
    const plan = planLessonPublication(chronosContent, 'lesson.caral.andean-urbanism');
    const steps = publicationNextSteps({ ...plan, mediaIds: [] }).join('\n');
    expect(steps).toContain('Skip uploads and remote verification');
    expect(steps).not.toMatch(/media:publish|assets -- publish|media:verify:remote/);
  });

  it('publishes by merging, with no database step', () => {
    const plan = planLessonPublication(chronosContent, 'lesson.caral.andean-urbanism');
    const steps = publicationNextSteps(plan).join('\n');
    expect(steps).toContain('/audit?on&next=%2Flearn%2Flesson.caral.andean-urbanism');
    expect(steps).toContain('/audit?off');
    expect(steps).toContain('npm test');
    expect(steps).toContain('there is no database step');
    expect(steps).not.toMatch(/migration/i);
  });
});
