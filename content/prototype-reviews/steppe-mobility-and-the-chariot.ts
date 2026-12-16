import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const steppePrototypeReview: LessonPrototypeReview = {
  lessonId: 'lesson.steppe.chariots-and-mobility',
  researchNotePath: 'docs/research/steppe-mobility-and-the-chariot.md',
  validationTier: 'high-risk',
  mediaIntentions: [
    { sectionId: 'section.steppe.homes', kind: 'reconstruction', status: 'ready', mediaId: 'media.steppe.hero', purpose: 'Locate a herder, cattle and close-set homes near the river.' },
    { sectionId: 'section.steppe.grave', kind: 'diagram', status: 'not-needed', purpose: 'Use the verbal puzzle as approved. The plate could not be visually verified.' },
    { sectionId: 'section.steppe.travel', kind: 'reconstruction', status: 'ready', mediaId: 'media.steppe.wagon', purpose: 'Show solid wheels under a heavy load.' },
    { sectionId: 'section.steppe.travel', kind: 'reconstruction', status: 'ready', mediaId: 'media.steppe.team', purpose: 'Compare the open spoked wheel and the pair of horses. Reuse for the card.' },
    { sectionId: 'section.steppe.horses', kind: 'diagram', status: 'ready', mediaId: 'media.steppe.lines', purpose: 'Count two and fourteen maternal lines in the samples.' },
    { sectionId: 'section.steppe.egypt', kind: 'other', status: 'not-needed', purpose: "Use the sailor’s account in plain words. A later royal picture could be mistaken for this ride." },
    { sectionId: 'section.steppe.questions', kind: 'other', status: 'not-needed', purpose: "Answer from the story without needing a picture." },
  ],
  productReview: { state: 'approved', reviewedBy: 'Carlin', reviewedOn: '2026-12-16', notes: 'Approved the prototype at 48d5b76, including the conditional verbal grave puzzle.' },
};
