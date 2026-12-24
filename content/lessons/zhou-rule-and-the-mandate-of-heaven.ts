import type { Claim, KnowledgeCard, Lesson, LessonModule, MediaAsset, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';

import { mediaLocator } from '../shared/media-locator';

const lessonId = 'lesson.china.zhou-mandate-and-order';

const sources: Source[] = [
  {
    id: "source.zhou.region",
    title: "Shang and Zhou Dynasties: The Bronze Age of China",
    publisher: "Department of Asian Art, The Metropolitan Museum of Art, 2004",
    url: "https://www.metmuseum.org/essays/shang-and-zhou-dynasties-the-bronze-age-of-china",
    licenseOrUse: "Research and paraphrase only. Opening section on Henan, the Yellow River, Zhou origins upstream and Western Zhou dates. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.zhou.owl",
    title: "“妇好”青铜鸮尊 • Bronze owl vessel of Fu Hao",
    publisher: "National Museum of China",
    url: "https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250872.shtml",
    licenseOrUse: "Research and paraphrase only. Object description, first two paragraphs. Two found in her tomb, with the name inside the rim of the catalogued vessel. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.zhou.li",
    title: "Li vessel (gui)",
    publisher: "Su Qiang, National Museum of China",
    url: "https://en.chnmuseum.cn/collections_577/collection_highlights_608/201911/t20191121_172589.html",
    licenseOrUse: "Research and paraphrase only. Object JC4131. Shape, use, four lines and the conquest account inside the base. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.zhou.memory",
    title: "The Beginning of Cultural Memory Production in China and the Memory Policy of the Zhou Royal House During the Western Zhou Period",
    publisher: "Maria Khayutina, Early China, 2021",
    url: "https://www.cambridge.org/core/journals/early-china/article/beginning-of-cultural-memory-production-in-china-and-the-memory-policy-of-the-zhou-royal-house-during-the-western-zhou-period/F63EFDF78EAE29A923ADA7D597B85F43",
    licenseOrUse: "Research and paraphrase only. Passage on the conquest and revolt, JC4131 and the section on the two tripods of Yu, notes 102–120. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.zhou.yu",
    title: "大盂鼎 • The Great Yu cauldron",
    publisher: "National Museum of China",
    url: "https://www.chnmuseum.cn/portals/0/web/zt/202106dayuding/",
    licenseOrUse: "Research and paraphrase only. Object JC2837. 铭文释读, command to Yu, gifts, counts of people and dedication. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.zhou.vessel",
    title: "“Yu” Bronze Ding",
    publisher: "National Museum of China",
    url: "https://en.chnmuseum.cn/collections_577/collection_highlights_608/artifacts_handed___down_from_ancient_times_612/201911/t20191121_172610.html",
    licenseOrUse: "Research and paraphrase only. Object JC2837. Dimensions, legs, inner inscription and discussion of lines 1–19. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.zhou.order",
    title: "Time out of Joint: Uses of the Past from the Western Zhou to the Early Warring States",
    publisher: "Vincent S. Leung, Cambridge University Press, 2019",
    url: "https://www.cambridge.org/core/books/politics-of-the-past-in-early-china/time-out-of-joint/64EA64CE425951C77D90340A7F5AE534",
    licenseOrUse: "Research and paraphrase only. Section on the Western Zhou, both translated parts of the Da Yu ding, beginning in the ninth month and ending with year 23. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.zhou.ode",
    title: "Selection from the Classic of Odes: King Wen (Ode 235)",
    publisher: "Asia for Educators, Columbia University, from Sources of Chinese Tradition, vol. 1, p. 38",
    url: "https://afe.easia.columbia.edu/ps/china/classic_of_odes_king_wen.pdf",
    licenseOrUse: "Research and paraphrase only. Introduction and stanzas 1, 4 and 7 on the change of rulers and the risk to the Zhou. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  }
];

const claims: Claim[] = [
  {
    id: "claim.zhou.pot",
    statement: "Yu commissioned a three-legged bronze cauldron just over a meter tall in honor of an ancestor. Nineteen lines of writing inside record royal orders and gifts.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.zhou.vessel",
      "source.zhou.yu",
      "source.zhou.order"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.charge",
    statement: "A Zhou king told Yu that Shang officials had lost their dynasty its mandate through excessive drinking. He described this as something he had heard.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.zhou.yu",
      "source.zhou.order",
      "source.zhou.memory"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.gift",
    statement: "One gift recorded on the cauldron is a separate jar of aromatic wine for a ritual offering.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.zhou.order",
      "source.zhou.vessel",
      "source.zhou.yu"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.owl",
    statement: "A bronze owl from the tomb of Fu Hao bears her name inside. Two owl vessels came from this Shang tomb.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.zhou.owl"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.war",
    statement: "About 1046 BCE, King Wu of Zhou defeated Shang in northern China. The Zhou came from farther up the Yellow River. The Western Zhou period lasted until about 771 BCE.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: [
      "source.zhou.region",
      "source.zhou.memory",
      "source.zhou.li"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.bowl",
    statement: "Four lines inside Li’s square-based bronze food bowl commemorate King Wu’s victory against Shang.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.zhou.li",
      "source.zhou.memory"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.li",
    statement: "Li took part in King Wu’s campaign and was rewarded by the king.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: [
      "source.zhou.memory"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.revolt",
    statement: "A surviving account describes rebellion and renewed fighting after King Wu died.",
    kind: "later-tradition",
    certainty: "moderate",
    sourceIds: [
      "source.zhou.memory"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.mandate",
    statement: "In the speech recorded for Yu, the king says Heaven granted the right to rule to King Wen, whose successor King Wu established Zhou power. The king invokes Wen as his model.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.zhou.order",
      "source.zhou.memory",
      "source.zhou.yu"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.work",
    statement: "The king instructed Yu, a leader from a prominent family, to advise the court, help command troops and help decide disputes and punishments.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: [
      "source.zhou.memory",
      "source.zhou.order"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.people",
    statement: "The grant list includes a chariot, horses and groups of people, including one group of 659.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.zhou.yu",
      "source.zhou.vessel"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.offering",
    statement: "Ritual wine was compatible with a royal warning against officials getting drunk.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: [
      "source.zhou.order",
      "source.zhou.memory",
      "source.zhou.vessel"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.song",
    statement: "A poem about King Wen celebrates the new mandate, recalls Shang descendants bowing to Zhou and warns that the mandate could end with the people addressed.",
    kind: "later-tradition",
    certainty: "high",
    sourceIds: [
      "source.zhou.ode"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.zhou.risk",
    statement: "The royal story justified Zhou rule and made conduct a condition of keeping it. Its warning applied to the winners too.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: [
      "source.zhou.ode",
      "source.zhou.order",
      "source.zhou.memory"
    ],
    reviewStatus: "reviewed"
  }
];

const prompts: UnderstandingPrompt[] = [
  {
    id: "prompt.zhou.warning",
    lessonId,
    kind: "supported-selection",
    required: true,
    question: "A poem celebrates the Zhou victory. Why does it tell the winners to remember what happened to the Shang?",
    options: [
      {
        id: "option.zhou.return",
        label: "The Shang were getting ready to fight again.",
        feedback: "Read the end of the poem in “A warning for the Zhou”. Whose actions does the poet ask the winners to worry about?"
      },
      {
        id: "option.zhou.risk",
        label: "Heaven might choose a different family next.",
        feedback: "The poem warns the Zhou that Heaven’s trust could run out in their own lifetime."
      },
      {
        id: "option.zhou.permission",
        label: "The Zhou still needed Heaven’s permission to take power.",
        feedback: "Go back to “A warning for the Zhou”. What has Heaven already given the winners when the poem begins?"
      }
    ],
    bestOptionId: "option.zhou.risk",
    hint: "Read “A warning for the Zhou”. What did the Shang once have that the Zhou now had?",
    explanation: "The poem opens by celebrating the right Heaven gave the Zhou to rule. It warns them they could lose that right just as the Shang did."
  },
  {
    id: "prompt.zhou.blame",
    lessonId,
    kind: "concise-explanation",
    required: true,
    minimumResponseLength: 20,
    question: "Suppose Yu punished someone unfairly. Who would you blame more, Yu or the king who gave him the job? Give one reason from the story in a sentence or two.",
    hint: "Compare Yu’s job in “Yu’s new powers” with the king’s complaint in “Wine at a ceremony”. Try starting with “I’d blame ___ more because ___.”",
    explanation: "Yu had a say in punishments, so he could be held responsible for how he used that power. The king chose Yu and said a whole ruling family could lose its right to rule over the actions of its officials. Accept either view or a shared responsibility with a reason from the story."
  }
];

const reviewed = { accessedOn: '2026-12-24', reviewStatus: 'reviewed' } as const;
const mapSources = ['source.zhou.earth','source.zhou.region','source.zhou.plain','source.zhou.center','source.zhou.yinxu'];
const potSources = ['source.zhou.photo','source.zhou.vessel','source.zhou.yu'];
const writingSources = ['source.zhou.rubbing','source.zhou.yu','source.zhou.vessel','source.zhou.order'];
sources.push(
  { ...reviewed, id: 'source.zhou.earth', title: 'Land polygons and river centerlines', publisher: 'Natural Earth · v5.1.2',
    url: 'https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson', licenseOrUse: 'Public domain. 1:50m land and modern Huang river segments with 1:110m land for the inset.' },
  { ...reviewed, id: 'source.zhou.plain', title: 'Zhouyuan, origin of China’s ritual and music civilization', publisher: 'Science and Technology Daily, July 2025',
    url: 'https://ie.china-embassy.gov.cn/chn/zagx/kjjl/202508/P020250808780253502975.pdf', licenseOrUse: 'Research only. Zhouyuan near Fufeng and Qishan as a regional anchor for early Zhou settlements.' },
  { ...reviewed, id: 'source.zhou.center', title: 'Zhouyuan Site · Q198067', publisher: 'Wikidata',
    url: 'https://www.wikidata.org/wiki/Q198067', licenseOrUse: 'CC0 coordinates for the center of a diffuse regional marker. Cross-checked against the area in the Zhouyuan report.' },
  { ...reviewed, id: 'source.zhou.yinxu', title: 'Yin Xu', publisher: 'UNESCO World Heritage Centre',
    url: 'https://whc.unesco.org/en/list/1114/', licenseOrUse: 'Location of the late Shang capital near Anyang as a regional anchor. No UNESCO map reproduced.' },
  { ...reviewed, id: 'source.zhou.photo', title: '“Yu” Bronze Ding 02, National Museum of China', publisher: 'Windmemories · Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:20251026_%22Yu%22_Bronze_Ding_02.jpg', licenseOrUse: 'Windmemories, 26 October 2025. Resized and compressed under CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/.' },
  { ...reviewed, id: 'source.zhou.rubbing', title: '大盂鼎全形拓 · full-form rubbing of the Da Yu ding, Qing dynasty', publisher: '陳寅恪 · Wikimedia Commons',
    url: 'https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E7%9B%82%E9%BC%8E_1.png', licenseOrUse: 'Photograph of a rubbing shown at Shanghai Museum, 2023. Resized and compressed under CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/.' },
);
const credit = { visualBriefRef: 'docs/research/zhou-rule-and-the-mandate-of-heaven.md#image-lifecycle', reviewStatus: 'approved' } as const;
const potLabel = 'Yu’s cauldron · museum photograph';
const media: MediaAsset[] = [
  { ...credit, id: 'media.zhou.hero', locator: mediaLocator('media.zhou.hero'),
    alt: 'A king addresses Yu. A covered jar stands nearby.',
    depictionMode: 'evidence-based-reconstruction', depictionLabel: 'Imagined audience with the Zhou king',
    rightsLabel: 'Chronos · AI-generated historical reconstruction', sourceIds: ['source.zhou.yu','source.zhou.order','source.zhou.vessel'] },
  { ...credit, id: 'media.zhou.locator', locator: mediaLocator('media.zhou.locator'),
    alt: 'Two soft marks on a map of northern China show the Zhou homeland in the west and the late Shang center farther east in the Yellow River basin.',
    depictionMode: 'map', depictionLabel: 'Modern river and coast', sourceIds: mapSources,
    rightsLabel: 'Chronos · Natural Earth public domain · Wikidata CC0' },
  { ...credit, id: 'media.zhou.cauldron', locator: mediaLocator('media.zhou.cauldron'),
    alt: 'A bronze pot towers on three thick legs. Two tall handles rise above its rim and a band of patterned bronze runs around the top.',
    depictionMode: 'evidence', depictionLabel: potLabel, sourceIds: potSources, rightsLabel: 'Windmemories · CC BY-SA 4.0 · resized' },
  { ...credit, id: 'media.zhou.inside', locator: mediaLocator('media.zhou.inside'),
    alt: 'A paper rubbing shows rows of pale signs running down the inside of the bronze pot between its two handles.',
    depictionMode: 'evidence', depictionLabel: 'Photograph of a later rubbing', sourceIds: writingSources,
    rightsLabel: '陳寅恪 · CC BY-SA 4.0 · resized' },
];
const locator: LessonModule = {
  id: 'module.zhou.locator', type: 'historical-map', mediaId: 'media.zhou.locator',
  eyebrow: 'Northern China', title: 'Two homes in the Yellow River valley',
  body: 'Find the Shang center in the east. The Zhou homeland lay farther west, upstream in the same river system.',
  periodLabel: 'Around 1046 BCE', focusPlace: 'Zhou and Shang centers',
  modernContext: 'Both places are in northern China, in East Asia. The Yellow River flows east to the sea.',
  accessibleSummary: 'In northern China, early Zhou settlements lay in the west. The last Shang capital lay farther east, closer to the coast.',
  compactLabel: 'Modern river and coast', coordinateNote: 'The box shows the area enlarged on the map. The shaded spots show broad areas.',
  uncertaintyNote: 'The river line shows the modern course. Its ancient bends are uncertain.',
  depictionStatus: 'illustrative-reconstruction', claimIds: ['claim.zhou.war'], sourceIds: mapSources,
};
const cauldron: LessonModule = {
  id: 'module.zhou.pot-photo', type: 'evidence', mediaId: 'media.zhou.cauldron', layout: 'side-by-side',
  title: 'Where did all those words fit?', artifactLabel: 'Yu’s cauldron · National Museum of China',
  body: 'Look just below the handles. You can see a band of decoration all the way across the front. To read the king’s words you’d have to lean over the rim.',
  claimIds: ['claim.zhou.pot'], sourceIds: potSources,
};
const inscription: LessonModule = {
  id: 'module.zhou.writing', type: 'evidence', mediaId: 'media.zhou.inside', layout: 'stacked',
  title: 'Looking inside the pot', artifactLabel: 'Paper rubbing · Shanghai Museum exhibition',
  body: 'Find the same two handles here. Between them you can see part of the king’s message. Follow one column of pale signs from top to bottom.',
  scaleNote: 'This is a rubbing, a copy made on paper long after Yu lived. The writing on the bronze itself is much older.',
  claimIds: ['claim.zhou.pot','claim.zhou.charge','claim.zhou.gift'], sourceIds: writingSources,
};
const card: KnowledgeCard = {
  id: 'card.zhou.cauldron', title: 'Yu’s Bronze Cauldron', category: 'artifact', cardClass: 'witness',
  date: {startYear: -1046, endYear: -771, approximate: true, display: 'About 1046–771 BCE'}, place: 'Northern China',
  mediaId: 'media.zhou.cauldron', depictionLabel: potLabel,
  significance: 'A king used the fall of the Shang to warn one official how much depended on his work.',
  revealTitle: 'Yu’s bronze cauldron', revealBody: 'You followed a king’s warning from the people who lost a kingdom to the family that won it.',
  facts: ['The pot stands over three feet tall on three legs.', 'Nineteen lines of writing run down the inside.', 'The king blamed drunken officials, then gave Yu wine for an offering.', 'Yu had to help lead troops and settle disputes.'],
  recallPrompt: 'Why might the Zhou fear losing Heaven’s trust too?',
  lessonIds: [lessonId], unlockLessonId: lessonId, sourceIds: [...potSources, 'source.zhou.order','source.zhou.memory','source.zhou.ode'],
};

const sections: Lesson['sections'] = [
  {
    id: "section.zhou.pot",
    heading: "The king’s gift to Yu",
    purpose: "Introduce the power of a royal appointment through the gift paradox.",
    modules: [
      {
        id: "module.zhou.jar",
        type: "prose",
        body: "A king in northern China was giving an official named [[Yu]] a big job. First he told Yu how the last rulers had lost their kingdom. The king said he’d heard that their officials had drunk too much wine.\n\nThen the king gave Yu a jar of wine.",
        claimIds: [
          "claim.zhou.pot",
          "claim.zhou.charge",
          "claim.zhou.gift",
          "claim.zhou.work"
        ],
        sourceIds: [
          "source.zhou.vessel",
          "source.zhou.yu",
          "source.zhou.order",
          "source.zhou.memory"
        ]
      },
      {
        id: "module.zhou.inside",
        type: "prose",
        body: "Yu had the king’s words cast in bronze, inside a pot with three legs called a [[cauldron]]. The pot stands over three feet tall. Read down the nineteen lines inside it and you’ll find both the warning and the gift.",
        claimIds: [
          "claim.zhou.pot",
          "claim.zhou.gift",
          "claim.zhou.charge",
          "claim.zhou.mandate"
        ],
        sourceIds: [
          "source.zhou.vessel",
          "source.zhou.yu",
          "source.zhou.order",
          "source.zhou.memory"
        ]
      },
      cauldron,
      inscription,
      {
        id: "guess.zhou.job",
        type: "guess",
        question: "Why might a king bring up the last rulers’ mistakes when giving someone power?",
        sentenceStarter: "Maybe the king wanted Yu to",
        payoffModuleId: "module.zhou.stakes",
        claimIds: [
          "claim.zhou.charge",
          "claim.zhou.work",
          "claim.zhou.risk"
        ],
        sourceIds: [
          "source.zhou.yu",
          "source.zhou.order",
          "source.zhou.memory",
          "source.zhou.ode"
        ]
      }
    ]
  },
  {
    id: "section.zhou.battle",
    heading: "The Zhou victory over the Shang",
    purpose: "Separate the witnessed victory from the longer struggle for control.",
    modules: [
      {
        id: "module.zhou.river",
        type: "prose",
        body: "The rulers who lost their kingdom were the Shang. They too left words inside bronze vessels, even inside a pot shaped like an owl.\n\nThe [[Zhou]] came from farther up the Yellow River. Around 1046 BCE, their king, Wu, defeated the Shang.",
        claimIds: [
          "claim.zhou.owl",
          "claim.zhou.war"
        ],
        sourceIds: [
          "source.zhou.owl",
          "source.zhou.region",
          "source.zhou.memory",
          "source.zhou.li"
        ]
      },
      {
        id: "module.zhou.grain",
        type: "prose",
        body: "One man who went with King Wu had the victory recorded inside a bronze bowl for food. Imagine filling the bowl with rice. You’d cover up four lines of writing on the bottom.\n\nThose four lines tell of a victory. An old account tells of more fighting after King Wu died. People rose up against the Zhou, and the Zhou put down the revolt. Winning a battle was only the start of holding on to a kingdom.",
        claimIds: [
          "claim.zhou.bowl",
          "claim.zhou.li",
          "claim.zhou.revolt"
        ],
        sourceIds: [
          "source.zhou.li",
          "source.zhou.memory"
        ]
      },
      locator,
    ]
  },
  {
    id: "section.zhou.power",
    heading: "Yu’s new powers",
    purpose: "Explain how the mandate shaped an appointment and whose lives it affected.",
    modules: [
      {
        id: "module.zhou.grant",
        type: "prose",
        body: "By Yu’s time, a later Zhou king had an answer to a difficult question. Winning a battle gave his family power. What gave them the right to tell other people what to do?\n\nThe king told Yu that Heaven, a power greater than any king, had chosen the Zhou royal family to rule. That right to rule is called the [[Mandate of Heaven]].",
        claimIds: [
          "claim.zhou.mandate",
          "claim.zhou.risk",
          "claim.zhou.war"
        ],
        sourceIds: [
          "source.zhou.order",
          "source.zhou.memory",
          "source.zhou.yu",
          "source.zhou.ode",
          "source.zhou.region",
          "source.zhou.li"
        ]
      },
      {
        id: "module.zhou.orders",
        type: "prose",
        body: "The king needed help to run the kingdom. Yu led a powerful family. Now the king wanted him to help command troops, settle arguments and decide how to punish people. He also told Yu to give him advice.\n\nThe king gave Yu horses and a chariot. Then the list on the pot counts people the king put under Yu’s power. One group alone numbered 659. We know Yu’s name. For those 659 people we get a number.",
        claimIds: [
          "claim.zhou.work",
          "claim.zhou.people"
        ],
        sourceIds: [
          "source.zhou.memory",
          "source.zhou.order",
          "source.zhou.yu",
          "source.zhou.vessel"
        ]
      }
    ]
  },
  {
    id: "section.zhou.wine",
    heading: "Wine at a ceremony",
    purpose: "Resolve the apparent contradiction and attribute the warning.",
    modules: [
      {
        id: "module.zhou.offering",
        type: "prose",
        body: "And the wine? The king gave Yu a jar of fragrant wine for an offering, a gift made during a ceremony. Yu himself had the great bronze pot made to honor one of his ancestors.\n\nThe king’s complaint was that Shang officials got drunk while they had a kingdom to run. He blamed them for costing their rulers the trust of Heaven.",
        claimIds: [
          "claim.zhou.pot",
          "claim.zhou.charge",
          "claim.zhou.gift",
          "claim.zhou.offering"
        ],
        sourceIds: [
          "source.zhou.vessel",
          "source.zhou.yu",
          "source.zhou.order",
          "source.zhou.memory"
        ]
      },
      {
        id: "module.zhou.report",
        type: "prose",
        body: "How much does that explain about the war? The king was passing on a story he’d heard about the people his own family had defeated. The writing on the pot tells us exactly whom he blamed. How the Shang actually lost the battle is a harder question.",
        claimIds: [
          "claim.zhou.charge",
          "claim.zhou.mandate",
          "claim.zhou.risk"
        ],
        sourceIds: [
          "source.zhou.yu",
          "source.zhou.order",
          "source.zhou.memory",
          "source.zhou.ode"
        ]
      }
    ]
  },
  {
    id: "section.zhou.song",
    heading: "A warning for the Zhou",
    purpose: "Let a song turn the victory claim back on the victors.",
    modules: [
      {
        id: "module.zhou.verse",
        type: "prose",
        body: "An old poem about the Zhou victory starts out full of praise. Heaven has given the Zhou the right to rule. In the poem, even the children and grandchildren of the Shang rulers bow to them.\n\nThen the poet turns to the winners. Here’s the warning in our own words. Remember what Heaven once gave the Shang. Take care that your family’s turn to rule doesn’t end with you.",
        claimIds: [
          "claim.zhou.song",
          "claim.zhou.mandate"
        ],
        sourceIds: [
          "source.zhou.ode",
          "source.zhou.order",
          "source.zhou.memory",
          "source.zhou.yu"
        ]
      },
      {
        id: "module.zhou.stakes",
        type: "prose",
        body: "The story of the Shang was a warning for Yu. The king had just put hundreds of people under Yu’s command. In the story he told Yu, a king could lose a kingdom over what his officials did.\n\nThe Zhou said Heaven had chosen their family to rule. By their own reasoning, if they ruled badly, Heaven could take that right away from them too.",
        claimIds: [
          "claim.zhou.risk",
          "claim.zhou.work",
          "claim.zhou.charge",
          "claim.zhou.song",
          "claim.zhou.mandate"
        ],
        sourceIds: [
          "source.zhou.ode",
          "source.zhou.order",
          "source.zhou.memory",
          "source.zhou.yu"
        ]
      }
    ]
  },
  {
    id: "section.zhou.checks",
    heading: "The king and his officials",
    purpose: "Check the meaning of the warning and ask for a reasoned judgment.",
    modules: [
      {
        id: "module.zhou.warning",
        type: "prompt",
        promptId: "prompt.zhou.warning",
        claimIds: [],
        sourceIds: []
      },
      {
        id: "module.zhou.blame",
        type: "prompt",
        promptId: "prompt.zhou.blame",
        claimIds: [],
        sourceIds: []
      }
    ]
  }
];

const terms: Lesson['terms'] = [
  {
    id: "term.zhou.yu",
    label: "Yu",
    kind: "person",
    primarySectionId: "section.zhou.pot",
    definition: "A Zhou official who helped the king govern. His bronze pot records the king’s warning and gifts.",
    gloss: "Official who received the wine",
    featured: true,
    claimIds: [
      "claim.zhou.work",
      "claim.zhou.gift",
      "claim.zhou.pot"
    ],
    sourceIds: [
      "source.zhou.memory",
      "source.zhou.order",
      "source.zhou.vessel",
      "source.zhou.yu"
    ]
  },
  {
    id: "term.zhou.pot",
    label: "cauldron",
    kind: "thing",
    primarySectionId: "section.zhou.pot",
    definition: "A large pot. Yu’s bronze cauldron has three legs and nineteen lines of writing inside it.",
    featured: false,
    claimIds: [
      "claim.zhou.pot"
    ],
    sourceIds: [
      "source.zhou.vessel",
      "source.zhou.yu",
      "source.zhou.order"
    ]
  },
  {
    id: "term.zhou.zhou",
    label: "Zhou",
    kind: "people",
    primarySectionId: "section.zhou.battle",
    definition: "The people from farther up the Yellow River whose king defeated the Shang. Their rulers said Heaven had chosen them.",
    gloss: "People whose king defeated the Shang",
    featured: true,
    claimIds: [
      "claim.zhou.war",
      "claim.zhou.mandate"
    ],
    sourceIds: [
      "source.zhou.region",
      "source.zhou.memory",
      "source.zhou.li",
      "source.zhou.order",
      "source.zhou.yu"
    ]
  },
  {
    id: "term.zhou.mandate",
    label: "Mandate of Heaven",
    kind: "word",
    primarySectionId: "section.zhou.power",
    definition: "The right to rule that the Zhou said Heaven gave their family. They believed a ruling family could lose it.",
    gloss: "The right to rule that Heaven could take away",
    featured: true,
    claimIds: [
      "claim.zhou.mandate",
      "claim.zhou.risk"
    ],
    sourceIds: [
      "source.zhou.order",
      "source.zhou.memory",
      "source.zhou.yu",
      "source.zhou.ode"
    ]
  }
];

const lesson: Lesson = {
  id: lessonId, status: 'published', legacyAliases: [],
  title: 'Zhou Rule and the Mandate of Heaven',
  masthead: 'About 1046–771 BCE', place: 'Northern China',
  chronology: { startYear: -1046, endYear: -771, display: 'About 1046–771 BCE', approximate: true },
  significance: 'The Zhou had won a kingdom. Their own story of the victory held a warning about how they could lose it.',
  orientationPlacement: 'after-opening',
  learningOutcome: 'You worked out why a king’s warning to one official could come back to haunt the king himself.',
  sections, terms, sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(claim => claim.id), sourceIds: sources.map(source => source.id),
  heroMediaId: 'media.zhou.hero', heroLabel: 'Reconstruction',
  heroCaption: 'The king gave Yu wine. The people, the room and the shape of the jar are imagined.',
  mediaIds: media.map(item => item.id), orientationMapModuleId: locator.id, promptIds: prompts.map(prompt => prompt.id),
};

export const zhouContent: AuthoredContentModule = { sources, claims, lessons: [lesson], prompts, media: [...media, {
    id: 'media.zhou.after-victory',
    locator: mediaLocator('media.zhou.after-victory'),
    alt: 'A soldier watches a two-horse chariot cross a dusty plain beneath a long red banner. A settlement lies in the distance.',
    depictionMode: 'evidence-based-reconstruction',
    depictionLabel: 'After the Zhou victory',
    rightsLabel: 'Chronos · AI-assisted illustration',
    sourceIds: ['source.zhou.region', 'source.zhou.li', 'source.zhou.memory'],
    reviewStatus: 'approved',
    visualBriefRef: 'docs/research/zhou-rule-and-the-mandate-of-heaven.md#image-lifecycle'
  }], cards: [card] };
