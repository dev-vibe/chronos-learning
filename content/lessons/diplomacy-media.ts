import type { KnowledgeCard, LessonModule, MediaAsset, Source } from '../../src/domains/contracts';
import { mediaLocator } from '../shared/media-locator';

const reviewed = { accessedOn: '2026-12-19', reviewStatus: 'reviewed' } as const;
const lifecycle = 'docs/research/diplomacy-and-rivalry-in-the-late-bronze-age.md#image-lifecycle';
const lessonId = 'lesson.bronze-age.diplomacy-and-rivalry';

export const diplomacyMediaSources: Source[] = [
  {
    ...reviewed, id: 'source.diplomacy.relief', title: 'Natural Earth shaded relief and coastlines',
    publisher: 'Natural Earth contributors',
    url: 'https://www.naturalearthdata.com/downloads/50m-raster-data/50m-cross-blend-hypso/',
    licenseOrUse: 'Public domain relief and land polygons. Chronos layout. See the locator brief for the crop and coordinates.',
  },
  {
    ...reviewed, id: 'source.diplomacy.babylon-site', title: 'Babylon, nomination dossier',
    publisher: 'Republic of Iraq · UNESCO World Heritage Centre', url: 'https://whc.unesco.org/document/168481#page=37',
    licenseOrUse: 'Site location only, general overview of the property.',
  },
  {
    ...reviewed, id: 'source.diplomacy.tyre-site', title: 'Tyre, Periodic Reporting Cycle 3, Section II',
    publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/document/216492#page=1',
    licenseOrUse: 'Coordinates only, geographic information table.',
  },
  {
    ...reviewed, id: 'source.diplomacy.amarna-site', title: 'Tell el-Amarna, Thesaurus of Geographic Names',
    publisher: 'Getty Research Institute', url: 'https://www.getty.edu/vow/TGNFullDisplay?english=Y&find=&nation=&place=religious+center&subjectid=7001195',
    licenseOrUse: 'Place coordinates only, record 7001195.',
  },
  {
    ...reviewed, id: 'source.diplomacy.wall-photo', title: 'Hattusa reconstructed wall 01',
    publisher: 'Carole Raddato · Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:Hattusa_reconstructed_wall_01.jpg',
    licenseOrUse: 'Carole Raddato, 2016. CC BY-SA 2.0, https://creativecommons.org/licenses/by-sa/2.0/ · resized and compressed under the same license.',
  },
];

const places = ['source.diplomacy.relief', 'source.diplomacy.atlas', 'source.diplomacy.babylon-site',
  'source.diplomacy.tyre-site', 'source.diplomacy.amarna-site', 'source.diplomacy.knott-2016'];
const tablet = ['source.diplomacy.met-tyre', 'source.diplomacy.tyre-text', 'source.diplomacy.knott-2016'];
const wall = ['source.diplomacy.wall-photo', 'source.diplomacy.dai'];
const tabletLabel = 'Surviving clay letter · The Metropolitan Museum of Art, 24.2.12';

export const diplomacyMedia: MediaAsset[] = [
  {
    id: 'media.diplomacy.locator', locator: mediaLocator('media.diplomacy.locator'),
    alt: 'The inset marks where Africa meets Asia. Canaan lies beside the Mediterranean, northeast of Egypt and west of Babylon. Tyre is on the coast. Amarna is inland in Egypt.',
    depictionMode: 'map', depictionLabel: 'Locator with modern coastlines', sourceIds: places,
    rightsLabel: 'Chronos · made with public domain Natural Earth data',
    reviewStatus: 'approved', visualBriefRef: lifecycle,
  },
  {
    id: 'media.diplomacy.tyre', locator: mediaLocator('media.diplomacy.tyre'),
    alt: 'A small rectangular clay tablet with rounded corners. Rows of wedge marks cover almost the entire face, right up to the edges.',
    depictionMode: 'evidence', depictionLabel: tabletLabel, sourceIds: tablet,
    rightsLabel: 'The Metropolitan Museum of Art · Open Access, CC0',
    reviewStatus: 'approved', visualBriefRef: lifecycle,
  },
  {
    id: 'media.diplomacy.wall', locator: mediaLocator('media.diplomacy.wall'),
    alt: 'Two rebuilt mud-brick towers rise above a long tan wall. A low band of rough stones runs along its base.',
    depictionMode: 'evidence', depictionLabel: 'Photograph of a modern reconstruction at Hattusa',
    sourceIds: wall, rightsLabel: 'Carole Raddato · CC BY-SA 2.0 · resized and compressed',
    reviewStatus: 'approved', visualBriefRef: lifecycle,
  },
];

