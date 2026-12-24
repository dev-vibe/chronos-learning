import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const zhouReview: LessonPrototypeReview = {
  lessonId: "lesson.china.zhou-mandate-and-order",
  researchNotePath: "docs/research/zhou-rule-and-the-mandate-of-heaven.md",
  validationTier: "ordinary",
  mediaIntentions: [
    { sectionId: 'section.zhou.pot', kind: 'evidence', status: 'ready', mediaId: 'media.zhou.inside', purpose: 'Look between the handles in a later rubbing to locate the writing inside the pot.' },
    {
      sectionId: "section.zhou.pot",
      kind: "reconstruction",
      status: 'ready', mediaId: 'media.zhou.hero',
      purpose: "A Zhou king gives Yu his orders. Picture two people in a private audience with a small covered wine jar set apart. The great inscribed pot came later."
    },
    {
      sectionId: "section.zhou.pot",
      kind: "evidence",
      status: 'ready', mediaId: 'media.zhou.cauldron',
      purpose: "Yu’s bronze cauldron stands just over three feet tall on three legs. Compare the whole pot with a close view of the writing inside."
    },
    {
      sectionId: "section.zhou.battle",
      kind: "map",
      status: 'ready', mediaId: 'media.zhou.locator',
      purpose: "Follow the Yellow River from the Zhou homeland upstream to the Shang heartland farther east in northern China. Show the two regions without battle routes or borders."
    },
    {
      sectionId: "section.zhou.battle",
      kind: "evidence",
      status: 'not-needed',
      purpose: 'Optional Li bowl omitted. The text compares four lines with nineteen, with the main visual focus on Yu’s actual vessel.'
    },
    {
      sectionId: "section.zhou.power",
      kind: "other",
      status: "not-needed",
      purpose: "Read Yu’s duties and the count of 659 people in the prose."
    },
    {
      sectionId: "section.zhou.wine",
      kind: "other",
      status: "not-needed",
      purpose: "The story distinguishes the offering from getting drunk. The separate jar’s exact shape is unknown."
    },
    {
      sectionId: "section.zhou.song",
      kind: "other",
      status: "not-needed",
      purpose: "Hear the change from praise to warning in a paraphrase of the poem."
    },
    {
      sectionId: "section.zhou.checks",
      kind: "other",
      status: "not-needed",
      purpose: "Answer both checks from the story."
    }
  ],
  productReview: {
    state: "approved", reviewedBy: "Carlin Aylsworth", reviewedOn: "2026-12-24"
  }
};
