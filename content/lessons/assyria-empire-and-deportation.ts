import { mediaLocator } from '../shared/media-locator';
import type { Claim, KnowledgeCard, MediaAsset, Lesson, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';

const lessonId = 'lesson.assyria.empire-and-deportation';

const sources: Source[] = [
  {
    id: "source.assyria.atlas",
    title: "Natural Earth physical vectors, edition 5.1.2",
    publisher: "Natural Earth contributors",
    url: "https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson",
    licenseOrUse: "Public domain. Modern coastline at 1:50m, inset at 1:110m and generalized shading from Natural Earth II. Selected modern river centerlines at 1:50m.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.assyria.nineveh",
    title: "Nineveh, Pleiades 874621",
    publisher: "Oracc / Pleiades",
    url: "https://oracc.museum.upenn.edu/geonames/cbd/qpn/x000002140.html",
    licenseOrUse: "Representative site coordinate. Cross-checked against CDLI 279.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.assyria.lachish",
    title: "Tel Lakhish, TGN 1099923",
    publisher: "Getty Research Institute",
    url: "https://www.getty.edu/vow/TGNFullDisplay?english=Y&find=indian&nation=&place=ocean&subjectid=1099923",
    licenseOrUse: "Representative site coordinate, corroborated by the Tell ed-Duweir geographic record.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.assyria.photograph",
    title: "Capture of Lachish – booty and exiles, panels 8–9",
    publisher: "Zunkir · Wikimedia Commons",
    url: "https://commons.wikimedia.org/wiki/File:Capture_of_Lachish_-_booty_and_exiles.jpg",
    licenseOrUse: "Photograph from March 9, 2020. CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/. Full frame resized and compressed. Derivatives under the same license.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.assyria.barley",
    title: "The Assyrian Army II. Recruitment and Logistics",
    publisher: "Tamás Dezső · Eötvös University Press, 2016",
    url: "https://www.eltereader.hu/media/2017/04/AssyrianArmy_II_READER.pdf#page=79",
    licenseOrUse: "Research and paraphrase only. Section II.1.1.2.5, nn. 383–395. SAA 19 81 and SAA 1 257, translated extracts and discussion.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.assyria.luukko",
    title: "The Correspondence of Tiglath-Pileser III and Sargon II from Calah/Nimrud",
    publisher: "Mikko Luukko · State Archives of Assyria XIX, 2012",
    url: "https://build.oracc.org/saao/aebp/downloads/luukko_saa_19_intro.pdf#page=37",
    licenseOrUse: "Research and paraphrase only. Deportations, pp. XXXVI–XXXIX, table III, no. 81 and discussion of workforce.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.assyria.settle",
    title: "At the Heart of an Empire. The Royal Household in the Neo-Assyrian Period",
    publisher: "Melanie M. Groß · Peeters, 2020",
    url: "https://www.peeters-leuven.be/pdf/9789042940741.pdf#page=107",
    licenseOrUse: "Research and paraphrase only. Section 1.2.8.6, p. 84, nn. 70–72. SAA 1 257 and SAA 5 242.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.assyria.museum",
    title: "Discover the Arab World. Stone relief of the siege of Lachish",
    publisher: "British Museum",
    url: "https://www.britishmuseum.org/sites/default/files/2019-09/Arab_World_Resource_Web.pdf#page=27",
    licenseOrUse: "Research and paraphrase only. Object entry, Description and Glossary, including the homeland, palace and two rows of people.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.assyria.ramp",
    title: "Constructing the Assyrian Siege Ramp at Lachish",
    publisher: "Yosef Garfinkel, Jon W. Carroll, Michael Pytlik and Madeleine Mumcuoglu · Oxford Journal of Archaeology, 2021",
    url: "https://huji.org.ar/wp-content/uploads/2021/11/Garfinkel-et-al.-2021-Constructing-the-Assyrian-Siege-Ramp-at-Lachish.pdf",
    licenseOrUse: "Research and paraphrase only. Introduction, figures 1–4 and conclusion, pp. 20–21. Setting, stone ramp and siege engines.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.assyria.palace",
    title: "One Heaven, One History, One People",
    publisher: "Joachim Gentz · University of Edinburgh repository, 2017",
    url: "https://www.pure.ed.ac.uk/ws/portalfiles/portal/45002743/4_Gentz_edited_jg_author_s_version_5.pdf#page=7",
    licenseOrUse: "Research and paraphrase only. British Museum label for Booty from Lachish, n. 11. Room XXXVI, panels 8–9.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.assyria.valk",
    title: "Neo-Assyrian Deportation and the Levant",
    publisher: "Jonathan Valk · The Ancient Near East Today, 2021",
    url: "https://tuhat.helsinki.fi/ws/portalfiles/portal/170101512/Valk_February_2021_ANEToday.pdf",
    licenseOrUse: "Research and paraphrase only. Regional study, pp. 2–5 and 8–9. Cost, labor, resistance and warnings.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  }
];

const claims: Claim[] = [
  {
    id: "claim.assyria.rule",
    statement: "The Assyrian Empire expanded from what is now northern Iraq. Its governors took responsibility for territories called provinces.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.assyria.museum", "source.assyria.luukko", "source.assyria.barley"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.assyria.order",
    statement: "Around 729 BCE an Assyrian governor reported an order to feed 6,000 captives. He asked how long and recalled an earlier warning about the barley supply.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.assyria.barley", "source.assyria.luukko"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.assyria.split",
    statement: "The governor proposed that another official take 3,000. He reported the king’s plans for later captives and kept pressing to share the work.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.assyria.barley"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.assyria.move",
    statement: "Assyrian kings forced groups to move and live elsewhere. Officials organized routes and food, and armed escorts accompanied forced moves.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.assyria.luukko", "source.assyria.valk", "source.assyria.barley"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.assyria.oil",
    statement: "Under a later king, another official reported receiving 160 people, an order to settle them at Marqasa with bread, and a question about giving them oil.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.assyria.settle", "source.assyria.barley", "source.assyria.luukko"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.assyria.siege",
    statement: "In 701 BCE Assyrian forces took Lachish in Judah. The remains of a stone ramp mark the assault. The ramp gave heavy siege machines a way up to the wall.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.assyria.ramp", "source.assyria.museum", "source.assyria.valk"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.assyria.wall",
    statement: "Carvers recorded the victory in the king’s palace at Nineveh in northern Iraq. On panels 8–9, troops carry off a throne, shields and other goods above captive families taking possessions and animals into exile.",
    kind: "observation",
    certainty: "high",
    sourceIds: ["source.assyria.palace", "source.assyria.museum", "source.assyria.photograph"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.assyria.work",
    statement: "Moving people supplied workers who could farm land elsewhere, while taking workers away could hurt the places they left.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.assyria.luukko", "source.assyria.valk"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.assyria.resistance",
    statement: "In the eastern Mediterranean region, removals often followed resistance. They could weaken communities and warn neighboring rulers against fighting Assyria.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: ["source.assyria.valk", "source.assyria.luukko", "source.assyria.museum"],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.assyria.choice",
    statement: "Access to provisions and the ability to take possessions were compatible with losing the choice of where to live.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: ["source.assyria.barley", "source.assyria.settle", "source.assyria.palace", "source.assyria.valk"],
    reviewStatus: "reviewed"
  }
];

const prompts: UnderstandingPrompt[] = [
  {
    id: "prompt.assyria.towns",
    kind: "supported-selection",
    required: true,
    question: "Assyria could put people to work on farms. Why else might a king force families out of a town that fought back?",
    bestOptionId: "option.assyria.resist",
    hint: "In “Why Assyria forced people to move”, think about the town after the families left.",
    options: [
      {
        id: "option.assyria.stores",
        label: "To save the empire the cost of feeding the captives.",
        feedback: "Go back to “Feeding 6,000 captives”. What job did the governor get when the prisoners arrived?"
      },
      {
        id: "option.assyria.harvest",
        label: "To help the town grow more grain in its fields.",
        feedback: "Go back to “Why Assyria forced people to move”. Where did the king want the new farm workers to live?"
      },
      {
        id: "option.assyria.resist",
        label: "To leave fewer people in the town who could fight back together.",
        feedback: "With fewer neighbors to help, the town could have a harder time fighting back."
      }
    ],
    explanation: "Kings could weaken a town by taking people away. The palace carving could also warn visitors what might happen if their own towns fought back.",
    lessonId
  },
  {
    id: "prompt.assyria.museum",
    kind: "concise-explanation",
    required: true,
    minimumResponseLength: 20,
    question: "A museum wants to show how forced moves affected officials or families. Would you display the governor’s letter or the palace carving of families leaving Lachish? Give one reason from the story in a sentence or two.",
    hint: "Look at “The governor’s plan” and “Families on the palace wall”. Try “I’d display ___ because ___.”",
    explanation: "Accept either object with a reason. The request to split the 6,000 prisoners shows the expense of feeding them. The lower row of the carving shows what families could carry away and the homes they lost.",
    lessonId
  }
];

const sections: Lesson['sections'] = [
  {
    id: "section.assyria.barley",
    heading: "Feeding 6,000 captives",
    purpose: "Put the cost of forcing people to move into a real exchange.",
    modules: [
      {
        id: "module.assyria.warning",
        type: "prose",
        body: "Around 729 BCE, the king of Assyria sent one of his governors an order. Feed the 6,000 people the army had taken prisoner.\n\nThe governor wrote back. How long was he supposed to feed them? He reminded the king that he’d sent a warning the year before. Barley, a grain people ate, was in short supply.",
        claimIds: ["claim.assyria.order", "claim.assyria.rule"],
        sourceIds: ["source.assyria.barley", "source.assyria.luukko", "source.assyria.museum"]
      },
      {
        id: "module.assyria.province",
        type: "prose",
        body: "Assyria had grown from a kingdom in what’s now northern Iraq into an empire that ruled many lands. A [[governor]] ran a part of it called a province. Now this governor had thousands of extra mouths to feed.\n\nAssyrian kings sometimes forced people they’d conquered to leave home and settle somewhere else. That’s called [[deportation]]. The army had to guard people on the way. Officials had to find food for them.",
        claimIds: ["claim.assyria.rule", "claim.assyria.move"],
        sourceIds: ["source.assyria.museum", "source.assyria.luukko", "source.assyria.barley", "source.assyria.valk"]
      },
      {
        id: "module.assyria.locator",
        type: "historical-map",
        eyebrow: "Southwest Asia",
        title: "The captured city and the palace",
        body: "Lachish was the city Assyria captured. The palace where a king showed off that victory was far to the northeast, at Nineveh in what’s now Iraq.",
        mediaId: "media.assyria.locator",
        periodLabel: "701 BCE",
        focusPlace: "Lachish and Nineveh",
        modernContext: "Near the Mediterranean coast and in northern Iraq",
        accessibleSummary: "Nineveh lies in northern Iraq near the Tigris. Lachish is far to the southwest, inland from the eastern Mediterranean shore and northeast of Egypt. The inset puts both cities in Southwest Asia.",
        compactLabel: "Modern rivers and coast · the dots mark cities",
        coordinateNote: "Site points from Getty and Oracc. Rivers and shores from Natural Earth. The box in the corner shows the area of the larger map.",
        uncertaintyNote: "The water has shifted over time. We don’t know the routes taken by the people in the letters.",
        depictionStatus: "illustrative-reconstruction",
        claimIds: [
          "claim.assyria.rule",
          "claim.assyria.siege",
          "claim.assyria.wall"
        ],
        sourceIds: [
          "source.assyria.atlas",
          "source.assyria.nineveh",
          "source.assyria.lachish",
          "source.assyria.museum",
          "source.assyria.ramp",
          "source.assyria.palace"
        ]
      },
      {
        id: "guess.assyria.move",
        type: "guess",
        question: "What do you think the king hoped to gain by forcing people to leave home?",
        sentenceStarter: "Maybe the king wanted",
        payoffModuleId: "module.assyria.resistance",
        claimIds: ["claim.assyria.move"],
        sourceIds: ["source.assyria.luukko", "source.assyria.valk", "source.assyria.barley"]
      }
    ]
  },
  {
    id: "section.assyria.bargain",
    heading: "The governor’s plan",
    purpose: "Show how much argument could lie behind one order.",
    modules: [
      {
        id: "module.assyria.split",
        type: "prose",
        body: "The governor had one particular official in mind. That man had 150 walled towns where people could go. Why not split the captives between the two of them? That would leave each man with 3,000 people to feed.\n\nThere was a hitch. According to the governor’s letter, the king already had a job for that man and the other officials. They were to feed the next group of captives.\n\nIn the same letter the governor offered a deal. If the officials shared the work of feeding these captives now, he’d share the work of feeding the next group.\n\nWe still have the governor’s letter. We don’t know who ended up feeding those 6,000 people.",
        claimIds: ["claim.assyria.order", "claim.assyria.split"],
        sourceIds: ["source.assyria.barley", "source.assyria.luukko"]
      }
    ]
  },
  {
    id: "section.assyria.bread",
    heading: "A new home by royal order",
    purpose: "Separate an order from an arrival report in a second case.",
    modules: [
      {
        id: "module.assyria.oil",
        type: "prose",
        body: "Under a later king, an Assyrian official wrote about a new group of captives. He’d received 160 people. The king had picked out the city where they were to live and said they’d get bread there.\n\nThe official still had a question. Should he give them oil, too?\n\nA man could write to the king about a share of oil. The 160 people had no say in which city would be their home.",
        claimIds: ["claim.assyria.oil", "claim.assyria.move", "claim.assyria.choice"],
        sourceIds: ["source.assyria.settle", "source.assyria.barley", "source.assyria.luukko", "source.assyria.valk", "source.assyria.palace"]
      }
    ]
  },
  {
    id: "section.assyria.lachish",
    heading: "The capture of Lachish",
    purpose: "Make a clean jump from letters to a separate conquest.",
    modules: [
      {
        id: "module.assyria.ramp",
        type: "prose",
        body: "In 701 BCE, almost thirty years after the first letter, an Assyrian army attacked [[Lachish]], a city in the kingdom of Judah near the eastern end of the Mediterranean Sea. The families here were different from the people in either letter.\n\nThe city stood on a hill. The attackers had to get heavy machines up to the city wall. They piled up stones to make a ramp. Parts of that ramp are still there today.\n\nLachish fell. Far away in [[Nineveh]], back in northern Iraq, the Assyrian king had the story of his victory carved into the stone walls of his palace.",
        claimIds: ["claim.assyria.siege", "claim.assyria.wall"],
        sourceIds: ["source.assyria.ramp", "source.assyria.museum", "source.assyria.valk", "source.assyria.palace"]
      }
    ]
  },
  {
    id: "section.assyria.families",
    heading: "Families on the palace wall",
    purpose: "Hold both rows of one carved scene in view at once.",
    modules: [
      {
        id: "module.assyria.rows",
        type: "prose",
        body: "In one part of the carving, two groups leave Lachish, one above the other.\n\nUp above, Assyrian soldiers carry away round shields and even a throne from the governor’s palace in Lachish.\n\nBelow them, families are leaving with their animals and the belongings they’ve managed to take along. These people are prisoners. They can take some of what they own. They can’t choose to stay.",
        claimIds: ["claim.assyria.wall", "claim.assyria.choice"],
        sourceIds: ["source.assyria.palace", "source.assyria.museum", "source.assyria.barley", "source.assyria.settle", "source.assyria.valk"]
      },
      {
        id: "module.assyria.procession",
        type: "evidence",
        title: "Two rows of people leaving Lachish",
        artifactLabel: "Southwest Palace at Nineveh · Room 36, panels 8–9",
        body: "Find the big wheel in the upper row. Now find the wheel in the lower row. Who is riding in that cart?",
        mediaId: "media.assyria.rows",
        layout: "stacked",
        scaleNote: "A detail from the king’s palace wall, now in the British Museum. The people of Lachish appear in a scene designed for their conqueror.",
        claimIds: [
          "claim.assyria.wall",
          "claim.assyria.choice"
        ],
        sourceIds: [
          "source.assyria.photograph",
          "source.assyria.museum",
          "source.assyria.palace"
        ]
      }
    ]
  },
  {
    id: "section.assyria.why",
    heading: "Why Assyria forced people to move",
    purpose: "Compare labor with the timing of punishment and return to a household.",
    modules: [
      {
        id: "module.assyria.fields",
        type: "prose",
        body: "Assyrian kings put some of the people they moved to work farming land where they needed more workers. That could mean more grain for the empire.\n\nBut why spend so much feeding people on the road when they could grow grain right where they lived?",
        claimIds: ["claim.assyria.work", "claim.assyria.move"],
        sourceIds: ["source.assyria.luukko", "source.assyria.valk", "source.assyria.barley"]
      },
      {
        id: "module.assyria.resistance",
        type: "prose",
        body: "Around Judah and along the nearby coast, kings often ordered [[deportation]] after people fought back against Assyria. Taking people away could make it harder for a town to fight again. And visitors to the king’s palace could see what might happen to their own towns if they tried.\n\nIn the first letter, the governor worried about finding enough grain for everyone who’d arrived. The families in the carving make you wonder about the other end of a forced move. Who was left in Lachish to bring in the next harvest?",
        claimIds: ["claim.assyria.resistance", "claim.assyria.work", "claim.assyria.choice", "claim.assyria.wall"],
        sourceIds: ["source.assyria.valk", "source.assyria.luukko", "source.assyria.museum", "source.assyria.barley", "source.assyria.settle", "source.assyria.palace"]
      }
    ]
  },
  {
    id: "section.assyria.check",
    heading: "The king’s orders and their cost",
    purpose: "Test the reasoning and ask for a judgment about the history.",
    modules: [
      {
        id: "module.assyria.towns",
        type: "prompt",
        promptId: "prompt.assyria.towns",
        claimIds: [],
        sourceIds: []
      },
      {
        id: "module.assyria.museum",
        type: "prompt",
        promptId: "prompt.assyria.museum",
        claimIds: [],
        sourceIds: []
      }
    ]
  }
];

const terms: Lesson['terms'] = [
  {
    id: "term.assyria.governor",
    label: "governor",
    kind: "word",
    primarySectionId: "section.assyria.barley",
    definition: "An official who ran part of the empire for the king. One governor had to find food for 6,000 captives.",
    gloss: "Official who ran part of the empire",
    featured: true,
    claimIds: ["claim.assyria.rule", "claim.assyria.order"],
    sourceIds: ["source.assyria.museum", "source.assyria.luukko", "source.assyria.barley"]
  },
  {
    id: "term.assyria.move",
    label: "deportation",
    kind: "word",
    primarySectionId: "section.assyria.barley",
    definition: "Forcing people to leave home and live somewhere else. Assyrian kings did this to some of the people they conquered.",
    gloss: "Forcing people to move away from home",
    featured: true,
    claimIds: ["claim.assyria.move"],
    sourceIds: ["source.assyria.luukko", "source.assyria.valk", "source.assyria.barley"]
  },
  {
    id: "term.assyria.lachish",
    label: "Lachish",
    kind: "place",
    primarySectionId: "section.assyria.lachish",
    definition: "A city in Judah. An Assyrian army built a stone ramp to attack it in 701 BCE.",
    gloss: "City the Assyrians captured in Judah",
    featured: true,
    claimIds: ["claim.assyria.siege"],
    sourceIds: ["source.assyria.ramp", "source.assyria.museum", "source.assyria.valk"]
  },
  {
    id: "term.assyria.nineveh",
    label: "Nineveh",
    kind: "place",
    primarySectionId: "section.assyria.lachish",
    definition: "A city in northern Iraq where an Assyrian king had the capture of Lachish carved on his palace walls.",
    gloss: "Home of the palace carving",
    featured: true,
    claimIds: ["claim.assyria.wall"],
    sourceIds: ["source.assyria.palace", "source.assyria.museum"]
  }
];

const media: MediaAsset[] = [
  {
    locator: mediaLocator("media.assyria.hero"),
    id: "media.assyria.hero",
    alt: "A pair of hands measures barley from a store of grain.",
    depictionMode: "evidence-based-reconstruction",
    depictionLabel: "Measuring grain · imagined scene",
    rightsLabel: "Chronos · AI-assisted historical illustration",
    sourceIds: [
      "source.assyria.barley",
      "source.assyria.luukko"
    ],
    reviewStatus: "approved",
    visualBriefRef: "docs/research/assyria-empire-and-deportation.md#image-lifecycle"
  },
  {
    locator: mediaLocator("media.assyria.locator"),
    id: "media.assyria.locator",
    alt: "Nineveh lies in northern Iraq near the Tigris. Lachish is far to the southwest, inland from the eastern Mediterranean shore and northeast of Egypt. The inset puts both cities in Southwest Asia.",
    depictionMode: "map",
    depictionLabel: "Locator · modern geography",
    rightsLabel: "Chronos · Natural Earth, public domain · Oracc/Pleiades and Getty site points",
    sourceIds: [
      "source.assyria.atlas",
      "source.assyria.nineveh",
      "source.assyria.lachish"
    ],
    reviewStatus: "approved",
    visualBriefRef: "docs/research/assyria-empire-and-deportation.md#image-lifecycle"
  },
  {
    locator: mediaLocator("media.assyria.rows"),
    id: "media.assyria.rows",
    alt: "Above, soldiers take shields and a throne from Lachish. Below, adults and children leave with bundles and a cart drawn by animals.",
    depictionMode: "evidence",
    depictionLabel: "Lachish relief · surviving carving in the British Museum",
    rightsLabel: "Zunkir · Capture of Lachish – booty and exiles (2020) · resized and compressed · CC BY-SA 4.0 · https://creativecommons.org/licenses/by-sa/4.0/",
    sourceIds: [
      "source.assyria.photograph",
      "source.assyria.museum",
      "source.assyria.palace"
    ],
    reviewStatus: "approved",
    visualBriefRef: "docs/research/assyria-empire-and-deportation.md#image-lifecycle"
  },
];

const card: KnowledgeCard = {
  id: "card.assyria.lachish-relief",
  title: "The Lachish Relief",
  category: "artifact",
  cardClass: "witness",
  date: {
    startYear: -700,
    endYear: -692,
    display: "c. 700–692 BCE",
    approximate: true
  },
  place: "Nineveh, Assyria",
  significance: "A king’s picture of victory also shows what it cost the families he forced from home.",
  revealTitle: "The Lachish Relief",
  revealBody: "You followed both rows of a king’s victory scene, all the way down to the families leaving home.",
  depictionLabel: "Surviving palace relief · detail",
  facts: [
    "Assyria captured Lachish in 701 BCE.",
    "In the upper row, soldiers carry away the governor’s throne.",
    "Below them, families take animals and belongings into exile.",
    "The carving covered part of a palace wall in faraway Nineveh."
  ],
  sourceIds: [
    "source.assyria.photograph",
    "source.assyria.museum",
    "source.assyria.palace",
    "source.assyria.ramp"
  ],
  mediaId: "media.assyria.rows",
  recallPrompt: "What can you learn from the lower row that the upper one leaves out?",
  lessonIds: [lessonId],
  unlockLessonId: lessonId,
};

const lesson: Lesson = {
  id: lessonId, status: 'published', legacyAliases: [],
  title: 'Assyria: Empire, Administration, and Deportation',
  masthead: 'About 729–701 BCE',
  place: 'Assyria and Judah, Southwest Asia',
  chronology: { startYear: -900, endYear: -609, display: 'c. 900–609 BCE', approximate: true },
  significance: 'An Assyrian governor had to find food for 6,000 prisoners. He wanted someone else to feed half of them.',
  learningOutcome: 'You traced what it took to force people from their homes and why Assyrian kings did it.',
  heroMediaId: 'media.assyria.hero', heroLabel: 'Historical reconstruction',
  heroCaption: "The letter tells us grain was scarce. The hands and the measure are imagined.",
  orientationMapModuleId: 'module.assyria.locator',
  orientationPlacement: 'after-opening',
  sections, terms, sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(claim => claim.id), sourceIds: sources.map(source => source.id),
  mediaIds: media.map(asset => asset.id), promptIds: prompts.map(prompt => prompt.id),
};

export const assyriaContent: AuthoredContentModule = { sources, claims, lessons: [lesson], prompts, media: [...media, {
    id: 'media.assyria.siege-and-exile',
    locator: mediaLocator('media.assyria.siege-and-exile'),
    alt: 'A woman carrying a bundle looks back at a city under attack. Archers cover a siege engine as soldiers lead families away.',
    depictionMode: 'evidence-based-reconstruction',
    depictionLabel: 'Forced from home',
    rightsLabel: 'Chronos · Adapted from Zunkir, CC BY-SA 4.0',
    sourceIds: ['source.assyria.ramp', 'source.assyria.museum', 'source.assyria.photograph'],
    reviewStatus: 'approved',
    visualBriefRef: 'docs/research/assyria-empire-and-deportation.md#image-lifecycle'
  }], cards: [card] };