export const locator: LessonModule = {
  id: 'module.diplomacy.locator', type: 'historical-map', mediaId: 'media.diplomacy.locator',
  title: 'Egypt, Canaan and Babylon', eyebrow: 'Where the merchants stopped',
  periodLabel: 'Around 1350 BCE', focusPlace: 'Canaan',
  body: 'Start at Babylon and look west until you reach the sea. The merchants stopped in Canaan. Now follow the coast southwest to Egypt, where their king sent his complaint.',
  modernContext: 'Egypt is in northeast Africa. Canaan lay to its northeast, along the coast of western Asia. Farther north was Hatti, in what’s now Turkey.',
  accessibleSummary: 'Canaan was west of Babylon and northeast of Egypt. Tyre was a coastal city in Canaan. Amarna was in Egypt, where the letters turned up.',
  compactLabel: 'Modern coastlines · ancient places',
  coordinateNote: 'The dots mark the sites of three ancient cities. Egypt and Canaan are regions.',
  uncertaintyNote: 'The letter names Canaan. We don’t know the merchants’ exact route.',
  depictionStatus: 'illustrative-reconstruction', claimIds: ['claim.diplomacy.places', 'claim.diplomacy.complaint', 'claim.diplomacy.clay'],
  sourceIds: [...places, 'source.diplomacy.moran-1992'],
};

export const tyreLetter: LessonModule = {
  id: 'module.diplomacy.tablet', type: 'evidence', mediaId: 'media.diplomacy.tyre', layout: 'side-by-side',
  title: 'A letter from Tyre', artifactLabel: 'Clay tablet · 14th century BCE',
  body: 'Look at the marks near the edges. The scribe used nearly every bit of space on this side. This is the letter in which Tyre’s ruler called himself the pharaoh’s servant.',
  scaleNote: 'The whole tablet is just over three inches tall (7.7 cm).',
  claimIds: ['claim.diplomacy.tyre', 'claim.diplomacy.clay'], sourceIds: tablet,
};

export const wallView: LessonModule = {
  id: 'module.diplomacy.wall-view', type: 'evidence', mediaId: 'media.diplomacy.wall', layout: 'stacked',
  title: 'A rebuilt wall at Hattusa', artifactLabel: 'Hittite capital · modern reconstruction',
  body: 'Look for the rough stones under this modern copy of the wall. At Hattusa, ancient stone foundations survived after the mud bricks wore away. How did the team know what to build on top?',
  scaleNote: 'Archaeologists found small models of walls with towers. Those models helped the team rebuild this stretch of wall.',
  claimIds: ['claim.diplomacy.walls'], sourceIds: wall,
};

export const tyreCard: KnowledgeCard = {
  id: 'card.diplomacy.tyre-letter', title: 'A Letter from Tyre', category: 'artifact', cardClass: 'witness',
  date: { startYear: -1400, endYear: -1301, display: '14th century BCE', approximate: true },
  place: 'Tyre to Egypt', mediaId: 'media.diplomacy.tyre', depictionLabel: tabletLabel,
  significance: 'The first lines of a letter could tell you which ruler took orders from the other.',
  revealTitle: 'A letter from Tyre',
  revealBody: 'You followed two requests for help. On this piece of clay, the ruler of a city calls himself the pharaoh’s servant.',
  facts: [
    'The tablet is just over three inches tall.',
    'A scribe pressed a reed into soft clay to make the wedge marks.',
    'Tyre’s ruler wrote that he bowed at the pharaoh’s feet seven times and seven times again.',
  ],
  recallPrompt: 'Why did the ruler of Tyre call himself a servant while the king of Babylon called the pharaoh his brother?',
  lessonIds: [lessonId], unlockLessonId: lessonId, sourceIds: [...tablet, 'source.diplomacy.moran-1992'],
};
