import type { Claim, KnowledgeCard, LessonModule, MediaAsset, Source } from '../../src/domains/contracts';
import { mediaLocator } from '../shared/media-locator';

const lifecycle = 'docs/research/the-late-bronze-age-transformation.md#image-lifecycle';
const lessonId = 'lesson.bronze-age.transformation';
const reviewed = { accessedOn: '2026-12-23', reviewStatus: 'reviewed' } as const;
const plates = ['source.collapse.plates', 'source.collapse.egypt.reliefs', 'source.collapse.egypt.war'];
const places = ['source.collapse.earth', 'source.collapse.region.sites', 'source.collapse.ugarit.trade', 'source.collapse.cyprus.town', 'source.collapse.greece.fire'];
const watch = ['source.collapse.catalog', 'source.collapse.killen', 'source.collapse.photo'];

export const visualSources: Source[] = [
  {
    ...reviewed, id: 'source.collapse.plates', title: 'Medinet Habu I. Earlier Historical Records of Ramses III',
    publisher: 'The Epigraphic Survey, University of Chicago', url: 'https://isac.uchicago.edu/publications/medinet-habu-volume-i-earlier-historical-records',
    licenseOrUse: 'Oriental Institute Publications 8, 1930. Details from plates 34 and 39. Public domain in the United States.',
  },
  {
    ...reviewed, id: 'source.collapse.earth', title: 'Natural Earth relief and land polygons',
    publisher: 'Natural Earth contributors', url: 'https://www.naturalearthdata.com/downloads/50m-raster-data/50m-cross-blend-hypso/',
    licenseOrUse: 'Public domain. Chronos locator with modern coastlines. Site references and projection in the image lifecycle.',
  },
  {
    ...reviewed, id: 'source.collapse.catalog', title: 'PY An 657', publisher: 'LiBER, National Research Council of Italy',
    url: 'https://liber.cnr.it/tablet/view/4726', licenseOrUse: 'Athens 12602. Lines 1–10, including the empty lines 5 and 9. Identification and reading only.',
  },
  {
    ...reviewed, id: 'source.collapse.killen', title: 'The coast guard records at Pylos', publisher: 'John T. Killen, Austrian Academy of Sciences',
    url: 'https://austriaca.at/0xc1aa5572%200x001445d2.pdf', licenseOrUse: 'Discussion of An 657, line 1 and roster. Interpretation of the heading, no inference of a particular attack.',
  },
  {
    ...reviewed, id: 'source.collapse.photo', title: 'Linear B clay tablet from Pylos', publisher: 'historia, Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:Linear_B_clay_tablet_from_Pylos.jpg',
    licenseOrUse: 'historia, CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/. Rotated to display orientation, resized and compressed under the same license. Identification follows the inscriptions and LiBER. The file description gives a different inventory number.',
  },
];

export const watchClaim: Claim = {
  id: 'claim.collapse.watch', statement: 'Pylos tablet An 657 lists groups of men, including 50 and 20. Its heading is often read as a reference to watching the coast.',
  kind: 'interpretation', certainty: 'moderate', sourceIds: watch, reviewStatus: 'reviewed',
};

const cartLabel = 'Detail from the land battle at Medinet Habu, Egypt';
const plateCredit = 'The Epigraphic Survey, 1930 · public domain';
export const collapseMedia: MediaAsset[] = [
  {
    id: 'media.collapse.harbor', locator: mediaLocator('media.collapse.harbor'),
    alt: 'A worker grips the rope around a bundle. He and a companion have turned toward a line of small sails on the horizon.',
    depictionLabel: 'An imagined moment on the coast of Ugarit', depictionMode: 'evidence-based-reconstruction',
    rightsLabel: 'Chronos · original AI-assisted historical illustration',
    sourceIds: ['source.collapse.ugarit.letter', 'source.collapse.ugarit.trade'], reviewStatus: 'approved', visualBriefRef: lifecycle,
  },
  {
    id: 'media.collapse.ship', locator: mediaLocator('media.collapse.ship'),
    alt: 'The curved bottom of a ship arches above men falling headfirst. Another man has climbed onto the upturned hull.',
    depictionLabel: 'Detail from the sea battle at Medinet Habu, Egypt', depictionMode: 'evidence',
    rightsLabel: plateCredit, sourceIds: plates, reviewStatus: 'approved', visualBriefRef: lifecycle,
  },
  {
    id: 'media.collapse.cart', locator: mediaLocator('media.collapse.cart'),
    alt: 'Two large wheels stand out among the fighters. A small head peeks above the side of the left cart. Oxen pull the carts.',
    depictionLabel: cartLabel, depictionMode: 'evidence',
    rightsLabel: plateCredit, sourceIds: plates, reviewStatus: 'approved', visualBriefRef: lifecycle,
  },
  {
    id: 'media.collapse.locator', locator: mediaLocator('media.collapse.locator'),
    alt: 'Ugarit is on the Syrian coast just east of Cyprus. Enkomi is on the near side of the island. Pylos lies far to the west in Greece, Egypt to the south and the Hittite heartland to the north.',
    depictionLabel: 'Eastern Mediterranean · modern coastlines', depictionMode: 'map',
    rightsLabel: 'Chronos · public domain Natural Earth data', sourceIds: places, reviewStatus: 'approved', visualBriefRef: lifecycle,
  },
  {
    id: 'media.collapse.tablet', locator: mediaLocator('media.collapse.tablet'),
    alt: 'Rows of signs scratched into a tall clay tablet. Two blank rows divide the entries into groups. Short strokes at the right record numbers.',
    depictionLabel: 'Pylos tablet An 657 · National Archaeological Museum, Athens', depictionMode: 'evidence',
    rightsLabel: 'historia · CC BY-SA 4.0 · oriented, resized and compressed', sourceIds: watch, reviewStatus: 'approved', visualBriefRef: lifecycle,
  },
];

