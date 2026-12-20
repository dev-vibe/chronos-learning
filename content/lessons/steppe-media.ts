import type { KnowledgeCard, LessonModule, MediaAsset } from '../../src/domains/contracts';
import { mediaLocator } from '../shared/media-locator';

const lifecycle = 'docs/research/steppe-mobility-and-the-chariot.md#image-lifecycle';
const transport = ['source.steppe.pits', 'source.steppe.spread', 'source.steppe.critique'];
const ancestry = ['source.steppe.anatolia'];
const reconstruction = {
  depictionMode: 'evidence-based-reconstruction', depictionLabel: 'Historical reconstruction',
  rightsLabel: 'Chronos · AI-generated reconstruction', visualBriefRef: lifecycle, reviewStatus: 'approved',
} as const;

export const steppeMedia: MediaAsset[] = [
  {
    ...reconstruction, id: 'media.steppe.hero', locator: mediaLocator('media.steppe.hero'),
    alt: 'A herder follows horned cattle down a grassy slope. A line of low roofs stands across the river.',
    depictionLabel: 'A Bronze Age river valley', visualBriefRef: 'docs/research/chronos-heroes.md#scene-20',
    sourceIds: ['source.steppe.banks', 'source.steppe.valley', 'source.steppe.pits'],
  },
  {
    ...reconstruction, id: 'media.steppe.wagon', locator: mediaLocator('media.steppe.wagon'),
    alt: 'Two oxen pull a wagon piled high with bundles and sacks. The two wheels on this side are solid wooden discs.',
    sourceIds: ['source.steppe.pits'],
  },
  {
    ...reconstruction, id: 'media.steppe.team', locator: mediaLocator('media.steppe.team'),
    alt: 'A driver stands behind two horses running side by side. Grass shows through the gaps between the spokes of the near wheel.',
    sourceIds: transport,
  },
  {
    id: 'media.steppe.lines', locator: mediaLocator('media.steppe.lines'),
    alt: 'Scientists found two maternal lines in the earlier sample of horse bones and fourteen in the later sample.',
    depictionMode: 'diagram', depictionLabel: 'Horse DNA · Anatolia and the southern Caucasus',
    sourceIds: ancestry, rightsLabel: 'Chronos diagram · Data from Guimaraes and colleagues, 2020',
    visualBriefRef: lifecycle, reviewStatus: 'approved',
  },
];

export const wheelComparison: LessonModule = {
  id: 'module.steppe.compare', type: 'evidence', layout: 'stacked',
  title: 'Wagon and chariot wheels', mediaId: 'media.steppe.wagon',
  artifactLabel: 'Ox wagon · Reconstruction',
  body: 'Look at one of the ox wagon’s wheels. Where the chariot has gaps, the wagon has a solid disc of wood. Which vehicle would you choose to carry all those sacks?',
  comparison: {
    mediaId: 'media.steppe.team', label: 'Horse-drawn chariot.',
    detail: 'Here you can see the grass right through the wheel. The spokes connect the center to the rim.',
    sourceIds: transport,
  },
  scaleNote: 'These drawings show how the vehicles might have looked. The artist imagined the drivers and their loads.',
  claimIds: ['claim.steppe.transport', 'claim.steppe.work', 'claim.steppe.spokes'], sourceIds: transport,
};

export const horseLines: LessonModule = {
  id: 'module.steppe.lines', type: 'evidence', layout: 'stacked',
  title: 'Horse families in the DNA', mediaId: 'media.steppe.lines',
  artifactLabel: 'Anatolia and the southern Caucasus · Around 2000 BCE',
  body: 'Each branch stands for one family line passed down by mothers. Ten horses from the same line would still count as just one branch.',
  scaleNote: 'The two groups of bones came from different times. Neither group tells us how many horses lived there.',
  claimIds: ['claim.steppe.mares'], sourceIds: ancestry,
};

const lessonId = 'lesson.steppe.chariots-and-mobility';

export const chariotCard: KnowledgeCard = {
  id: 'card.steppe.chariot', title: 'The horse-drawn chariot', category: 'invention', cardClass: 'breakthrough',
  date: { startYear: -2100, endYear: -1800, display: 'Around 2000 BCE', approximate: true },
  place: 'Grasslands east of the southern Ural Mountains', mediaId: 'media.steppe.team',
  depictionLabel: 'Historical reconstruction',
  significance: 'Light wheels and a trained pair of horses let a driver travel fast.',
  revealTitle: 'The horse-drawn chariot',
  revealBody: 'You traced the king’s ride back to two jobs. A wheel maker built a light wheel with spokes. A herder taught two horses to pull together.',
  facts: [
    'Two pits in a grave may once have held wheels.',
    'At another cemetery, even the spokes left marks in the ground.',
    'A wheel with gaps between its spokes took less wood to make than a solid one of the same size.',
  ],
  recallPrompt: 'What would happen if only one horse started to pull?',
  lessonIds: [lessonId], unlockLessonId: lessonId, sourceIds: [...transport, 'source.steppe.sailor'],
};
