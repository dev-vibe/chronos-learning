import { mediaLocator } from '../shared/media-locator';
import type { Claim, KnowledgeCard, MediaAsset, Lesson, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';

const lessonId = 'lesson.greece.epic-law-and-public-argument';

const sources: Source[] = [
  {
    id: "source.greek.atlas",
    title: "Natural Earth physical vectors, edition 5.1.2",
    publisher: "Natural Earth contributors",
    url: "https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson",
    licenseOrUse: "Public domain. Modern coastline at 1:50m, inset at 1:110m and generalized shading from Natural Earth II.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.dreros",
    title: "Archaeological site of Dreros, 13132237",
    publisher: "GeoNames",
    url: "https://www.geonames.org/13132237/archaeological-site-of-dreros.html",
    licenseOrUse: "Site point from GeoNames, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Compared with Wikidata Q5306985.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.reading",
    title: "Dreros law, inventory 239, text and line directions",
    publisher: "Maria Ilaria De Rossi · Axon 1.2",
    url: "https://edizionicafoscari.unive.it/media/pdf/article/axon/2017/2/art-10.14277-2532-6848-Axon-1-2-17-01.pdf#page=2",
    licenseOrUse: "Legge di Drero (2017), pp. 7–8. CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Four main lines in simplified modern capitals with directional arrows. Interlinear phrase omitted, supplied letters bracketed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.voice",
    title: "Oral poetry, in Literacy and Orality in Ancient Greece",
    publisher: "Rosalind Thomas · Cambridge University Press, ch. 3",
    url: "https://www.cambridge.org/core/books/abs/literacy-and-orality-in-ancient-greece/oral-poetry/2C7473BF19F86F5A9EBCD32EACF82A24",
    licenseOrUse: "Research and paraphrase only. Opening discussion of Parry, inherited phrases and performance. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.troy",
    title: "Greek Art from Prehistoric to Classical",
    publisher: "Metropolitan Museum of Art · Lore about the Trojan War",
    url: "https://resources.metmuseum.org/resources/metpublications/pdf/Greek_Art_From_Prehistoric_to_Classical.pdf#page=152",
    licenseOrUse: "Research and paraphrase only. Lore about the Trojan War, opening paragraphs. The story around Troy and the focus on Achilles. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.sky",
    title: "Iliad, Book 17",
    publisher: "Homer, translated by A. T. Murray · Perseus",
    url: "https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0012.tlg001.perseus-eng3:17.543/",
    licenseOrUse: "Research and paraphrase only. Passage 17.543–555. Athena and the comparison with a rainbow. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.shield",
    title: "Iliad, Book 18",
    publisher: "Homer, translated by Samuel Butler · MIT Internet Classics Archive",
    url: "https://classics.mit.edu/Homer/iliad.18.xviii.html",
    licenseOrUse: "Research and paraphrase only. The request for armor for Achilles and the forging of the shield, 18.458–508. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.crowd",
    title: "Iliad, Book 18, the two cities",
    publisher: "Homer, Butler translation revised by Gregory Nagy and others · Perseus",
    url: "https://beta.perseus.tufts.edu/urn:cts:greekLit:tlg0012.tlg001.butlernagy2020-eng2:18.490/",
    licenseOrUse: "Research and paraphrase only. Passage 18.490–508. Compare the crowd with the seated elders. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.law",
    title: "Law of Dreros on the prohibition of holding the office of kosmos more than once within ten years",
    publisher: "Giacinto Falco · Politeia, University of Milan",
    url: "https://politeia.unimi.it/en/2024/02/09/gagarin-perlman-dr1-nomima-i-81-legge-di-dreros-sul-divieto-di-reiterazione-della-carica-di-kosmos-prima-di-dieci-anni-meta-vii-secolo-a-c-ca/",
    licenseOrUse: "Research and paraphrase only. Dr1, lines 1–4 and commentary on the disputed readings of the office and issuing authority. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.stone",
    title: "Photo of the law of Dreros · Figure 2, page 6",
    publisher: "James Whitley · Gaia 27, 2024",
    url: "https://orca.cardiff.ac.uk/id/eprint/170242/1/gaia-4620.pdf#page=7",
    licenseOrUse: "Research and paraphrase only. Section 2, pp. 5–6, paragraphs 14–17 and fig. 2. Oath, stone, public space and disputed function. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.words",
    title: "A Presocratics Reader, Xenophanes",
    publisher: "Patricia Curd and Richard McKirahan · Hackett",
    url: "https://users.manchester.edu/Facstaff/SSNaragon/Online/texts/316/Presocratics/Xenophanes.pdf",
    licenseOrUse: "Research and paraphrase only. B1, B10–11 and B32 with the note on Iliad 11.27 identified on p. 36. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.poet",
    title: "Xenophanes",
    publisher: "James H. Lesher · Stanford Encyclopedia of Philosophy",
    url: "https://plato.stanford.edu/entries/xenophanes/",
    licenseOrUse: "Research and paraphrase only. Sections 1, 2 and 5, life, criticism of Homer and the account of Iris. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  },
  {
    id: "source.greek.armor",
    title: "Iliad, Book 11",
    publisher: "Homer, translated by Samuel Butler · MIT Internet Classics Archive",
    url: "https://classics.mit.edu/Homer/iliad.11.xi.html",
    licenseOrUse: "Research and paraphrase only. Opening description of Agamemnon putting on his armor, 11.19–28. Serpents and rainbows. No image rights assumed.",
    accessedOn: "2026-12-24",
    reviewStatus: "reviewed"
  }
];

const claims: Claim[] = [
  {
    id: "claim.greek.epic",
    statement: "The Iliad, associated with Homer, grew out of Greek oral poetry and tells part of the story of the war at Troy. It centers on the warrior Achilles.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: [
      "source.greek.voice",
      "source.greek.troy",
      "source.greek.words"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.warning",
    statement: "In the Iliad the arrival of Athena in battle is compared to a rainbow sent by Zeus that could signal war or a storm disturbing workers and flocks.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.greek.sky"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.shield",
    statement: "A god makes a shield for Achilles. One of the imagined towns on it includes a wedding procession, dancing and a quarrel about payment after a death.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.greek.shield",
      "source.greek.crowd"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.crowd",
    statement: "Bystanders call out for opposing sides, while elders on stone seats stand with staffs to give judgments in turn.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.greek.crowd"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.square",
    statement: "Dreros on Crete had a small gathering space near a temple. A cracked block of stone bears a law from roughly 650 BCE. Its first three lines alternate direction and the fourth runs right to left.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.greek.reading",
      "source.greek.stone",
      "source.greek.law"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.limit",
    statement: "On the usual reading of the Dreros rule, a leading official with power to judge cases had to wait ten years to serve again. His official acts during an illegal return would be void.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: [
      "source.greek.law",
      "source.greek.stone"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.oath",
    statement: "The last line names people to take an oath, including the official whose powers the rule restricts.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.greek.law",
      "source.greek.stone"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.career",
    statement: "Xenophanes, a traveling Greek poet active around 540 BCE, described Homer’s influence and criticized stories told by Homer and Hesiod.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.greek.poet",
      "source.greek.words"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.conduct",
    statement: "Xenophanes objected to poets making gods steal and deceive. In a poem about a feast he calls for a hymn to a god and describes bread, cheese and honey.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.greek.words",
      "source.greek.poet"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.cloud",
    statement: "Xenophanes described Iris, the rainbow, as a cloud and named purple, red and a yellow-green color.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.greek.words",
      "source.greek.poet"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.compare",
    statement: "The color list invites comparison with something visible. Seeing colors alone cannot decide whether a warning was intended.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: [
      "source.greek.poet",
      "source.greek.words",
      "source.greek.sky"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.snakes",
    statement: "In Book 11, the poet compares snakes on armor to rainbows.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.greek.armor"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.greek.note",
    statement: "A later commentary on Iliad 11.27 preserves the two lines in which Xenophanes describes the cloud.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.greek.words",
      "source.greek.armor"
    ],
    reviewStatus: "reviewed"
  }
];

const prompts: UnderstandingPrompt[] = [
  {
    id: "prompt.greek.stories",
    lessonId,
    kind: "supported-selection",
    required: true,
    question: "Xenophanes wanted guests at a feast to sing to a god. What bothered him about Homer’s stories?",
    hint: "In “The poet who challenged Homer,” compare the stories he criticized with the song he wanted to hear.",
    bestOptionId: "option.greek.deeds",
    options: [
      {
        id: "option.greek.deeds",
        label: "The gods did things people would get in trouble for.",
        feedback: "Xenophanes thought people would blame each other for those same acts."
      },
      {
        id: "option.greek.prayer",
        label: "The stories had people singing to the gods at meals.",
        feedback: "In “The poet who challenged Homer,” whose poem describes the feast with bread, cheese and honey?"
      },
      {
        id: "option.greek.elders",
        label: "The stories had elders deciding cases instead of the crowd.",
        feedback: "Look at “The poet who challenged Homer.” Was the poet complaining about people in the town or about the gods in the stories?"
      }
    ],
    explanation: "Xenophanes objected to the way Homer described the gods. He could still want people to honor them at a feast."
  },
  {
    id: "prompt.greek.return",
    lessonId,
    kind: "concise-explanation",
    required: true,
    minimumResponseLength: 20,
    question: "Imagine everyone in Dreros trusts the judge who just finished his term. Would you keep the rule that makes him wait ten years or change it? Give one reason from the story in a sentence or two.",
    hint: "Think about the case you won in “The ten-year wait in Dreros.” Try “I’d keep the rule because ___” or “I’d change it because ___.”",
    explanation: "Accept either view with a reason tied to the town’s rule. A fixed wait could stop one man from keeping power and protect decisions from challenges. An exception could let a trusted judge keep hearing cases if the town changed the rule first."
  }
];

const sections: Lesson['sections'] = [
  {
    id: "section.greek.sky",
    heading: "A rainbow in the Iliad",
    purpose: "Start in the middle of a fight and take the listener out to the flock.",
    modules: [
      {
        id: "module.greek.fight",
        type: "prose",
        body: "In an ancient Greek story, two armies are fighting over the body of a dead warrior. A goddess wraps herself in a cloud and plunges into the battle.\n\nTo help you picture her arrival, the poet asks you to imagine a rainbow.",
        claimIds: [
          "claim.greek.warning"
        ],
        sourceIds: [
          "source.greek.sky"
        ]
      },
      {
        id: "module.greek.sign",
        type: "prose",
        body: "This is a rainbow the god Zeus sends as a warning. War might be coming. Or a storm so fierce that people have to stop work and their flocks are in trouble.",
        claimIds: [
          "claim.greek.warning"
        ],
        sourceIds: [
          "source.greek.sky"
        ]
      },
      {
        id: "module.greek.voice",
        type: "prose",
        body: "The story comes from the [[Iliad]], a long poem about the war at Troy. A long story in verse like this is called an epic. Singers passed down stories like these, and the name that stuck to this one was [[Homer]].\n\nOne Greek poet said everyone learned from Homer. He also thought Homer got some things badly wrong. Who got to decide a question like that? Homer himself could tell you quite a story about how people settled arguments.",
        claimIds: [
          "claim.greek.epic",
          "claim.greek.career"
        ],
        sourceIds: [
          "source.greek.voice",
          "source.greek.troy",
          "source.greek.words",
          "source.greek.poet"
        ]
      }
    ]
  },
  {
    id: "section.greek.shield",
    heading: "The argument on a shield",
    purpose: "Distinguish taking a side from having power to rule.",
    modules: [
      {
        id: "module.greek.town",
        type: "prose",
        body: "There’s an argument going on inside the [[Iliad]] itself. You can hear the shouting in a scene small enough to fit on a shield.\n\nIn the poem, a god makes a shield for the warrior Achilles. On it he makes a whole town. Wedding torches flare. Young men dance in circles. And in a crowd nearby, two men are fighting over a payment for someone’s death.",
        claimIds: [
          "claim.greek.shield",
          "claim.greek.epic"
        ],
        sourceIds: [
          "source.greek.shield",
          "source.greek.crowd",
          "source.greek.voice",
          "source.greek.troy",
          "source.greek.words"
        ]
      },
      {
        id: "module.greek.seats",
        type: "prose",
        body: "People shout for one side or the other. The men who get to judge the case sit in a circle on smooth stone benches. These are the town’s elders. One at a time, each takes a staff, stands up and gives his judgment.\n\nWho gets to be one of the people whose decisions count? On a Greek island, a real town carved a rule about that into stone.",
        claimIds: [
          "claim.greek.crowd",
          "claim.greek.square",
          "claim.greek.limit"
        ],
        sourceIds: [
          "source.greek.crowd",
          "source.greek.stone",
          "source.greek.law"
        ]
      }
    ]
  },
  {
    id: "section.greek.law",
    heading: "The ten-year wait in Dreros",
    purpose: "Ground a limit on office in the place, the carving and its human consequences.",
    modules: [
      {
        id: "module.greek.lines",
        type: "prose",
        body: "Around 650 BCE, the town of [[Dreros]] set a limit on one of its most powerful men. He was an official who could decide cases.\n\nDreros stood on Crete, an island south of mainland Greece. People gathered in a small square near a temple. One of the town’s laws survives on a cracked block of stone. Follow the Greek letters to the end of the first line and the next line runs back the other way.",
        claimIds: [
          "claim.greek.square",
          "claim.greek.limit"
        ],
        sourceIds: [
          "source.greek.stone",
          "source.greek.law"
        ]
      },
      {
        id: "module.greek.locator",
        type: "historical-map",
        eyebrow: "Eastern Mediterranean",
        title: "Dreros on Crete",
        body: "South of mainland Greece, the long island of Crete stretches across the bottom of the Aegean Sea. The town of Dreros stood toward its eastern end.",
        mediaId: "media.greek.locator",
        periodLabel: "About 650 BCE",
        focusPlace: "Dreros, Crete",
        modernContext: "Greece, in southern Europe",
        accessibleSummary: "Dreros is on the eastern half of Crete. The island sits south of mainland Greece, between Europe and Africa, with the Aegean Sea to its north.",
        compactLabel: "Modern coast · the dot marks the town",
        coordinateNote: "Site point from GeoNames. Shores from Natural Earth. The box in the corner shows the area of the larger map.",
        uncertaintyNote: "The shoreline has changed over time. The dot shows roughly where the town was.",
        depictionStatus: "illustrative-reconstruction",
        claimIds: [
          "claim.greek.square"
        ],
        sourceIds: [
          "source.greek.atlas",
          "source.greek.dreros",
          "source.greek.stone",
          "source.greek.law"
        ]
      },
      {
        id: "module.greek.reading",
        type: "evidence",
        title: "The words for “ten years”",
        artifactLabel: "Law of Dreros · Neapoli 239",
        body: "Start at the right of line 1. Follow the arrow past the red letters. At the end, come back along line 2. The red words mean “ten years.” Line 4 names the people who took the oath.",
        mediaId: "media.greek.law",
        layout: "stacked",
        scaleNote: "This guide uses modern type for the four main lines. The big letters below repeat the red words from left to right. Open Source and image details for a photo of the stone.",
        claimIds: [
          "claim.greek.square",
          "claim.greek.limit",
          "claim.greek.oath"
        ],
        sourceIds: [
          "source.greek.reading",
          "source.greek.stone",
          "source.greek.law"
        ]
      },
      {
        id: "module.greek.wait",
        type: "prose",
        body: "Here’s how most scholars read the rule. Once the official finished his term, or time in the job, he had to wait ten years to take it again.\n\nImagine you win a case. Then you learn that the man who decided it took the job again after just three years. Under this law, his decision would count for nothing. There goes your win.",
        claimIds: [
          "claim.greek.limit"
        ],
        sourceIds: [
          "source.greek.law",
          "source.greek.stone"
        ]
      },
      {
        id: "module.greek.promise",
        type: "prose",
        body: "The last line lists the people who had to make a solemn promise, an oath. One of them was the very man the law was about.\n\nIn Homer’s town the elders could judge a case. In Dreros even a judge had to follow the town’s rule. But who could settle a dispute about Homer himself? Imagine two poets disagreeing about the gods. Whose word would you take?",
        claimIds: [
          "claim.greek.oath",
          "claim.greek.limit",
          "claim.greek.compare"
        ],
        sourceIds: [
          "source.greek.law",
          "source.greek.stone",
          "source.greek.poet",
          "source.greek.words",
          "source.greek.sky"
        ]
      }
    ]
  },
  {
    id: "section.greek.poet",
    heading: "The poet who challenged Homer",
    purpose: "Name the critic only as he takes the central role.",
    modules: [
      {
        id: "module.greek.names",
        type: "prose",
        body: "[[Xenophanes]] was the poet who said everyone learned from [[Homer]]. He traveled the Greek world. He lived around a hundred years after the people of Dreros carved their rule.\n\nHe took on Homer by name. In the old stories, gods stole things and tricked each other. People would blame you for doing those things. Why tell stories like that about the gods?",
        claimIds: [
          "claim.greek.career",
          "claim.greek.conduct",
          "claim.greek.square"
        ],
        sourceIds: [
          "source.greek.poet",
          "source.greek.words",
          "source.greek.stone",
          "source.greek.law"
        ]
      },
      {
        id: "module.greek.feast",
        type: "prose",
        body: "Xenophanes cared about honoring the gods. In one poem he describes a feast with bread, cheese and honey on the table. Before the guests dig in, he wants them to sing in praise of a god.\n\nHe had something to say about rainbows, too.",
        claimIds: [
          "claim.greek.conduct",
          "claim.greek.cloud"
        ],
        sourceIds: [
          "source.greek.words",
          "source.greek.poet"
        ]
      }
    ]
  },
  {
    id: "section.greek.cloud",
    heading: "Two lines about a cloud",
    purpose: "Return to the two kinds of questions the rainbow raises and close on a transmission surprise.",
    modules: [
      {
        id: "module.greek.colors",
        type: "prose",
        body: "[[Xenophanes]] called the rainbow a cloud. He even listed colors you could look for yourself. Purple. Red. A greenish yellow.\n\nYou could wait for the next rainbow and see how well his words fit. Even if you spotted every color he named, how would you know whether a god had sent you a warning?",
        claimIds: [
          "claim.greek.cloud",
          "claim.greek.compare",
          "claim.greek.warning"
        ],
        sourceIds: [
          "source.greek.words",
          "source.greek.poet",
          "source.greek.sky"
        ]
      },
      {
        id: "module.greek.margin",
        type: "prose",
        body: "Xenophanes put his idea into two lines of poetry. We still have them thanks to someone who was reading the [[Iliad]].",
        claimIds: [
          "claim.greek.note",
          "claim.greek.limit",
          "claim.greek.snakes",
          "claim.greek.career",
          "claim.greek.cloud"
        ],
        sourceIds: [
          "source.greek.words",
          "source.greek.armor",
          "source.greek.law",
          "source.greek.stone",
          "source.greek.poet"
        ]
      },
      {
        id: "module.greek.readers",
        type: "knowledge",
        title: "How two lines survived",
        eyebrow: "A reader’s note",
        body: "A reader linked two passages that both mention rainbows.",
        items: [
          {
            label: "In the Iliad",
            detail: "Snakes curve across a warrior’s armor like rainbows in the sky."
          },
          {
            label: "In the note on those snakes",
            detail: "The writer quotes the two lines where Xenophanes calls the rainbow a cloud and names its colors."
          }
        ],
        claimIds: [
          "claim.greek.snakes",
          "claim.greek.note",
          "claim.greek.cloud"
        ],
        sourceIds: [
          "source.greek.words",
          "source.greek.armor",
          "source.greek.poet"
        ]
      },
      {
        id: "module.greek.sky-again",
        type: "prose",
        body: "A town could decide whose judgment counted in a court. No rule like that could settle what a rainbow meant. Anyone who heard the two poems could look up at the same sky and weigh the poets’ words.\n\nAnd the very poem Xenophanes dared to argue with helped save his words.",
        claimIds: [
          "claim.greek.note",
          "claim.greek.limit",
          "claim.greek.career",
          "claim.greek.cloud",
          "claim.greek.compare"
        ],
        sourceIds: [
          "source.greek.words",
          "source.greek.law",
          "source.greek.stone",
          "source.greek.poet",
          "source.greek.sky"
        ]
      }
    ]
  },
  {
    id: "section.greek.choices",
    heading: "Poets and judges",
    purpose: "Use the poet’s own criticism and weigh an exception to the law.",
    modules: [
      {
        id: "module.greek.stories",
        type: "prompt",
        promptId: "prompt.greek.stories",
        claimIds: [],
        sourceIds: []
      },
      {
        id: "module.greek.return",
        type: "prompt",
        promptId: "prompt.greek.return",
        claimIds: [],
        sourceIds: []
      }
    ]
  }
];

const terms: Lesson['terms'] = [
  {
    id: "term.greek.poem",
    label: "Iliad",
    kind: "thing",
    primarySectionId: "section.greek.sky",
    definition: "A long Greek poem about part of the war at Troy. It includes a town full of people on a warrior’s shield.",
    gloss: "Greek poem about the war at Troy",
    featured: true,
    claimIds: [
      "claim.greek.epic",
      "claim.greek.shield"
    ],
    sourceIds: [
      "source.greek.voice",
      "source.greek.troy",
      "source.greek.words",
      "source.greek.shield",
      "source.greek.crowd"
    ]
  },
  {
    id: "term.greek.homer",
    label: "Homer",
    kind: "person",
    primarySectionId: "section.greek.sky",
    definition: "The name Greeks gave the poet of the Iliad. The story drew on generations of singers.",
    gloss: "Poet linked to the Iliad",
    featured: true,
    claimIds: [
      "claim.greek.epic"
    ],
    sourceIds: [
      "source.greek.voice",
      "source.greek.troy",
      "source.greek.words"
    ]
  },
  {
    id: "term.greek.town",
    label: "Dreros",
    kind: "place",
    primarySectionId: "section.greek.law",
    definition: "A town on the Greek island of Crete. Its law limited how often one man could hold a powerful job.",
    gloss: "Town on Crete with a ten-year wait between terms",
    featured: true,
    claimIds: [
      "claim.greek.square",
      "claim.greek.limit"
    ],
    sourceIds: [
      "source.greek.stone",
      "source.greek.law"
    ]
  },
  {
    id: "term.greek.poet",
    label: "Xenophanes",
    kind: "person",
    primarySectionId: "section.greek.poet",
    definition: "A traveling Greek poet who questioned Homer’s stories about the gods. His own poems urged people to honor them.",
    gloss: "Poet who challenged Homer’s stories",
    featured: true,
    claimIds: [
      "claim.greek.career",
      "claim.greek.conduct"
    ],
    sourceIds: [
      "source.greek.poet",
      "source.greek.words"
    ]
  }
];

const media: MediaAsset[] = [
  {
    locator: mediaLocator("media.greek.hero"),
    id: "media.greek.hero",
    alt: "A rainbow spans a darkening sky above a flock as a storm approaches.",
    depictionMode: "evidence-based-reconstruction",
    depictionLabel: "The rainbow in the Iliad · imagined scene",
    rightsLabel: "Chronos · AI-assisted historical illustration",
    sourceIds: [
      "source.greek.sky"
    ],
    reviewStatus: "approved",
    visualBriefRef: "docs/research/from-epic-tradition-to-public-argument.md#image-lifecycle"
  },
  {
    locator: mediaLocator("media.greek.locator"),
    id: "media.greek.locator",
    alt: "Dreros is on the eastern half of Crete. The island sits south of mainland Greece, between Europe and Africa, with the Aegean Sea to its north.",
    depictionMode: "map",
    depictionLabel: "Locator · modern geography",
    rightsLabel: "Chronos · Natural Earth, public domain · GeoNames point, CC BY 4.0 · https://creativecommons.org/licenses/by/4.0/",
    sourceIds: [
      "source.greek.atlas",
      "source.greek.dreros"
    ],
    reviewStatus: "approved",
    visualBriefRef: "docs/research/from-epic-tradition-to-public-argument.md#image-lifecycle"
  },
  {
    locator: mediaLocator("media.greek.law"),
    id: "media.greek.law",
    alt: "Arrows show how to follow the law of Dreros. The first line runs right to left, the second left to right, the third and fourth right to left. The words for ten years are enlarged below.",
    depictionMode: "diagram",
    depictionLabel: "Law of Dreros · four lines in modern type",
    rightsLabel: "Chronos · adapted from M. I. De Rossi, Legge di Drero (2017) · CC BY 4.0 · https://creativecommons.org/licenses/by/4.0/",
    sourceIds: [
      "source.greek.reading",
      "source.greek.stone",
      "source.greek.law"
    ],
    reviewStatus: "approved",
    visualBriefRef: "docs/research/from-epic-tradition-to-public-argument.md#image-lifecycle"
  },
];

const card: KnowledgeCard = {
  id: "card.greek.rainbow",
  title: "Two Poets and a Rainbow",
  category: "idea",
  cardClass: "legacy",
  date: {
    startYear: -800,
    endYear: -500,
    display: "c. 800–500 BCE",
    approximate: true
  },
  place: "Greek world",
  significance: "You could love a story enough to pass it on and still argue about what it said.",
  revealTitle: "Two views of the sky",
  revealBody: "You followed a rainbow from a warning in a war story to two lines someone saved in a note.",
  depictionLabel: "Imagined scene from the Iliad",
  facts: [
    "In the Iliad, Zeus sends a rainbow as a warning.",
    "Xenophanes describes a cloud and names its colors.",
    "He criticized Homer and still asked guests to praise a god.",
    "A note on Homer’s poem preserves the two lines about the cloud."
  ],
  sourceIds: [
    "source.greek.sky",
    "source.greek.words",
    "source.greek.armor",
    "source.greek.poet"
  ],
  mediaId: "media.greek.hero",
  recallPrompt: "How did a poem Xenophanes challenged help keep his words alive?",
  lessonIds: [lessonId],
  unlockLessonId: lessonId,
};

const lesson: Lesson = {
  id: lessonId, status: 'published', legacyAliases: [],
  title: 'From Epic Tradition to Public Argument',
  masthead: 'About 800–500 BCE',
  place: 'The Greek world around the Aegean Sea',
  chronology: { startYear: -800, endYear: -500, display: 'About 800–500 BCE', approximate: true },
  significance: 'One Greek poet said everyone learned from Homer. So why did he think Homer got the gods wrong?',
  learningOutcome: 'You heard a poet challenge Homer and saw how a Greek town could take away a judge’s power.',
  heroMediaId: 'media.greek.hero', heroLabel: 'Imagined scene from the Iliad',
  heroCaption: "The poet asks listeners to picture a rainbow that warns of a storm.",
  orientationMapModuleId: 'module.greek.locator',
  orientationPlacement: 'after-opening',
  sections, terms, sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(claim => claim.id), sourceIds: sources.map(source => source.id),
  mediaIds: media.map(asset => asset.id), promptIds: prompts.map(prompt => prompt.id),
};

export const greekContent: AuthoredContentModule = { sources, claims, lessons: [lesson], prompts, media: [...media, {
    id: 'media.greek.athena',
    locator: mediaLocator('media.greek.athena'),
    alt: 'Athena emerges from a bright cloud among warriors with raised spears and bronze helmets. One looks up from behind his shield.',
    depictionMode: 'evidence-based-reconstruction',
    depictionLabel: 'Athena enters the battle',
    rightsLabel: 'Chronos · AI-assisted illustration',
    sourceIds: ['source.greek.sky', 'source.greek.voice'],
    reviewStatus: 'approved',
    visualBriefRef: 'docs/research/from-epic-tradition-to-public-argument.md#image-lifecycle'
  }], cards: [card] };
