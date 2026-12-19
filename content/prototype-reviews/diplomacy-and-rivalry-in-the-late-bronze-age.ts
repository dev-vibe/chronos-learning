import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const diplomacyPrototypeReview: LessonPrototypeReview = {
  lessonId: "lesson.bronze-age.diplomacy-and-rivalry",
  researchNotePath: "docs/research/diplomacy-and-rivalry-in-the-late-bronze-age.md",
  validationTier: "high-risk",
  mediaIntentions: [
    {
      sectionId: "section.diplomacy.road",
      kind: "map",
      status: "ready",
      mediaId: "media.diplomacy.locator",
      purpose: "Where did the merchants stop? Locate Canaan on the eastern Mediterranean coast, northeast of Egypt and west of Babylon. Show places without an invented route."
    },
    {
      sectionId: "section.diplomacy.letters",
      kind: "evidence",
      status: "ready",
      mediaId: "media.diplomacy.tyre",
      purpose: "Inspect the wedge marks on Tyre’s small clay letter, Met 24.2.12. Its ruler calls himself a servant. Babylon’s letter is a different tablet."
    },
    {
      sectionId: "section.diplomacy.gifts",
      kind: "reconstruction",
      status: "ready",
      mediaId: "media.diplomacy.wall",
      purpose: "At Hattusa, separate the surviving stone base from the towers rebuilt in mud brick. Show a close view of how builders laid the wall."
    },
    {
      sectionId: "section.diplomacy.kadesh",
      kind: "other",
      status: "not-needed",
      purpose: "The campaign and withdrawal are told in words. No battle scene implying an uncontested victory."
    },
    {
      sectionId: "section.diplomacy.peace",
      kind: "other",
      status: "not-needed",
      purpose: "Compare the promises in both directions in live text. The two seals are known through a description."
    },
    {
      sectionId: "section.diplomacy.questions",
      kind: "other",
      status: "not-needed",
      purpose: "Use the agreement above to weigh the choice without a new picture."
    }
  ],
  productReview: {
    state: "approved",
    reviewedBy: "Carlin",
    reviewedOn: "2026-12-19",
    notes: "Approved the prototype at 13309e0, the three visual commitments and the Tyre Witness card."
  }
};
