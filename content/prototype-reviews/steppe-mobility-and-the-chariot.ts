import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const steppePrototypeReview: LessonPrototypeReview = {
  lessonId: 'lesson.steppe.chariots-and-mobility',
  researchNotePath: 'docs/research/steppe-mobility-and-the-chariot.md',
  validationTier: 'high-risk',
  mediaIntentions: [
    { sectionId: 'section.steppe.homes', kind: 'reconstruction', status: 'planned', purpose: "Opening scene. Herders bring cattle past close-set houses by the river. Keep dress and buildings distant. A close view of the well could show wood woven between posts." },
    { sectionId: 'section.steppe.grave', kind: 'diagram', status: 'planned', purpose: "Let readers spot two parallel pits, then compare with two possible wheel positions. Mark the second view as a reconstruction. Verify the original plan before drawing." },
    { sectionId: 'section.steppe.travel', kind: 'reconstruction', status: 'planned', purpose: "Compare the broad wooden wheels of a loaded ox wagon with a light horse cart and the gaps between its spokes. Keep people in view for scale." },
    { sectionId: 'section.steppe.horses', kind: 'diagram', status: 'planned', purpose: "Compare two maternal lines in the earlier sample with fourteen in the later sample. Count family lines, not individual horses." },
    { sectionId: 'section.steppe.egypt', kind: 'other', status: 'not-needed', purpose: "Use the sailor’s account in plain words. A later royal picture could be mistaken for this ride." },
    { sectionId: 'section.steppe.questions', kind: 'other', status: 'not-needed', purpose: "Answer from the story without needing a picture." },
  ],
  productReview: { state: 'pending' },
};
