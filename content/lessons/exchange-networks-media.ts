import type { KnowledgeCard, LessonModule, MediaAsset, Source } from '../../src/domains/contracts';
import { mediaLocator } from '../shared/media-locator';

const lifecycle = 'docs/research/bronze-age-exchange-networks.md#image-lifecycle';
const lessonId = 'lesson.bronze-age.exchange-networks';

export const exchangeMediaSources: Source[] = [
  { id: 'source.exchange.map-relief', title: 'Natural Earth 1:50m Cross-blended Hypsometric Tints with shaded relief and water', url: 'https://www.naturalearthdata.com/downloads/50m-raster-data/50m-cross-blend-hypso/', publisher: 'Natural Earth contributors', accessedOn: '2026-12-05', licenseOrUse: 'Public domain modern terrain raster; download hashes, crop and projection in docs/research/assets/exchange-networks/map/reference-lineage.json.', reviewStatus: 'reviewed' },
  { id: 'source.exchange.map-vectors', title: 'Natural Earth 1:50m land and lake polygons', url: 'https://www.naturalearthdata.com/downloads/50m-physical-vectors/', publisher: 'Natural Earth contributors', accessedOn: '2026-12-05', licenseOrUse: 'Public domain vectors used only to separate land from water in the palette; hashes in reference-lineage.json.', reviewStatus: 'reviewed' },
  { id: 'source.exchange.map-sites', title: 'Site coordinates for the lesson locator (Wikidata and Pleiades place records)', url: 'https://www.wikidata.org/', publisher: 'Wikidata and Pleiades; cross-checked with OpenStreetMap', accessedOn: '2026-12-05', licenseOrUse: 'Factual points only, each with its record and cross-check in docs/research/assets/exchange-networks/map/sites.json.', reviewStatus: 'reviewed' },
  { id: 'source.exchange.ea-nasir-photo', title: 'Complaint tablet to Ea-Nasir (photograph)', url: 'https://commons.wikimedia.org/wiki/File:Complaint_tablet_to_Ea-Nasir_2020.jpg', publisher: 'Zunkir / Wikimedia Commons', accessedOn: '2026-12-05', licenseOrUse: 'Photograph taken 2019-08-04 at the British Museum (BM 131236); CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0. Commons 1920 px rendition resized and compressed; no other change.', reviewStatus: 'reviewed' },
  { id: 'source.exchange.met-envelope-photo', title: 'Cuneiform tablet case impressed with cylinder seal, with tablets 1983.135.4a, b (photograph DP-13441-020)', url: 'https://www.metmuseum.org/art/collection/search/328894', publisher: 'The Metropolitan Museum of Art (Open Access)', accessedOn: '2026-12-05', licenseOrUse: 'Met Open Access image, public domain (isPublicDomain true in the Met collection API). Resized and compressed; no crop.', reviewStatus: 'reviewed' },
  { id: 'source.exchange.ingot-photo', title: 'Uluburun copper ingot oxhide shaped (photograph)', url: 'https://commons.wikimedia.org/wiki/File:Uluburun_copper_ingot_oxhide_shaped.jpg', publisher: 'Zunkir / Wikimedia Commons', accessedOn: '2026-12-05', licenseOrUse: 'Photograph taken 2026-05-13 at the Bodrum Museum of Underwater Archaeology; CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0. Commons 1920 px rendition resized and compressed; no other change.', reviewStatus: 'reviewed' },
];

