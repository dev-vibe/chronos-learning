import type { KnowledgeCard, LessonModule, MediaAsset, Source } from '../../src/domains/contracts';
import { mediaLocator } from '../shared/media-locator';

const lifecycle = 'docs/research/shang-power-bronze-and-oracle-bones.md#image-lifecycle';
const lessonId = 'lesson.china.shang-bronze-and-writing';
const reviewed = { accessedOn: '2026-12-12', reviewStatus: 'reviewed' } as const;

export const shangMediaSources: Source[] = [
  {
    id: 'source.shang.neighborhood', title: 'Life in the City: An Anyang Neighborhood',
    publisher: 'Smithsonian National Museum of Asian Art',
    url: 'https://asia.si.edu/explore-art-culture/interactives/life-in-the-city-an-anyang-neighborhood/',
    accessedOn: '2026-12-15', reviewStatus: 'reviewed',
    licenseOrUse: 'Archaeological context only. No photographs or site plans reproduced.',
  },
  {
    ...reviewed, id: 'source.shang.owl-photo', title: 'Bronze Owl-Shaped Zun with Inscriptions of Fu Hao, National Museum of China',
    publisher: 'Windmemories / Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:20260408_Bronze_Owl-Shaped_Zun_with_Inscriptions_of_Fu_Hao,_National_Museum_of_China.jpg',
    licenseOrUse: 'Windmemories, 2026. CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/ · resized and compressed.',
  },
  {
    ...reviewed, id: 'source.shang.figure-photo', title: '三星堆出土文物45 (Bronze in Sanxingdui)',
    publisher: '陳寅恪 / Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:三星堆出土文物45.png',
    licenseOrUse: '陳寅恪, 2023. CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/ · resized and compressed.',
  },
  {
    ...reviewed, id: 'source.shang.shell-photo', title: 'Shang dynasty inscribed tortoise plastron, Heji 4264r',
    publisher: 'BabelStone / Wikimedia Commons', url: 'https://commons.wikimedia.org/wiki/File:Shang_dynasty_inscribed_tortoise_plastron.jpg',
    licenseOrUse: 'BabelStone. CC BY-SA 3.0, https://creativecommons.org/licenses/by-sa/3.0/ · resized and compressed.',
  },
  {
    ...reviewed, id: 'source.shang.terrain', title: 'Natural Earth 1:50m shaded relief, land and lakes',
    publisher: 'Natural Earth contributors', url: 'https://www.naturalearthdata.com/downloads/50m-raster-data/50m-cross-blend-hypso/',
    licenseOrUse: 'Public domain. Modern relief and coastline data; versions and checksums in scripts/media/shang-map.mjs.',
  },
  {
    ...reviewed, id: 'source.shang.yin-location', title: 'Yin Xu, palace and royal ancestral shrines area, 1114-001',
    publisher: 'UNESCO World Heritage Centre', url: 'https://whc.unesco.org/en/list/1114/maps/',
    licenseOrUse: 'Coordinate facts only. No map reproduced.',
  },
  {
    ...reviewed, id: 'source.shang.shu-location', title: 'Archaeological Sites of the Ancient Shu State, Sanxingdui site, 5816',
    publisher: 'National Commission of China for UNESCO', url: 'https://whc.unesco.org/en/tentativelists/5816/',
    licenseOrUse: 'Coordinate facts only. No map reproduced.',
  },
];

const mapSources = ['source.shang.terrain', 'source.shang.yin-location', 'source.shang.shu-location'];
const owlSources = ['source.shang.owl-photo', 'source.shang.nmc', 'source.shang.henan'];
const figureSources = ['source.shang.figure-photo', 'source.shang.li'];
const shellSources = ['source.shang.shell-photo', 'source.shang.ban'];
const owlLabel = 'Surviving bronze wine jar · modern museum photograph';

export const shangMedia: MediaAsset[] = [
  {
    id: 'media.shang.sunrise',
    locator: { provider: 'repository', path: '/images/optimized/shang/sunrise.optimized.jpg', width: 1600, height: 593 },
    alt: 'Two people carry baskets of pots down a busy road. Smoke rises from a kiln, and a footbridge crosses a canal toward more workshops.',
    depictionMode: 'evidence-based-reconstruction', depictionLabel: 'Anyang, c. 1200 BCE',
    sourceIds: ['source.shang.neighborhood', 'source.shang.jing', 'source.shang.yinxu', 'source.shang.anyang'],
    rightsLabel: 'Chronos · AI-generated historical reconstruction',
    visualBriefRef: lifecycle, reviewStatus: 'approved',
  },
  {
    id: 'media.shang.owl', locator: mediaLocator('media.shang.owl'),
    alt: 'A bronze owl seen from the side, with a curled beak, a spiral on its wing and a loop handle on its back. Its tail reaches the ground behind its feet.',
    depictionMode: 'evidence', depictionLabel: owlLabel, sourceIds: owlSources,
    rightsLabel: 'Windmemories · CC BY-SA 4.0 · resized and compressed',
    visualBriefRef: lifecycle, reviewStatus: 'approved',
  },
  {
    id: 'media.shang.locator', locator: mediaLocator('media.shang.locator'),
    alt: 'A box on the inset marks East Asia on the western side of the Pacific Ocean. Anyang lies in northern China. Sanxingdui is farther inland, southwest of Anyang.',
    depictionMode: 'map', depictionLabel: 'Illustrated locator · modern geography', sourceIds: mapSources,
    rightsLabel: 'Chronos · Natural Earth public domain geography · site coordinates from UNESCO records',
    visualBriefRef: lifecycle, reviewStatus: 'approved',
  },
  {
    id: 'media.shang.figure', locator: mediaLocator('media.shang.figure'),
    alt: 'A green bronze figure kneels with hands together. A tall bronze jar with a broken, flaring rim rests on a flat support above the figure’s head.',
    depictionMode: 'evidence', depictionLabel: 'Surviving bronze figure and jar · modern museum photograph', sourceIds: figureSources,
    rightsLabel: '陳寅恪 · CC BY-SA 4.0 · resized and compressed',
    visualBriefRef: lifecycle, reviewStatus: 'approved',
  },
  {
    id: 'media.shang.shell', locator: mediaLocator('media.shang.shell'),
    alt: 'A pale turtle shell with dark lines of carved signs running down its left and right edges. Thin cracks cross the surface between them.',
    depictionMode: 'evidence', depictionLabel: 'Surviving inscribed turtle shell · modern photograph', sourceIds: shellSources,
    rightsLabel: 'BabelStone · CC BY-SA 3.0 · resized and compressed',
    visualBriefRef: lifecycle, reviewStatus: 'approved',
  },
];

