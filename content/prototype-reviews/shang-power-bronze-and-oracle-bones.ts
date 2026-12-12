import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const shangPrototypeReview: LessonPrototypeReview = {
  lessonId: 'lesson.china.shang-bronze-and-writing',
  researchNotePath: 'docs/research/shang-power-bronze-and-oracle-bones.md',
  validationTier: 'ordinary',
  mediaIntentions: [
    { sectionId: 'section.shang.owls', kind: 'evidence', status: 'planned', purpose: 'Core evidence and card: the National Museum of China owl. Look for the lid behind its head and the little owl on its tail. Show the name inside only if a verified, reusable detail is available.' },
    { sectionId: 'section.shang.offerings', kind: 'map', status: 'planned', purpose: 'Recommended locator: place Anyang in the north and Sanxingdui far to its southwest in present-day China, within East Asia. Two points, no inferred kingdom borders.' },
    { sectionId: 'section.shang.records', kind: 'evidence', status: 'planned', purpose: 'Core evidence: a real inscribed turtle shell, preferably Ping 0247. Look for cracks and carved signs. That shell concerns Fu Hao giving birth; other records tell us about weather and war.' },
    { sectionId: 'section.shang.leadership', kind: 'other', status: 'not-needed', purpose: 'Read the two separate questions about war in the text. No imagined portrait or funeral scene.' },
    { sectionId: 'section.shang.regions', kind: 'evidence', status: 'planned', purpose: 'Recommended comparison: the kneeling bronze figure from Pit 3 at Sanxingdui. A jar rests on its head. Compare it with the jar shaped like an owl.' },
    { sectionId: 'section.shang.questions', kind: 'other', status: 'not-needed', purpose: 'Both questions draw on the story. No picture is needed to answer.' },
  ],
  productReview: {
    state: 'approved', reviewedBy: 'Carlin', reviewedOn: '2026-12-12',
    notes: 'Carlin approved the prototype (“looks good to me”), including the museum sign question, media plan, bronze owl card and publication.',
  },
};
