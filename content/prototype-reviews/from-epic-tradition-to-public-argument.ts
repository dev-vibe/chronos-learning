import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const greekReview: LessonPrototypeReview = {
  lessonId: 'lesson.greece.epic-law-and-public-argument',
  researchNotePath: 'docs/research/from-epic-tradition-to-public-argument.md',
  validationTier: 'ordinary',
  mediaIntentions: [
    {
      sectionId: "section.greek.sky",
      kind: "reconstruction",
      status: "ready",
      mediaId: "media.greek.hero",
      purpose: "In the world of the poem, a storm threatens a flock under a rainbow. The painter imagines the comparison away from the battle."
    },
    {
      sectionId: "section.greek.shield",
      kind: "reconstruction",
      status: "not-needed",
      purpose: "The poem describes the crowded hearing. No separate painting of the shield is needed."
    },
    {
      sectionId: "section.greek.law",
      kind: "map",
      status: "ready",
      mediaId: "media.greek.locator",
      purpose: "Find Crete south of mainland Greece and Dreros on the island, in the eastern Mediterranean. No travel route."
    },
    {
      sectionId: "section.greek.law",
      kind: "evidence",
      status: "ready",
      mediaId: "media.greek.law",
      purpose: "The four main lines in modern type show the change of direction, with an enlarged detail for ten years. Link to the published photograph of the stone."
    },
    {
      sectionId: "section.greek.poet",
      kind: "other",
      status: "not-needed",
      purpose: "The description of the feast and the poet’s complaint work together in words alone."
    },
    {
      sectionId: "section.greek.cloud",
      kind: "other",
      status: "not-needed",
      purpose: "The two entries in module.greek.readers compare the armor passage and the note on it in native text. No image is needed."
    },
    {
      sectionId: "section.greek.choices",
      kind: "other",
      status: "not-needed",
      purpose: "The checks use the story and the text of the rule."
    }
  ],
  productReview: { state: "approved", reviewedBy: "Carlin Aylsworth", reviewedOn: "2026-12-24" },
};
