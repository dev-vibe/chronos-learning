import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const olmecReview: LessonPrototypeReview = {
  lessonId: 'lesson.mesoamerica.olmec-world',
  researchNotePath: 'docs/research/olmec-centers-and-mesoamerican-exchange.md',
  validationTier: 'high-risk',
  mediaIntentions: [
    {
      sectionId: "section.olmec.figures",
      kind: "reconstruction",
      status: "ready",
      mediaId: "media.olmec.hero",
      purpose: "Why stand little figures up if you mean to bury them? Imagine a hand packing reddish sand around their feet. The pose and lighting are imagined."
    },
    {
      sectionId: "section.olmec.figures",
      kind: "map",
      status: "ready",
      mediaId: "media.olmec.locator",
      purpose: "Find southern Mexico on the Gulf. San Lorenzo lies west of La Venta. Two areas with matching jade lie southeast in Guatemala. The route is unknown."
    },
    {
      sectionId: "section.olmec.head",
      kind: "evidence",
      status: "ready",
      mediaId: "media.olmec.head",
      purpose: "Find the hooks above a frowning face taller than a person. The text describes the rough back. Head 8 is 2.2 meters tall."
    },
    {
      sectionId: "section.olmec.city",
      kind: "other",
      status: "not-needed",
      purpose: "Picture mud on reed walls, a roof of palm leaves and a hard floor underfoot. Keep the household in words."
    },
    {
      sectionId: "section.olmec.jade",
      kind: "evidence",
      status: "ready",
      mediaId: "media.olmec.group",
      purpose: "Find six upright stones behind the little figures. The greenest of the six differs from the five pale ones. Show the whole group before moving closer."
    },
    {
      sectionId: "section.olmec.ornament",
      kind: "evidence",
      status: "ready",
      mediaId: "media.olmec.cuts",
      purpose: "Trace the interrupted picture on pieces 3 and 4. On one edge of piece 4 there are still holes for hanging it."
    },
    {
      sectionId: "section.olmec.questions",
      kind: "other",
      status: "not-needed",
      purpose: "Both questions use the text above. No new image is needed."
    }
  ],
  productReview: { state: "approved", reviewedBy: "Carlin Aylsworth", reviewedOn: "2026-12-24" },
};
