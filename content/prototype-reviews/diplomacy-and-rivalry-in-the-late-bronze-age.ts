import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const diplomacyPrototypeReview: LessonPrototypeReview = {
  lessonId: "lesson.bronze-age.diplomacy-and-rivalry",
  researchNotePath: "docs/research/diplomacy-and-rivalry-in-the-late-bronze-age.md",
  validationTier: "high-risk",
  mediaIntentions: [
    {
      sectionId: "section.diplomacy.road",
      kind: "map",
      status: "planned",
      purpose: "Where did the merchants stop? Locate Canaan on the eastern Mediterranean coast, northeast of Egypt and west of Babylon. Show places without an invented route."
    },
    {
      sectionId: "section.diplomacy.letters",
      kind: "evidence",
      status: "planned",
      purpose: "Inspect the wedge marks on Tyre’s small clay letter, Met 24.2.12. Its ruler calls himself a servant. Babylon’s letter is a different tablet."
    },
    {
      sectionId: "section.diplomacy.gifts",
      kind: "reconstruction",
      status: "planned",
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
    state: "pending"
  }
};
