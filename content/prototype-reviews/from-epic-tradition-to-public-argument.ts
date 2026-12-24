import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const greekReview: LessonPrototypeReview = {
  lessonId: 'lesson.greece.epic-law-and-public-argument',
  researchNotePath: 'docs/research/from-epic-tradition-to-public-argument.md',
  validationTier: 'ordinary',
  mediaIntentions: [
    {
      sectionId: "section.greek.sky",
      kind: "reconstruction",
      status: "planned",
      purpose: "In the world of the poem, a storm threatens a flock under a rainbow. The painter imagines the comparison away from the battle."
    },
    {
      sectionId: "section.greek.shield",
      kind: "reconstruction",
      status: "planned",
      purpose: "An imagined detail of Achilles’ shield shows an elder getting up with a staff while the crowd takes sides. A scene from the poem."
    },
    {
      sectionId: "section.greek.law",
      kind: "map",
      status: "planned",
      purpose: "Find Crete south of mainland Greece and Dreros on the island, in the eastern Mediterranean. No travel route."
    },
    {
      sectionId: "section.greek.law",
      kind: "evidence",
      status: "planned",
      purpose: "Follow one line and come back along the next on the broken limestone from Dreros. Give the ten-year rule in plain words beside the stone."
    },
    {
      sectionId: "section.greek.poet",
      kind: "other",
      status: "not-needed",
      purpose: "The description of the feast and the poet’s complaint work together in words alone."
    },
    {
      sectionId: "section.greek.cloud",
      kind: "diagram",
      status: "planned",
      purpose: "Show where the two lines survived. A note quoting the cloud verse sits beside the comparison with snakes on armor. This is a reading guide, with no claim to reproduce a manuscript."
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