export const exchangeMedia: MediaAsset[] = [
  {
    id: 'media.exchange.locator-map', locator: mediaLocator('media.exchange.locator-map'),
    alt: 'A map of the eastern Mediterranean and the Middle East. Red points mark Kanesh in central Turkey, Assur and Ur in Iraq, and Bahrain in the Persian Gulf. Hollow points mark the Uluburun wreck off the south coast of Turkey, the copper mines of Cyprus and the copper mines of Oman. A note at the right edge says that tin came from lands far to the east. An inset places the area between Africa, Europe and Asia.',
    depictionMode: 'map', depictionLabel: 'Illustrated locator · modern geography',
    rightsLabel: 'Chronos deterministic map · Natural Earth geography, Public Domain · site points from Wikidata and Pleiades',
    sourceIds: ['source.exchange.map-relief', 'source.exchange.map-vectors', 'source.exchange.map-sites'], visualBriefRef: lifecycle, reviewStatus: 'approved',
  },
  {
    id: 'media.exchange.ea-nasir-letter', locator: mediaLocator('media.exchange.ea-nasir-letter'),
    alt: 'A tall, pale clay tablet standing on a clear museum stand. Both its face and its left edge are covered from top to bottom with rows of small wedge-shaped writing.',
    depictionMode: 'evidence', depictionLabel: 'Surviving clay letter · modern museum photograph',
    rightsLabel: 'Zunkir · 2019 · CC BY-SA 4.0 · resized and compressed',
    sourceIds: ['source.exchange.ea-nasir-photo', 'source.exchange.cdli-uet5-81'], visualBriefRef: lifecycle, reviewStatus: 'approved',
  },
  {
    id: 'media.exchange.kanesh-envelope', locator: mediaLocator('media.exchange.kanesh-envelope'),
    alt: 'Three small pieces of brown clay side by side. On the left, the front of a clay envelope, covered with rows of little carved figures pressed in by a rolled seal. In the middle, a small square letter tablet packed with lines of writing. On the right, the broken inside of the envelope, which still shows the shape of the letter it held.',
    depictionMode: 'evidence', depictionLabel: 'Surviving letter and envelope · modern museum photograph',
    rightsLabel: 'The Metropolitan Museum of Art · Open Access, Public Domain · resized and compressed',
    sourceIds: ['source.exchange.met-envelope-photo', 'source.exchange.met-letter-case'], visualBriefRef: lifecycle, reviewStatus: 'approved',
  },
  {
    id: 'media.exchange.uluburun-ingot', locator: mediaLocator('media.exchange.uluburun-ingot'),
    alt: 'A flat, rough, dark copper slab on a museum stand, roughly rectangular with a long corner sticking out at each of its four corners. A curved mark is cut into its surface on the left side.',
    depictionMode: 'evidence', depictionLabel: 'Surviving copper ingot · modern museum photograph',
    rightsLabel: 'Zunkir · 2026 · CC BY-SA 4.0 · resized and compressed',
    sourceIds: ['source.exchange.ingot-photo', 'source.exchange.pulak-2008'], visualBriefRef: lifecycle, reviewStatus: 'approved',
  },
];

export const exchangeLocatorVisual: LessonModule = {
  id: 'module.exchange.locator', type: 'historical-map', eyebrow: 'Place & landscape', title: 'From the Gulf to Turkey and Cyprus',
  body: 'The lesson moves around the Middle East and the eastern Mediterranean. Ships sailed down the Gulf to Bahrain for copper from Oman. Donkey caravans carried tin from Assur, in Iraq, to Kanesh, in the middle of Turkey. Much later, a ship loaded with copper from Cyprus sank off Uluburun.',
  mediaId: 'media.exchange.locator-map', periodLabel: 'c. 2300–1300 BCE', focusPlace: 'The Middle East and the eastern Mediterranean', modernContext: 'Present-day Iraq, Turkey, Bahrain, Oman and Cyprus',
  accessibleSummary: 'Kanesh is in central Turkey. Assur is in northern Iraq on the Tigris, and Ur is in southern Iraq near the head of the Persian Gulf. Bahrain is an island in the Gulf, and the copper mines of Oman lie in the mountains at the Gulf’s southeastern end. Cyprus is an island in the eastern Mediterranean, and the Uluburun wreck lies off Turkey’s south coast, west of Cyprus. Tin came from lands far to the east, beyond the right edge of the map. An inset places the whole area where Africa, Europe and Asia meet.',
  compactLabel: 'Modern coastlines and site points · no routes or borders',
  coordinateNote: 'Natural Earth modern relief, land and lake data; site points from Wikidata and Pleiades, cross-checked with OpenStreetMap. The Oman and Cyprus copper mines and the Uluburun wreck are approximate (hollow markers).',
  uncertaintyNote: 'Points mark places the lesson names, not the routes between them. The map draws no routes, because the exact roads and sea lanes are not known, and nobody knows exactly which mines the tin came from.',
  depictionStatus: 'illustrative-reconstruction',
  claimIds: ['claim.exchange.gulf-route', 'claim.exchange.assur-merchants', 'claim.exchange.uluburun-wreck', 'claim.exchange.cyprus-copper', 'claim.exchange.tin-origin'],
  sourceIds: ['source.exchange.map-relief', 'source.exchange.map-vectors', 'source.exchange.map-sites', 'source.exchange.met-first-cities-2003', 'source.exchange.dercksen-2022', 'source.exchange.pulak-2008'],
};

