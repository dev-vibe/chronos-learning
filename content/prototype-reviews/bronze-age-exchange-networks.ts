import type { LessonPrototypeReview } from '../../src/infrastructure/content/prototypeReview';

export const exchangePrototypeReview: LessonPrototypeReview = {
  lessonId: 'lesson.bronze-age.exchange-networks',
  researchNotePath: 'docs/research/bronze-age-exchange-networks.md',
  validationTier: 'ordinary',
  mediaIntentions: [
    { sectionId: 'section.exchange.tin-problem', kind: 'map', status: 'planned', purpose: 'Recommended locator map in the Akkad visual standard: the Middle East and eastern Mediterranean with a world inset, marking Ur, Bahrain, Oman, the Indus valley, Assur, Kanesh, Cyprus and the Uluburun wreck as points only, with “tin from the east” as a text label, not a drawn route.' },
    { sectionId: 'section.exchange.gulf-copper', kind: 'evidence', status: 'planned', purpose: 'Recommended: photograph of the clay letter to Ea-nasir (British Museum 131236). Wikimedia Commons photograph by Zunkir, CC BY-SA 4.0; crop only.' },
    { sectionId: 'section.exchange.donkey-caravans', kind: 'evidence', status: 'planned', purpose: 'Recommended core evidence: a Kanesh merchant’s letter in its clay envelope with the sender’s seal rolled across it (Met 1983.135.4c, public domain), so the learner can look at the kind of record the lesson is built on.' },
    { sectionId: 'section.exchange.uluburun-ship', kind: 'evidence', status: 'planned', purpose: 'Recommended core evidence and card art: a copper oxhide ingot from the Uluburun wreck in the Bodrum Museum (Wikimedia Commons photograph by Zunkir, CC BY-SA 4.0), shown whole.' },
    { sectionId: 'section.exchange.donkey-caravans', kind: 'reconstruction', status: 'planned', purpose: 'Optional hero: an evidence-based reconstruction of a donkey caravan with tin and cloth packs crossing hill country. Carlin generates it in ChatGPT from the prompt in the research note; the lesson teaches fully without it.' },
    { sectionId: 'section.exchange.taxes-and-roads', kind: 'other', status: 'not-needed', purpose: 'No image: the treaty and the narrow road are told in the text, and no surviving object would add to them.' },
  ],
  productReview: { state: 'pending' },
};
