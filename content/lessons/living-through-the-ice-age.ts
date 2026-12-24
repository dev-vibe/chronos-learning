import type { Claim, KnowledgeCard, Lesson, MediaAsset, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';

import { mediaLocator } from '../shared/media-locator';

const lessonId = 'lesson.humans.ice-age-lifeways';

const sources: Source[] = [
  {
    "id": "source.ice.location",
    "title": "Kharaneh IV archaeological site",
    "publisher": "Mapcarta · OpenStreetMap",
    "url": "https://mapcarta.com/N8855294244",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Approximate regional point only, independently cross-checked with Macdonald and Maher figures 1 and 2. No map tiles reused.",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.ice.excavation",
    "title": "Le gisement de Kharaneh IV. Note sommaire sur la phase D",
    "publisher": "Paléorient · Persée",
    "url": "https://www.persee.fr/doc/paleo_0153-9345_1988_num_14_2_4473",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Excavation coordinates in opening paragraph. Regional cross-check only.",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.ice.earth",
    "title": "Natural Earth · 1:110m Land",
    "publisher": "Natural Earth",
    "url": "https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/",
    "accessedOn": "2026-12-24",
    "licenseOrUse": "Public domain. Coastline and land polygons in the main and inset maps. https://www.naturalearthdata.com/about/terms-of-use/",
    "reviewStatus": "reviewed"
  },
  {
    id: "source.ice.place",
    title: "Leaving home: Technological and landscape knowledge as resilience at pre-Holocene Kharaneh IV, Azraq Basin, Jordan",
    publisher: "D. A. Macdonald & L. A. Maher · The Holocene, 2022",
    url: "https://journals.sagepub.com/doi/10.1177/09596836221121784",
    licenseOrUse: "Research and paraphrase only. Figs. 1–3 and 5 with text on occupation, stone supplies and ornaments. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.ice.wear",
    title: "Interpreting Variability Through Multiple Methodologies: The Interplay of Form and Function in Epipalaeolithic Microliths",
    publisher: "D. A. Macdonald · University of Toronto, 2013",
    url: "https://kharaneh.com/wp-content/uploads/2014/07/macdonald_danielle_a_201306_phd_thesis.pdf",
    licenseOrUse: "Research and paraphrase only. §7.7, especially descriptions after Tables 47–48. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.ice.work",
    title: "Occupying wide open spaces? Late Pleistocene hunter–gatherer activities in the Eastern Levant",
    publisher: "L. A. Maher et al. · Quaternary International, 2016",
    url: "https://escholarship.org/content/qt7td8t04t/qt7td8t04t.pdf",
    licenseOrUse: "Research and paraphrase only. Fig. 11b and accompanying discussion of retooling. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.ice.teeth",
    title: "Gazelle seasonal mobility in the Jordanian steppe",
    publisher: "E. Henton et al. · Journal of Archaeological Science: Reports, 2017",
    url: "https://discovery.ucl.ac.uk/id/eprint/1530671/1/Martin_Henton%20et%20al%202017%20JASR%20-%20final%20draft.pdf",
    licenseOrUse: "Research and paraphrase only. Dental microwear analysis, Fig. 8 and The weeks before death. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.ice.shell",
    title: "Interaction before Agriculture: Exchanging Material and Sharing Knowledge in the Final Pleistocene Levant",
    publisher: "T. Richter et al. · Cambridge Archaeological Journal, 2011",
    url: "https://discovery.ucl.ac.uk/id/eprint/1343637/1/download20.pdf",
    licenseOrUse: "Research and paraphrase only. pp. 103–104, marine species and bead working, Table 4. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.ice.floor",
    title: "Excavations at the Epipalaeolithic Site of Al-Kharrānah IV, Season 2018",
    publisher: "D. A. Macdonald & L. A. Maher · Annual of the Department of Antiquities of Jordan 60",
    url: "https://publication.doa.gov.jo/uploads/publications/216/ADAJ%2060%20English-577-584.pdf",
    licenseOrUse: "Research and paraphrase only. pp. 578–579, Area B, Structure 1. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.ice.animal",
    title: "Gazella subgutturosa (goitered gazelle)",
    publisher: "University of Michigan Museum of Zoology · Animal Diversity Web",
    url: "https://animaldiversity.org/accounts/Gazella_subgutturosa/",
    licenseOrUse: "Research only. Physical Description and Economic Importance for Humans. No image reuse.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  }
];

const claims: Claim[] = [
  {
    "id": "claim.ice.orientation",
    "statement": "Kharaneh IV in Southwest Asia lies east of the Mediterranean Sea and north of the Red Sea.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.ice.place",
      "source.ice.shell",
      "source.ice.earth",
      "source.ice.location",
      "source.ice.excavation"
    ],
    "reviewStatus": "reviewed"
  },
  {
    id: "claim.ice.camp",
    statement: "Kharaneh IV in eastern Jordan preserves repeated hunter-gatherer occupations around 19,000 years ago. Excavators recovered millions of stone pieces.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.ice.place"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.marks",
    statement: "Two pieces of the same trapezoid form differ under magnification. One has impact damage, angled polish and two scratches. A second has polish on its cutting edge.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.ice.wear"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.jobs",
    statement: "The marks on the first piece fit a hunting impact. Those on the second fit cutting meat and touching something hard.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: ["source.ice.wear"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.stone",
    statement: "Toolmakers chipped chert at camp. Good stone lay nearby, including in streambeds. A small share came from farther away, including pink and purple stone.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.ice.place", "source.ice.work"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.repair",
    statement: "Used stone parts of hunting weapons at camp alongside stoneworking debris fit a return to replace worn or broken parts.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: ["source.ice.work", "source.ice.wear"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.shaft",
    statement: "A hunter could have replaced a damaged stone on a usable shaft, keeping the rest of the weapon.",
    kind: "reconstruction",
    certainty: "moderate",
    sourceIds: ["source.ice.work"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.game",
    statement: "Over 90% of animal remains in Area A are attributed to locally hunted gazelles. Tooth wear points to grass in some animals and leafy growth in others.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.ice.teeth", "source.ice.place"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.seasons",
    statement: "The varied diets support hunting in more than one season, including times when grass had dried up.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: ["source.ice.teeth"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.hut",
    statement: "An earlier hut had three hard layers interpreted as successive floors.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: ["source.ice.floor"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.seas",
    statement: "Shells at this inland camp came from both the Mediterranean and the Red Sea. People made beads by cutting tubular shells into rings.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.ice.shell", "source.ice.place"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.art",
    statement: "Pierced shells show traces of color and stringing. The camp also yielded a small stone incised with a ladder-like design.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.ice.place"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.ice.animal",
    statement: "The gazelles hunted here were lightly built and could run fast.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.ice.teeth", "source.ice.animal"],
    reviewStatus: "reviewed"
  }
];

const prompts: UnderstandingPrompt[] = [
  {
    id: "prompt.ice.repair",
    lessonId,
    kind: "supported-selection",
    required: true,
    question: "At camp, archaeologists found broken weapon parts and chips from making new ones. What repair do they think hunters made here?",
    bestOptionId: "option.ice.tip",
    hint: "In “Repairing a hunting weapon”, which part could the hunter keep?",
    options: [
      {
        id: "option.ice.stick",
        label: "They cut a fresh stick for the old tip.",
        feedback: "In “Repairing a hunting weapon”, which part broke when the weapon hit something?"
      },
      {
        id: "option.ice.tip",
        label: "They fixed a new tip to the old stick.",
        feedback: "A fresh piece of sharp stone could put the weapon back to work."
      },
      {
        id: "option.ice.blade",
        label: "They turned a broken tip into a blade for cutting meat.",
        feedback: "Reread “Two stone tools”. Were the marks from cutting meat on the same piece as the marks from a hard hit?"
      }
    ],
    explanation: "A hunter could chip a new piece of stone and fit it onto the same stick. Used weapon parts and chips left from making new ones turned up at camp."
  },
  {
    id: "prompt.ice.pack",
    lessonId,
    kind: "concise-explanation",
    required: true,
    minimumResponseLength: 20,
    question: "Imagine you still have a long walk back to camp. You have room for one more thing. Would you take a spare stone tip or a seashell bead? Give one reason from the story in a sentence or two.",
    hint: "Look back at “Seashells far from the sea”. Think about where each thing came from. Try “I’d take the ___ because ___.”",
    explanation: "A spare tip could keep a weapon working if it broke on the way. A bead from a distant sea could be hard to replace, while people could get stone near camp. Accept either choice with a reason from the lesson."
  }
];

const media: MediaAsset[] = [
  {
    "id": "media.ice.hero",
    locator: mediaLocator('media.ice.hero'),
    "alt": "A toolmaker holds a tiny piece of sharp stone between two fingertips.",
    "depictionMode": "evidence-based-reconstruction",
    "depictionLabel": "A toolmaker at camp",
    "rightsLabel": "Chronos · AI-assisted reconstruction",
    "sourceIds": [
      "source.ice.place",
      "source.ice.wear",
      "source.ice.work"
    ],
    "visualBriefRef": "docs/research/living-through-the-ice-age.md#image-lifecycle",
    "reviewStatus": "approved"
  },
  {
    "id": "media.ice.locator",
    locator: mediaLocator('media.ice.locator'),
    "alt": "The camp lies in eastern Jordan, east of the Mediterranean and north of the Red Sea. The inset places Southwest Asia beside Africa.",
    "depictionMode": "map",
    "depictionLabel": "Southwest Asia today",
    "rightsLabel": "Chronos · Natural Earth public domain · site position checked against excavation reports and OpenStreetMap",
    "sourceIds": [
      "source.ice.place",
      "source.ice.shell",
      "source.ice.earth",
      "source.ice.location",
      "source.ice.excavation"
    ],
    "visualBriefRef": "docs/research/living-through-the-ice-age.md#image-lifecycle",
    "reviewStatus": "approved"
  },
  {
    "id": "media.ice.replace",
    locator: mediaLocator('media.ice.replace'),
    "alt": "Two pictures show the same long stick. A short, blunt piece of stone lies beside the first. A sharp new piece is ready for the second.",
    "depictionMode": "diagram",
    "depictionLabel": "One possible repair",
    "rightsLabel": "Chronos · Schematic based on work by Maher and Macdonald",
    "sourceIds": [
      "source.ice.work",
      "source.ice.wear"
    ],
    "visualBriefRef": "docs/research/living-through-the-ice-age.md#image-lifecycle",
    "reviewStatus": "approved"
  }
];

const card: KnowledgeCard = {
  "id": "card.ice.kharaneh",
  "title": "Kharaneh IV",
  "category": "place",
  "cardClass": "foundation",
  "date": {
    "startYear": -17880,
    "endYear": -16650,
    "display": "About 19,000 years ago",
    "approximate": true
  },
  "place": "Eastern Jordan",
  "mediaId": "media.ice.hero",
  "depictionLabel": "Historical reconstruction",
  "significance": "Knowing where to find fresh stone made it easier to travel.",
  "revealTitle": "Kharaneh IV",
  "revealBody": "You followed a broken piece of stone back to a place where people could make a fresh one.",
  "facts": [
    "Good stone lay in nearby streambeds.",
    "Hunters could keep a wooden stick and replace its broken tip.",
    "People hunted gazelles here in more than one season.",
    "Shells reached the camp from two seas."
  ],
  "recallPrompt": "Why might a hunter carry a broken weapon all the way back to camp?",
  "sourceIds": [
    "source.ice.place",
    "source.ice.work",
    "source.ice.teeth",
    "source.ice.shell",
    "source.ice.wear"
  ],
  lessonIds: [lessonId], unlockLessonId: lessonId,
};

const sections: Lesson['sections'] = [
  {
    id: "section.ice.marks",
    heading: "Two stone tools",
    purpose: "Use traces on real tools to raise the question of repair.",
    modules: [
      {
        id: "module.ice.pair",
        type: "prose",
        body: "At an Ice Age camp in what’s now eastern Jordan, archaeologists have dug up millions of pieces of stone. Pick out just two.\n\nBoth are tiny. Both look like tiny trapezoids. A short edge runs parallel to a longer one across from it. Yet about 19,000 years ago, people used them for two very different jobs.",
        claimIds: ["claim.ice.camp", "claim.ice.marks", "claim.ice.jobs"],
        sourceIds: ["source.ice.place", "source.ice.wear"]
      },
      {
        "id": "module.ice.locator",
        "type": "historical-map",
        "eyebrow": "Southwest Asia",
        "title": "The camp between two seas",
        "body": "Find the camp in eastern Jordan. The Mediterranean Sea lies to its west and the Red Sea to its south.",
        "periodLabel": "About 19,000 years ago",
        "focusPlace": "Kharaneh IV",
        "modernContext": "Jordan is in Southwest Asia, close to Africa. The small map shows where the two regions meet.",
        "compactLabel": "Modern coastline · The dot marks the camp",
        "coordinateNote": "The dot gives the approximate position of Kharaneh IV. The rectangle shows the part of the world enlarged here.",
        "uncertaintyNote": "The shorelines have moved since the Ice Age. We don’t know the paths people took to camp.",
        "mediaId": "media.ice.locator",
        "accessibleSummary": "The camp lies in eastern Jordan, east of the Mediterranean and north of the Red Sea. The inset places Southwest Asia beside Africa.",
        "depictionStatus": "illustrative-reconstruction",
        "claimIds": [
          "claim.ice.orientation",
          "claim.ice.camp",
          "claim.ice.seas"
        ],
        "sourceIds": [
          "source.ice.place",
          "source.ice.shell",
          "source.ice.earth",
          "source.ice.location",
          "source.ice.excavation"
        ]
      },
      {
        id: "module.ice.wear",
        type: "prose",
        body: "Under a microscope, the edge of one stone has the kind of shine you get from slicing meat. The other stone has two scratches, a streak of shine at an angle and a break that looks like the result of a hard hit. It probably struck an animal during a hunt.\n\nHere’s the puzzle. That broken piece turned up back at camp.",
        claimIds: ["claim.ice.marks", "claim.ice.jobs", "claim.ice.repair"],
        sourceIds: ["source.ice.wear", "source.ice.work"]
      },
      {
        id: "guess.ice.return",
        type: "guess",
        question: "Why might a hunter carry a broken weapon all the way back to camp?",
        sentenceStarter: "A hunter might bring it back because",
        payoffModuleId: "module.ice.replace",
        claimIds: ["claim.ice.jobs", "claim.ice.repair"],
        sourceIds: ["source.ice.wear", "source.ice.work"]
      }
    ]
  },
  {
    id: "section.ice.repair",
    heading: "Repairing a hunting weapon",
    purpose: "Explain the usefulness of returning to local stone.",
    modules: [
      {
        id: "module.ice.local",
        type: "prose",
        body: "The hunters knew where to get good stone for a repair. Lumps of it lay in streambeds right by the camp, a place archaeologists call [[Kharaneh IV]].\n\nPeople chipped thin, sharp pieces off this rock, called [[chert]]. They left behind the little chips that flew off as they worked. Among the scraps, archaeologists found worn and broken pieces of hunting weapons.",
        claimIds: ["claim.ice.camp", "claim.ice.stone", "claim.ice.repair"],
        sourceIds: ["source.ice.place", "source.ice.work", "source.ice.wear"]
      },
      {
        id: "module.ice.replace",
        type: "prose",
        body: "Picture a long stick with a sharp bit of stone fixed to the end. The tip snaps on impact. You’ve still got a perfectly good stick. Back at camp you could take off the broken bit, fit a fresh one and go hunting again.\n\nThat’s how the team that dug here thinks hunters repaired their weapons. A broken stone could also have come back stuck in the animal itself.",
        claimIds: ["claim.ice.shaft", "claim.ice.repair"],
        sourceIds: ["source.ice.work", "source.ice.wear"]
      },
      {
        "id": "module.ice.view-replace",
        "type": "evidence",
        "mediaId": "media.ice.replace",
        "title": "One part changes",
        "artifactLabel": "One possible repair",
        "body": "Follow the lines in the wood from one picture to the next. The hunter gets to keep the whole stick.",
        "scaleNote": "We don’t know just how the tip was fastened. The parts are shown apart so you can see what changes.",
        "layout": "stacked",
        "claimIds": [
          "claim.ice.repair",
          "claim.ice.shaft",
          "claim.ice.marks"
        ],
        "sourceIds": [
          "source.ice.work",
          "source.ice.wear"
        ]
      }
    ]
  },
  {
    id: "section.ice.seasons",
    heading: "Hunting in different seasons",
    purpose: "Use the animals’ last meals to explain the value of a familiar place.",
    modules: [
      {
        id: "module.ice.diet",
        type: "prose",
        body: "Hunters could get food here even after the grass dried up. They hunted gazelles, slender animals that can run fast. In one part of camp, more than nine out of ten animal remains came from gazelles.\n\nThe gazelles left a record of their last few weeks of meals on their teeth. Eating grass tends to leave lots of fine scratches. Chewing leaves and tender shoots on bushes tends to leave more tiny dents.",
        claimIds: ["claim.ice.game", "claim.ice.animal", "claim.ice.seasons"],
        sourceIds: ["source.ice.teeth", "source.ice.place", "source.ice.animal"]
      },
      {
        id: "module.ice.meals",
        type: "prose",
        body: "Some teeth from the camp have the marks of grass eaters. Others look like the animals had been eating leaves and shoots. In spring, fresh grass grew here. In the dry months the bushes still had food to offer.\n\nSo people probably hunted here in more than one season. They might have stayed a long time or come back for another hunt.",
        claimIds: ["claim.ice.game", "claim.ice.seasons"],
        sourceIds: ["source.ice.teeth", "source.ice.place"]
      }
    ]
  },
  {
    id: "section.ice.hut",
    heading: "Layers under a hut",
    purpose: "Distinguish the earlier hut from later tools and give a physical sense of repeated use.",
    modules: [
      {
        id: "module.ice.floors",
        type: "prose",
        body: "The hunters had good reasons to come back. The camp had stone for repairs and gazelles for food. How long had people known about this place? In an older part of the site, a team dug down inside the remains of a small hut.\n\nThey found a hard floor. Under it lay what looked like a second floor. Under that, a third.\n\nIt looks as though people laid a new floor over the old one and used the hut again and again. We don’t know if the same people used it each time.",
        claimIds: ["claim.ice.camp", "claim.ice.hut"],
        sourceIds: ["source.ice.place", "source.ice.floor"]
      }
    ]
  },
  {
    id: "section.ice.shells",
    heading: "Seashells far from the sea",
    purpose: "Complicate the idea that the easiest material to replace is all that matters.",
    modules: [
      {
        id: "module.ice.travel",
        type: "prose",
        body: "We’ve seen what people could get at camp. What did they think was worth carrying all the way there? One kind of shell came from the Mediterranean Sea to the west. Another came from the Red Sea to the south. A shell could have passed from hand to hand on its way inland.\n\nPeople cut tube-shaped shells into little rings to make beads. Many of the shells they left behind have holes, traces of color and signs of being strung together, perhaps to wear.",
        claimIds: ["claim.ice.seas", "claim.ice.art"],
        sourceIds: ["source.ice.shell", "source.ice.place"]
      },
      {
        id: "module.ice.stone",
        type: "prose",
        body: "The camp held another surprise. Someone scratched a row of lines like the rungs of a ladder into a little slab. What the marks meant is still a mystery.\n\nFor a hunter coming back with a broken weapon, the best thing about the stone at camp might have been how easy it was to get. Yet even with good stone underfoot, people carried in pink and purple stone from far away.",
        claimIds: ["claim.ice.art", "claim.ice.stone", "claim.ice.repair", "claim.ice.shaft"],
        sourceIds: ["source.ice.place", "source.ice.work", "source.ice.wear"]
      }
    ]
  },
  {
    id: "section.ice.packing",
    heading: "What to carry",
    purpose: "Test replacement and invite a new choice.",
    modules: [
      {
        id: "module.ice.repair",
        type: "prompt",
        promptId: "prompt.ice.repair",
        claimIds: [],
        sourceIds: []
      },
      {
        id: "module.ice.pack",
        type: "prompt",
        promptId: "prompt.ice.pack",
        claimIds: [],
        sourceIds: []
      }
    ]
  }
];

const terms: Lesson['terms'] = [
  {
    id: "term.ice.camp",
    label: "Kharaneh IV",
    kind: "place",
    primarySectionId: "section.ice.repair",
    definition: "An Ice Age camp in eastern Jordan where people hunted for generations. IV means four.",
    gloss: "Ice Age camp in eastern Jordan",
    featured: true,
    claimIds: ["claim.ice.camp"],
    sourceIds: ["source.ice.place"]
  },
  {
    id: "term.ice.chert",
    label: "chert",
    kind: "word",
    primarySectionId: "section.ice.repair",
    definition: "A rock people could chip into sharp pieces. They used it to make parts for hunting weapons and blades for cutting meat.",
    gloss: "Stone that breaks into sharp pieces",
    featured: true,
    claimIds: ["claim.ice.stone", "claim.ice.jobs", "claim.ice.repair"],
    sourceIds: ["source.ice.place", "source.ice.work", "source.ice.wear"]
  }
];

const lesson: Lesson = {
  id: lessonId, status: 'published', legacyAliases: [],
  title: 'Living Through the Ice Age', masthead: 'About 19,000 years ago',
  place: 'Kharaneh IV, eastern Jordan, Southwest Asia',
  chronology: { startYear: -45000, endYear: -15000, display: 'About 45,000–15,000 BCE', approximate: true },
  significance: 'A tiny stone seems to have broken during a hunt. Why did it turn up back at camp?',
  learningOutcome: 'You worked out why hunters might bring a broken weapon back to a camp they knew.',
  orientationPlacement: 'after-opening',
  orientationMapModuleId: 'module.ice.locator',
  heroMediaId: 'media.ice.hero', heroLabel: 'Reconstruction',
  heroCaption: 'Archaeologists found the tiny stone pieces. The artist imagined the toolmaker at work.',
  sections, terms, sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(claim => claim.id), sourceIds: sources.map(source => source.id),
  mediaIds: media.map(item => item.id), promptIds: prompts.map(prompt => prompt.id),
};

export const iceContent: AuthoredContentModule = { sources, claims, lessons: [lesson], prompts, media: [...media, {
    id: 'media.ice.gazelle-hunt',
    locator: mediaLocator('media.ice.gazelle-hunt'),
    alt: 'A hunter raises a spear as gazelles spring across a sunlit ridge ahead of him.',
    depictionMode: 'evidence-based-reconstruction',
    depictionLabel: 'The hunt on the steppe',
    rightsLabel: 'Chronos · AI-assisted illustration',
    sourceIds: ['source.ice.teeth', 'source.ice.animal', 'source.ice.work'],
    reviewStatus: 'approved',
    visualBriefRef: 'docs/research/living-through-the-ice-age.md#image-lifecycle'
  }], cards: [card] };