export const exchangeEaNasirVisual: LessonModule = {
  id: 'module.exchange.ea-nasir-evidence', type: 'evidence', title: 'The customer’s letter', artifactLabel: 'Letter to Ea-nasir · British Museum 131236',
  body: 'This is the customer’s letter itself, found in Ea-nasir’s house. Every line of wedge-shaped writing is part of the complaint, and it carries on around the edge of the tablet.',
  mediaId: 'media.exchange.ea-nasir-letter', layout: 'stacked',
  scaleNote: 'Modern museum photograph. The tablet is about the size of a phone and was written around 1750 BCE.',
  claimIds: ['claim.exchange.ea-nasir-trader', 'claim.exchange.nanni-letter'], sourceIds: ['source.exchange.ea-nasir-photo', 'source.exchange.cdli-uet5-81', 'source.exchange.moshenska-2026'],
};

export const exchangeEnvelopeVisual: LessonModule = {
  id: 'module.exchange.envelope-evidence', type: 'evidence', title: 'A letter and its clay envelope', artifactLabel: 'Merchant’s letter with its envelope · probably from Kanesh · Metropolitan Museum of Art 1983.135.4',
  body: 'A merchant’s letter to his family, with the clay envelope that held it. The tiny figures on the envelope were pressed in by rolling the sender’s seal across the wet clay.',
  mediaId: 'media.exchange.kanesh-envelope', layout: 'stacked',
  scaleNote: 'Modern museum photograph. Each piece is about 5 cm across, small enough to fit in a hand.',
  lookHere: [
    { label: 'The envelope', detail: 'On the left, the rolled seal left rows of little figures across the clay. Writing on the envelope named the people the letter was for.', sourceIds: ['source.exchange.met-letter-case'] },
    { label: 'The letter', detail: 'In the middle, the letter itself, with lines of writing on both sides.', sourceIds: ['source.exchange.met-letter-case'] },
    { label: 'Inside the envelope', detail: 'On the right, the broken inside of the envelope still shows where the letter lay.', sourceIds: ['source.exchange.met-letter-case'] },
  ],
  claimIds: ['claim.exchange.envelopes', 'claim.exchange.seal-use'], sourceIds: ['source.exchange.met-envelope-photo', 'source.exchange.met-letter-case'],
};

export const exchangeIngotVisual: LessonModule = {
  id: 'module.exchange.ingot-evidence', type: 'evidence', title: 'One of the copper slabs', artifactLabel: 'Copper ingot from the Uluburun wreck · Bodrum Museum of Underwater Archaeology',
  body: 'This is one of the copper slabs from the Uluburun ship. Look for the four corners that stick out: these were the “ears” the sponge diver saw.',
  mediaId: 'media.exchange.uluburun-ingot', layout: 'stacked',
  scaleNote: 'Modern museum photograph. The ship carried 354 slabs of copper like this one, about ten tons in all.',
  claimIds: ['claim.exchange.uluburun-metal', 'claim.exchange.uluburun-discovery'], sourceIds: ['source.exchange.ingot-photo', 'source.exchange.pulak-2008', 'source.exchange.ina-uluburun'],
};

export const exchangeIngotCard: KnowledgeCard = {
  id: 'card.exchange.uluburun-ingot', title: 'Copper Ingot from Uluburun', category: 'artifact', cardClass: 'witness',
  date: { startYear: -1335, endYear: -1305, display: 'c. 1320 BCE', approximate: true }, place: 'Off Uluburun · south coast of Turkey',
  significance: 'One of 354 copper slabs carried, with a ton of tin, by a ship that sank around 1320 BCE.',
  revealTitle: 'Half of a bronze recipe', revealBody: 'Copper mined on Cyprus, packed with tin from far away in one part tin to ten parts copper: one ship carried both metals of bronze across the sea.',
  depictionLabel: 'Surviving copper ingot · modern museum photograph',
  facts: ['The ship carried about ten tons of copper in 354 slabs.', 'Tests show slabs of this shape were made from copper mined on Cyprus.', 'It sailed with nearly one ton of tin, the mix for bronze.', 'A sponge diver found the wreck in 1982 and described “biscuits with ears”.'],
  lessonIds: [lessonId], sourceIds: ['source.exchange.pulak-2008', 'source.exchange.oxalid', 'source.exchange.ingot-photo'],
  mediaId: 'media.exchange.uluburun-ingot', unlockLessonId: lessonId,
  recallPrompt: 'Why did one ship carry both copper and tin?',
};
