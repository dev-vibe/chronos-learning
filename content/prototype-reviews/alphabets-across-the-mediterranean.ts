import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const alphaReview: LessonPrototypeReview = {
  lessonId: 'lesson.alphabets.mediterranean-transmission',
  researchNotePath: 'docs/research/alphabets-across-the-mediterranean.md',
  validationTier: 'ordinary',
  mediaIntentions: [
    { sectionId: 'section.alpha.word', kind: 'evidence', status: 'ready', mediaId: 'media.alpha.word', purpose: 'Compare two views of the same curved line around A 192 and locate the round O in the middle of the word.' },
    {
      sectionId: 'section.alpha.jug', kind: 'reconstruction', status: 'ready', mediaId: 'media.alpha.hero',
      purpose: 'Enter a Greek gathering through the movement of dancers in a painterly reconstruction. The jug might have been a prize. Leave the winner and any award out of the scene.',
    },
    {
      sectionId: 'section.alpha.ports', kind: 'map', status: 'ready', mediaId: 'media.alpha.locator',
      purpose: 'Locate the coast by modern Lebanon, Crete to its west and Athens north of Crete. A Phoenician inscription reached the island by about 900 BCE. No route or point of invention is known.',
    },
    {
      sectionId: 'section.alpha.ports', kind: 'evidence', status: 'not-needed',
      purpose: 'Optional bowl omitted. The text locates the writing between two bands. No rights-cleared view showing those letters was identified.',
    },
    {
      sectionId: 'section.alpha.catch', kind: 'other', status: 'not-needed',
      purpose: 'The reader can feel or imagine the catch in “uh-oh” from the text alone.',
    },
    {
      sectionId: 'section.alpha.change', kind: 'other', status: 'not-needed',
      purpose: 'Keep both letter names in live text. The proposed response of a Greek listener is one possibility.',
    },
    {
      sectionId: 'section.alpha.word', kind: 'evidence', status: 'ready', mediaId: 'media.alpha.jug',
      purpose: 'Show the whole jug A 192 and a close view of the right-to-left scratches. Four sideways alphas stand in the first, third, seventh and ninth places in the word for “most gracefully.”',
    },
    {
      sectionId: 'section.alpha.questions', kind: 'other', status: 'not-needed',
      purpose: 'The museum label is the learner’s own judgment. Show no sample label.',
    },
  ],
  productReview: { state: "approved", reviewedBy: "Carlin Aylsworth", reviewedOn: "2026-12-24" },
};
