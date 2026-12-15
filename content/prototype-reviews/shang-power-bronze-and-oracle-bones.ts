import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const shangPrototypeReview: LessonPrototypeReview = {
  lessonId: 'lesson.china.shang-bronze-and-writing',
  researchNotePath: 'docs/research/shang-power-bronze-and-oracle-bones.md',
  validationTier: 'ordinary',
  mediaIntentions: [
    { sectionId: 'section.shang.owls', kind: 'evidence', status: 'ready', mediaId: 'media.shang.owl', purpose: 'Core evidence and card: the National Museum of China owl in profile. The lid, handle and tail support are visible; the inscription is inside.' },
    { sectionId: 'section.shang.offerings', kind: 'map', status: 'ready', mediaId: 'media.shang.locator', purpose: 'Opening locator: Anyang and Sanxingdui in East Asia. Two points, no inferred kingdom borders.' },
    { sectionId: 'section.shang.regions', kind: 'evidence', status: 'ready', mediaId: 'media.shang.figure', purpose: 'Compare the jar above the Pit 3 kneeling figure at Sanxingdui with the owl-shaped jar.' },
    { sectionId: 'section.shang.records', kind: 'evidence', status: 'ready', mediaId: 'media.shang.shell', purpose: 'Core evidence: cracks and writing on Heji 4264r. This licensed shell concerns possible misfortune for a nobleman, distinct from the records in the story.' },
    { sectionId: 'section.shang.leadership', kind: 'other', status: 'not-needed', purpose: 'Read the two separate questions about war in the text. No imagined portrait or funeral scene.' },
    { sectionId: 'section.shang.questions', kind: 'other', status: 'not-needed', purpose: 'Both questions draw on the story. No picture is needed to answer.' },
  ],
  productReview: {
    state: 'approved', reviewedBy: 'Carlin', reviewedOn: '2026-12-12',
    notes: 'Carlin approved the prototype (“looks good to me”), including the museum sign question, media plan, bronze owl card and publication.',
  },
};