export const shangLocator: LessonModule = {
  id: 'module.shang.locator', type: 'historical-map', mediaId: 'media.shang.locator',
  eyebrow: 'Bronze working in two cities', title: 'Anyang and Sanxingdui',
  body: 'Find Anyang, where Fu Hao’s owls were buried. Follow the map southwest to Sanxingdui to see how another city used bronze.',
  periodLabel: 'Late Shang · around 1200 BCE', focusPlace: 'Anyang and Sanxingdui',
  modernContext: 'Both cities are in East Asia, in what is now China. Anyang is in the north. Sanxingdui lies far to its southwest, inland from the Pacific Ocean.',
  accessibleSummary: 'The inset locates the eastern coast of Asia. From Anyang on the plain in northern China, travel south and west to reach Sanxingdui in the Sichuan Basin.',
  compactLabel: 'Modern coastline · no kingdom borders shown',
  coordinateNote: 'The points use the locations of the palace area at Yin Xu and the Sanxingdui site in UNESCO records.',
  uncertaintyNote: 'The box shows the area enlarged on the map. We don’t know exactly where Shang rule ended.',
  depictionStatus: 'illustrative-reconstruction', claimIds: ['claim.shang.period', 'claim.shang.figure', 'claim.shang.regions', 'claim.shang.owls'],
  sourceIds: [...mapSources, 'source.shang.yinxu', 'source.shang.li', 'source.shang.henan'],
};

export const shangOwl: LessonModule = {
  id: 'module.shang.owl-photo', type: 'evidence', mediaId: 'media.shang.owl', layout: 'side-by-side',
  title: 'The owl’s handle and tail', artifactLabel: 'Wine jar from Fu Hao’s tomb · National Museum of China',
  body: 'Follow the curve of the handle down the owl’s back. Below it, the tail reaches all the way to the ground. Together with the feet, it holds the jar upright.',
  scaleNote: 'This side view shows the lid. Fu Hao’s name is inside the jar, out of sight.',
  claimIds: ['claim.shang.owls', 'claim.shang.identification'], sourceIds: owlSources,
};

export const shangFigure: LessonModule = {
  id: 'module.shang.figure-photo', type: 'evidence', mediaId: 'media.shang.figure', layout: 'side-by-side',
  title: 'A jar above a kneeling figure', artifactLabel: 'Bronze figure and jar · Sanxingdui, Pit 3',
  body: 'How does the figure hold up the jar? Look at the hands. They’re together in front of the body, well below the jar. The jar rests on a flat support on top of the head.',
  claimIds: ['claim.shang.figure', 'claim.shang.regions'], sourceIds: figureSources,
};

export const shangShell: LessonModule = {
  id: 'module.shang.shell-photo', type: 'evidence', mediaId: 'media.shang.shell', layout: 'side-by-side',
  title: 'Writing on a turtle shell', artifactLabel: 'Turtle shell · National Museum of China, Heji 4264r',
  body: 'Look for the writing down each side and the thin cracks between the two rows. This shell records a different question from the one about wine. The king asked whether something bad would happen to a nobleman, a man of high rank.',
  scaleNote: 'The short strokes beside the writing are numbers. They helped people keep track of repeated tests.',
  claimIds: ['claim.shang.shell', 'claim.shang.cracks', 'claim.shang.script'], sourceIds: shellSources,
};

export const shangOwlCard: KnowledgeCard = {
  id: 'card.shang.bronze-owl', title: 'Fu Hao’s Bronze Owl', category: 'artifact', cardClass: 'witness',
  date: { startYear: -1250, endYear: -1200, display: 'Around 1200 BCE', approximate: true },
  place: 'Anyang · northern China', mediaId: 'media.shang.owl', depictionLabel: owlLabel,
  significance: 'A wine jar shaped like an owl connects a royal family’s ceremonies with the work of ruling a kingdom.',
  revealTitle: 'The name inside the owl',
  revealBody: 'Inside this owl is the name of a woman who led both ceremonies and soldiers. On an oracle bone, her name appears in a question about going to war.',
  facts: [
    'Archaeologists found two bronze owls in one tomb in 1976.',
    'Both jars have Fu Hao’s name inside.',
    'A smaller owl decorates the tail of this one.',
    'Even empty, this jar weighs nearly 37 pounds.',
  ],
  recallPrompt: 'Why would a Shang king offer wine to relatives who had died?',
  lessonIds: [lessonId], unlockLessonId: lessonId, sourceIds: [...owlSources, 'source.shang.anyang', 'source.shang.jing', 'source.shang.owl-measurements', 'source.shang.eno', 'source.shang.chaffin'],
};
