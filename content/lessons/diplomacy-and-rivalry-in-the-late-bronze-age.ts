import type { Claim, Lesson, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';
import { diplomacyMedia, diplomacyMediaSources, locator, tyreCard, tyreLetter, wallView } from './diplomacy-media';

const lessonId = 'lesson.bronze-age.diplomacy-and-rivalry';

const sources: Source[] = [
  ...diplomacyMediaSources,
  {
    id: "source.diplomacy.moran-1992",
    title: "The Amarna Letters",
    publisher: "William L. Moran · Johns Hopkins University Press, 1992",
    url: "https://nuttersworld.com/pdfs/Moran_W_the_amarna_letters.pdf#page=64",
    licenseOrUse: "EA 8 (VAT 152), pp. 16–17 and EA 41, pp. 114–115. Paraphrase of the letters, with sender claims attributed.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.gestoso",
    title: "The gold and silver hoard from Tell El-Amarna",
    publisher: "Graciela Gestoso Singer · Aula Orientalis 31/2, 2013",
    url: "https://www.ub.edu/ipoa/wp-content/uploads/2021/08/20132AuOrGestoso.pdf#page=5",
    licenseOrUse: "p. 253, EA 8. A second reading of the same complaint.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.knott-2016",
    title: "The Amarna Letters",
    publisher: "Elizabeth Knott · The Metropolitan Museum of Art",
    url: "https://www.metmuseum.org/essays/the-amarna-letters",
    licenseOrUse: "Opening and discussion of local rulers, great kings, greetings, gifts and scribes.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.met-tyre",
    title: "Royal letter from Abi-milku of Tyre to the king of Egypt",
    publisher: "The Metropolitan Museum of Art",
    url: "https://www.metmuseum.org/art/collection/search/544696",
    licenseOrUse: "Object 24.2.12, description, dimensions and medium. Image marked public domain.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.tyre-text",
    title: "Amarna Texts, no. 103",
    publisher: "William Moran · The Metropolitan Museum of Art",
    url: "https://resources.metmuseum.org/resources/metpublications/pdf/Cuneiform_Texts_in_The_Metropolitan_Museum_of_Art_Volume_I_Tablets_Cones_and_Bricks_of_the_Third_.pdf#page=206",
    licenseOrUse: "EA 153, pp. 150–151, lines 1–20. Closing lines uncertain.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.atlas",
    title: "Revolutionizing a World",
    publisher: "Mark Altaweel and Andrea Squitieri · UCL Press",
    url: "https://discovery.ucl.ac.uk/id/eprint/10043503/1/Revolutionizing-a-World.pdf#page=44",
    licenseOrUse: "Figure 2.3, city locations only. The map combines periods.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.dai",
    title: "Experimental Archaeology",
    publisher: "German Archaeological Institute",
    url: "https://www.dainst.org/blogs/experimental-archaeology-research-strategy-with-a-wow-factor/386",
    licenseOrUse: "Hattusa wall project, tower models, foundations and reconstructed stretch.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.pallavini",
    title: "The Case Studies",
    publisher: "Marta Pallavini · De Gruyter, 2025",
    url: "https://doi.org/10.1515/9783111712383-004",
    licenseOrUse: "Section 2.2, pp. 27–31, Hittite royal account, Egyptian narratives and EA 41. CC BY 4.0.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.memphis",
    title: "Ramesses II War Scenes",
    publisher: "University of Memphis · Karnak Great Hypostyle Hall Project",
    url: "https://www.memphis.edu/hypostyle/tour_hall/ramesses_ii_scenes.php",
    licenseOrUse: "Opening account of the battle and the later war scenes.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.bryce-2006",
    title: "The “Eternal Treaty” from the Hittite Perspective",
    publisher: "Trevor Bryce · British Museum Studies in Ancient Egypt and Sudan 6",
    url: "https://e-edu.nbu.bg/pluginfile.php/1152534/mod_resource/content/1/Bryce_The%20Eternal%20Treaty.pdf",
    licenseOrUse: "pp. 1–4, 8–10. Conflict, command, alliance and competing explanations.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.anet-goetze",
    title: "Treaty between Hattusilis and Ramses II",
    publisher: "Albrecht Goetze · Ancient Near Eastern Texts, 3rd edition",
    url: "https://e-edu.nbu.bg/pluginfile.php/753301/mod_resource/content/1/AncientNearEasternTexts_Pritchard1969.pdf#page=228",
    licenseOrUse: "pp. 201–203, KBo 1.7 and duplicates, especially obverse lines 15–35.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.anet-wilson",
    title: "Treaty between the Hittites and Egypt",
    publisher: "John A. Wilson · Ancient Near Eastern Texts, 3rd edition",
    url: "https://e-edu.nbu.bg/pluginfile.php/753301/mod_resource/content/1/AncientNearEasternTexts_Pritchard1969.pdf#page=227",
    licenseOrUse: "pp. 199–201, Egyptian text and account of the two seals.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  },
  {
    id: "source.diplomacy.archaeology-2010",
    title: "From Priestess to Princess",
    publisher: "Carly Silver · Archaeology, Archaeological Institute of America",
    url: "https://archive.archaeology.org/online/features/iron_ladies/puduhepa.html",
    licenseOrUse: "Puduhepa’s seal and exchanges with Ramesses about a royal marriage.",
    accessedOn: "2026-12-18",
    reviewStatus: "reviewed"
  }
];

const claims: Claim[] = [
  {
    id: "claim.diplomacy.complaint",
    statement: "Babylon’s king reports that his merchants were killed and robbed in Canaan. He holds Egypt responsible for intervening and demands repayment and punishment.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.moran-1992",
      "source.diplomacy.gestoso"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.envoy",
    statement: "The king warns that further attacks could cut off messengers and asks for his own messenger back promptly with Egypt’s decision. The opening greets the pharaoh, family, horses and chariots.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.moran-1992",
      "source.diplomacy.gestoso"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.places",
    statement: "Babylon lay east of Canaan, on the eastern side of the Mediterranean world. Egypt controlled cities in the Levant, including coastal Tyre.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.atlas",
      "source.diplomacy.knott-2016",
      "source.diplomacy.gestoso"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.clay",
    statement: "The fourteenth-century BCE letters found at Amarna in Egypt include clay tablets with wedge-shaped writing in Akkadian. Scribes pressed a reed stylus into soft clay.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.knott-2016",
      "source.diplomacy.met-tyre"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.rank",
    statement: "Rulers of large independent kingdoms could address one another as brothers to claim equal standing. Smaller rulers under Egypt used servant language.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.knott-2016",
      "source.diplomacy.moran-1992",
      "source.diplomacy.tyre-text"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.tyre",
    statement: "On a tablet 7.7 cm tall, Tyre’s ruler calls himself a servant, describes bowing seven times and seven times again, and reports obedience.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.met-tyre",
      "source.diplomacy.tyre-text"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.protection",
    statement: "Tyre’s ruler appears to seek protection in return for loyalty.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: [
      "source.diplomacy.tyre-text",
      "source.diplomacy.met-tyre",
      "source.diplomacy.knott-2016"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.gifts",
    statement: "An earlier king of Hatti invokes his friendship with the new pharaoh’s father, asks for gifts and lists silver vessels shaped like a stag and a young ram among his own gifts.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.moran-1992",
      "source.diplomacy.pallavini",
      "source.diplomacy.atlas"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.walls",
    statement: "At Hattusa in central Anatolia in modern Turkey, builders used unbaked mud bricks above stone foundations. Tower models helped guide a modern reconstruction of 65 metres of wall.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.dai",
      "source.diplomacy.atlas"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.battle",
    statement: "As Hittite power spread into Syria both kingdoms claimed Kadesh. About 1274 BCE Ramesses II fought the army of the Hittite king Muwatalli II there.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.bryce-2006",
      "source.diplomacy.memphis"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.command",
    statement: "Hattusili, the Hittite king’s younger brother, commanded troops and chariots on that campaign. He later ruled Hatti.",
    kind: "interpretation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.pallavini",
      "source.diplomacy.bryce-2006"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.result",
    statement: "Ramesses presented a victory on temple walls. His army withdrew and campaigns continued in the region.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.memphis",
      "source.diplomacy.bryce-2006",
      "source.diplomacy.pallavini"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.benefit",
    statement: "Egypt faced threats from the west and Hatti from the east. Peace could free troops, but a request for aid could pull the other party into a war.",
    kind: "interpretation",
    certainty: "moderate",
    sourceIds: [
      "source.diplomacy.bryce-2006",
      "source.diplomacy.anet-goetze",
      "source.diplomacy.anet-goetze"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.treaty",
    statement: "About 1259 BCE Ramesses and Hattusili made peace as brothers and pledged not to invade each other to take territory. Each court sent a version on silver.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.bryce-2006",
      "source.diplomacy.anet-goetze",
      "source.diplomacy.anet-wilson"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.aid",
    statement: "If attacked by a foreign enemy, either ruler could call for help. The other pledged infantry and chariots.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.anet-goetze",
      "source.diplomacy.bryce-2006"
    ],
    reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.queen",
    statement: "Egypt’s account describes Hattusili’s seal and Queen Puduhepa’s on opposite sides. Later she corresponded with Ramesses over a marriage between him and her daughter.",
    kind: "observation",
    certainty: "high",
    sourceIds: [
      "source.diplomacy.anet-wilson",
      "source.diplomacy.archaeology-2010"
    ],
    reviewStatus: "reviewed"
  }
];

const prompts: UnderstandingPrompt[] = [
  {
    id: "prompt.diplomacy.aid",
    lessonId, kind: "supported-selection",
    required: true,
    question: "Imagine three messages from the king of Hatti. Which one would mean Egypt had to send soldiers under the treaty?",
    bestOptionId: "option.diplomacy.troops",
    hint: "Read “Egypt’s promise” again. Look for the two things that had to happen.",
    options: [
      {
        id: "option.diplomacy.report",
        label: "An army has invaded us. We can handle it ourselves.",
        feedback: "Look at “Egypt’s promise”. Once Hatti is under attack, what does its king need to do?"
      },
      {
        id: "option.diplomacy.troops",
        label: "An army has invaded us. Please send help.",
        feedback: "Yes. Hatti was under attack and its king asked for help."
      },
      {
        id: "option.diplomacy.attack",
        label: "We’re invading another kingdom. Please send soldiers to help us.",
        feedback: "In “Egypt’s promise”, which kingdom is the enemy army marching into?"
      }
    ],
    explanation: "Egypt agreed to send soldiers and chariots when an enemy invaded Hatti and the Hittite king asked for help. Hatti made the same promise to Egypt."
  },
  {
    id: "prompt.diplomacy.risk",
    lessonId, kind: "concise-explanation",
    required: true,
    minimumResponseLength: 20,
    question: "Imagine you rule Egypt. Would you promise to defend Hatti if Hatti promised to defend Egypt too? Give one reason from the story in a sentence or two.",
    hint: "Reread the two promises and the paragraph about the risk. Try “I would agree because ___” or “I would say no because ___”.",
    explanation: "Either answer can work. Egypt could count on a former enemy for help if invaded. It also risked sending soldiers away to fight a war while Egypt itself was safe. Look for one reason tied to the promise."
  }
];

const sections: Lesson['sections'] = [
  {
    id: "section.diplomacy.road",
    heading: "An attack in Canaan",
    purpose: "Open on the urgent return and locate the disputed responsibility.",
    modules: [
      {
        id: "module.diplomacy.report",
        type: "prose",
        body: "About 3,350 years ago, the king of Babylon sent a letter to Egypt. He wanted his messenger back right away, with an answer.\n\nSome of the king’s merchants had stopped to do business in [[Canaan]], a land on the eastern shore of the Mediterranean Sea. In his letter, the king said men had killed the merchants and stolen their money.\n\nBabylon lay far to the east. The rulers of cities in Canaan took orders from Egypt. So the king of Babylon demanded that the [[pharaoh]], Egypt’s king, punish the attackers and get the money back. What if the same men killed one of Egypt’s messengers next? The king warned that the two rulers might have to stop sending messengers altogether.",
        claimIds: [
          "claim.diplomacy.complaint",
          "claim.diplomacy.envoy",
          "claim.diplomacy.places"
        ],
        sourceIds: [
          "source.diplomacy.moran-1992",
          "source.diplomacy.gestoso",
          "source.diplomacy.atlas",
          "source.diplomacy.knott-2016"
        ]
      },
      locator,
      {
        id: "module.diplomacy.greeting",
        type: "prose",
        body: "We have the letter. We don’t know whether the king ever got the money back.\n\nGo back to the first lines, though, and you might wonder why the king sounded so friendly. The king of Babylon wished good health to the pharaoh, his family, his horses and even his chariots. And he called the pharaoh his brother.\n\nWhat did kings owe each other when they called each other “brother”?",
        claimIds: [
          "claim.diplomacy.envoy",
          "claim.diplomacy.rank"
        ],
        sourceIds: [
          "source.diplomacy.moran-1992",
          "source.diplomacy.gestoso",
          "source.diplomacy.knott-2016",
          "source.diplomacy.tyre-text"
        ]
      }
    ]
  },
  {
    id: "section.diplomacy.letters",
    heading: "Two letters to Egypt",
    purpose: "Let the reader compare two openings on clay and hear the difference in rank.",
    modules: [
      {
        id: "module.diplomacy.archive",
        type: "prose",
        body: "That letter turned up in Egypt, at a place called Amarna. Hundreds of clay tablets survived there. Scribes pressed the tip of a reed into soft clay, leaving rows of tiny wedges. Many of the letters are in a language called Akkadian. Scribes in distant kingdoms could read it too.",
        claimIds: [
          "claim.diplomacy.clay"
        ],
        sourceIds: [
          "source.diplomacy.knott-2016",
          "source.diplomacy.met-tyre"
        ]
      },
      {
        id: "module.diplomacy.tyre",
        type: "prose",
        body: "Another tablet came from the coastal city of [[Tyre]]. Its ruler calls himself the pharaoh’s servant. He writes that he bows at the pharaoh’s feet seven times and seven times again.\n\nThen he reports that he has done what the pharaoh ordered. Some words near the end are hard to read, but he seems to be asking the pharaoh to keep him safe.\n\nBoth rulers wanted Egypt’s help. The ruler of Tyre could point to his obedience. The king of Babylon could speak to the pharaoh as an equal. That’s what the word “brother” told the person reading the letter.",
        claimIds: [
          "claim.diplomacy.places",
          "claim.diplomacy.tyre",
          "claim.diplomacy.protection",
          "claim.diplomacy.rank"
        ],
        sourceIds: [
          "source.diplomacy.atlas",
          "source.diplomacy.knott-2016",
          "source.diplomacy.gestoso",
          "source.diplomacy.met-tyre",
          "source.diplomacy.tyre-text",
          "source.diplomacy.moran-1992"
        ]
      },
      tyreLetter
    ]
  },
  {
    id: "section.diplomacy.gifts",
    heading: "Gifts for a new king",
    purpose: "Introduce Hatti through its builders and one specific exchange.",
    modules: [
      {
        id: "module.diplomacy.walls",
        type: "prose",
        body: "Imagine taking a message from Egypt to the king of [[Hatti]], the kingdom of the Hittites. Far to the north, in what’s now Turkey, you’d reach a capital ringed by towers and walls of mud brick built on stone. What else might you carry besides the letter?",
        claimIds: [
          "claim.diplomacy.walls",
          "claim.diplomacy.rank"
        ],
        sourceIds: [
          "source.diplomacy.dai",
          "source.diplomacy.atlas",
          "source.diplomacy.knott-2016",
          "source.diplomacy.moran-1992",
          "source.diplomacy.tyre-text"
        ]
      },
      {
        id: "module.diplomacy.cups",
        type: "prose",
        body: "One Hittite king expected presents. In a letter to a new pharaoh, he called him brother and asked why the gifts had stopped. The pharaoh’s father used to send them.\n\nAt the end the Hittite king listed what he was sending to Egypt, including two silver drinking cups. One was shaped like a stag, the other like a young ram. Sending gifts back would be a way for the new pharaoh to say that the friendship would continue.",
        claimIds: [
          "claim.diplomacy.gifts"
        ],
        sourceIds: [
          "source.diplomacy.moran-1992",
          "source.diplomacy.pallavini",
          "source.diplomacy.atlas"
        ]
      },
      wallView
    ]
  },
  {
    id: "section.diplomacy.kadesh",
    heading: "The battle at Kadesh",
    purpose: "Distinguish the reigning king from his brother and the victory story from the outcome.",
    modules: [
      {
        id: "module.diplomacy.armies",
        type: "prose",
        body: "Generations later, Egypt and Hatti both claimed a city called Kadesh, in what’s now Syria. As the Hittites took over more land in Syria, they came up against cities ruled by Egypt. Whose orders would the people of Kadesh have to follow?\n\nAround 1274 BCE, the pharaoh [[Ramesses II]] led his army to Kadesh. Facing him was a Hittite commander named [[Hattusili]]. He led soldiers and chariots against Egypt. The king of the Hittites was Hattusili’s older brother.",
        claimIds: [
          "claim.diplomacy.battle",
          "claim.diplomacy.command"
        ],
        sourceIds: [
          "source.diplomacy.bryce-2006",
          "source.diplomacy.memphis",
          "source.diplomacy.pallavini"
        ]
      },
      {
        id: "module.diplomacy.withdrawal",
        type: "prose",
        body: "Back in Egypt, Ramesses had the battle carved as a victory on temple walls. His army had survived a fierce attack, but it had also pulled back from Kadesh. For years afterward, Ramesses kept sending armies into the region.",
        claimIds: [
          "claim.diplomacy.result"
        ],
        sourceIds: [
          "source.diplomacy.memphis",
          "source.diplomacy.bryce-2006",
          "source.diplomacy.pallavini"
        ]
      }
    ]
  },
  {
    id: "section.diplomacy.peace",
    heading: "The treaty between Egypt and Hatti",
    purpose: "Connect the strategic gain to the cost of a reciprocal promise and make the queen visible.",
    modules: [
      {
        id: "module.diplomacy.agreement",
        type: "prose",
        body: "Fifteen years later, the commander [[Hattusili]] had become king of Hatti. Egypt faced the danger of an attack from the west. Hatti had enemies to the east. If the two kingdoms made peace, each could spare more soldiers to guard its other borders.\n\nAround 1259 BCE, Hattusili and Ramesses made a [[treaty]], a written agreement. They called each other brothers and promised to stop trying to take each other’s land. Then they went a step further.",
        claimIds: [
          "claim.diplomacy.command",
          "claim.diplomacy.benefit",
          "claim.diplomacy.treaty"
        ],
        sourceIds: [
          "source.diplomacy.pallavini",
          "source.diplomacy.bryce-2006",
          "source.diplomacy.anet-goetze",
          "source.diplomacy.anet-wilson"
        ]
      },
      {
        id: "module.diplomacy.pledges",
        type: "knowledge",
        eyebrow: "Help against an invader",
        title: "What each king promised",
        body: "Here are two parts of the treaty in everyday words.",
        items: [
          {
            label: "Egypt’s promise",
            detail: "If an enemy invaded Hatti and its king asked for help, Egypt had to send soldiers and chariots to defend Hatti."
          },
          {
            label: "Hatti’s promise",
            detail: "If an enemy invaded Egypt and its king asked for help, Hatti had to send soldiers and chariots to defend Egypt."
          }
        ],
        claimIds: [
          "claim.diplomacy.aid"
        ],
        sourceIds: [
          "source.diplomacy.anet-goetze",
          "source.diplomacy.bryce-2006"
        ]
      },
      {
        id: "module.diplomacy.seals",
        type: "prose",
        body: "Each king sent the other a copy on silver. The Egyptian record describes two seals, marks that showed whose agreement this was. One side of Hatti’s tablet bore the seal of Hattusili. On the other was the seal of the Hittite queen, Puduhepa. Years later, she and Ramesses exchanged letters about his marriage to her daughter.\n\nFor both kings the deal carried a risk. Even if your own people were safe, your soldiers might have to leave home to fight someone else’s war.\n\nThink of the messenger from Babylon who needed an answer. Calling the pharaoh “brother” let his king ask for help as an equal. The pharaoh still had to decide what to do.\n\nNow picture a messenger from Hatti bringing word of an invasion. If his king asked for help, Egypt had already given its answer. The man who once led chariots against Egypt could call on Egyptian chariots to come to his defense.",
        claimIds: [
          "claim.diplomacy.treaty",
          "claim.diplomacy.queen",
          "claim.diplomacy.envoy",
          "claim.diplomacy.rank",
          "claim.diplomacy.aid",
          "claim.diplomacy.command",
          "claim.diplomacy.benefit"
        ],
        sourceIds: [
          "source.diplomacy.bryce-2006",
          "source.diplomacy.anet-goetze",
          "source.diplomacy.anet-wilson",
          "source.diplomacy.archaeology-2010",
          "source.diplomacy.moran-1992",
          "source.diplomacy.gestoso",
          "source.diplomacy.knott-2016",
          "source.diplomacy.tyre-text",
          "source.diplomacy.pallavini"
        ]
      }
    ]
  },
  {
    id: "section.diplomacy.questions",
    heading: "Questions about the treaty",
    purpose: "Check the trigger for aid and invite a reasoned choice.",
    modules: [
      {
        type: "prompt",
        id: "module.diplomacy.aid",
        promptId: "prompt.diplomacy.aid",
        claimIds: [],
        sourceIds: []
      },
      {
        type: "prompt",
        id: "module.diplomacy.risk",
        promptId: "prompt.diplomacy.risk",
        claimIds: [],
        sourceIds: []
      }
    ]
  }
];

const terms: Lesson['terms'] = [
  {
    id: "term.diplomacy.canaan",
    label: "Canaan",
    kind: "place",
    primarySectionId: "section.diplomacy.road",
    featured: true,
    gloss: "Land where the merchants stopped",
    definition: "A region along the eastern Mediterranean coast. During the time of these letters, many local rulers there answered to Egypt.",
    claimIds: [
      "claim.diplomacy.places",
      "claim.diplomacy.complaint"
    ],
    sourceIds: [
      "source.diplomacy.atlas",
      "source.diplomacy.knott-2016",
      "source.diplomacy.gestoso",
      "source.diplomacy.moran-1992"
    ]
  },
  {
    id: "term.diplomacy.pharaoh",
    label: "pharaoh",
    kind: "word",
    primarySectionId: "section.diplomacy.road",
    featured: false,
    definition: "A title for the ruler of ancient Egypt.",
    claimIds: [
      "claim.diplomacy.rank"
    ],
    sourceIds: [
      "source.diplomacy.knott-2016",
      "source.diplomacy.moran-1992",
      "source.diplomacy.tyre-text"
    ]
  },
  {
    id: "term.diplomacy.tyre",
    label: "Tyre",
    kind: "place",
    primarySectionId: "section.diplomacy.letters",
    featured: true,
    gloss: "Coastal city under Egyptian rule",
    definition: "Its ruler wrote to Egypt about the orders he had followed.",
    claimIds: [
      "claim.diplomacy.tyre",
      "claim.diplomacy.places"
    ],
    sourceIds: [
      "source.diplomacy.met-tyre",
      "source.diplomacy.tyre-text",
      "source.diplomacy.atlas",
      "source.diplomacy.knott-2016",
      "source.diplomacy.gestoso"
    ]
  },
  {
    id: "term.diplomacy.hatti",
    label: "Hatti",
    kind: "place",
    primarySectionId: "section.diplomacy.gifts",
    featured: true,
    gloss: "Kingdom of the Hittites",
    definition: "A kingdom with its capital in what is now Turkey. Its kings competed with Egypt for control of cities in Syria.",
    claimIds: [
      "claim.diplomacy.walls",
      "claim.diplomacy.battle"
    ],
    sourceIds: [
      "source.diplomacy.dai",
      "source.diplomacy.atlas",
      "source.diplomacy.bryce-2006",
      "source.diplomacy.memphis"
    ]
  },
  {
    id: "term.diplomacy.ramesses",
    label: "Ramesses II",
    kind: "person",
    primarySectionId: "section.diplomacy.kadesh",
    featured: true,
    gloss: "Egypt’s king at Kadesh",
    definition: "The pharaoh whose army fought the Hittites at Kadesh. He later made peace with their new king.",
    claimIds: [
      "claim.diplomacy.battle",
      "claim.diplomacy.treaty"
    ],
    sourceIds: [
      "source.diplomacy.bryce-2006",
      "source.diplomacy.memphis",
      "source.diplomacy.anet-goetze",
      "source.diplomacy.anet-wilson"
    ]
  },
  {
    id: "term.diplomacy.hattusili",
    label: "Hattusili",
    kind: "person",
    primarySectionId: "section.diplomacy.kadesh",
    featured: true,
    gloss: "Hittite commander who later became king",
    definition: "Hattusili III led soldiers and chariots against Egypt. Years later he and Ramesses agreed to help defend each other.",
    claimIds: [
      "claim.diplomacy.command",
      "claim.diplomacy.aid"
    ],
    sourceIds: [
      "source.diplomacy.pallavini",
      "source.diplomacy.bryce-2006",
      "source.diplomacy.anet-goetze"
    ]
  },
  {
    id: "term.diplomacy.treaty",
    label: "treaty",
    kind: "word",
    primarySectionId: "section.diplomacy.peace",
    featured: true,
    gloss: "An agreement between rulers or countries",
    definition: "A formal agreement. This one set out what help each king promised if the other was attacked.",
    claimIds: [
      "claim.diplomacy.treaty",
      "claim.diplomacy.aid"
    ],
    sourceIds: [
      "source.diplomacy.bryce-2006",
      "source.diplomacy.anet-goetze",
      "source.diplomacy.anet-wilson"
    ]
  }
];

const lesson: Lesson = {
  id: lessonId, status: 'published', legacyAliases: [],
  title: 'Diplomacy and Rivalry in the Late Bronze Age', masthead: 'About 3,300 years ago',
  place: 'Egypt, Canaan, Babylon and Hatti',
  chronology: { startYear: -1550, endYear: -1200, display: 'About 1550–1200 BCE', approximate: true },
  significance: 'What did kings owe each other when they called each other “brother”?',
  learningOutcome: 'You traced how two enemies came to promise each other soldiers and chariots.',
  sections, terms, sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(claim => claim.id), sourceIds: sources.map(source => source.id),
  orientationMapModuleId: locator.id, mediaIds: diplomacyMedia.map(item => item.id), promptIds: prompts.map(prompt => prompt.id),
};

export const diplomacyContent: AuthoredContentModule = { sources, claims, lessons: [lesson], prompts, media: diplomacyMedia, cards: [tyreCard] };