export const ship: LessonModule = {
  id: 'module.collapse.ship', type: 'evidence', mediaId: 'media.collapse.ship', layout: 'stacked',
  title: 'Which way is up?', artifactLabel: 'Sea battle · drawing of the carving',
  body: 'Follow the big curve across the middle. That’s the bottom of the ship. Now look underneath it. Which way are the men falling?',
  scaleNote: 'A detail from the victory scene Ramesses III had carved in Egypt.',
  claimIds: ['claim.collapse.wall'], sourceIds: plates,
};
export const cart: LessonModule = {
  id: 'module.collapse.cart', type: 'evidence', mediaId: 'media.collapse.cart', layout: 'stacked',
  title: 'A face above the wheel', artifactLabel: 'Land battle · drawing of a separate carving',
  body: 'Find the wheel on the left. Look just above the wooden side of the cart. Can you see the child?',
  scaleNote: 'The pharaoh wanted people to remember a victory. What might the child have remembered?',
  claimIds: ['claim.collapse.wall'], sourceIds: plates,
};
export const locator: LessonModule = {
  id: 'module.collapse.locator', type: 'historical-map', mediaId: 'media.collapse.locator',
  title: 'The crossing to Cyprus', eyebrow: 'Eastern Mediterranean', periodLabel: 'Around 1200 BCE', focusPlace: 'Ugarit',
  body: 'Start at Ugarit. Which would a sailor reach first heading west, Cyprus or Greece?',
  modernContext: 'Ugarit stood on the coast of modern Syria. The Hittite heartland was in what’s now Turkey.',
  accessibleSummary: 'Heading west from Ugarit, a sailor would reach Cyprus long before Greece. Enkomi lay on the eastern side of Cyprus. Pylos was in Greece. Egypt lay to the south.',
  compactLabel: 'Ancient sites · modern coastlines', coordinateNote: 'Dots mark ancient sites. The inset locates this sea between Africa, Europe and Asia.',
  uncertaintyNote: 'We don’t know which way the seven ships came.',
  depictionStatus: 'illustrative-reconstruction', claimIds: ['claim.collapse.ports', 'claim.collapse.town', 'claim.collapse.clay'], sourceIds: places,
};
export const tablet: LessonModule = {
  id: 'module.collapse.tablet', type: 'evidence', mediaId: 'media.collapse.tablet', layout: 'side-by-side',
  title: 'Who was watching the coast?', artifactLabel: 'Linear B writing · Pylos, Greece',
  body: 'Find the two blank rows. The scribe left gaps between groups of men. The first group has 50 men and the next has 20.',
  scaleNote: 'Many scholars read the top line as a heading about guarding the coast. If they’re right, who were the men watching for? The tablet doesn’t say.',
  claimIds: ['claim.collapse.watch', 'claim.collapse.clay'], sourceIds: [...watch, 'source.collapse.greece.fire'],
};

export const seaPeoplesCard: KnowledgeCard = {
  id: 'card.collapse.sea-peoples', title: 'The Sea Peoples', category: 'people', cardClass: 'enigma',
  date: { startYear: -1220, endYear: -1150, approximate: true, display: 'Around 1200 BCE' },
  place: 'Eastern Mediterranean', mediaId: 'media.collapse.cart', depictionLabel: cartLabel,
  significance: 'A child in an ox cart complicates the story of an invasion.',
  revealTitle: 'Who was in the cart?',
  revealBody: 'Ramesses III wanted people to see the enemies he defeated. Look above the wheel and you can see a child. Where was that family going?',
  facts: [
    'Sea Peoples is a name historians gave to several groups.',
    'The pharaoh named five groups that fought together. One was the Peleset.',
    'The king of Ugarit reported seven enemy ships. He never named their crews.',
  ],
  recallPrompt: 'How could the same journey look like an invasion to one family and an escape to another?',
  lessonIds: [lessonId], unlockLessonId: lessonId, sourceIds: [...plates, 'source.collapse.egypt.groups', 'source.collapse.ugarit.letter'],
};
