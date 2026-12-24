import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const assyriaReview: LessonPrototypeReview = {
  lessonId: 'lesson.assyria.empire-and-deportation',
  researchNotePath: 'docs/research/assyria-empire-and-deportation.md',
  validationTier: 'high-risk',
  mediaIntentions: [
    {
      sectionId: "section.assyria.barley",
      kind: "reconstruction",
      status: "ready",
      mediaId: "media.assyria.hero",
      purpose: "A close view of hands measuring out barley from a supply of grain. Reconstruct the job behind the order, leaving the exact amount and the governor’s own stores unknown."
    },
    {
      sectionId: "section.assyria.barley",
      kind: "map",
      status: "ready",
      mediaId: "media.assyria.locator",
      purpose: "Find Assyria’s homeland in northern Iraq, including Nineveh. Look west for Lachish near the eastern Mediterranean. Keep the groups in the two letters separate from the people of Lachish."
    },
    {
      sectionId: "section.assyria.bargain",
      kind: "other",
      status: "not-needed",
      purpose: "The governor’s two groups of 3,000 were a proposal. Keep the bargaining in the text."
    },
    {
      sectionId: "section.assyria.bread",
      kind: "other",
      status: "not-needed",
      purpose: "Read the order about bread and the question about oil together in the prose."
    },
    {
      sectionId: "section.assyria.lachish",
      kind: "evidence",
      status: "not-needed",
      purpose: "The slope is explained in the text. Keep the visual focus on the two rows of the palace carving."
    },
    {
      sectionId: "section.assyria.families",
      kind: "evidence",
      status: "ready",
      mediaId: "media.assyria.rows",
      purpose: "Inspect two rows of the palace carving in their original positions. Above, soldiers carry shields and a throne. Below, captive families leave with belongings and animals."
    },
    {
      sectionId: "section.assyria.why",
      kind: "other",
      status: "not-needed",
      purpose: "Return to the two rows in words, without implying that anyone in the carving belonged to either letter."
    },
    {
      sectionId: "section.assyria.check",
      kind: "other",
      status: "not-needed",
      purpose: "Both questions work from the written story."
    }
  ],
  productReview: { state: "approved", reviewedBy: "Carlin Aylsworth", reviewedOn: "2026-12-24" }
};
