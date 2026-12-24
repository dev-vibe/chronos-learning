import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const iceReview: LessonPrototypeReview = {
  lessonId: "lesson.humans.ice-age-lifeways",
  researchNotePath: "docs/research/living-through-the-ice-age.md",
  validationTier: "ordinary",
  mediaIntentions: [
    {
      sectionId: "section.ice.marks",
      kind: "reconstruction",
      status: "ready",
      mediaId: "media.ice.hero",
      purpose: "At the Ice Age camp, a toolmaker turns a tiny sharp piece of stone between their fingers. A close reconstruction of the work, with no claim to show the two studied pieces."
    },
    {
      sectionId: "section.ice.marks",
      kind: "map",
      status: "ready",
      mediaId: "media.ice.locator",
      purpose: "Locate eastern Jordan in Southwest Asia. Kharaneh IV stands well inland, east of the Mediterranean and north of the Red Sea. Show no travel route."
    },
    {
      sectionId: "section.ice.repair",
      kind: "diagram",
      status: "ready",
      mediaId: "media.ice.replace",
      purpose: "How much of the weapon could a hunter keep? A possible repair shows a broken stone tip coming off and a fresh piece going on the same shaft."
    },
    {
      sectionId: "section.ice.seasons",
      kind: "other",
      status: "not-needed",
      purpose: "The text compares scratches from eating grass with dents from a diet of leaves and shoots."
    },
    {
      sectionId: "section.ice.hut",
      kind: "other",
      status: "not-needed",
      purpose: "Read down through three hard layers in the floor of an earlier hut."
    },
    {
      sectionId: "section.ice.shells",
      kind: "evidence",
      status: "not-needed",
      purpose: "The text distinguishes the pierced shells and engraved stone. Redistribution rights for the optional photograph remain unconfirmed."
    },
    {
      sectionId: "section.ice.packing",
      kind: "other",
      status: "not-needed",
      purpose: "Decide what to pack from the story alone."
    }
  ],
  productReview: {
    state: "approved", reviewedBy: "Carlin Aylsworth", reviewedOn: "2026-12-24"
  }
};
