import type { Claim, Lesson, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';
import { diplomacyMedia, diplomacyMediaSources, locator, kingCarving, stagCup, tyreCard, tyreLetter, wallView } from './diplomacy-media';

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
    id: "claim.diplomacy.simbel",
    statement: "In this carved scene at Abu Simbel, Ramesses draws a bow and appears alone in his chariot.",
    kind: "observation", certainty: "high", sourceIds: ["source.diplomacy.simbel"], reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.stag",
    statement: "The Met holds a Hittite silver drinking vessel shaped like a stag from about the 14th–13th centuries BCE. It is a comparison for the gift in EA 41.",
    kind: "observation", certainty: "high", sourceIds: ["source.diplomacy.stag", "source.diplomacy.moran-1992"], reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.scouts",
    statement: "In Egypt’s account two men give a false report of a distant enemy. Two captured scouts place the Hittites behind Kadesh. The attack across the ford hits marching troops as Ramesses confers. His camp is still being pitched.",
    kind: "observation", certainty: "high", sourceIds: ["source.diplomacy.wilson-battle"], reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.chariot-poem",
    statement: "The Egyptian poem celebrates Ramesses fighting alone and also gives his chariot companion a speech about their isolation.",
    kind: "observation", certainty: "high", sourceIds: ["source.diplomacy.wilson-battle"], reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.ford-scene",
    statement: "An imagined view of a team crossing the ford uses the three-man crews of the Egyptian accounts. The Abydos carvings inform the shield and backward glance. The combination of poses, faces, harness, colors, terrain and light are artistic choices.",
    kind: "reconstruction", certainty: "moderate", sourceIds: ["source.diplomacy.wilson-battle", "source.diplomacy.chariots", "source.diplomacy.abydos"], reviewStatus: "reviewed"
  },
  {
    id: "claim.diplomacy.complaint",
    statement: "Babylon’s king reports that his merchants were killed and robbed in Canaan. He names two alleged instigators and calls for repayment and the killers’ execution.",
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
    statement: "An earlier king of Hatti invokes his friendship with the new pharaoh’s father, asks for gold statues, one standing and one seated, and lists silver vessels shaped like a stag and a young ram among his own gifts.",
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
        feedback: "Look at “Egypt’s promise”. Compare what happens in the message with each part of the promise. Which parts have happened?"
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
    hint: "Reread the two promises. As Egypt’s ruler, what help could you get? What might you have to give? Try “I would agree because ___” or “I would say no because ___”.",
    explanation: "Either answer can work. Egypt could count on a former enemy for help if invaded. It also risked sending soldiers away to fight a war while Egypt itself was safe. Look for one reason tied to the promise."
  }
];

const sections: Lesson['sections'] = [
  {
    id: "section.diplomacy.kadesh",
    heading: "The lie at Kadesh",
    purpose: "Distinguish the reigning king from his brother and the victory story from the outcome.",
    modules: [
      {
        id: "module.diplomacy.armies",
        type: "prose",
        body: "On the road to Kadesh, two men told [[Ramesses II]], the [[pharaoh]] of Egypt, that the Hittite army was far to the north.\n\nNow his soldiers have caught two Hittite scouts. Ramesses asks them where their army is.\n\nRight behind Kadesh.\n\nIt’s about 1274 BCE. Egypt and [[Hatti]], the kingdom of the Hittites, are fighting over Kadesh in what’s now Syria. According to the Egyptian account, the first two men were sent to fool Ramesses. While he’s still talking to his officers, Hittite chariots splash across the river and crash into a long line of Egyptian soldiers. The soldiers turn and run straight toward the pharaoh’s camp.",
        claimIds: [
          "claim.diplomacy.battle",
          "claim.diplomacy.scouts",
          "claim.diplomacy.ford-scene"
        ],
        sourceIds: [
          "source.diplomacy.wilson-battle",
          "source.diplomacy.chariots",
          "source.diplomacy.abydos",
          "source.diplomacy.bryce-2006",
          "source.diplomacy.memphis",
          "source.diplomacy.pallavini"
        ]
      },
      {
        id: "module.diplomacy.withdrawal",
        type: "prose",
        body: "Ramesses survives. Back home, he has the battle carved on temple walls as a great victory.",
        claimIds: ["claim.diplomacy.result"],
        sourceIds: ["source.diplomacy.wilson-battle", "source.diplomacy.memphis", "source.diplomacy.bryce-2006"]
      },
      kingCarving,
      {
        id: "module.diplomacy.commander", type: "prose",
        body: "In a poem about the battle, he keeps saying he fought alone. Then the man riding beside him in the chariot gets a speaking part.\n\n“We are standing alone…”\n\nWe. In the poem, two men can be alone together, cut off from the rest of the army. The carving shows just one. Neither tells us who held the reins that day.\n\nThe Egyptian army pulled back from Kadesh. The fighting went on for years. One of the commanders who led chariots against Egypt was the Hittite king’s younger brother, [[Hattusili]].\n\nFifteen years later, Ramesses would call Hattusili his brother, too. The two men weren’t related. What could you ask of a brother who once tried to beat you in battle?\n\nTo find out what kings meant by “brother,” let’s read someone else’s mail. A king of Babylon used that word in a letter about a murder, some 70 years before Kadesh.",
        claimIds: [
          "claim.diplomacy.result",
          "claim.diplomacy.command",
          "claim.diplomacy.chariot-poem",
          "claim.diplomacy.treaty"
        ],
        sourceIds: [
          "source.diplomacy.wilson-battle",
          "source.diplomacy.anet-goetze",
          "source.diplomacy.memphis",
          "source.diplomacy.bryce-2006",
          "source.diplomacy.pallavini"
        ]
      }
    ]
  },
  {
    id: "section.diplomacy.road",
    heading: "A murder in Canaan",
    purpose: "Open on the urgent return and locate the disputed responsibility.",
    modules: [
      locator,
      {
        id: "module.diplomacy.report",
        type: "prose",
        body: "The letter starts politely. The king of Babylon wishes good health to his “brother” the pharaoh, his family, his horses and even his chariots. This was a different pharaoh, long before Ramesses ruled Egypt.\n\nThen he names two men he says sent killers after his merchants.\n\nThe merchants had stopped to do business in [[Canaan]], on the eastern shore of the Mediterranean Sea. Someone killed them and took their money, the king writes. He wants the money back. He wants the killers put to death.",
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
      {
        id: "module.diplomacy.greeting",
        type: "prose",
        body: "Why write to Egypt? The rulers of cities in Canaan took orders from the pharaoh. And if he let the killers get away with it, the king warned, next time they might kill Egypt’s own messengers.\n\nImagine being the messenger who delivered that warning. Your king wants an answer right away. You have to make the trip back.\n\nWe still have the complaint. We don’t know whether Egypt ever paid for what was stolen.",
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
    heading: "Fourteen bows for the pharaoh",
    purpose: "Let the reader compare two openings on clay and hear the difference in rank.",
    modules: [
      {
        id: "module.diplomacy.archive",
        type: "prose",
        body: "Hundreds of clay tablets turned up at Amarna in Egypt. To write a letter, a scribe pressed the tip of a reed into soft clay. Each press left a tiny wedge. Many scribes wrote in Akkadian, a language people at distant royal courts could read.\n\nYou can tell a lot about who had power just by reading the first lines.",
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
        body: "The ruler of [[Tyre]], a city on the coast of Canaan, calls himself the pharaoh’s servant. He says he bows at the pharaoh’s feet seven times and seven times again. He’s done what he was told. The last lines are damaged, but he seems to be asking for protection.\n\nTry swapping the two greetings. Would the king of Babylon tell the pharaoh he bowed at his feet fourteen times? He called him “brother” because he expected to be treated as an equal.",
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
    heading: "The missing presents",
    purpose: "Introduce Hatti through its builders and one specific exchange.",
    modules: [
      {
        id: "module.diplomacy.walls",
        type: "prose",
        body: "Long before Hattusili became king, an earlier ruler of Hatti had a different complaint. He and the pharaoh had been trading presents. Then the pharaoh died. His son took the throne. The presents stopped.",
        claimIds: [
          "claim.diplomacy.walls",
          "claim.diplomacy.gifts",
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
        body: "The Hittite king wrote to ask his new “brother” why. He included a wish list. Two gold statues, please. One standing and one sitting.\n\nHe was sending presents of his own, including two silver cups shaped like animals, a stag and a young ram.\n\nA gift in return would tell the king of Hatti that the new pharaoh wanted to keep his father’s friendship going.",
        claimIds: [
          "claim.diplomacy.gifts"
        ],
        sourceIds: [
          "source.diplomacy.moran-1992",
          "source.diplomacy.pallavini",
          "source.diplomacy.atlas"
        ]
      },
      stagCup
    ]
  },
  {
    id: "section.diplomacy.peace",
    heading: "A promise to an old enemy",
    purpose: "Connect the strategic gain to the cost of a reciprocal promise and make the queen visible.",
    modules: [
      {
        id: "module.diplomacy.agreement",
        type: "prose",
        body: "Now it’s about 1259 BCE, fifteen years after the attack at Kadesh. Hattusili, the commander who fought Ramesses, has become king of Hatti.\n\nEgypt faces danger from the west. Hatti has enemies to the east. As long as the two kings keep fighting each other, they have fewer soldiers to guard those borders.\n\nThey agree to stop trying to take each other’s land.",
        claimIds: ["claim.diplomacy.command", "claim.diplomacy.benefit", "claim.diplomacy.treaty"],
        sourceIds: ["source.diplomacy.pallavini", "source.diplomacy.bryce-2006", "source.diplomacy.anet-goetze"]
      },
      wallView,
      {
        id: "module.diplomacy.silver", type: "prose",
        body: "Each king sends the other a [[treaty]], a written agreement, on a tablet of silver. Egypt’s record describes the seals stamped on the Hittite tablet. One side carried the mark of Hattusili. Turn it over and you’d find the mark of Queen Puduhepa. Years later, she and Ramesses exchanged letters about his marriage to her daughter.\n\nOne promise in this peace treaty could send you to war.",
        claimIds: [
          "claim.diplomacy.command",
          "claim.diplomacy.benefit",
          "claim.diplomacy.queen",
          "claim.diplomacy.treaty"
        ],
        sourceIds: [
          "source.diplomacy.archaeology-2010",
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
        body: "Here’s what the two kings agreed to, in everyday words.",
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
        body: "Imagine you drove a Hittite chariot at Kadesh. Now Egypt is under attack and Ramesses has asked for help. You could be driving straight back into battle, this time to save him.\n\nThe king of Babylon could call the pharaoh “brother” and still have to wait for an answer. Hattusili already had his answer, written on silver.\n\nAnd if Hatti were attacked and asked for help? Ramesses had promised to send Egyptian chariots to defend the man who once led chariots against him.",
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
    heading: "A message from Hatti",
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
    featured: false,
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
    primarySectionId: "section.diplomacy.kadesh",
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
    featured: false,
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
    primarySectionId: "section.diplomacy.kadesh",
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
    featured: false,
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
  significance: 'Two men told the pharaoh his enemy was too scared to come near him. His soldiers were still pitching camp when the chariots came.',
  heroMediaId: 'media.diplomacy.ford', heroLabel: 'Historical reconstruction',
  heroCaption: 'Egypt’s account says the chariots crossed at a shallow spot called a ford. The artist imagined the three men and the landscape around them.',
  orientationPlacement: 'after-opening',
  learningOutcome: 'You traced how two enemies came to promise each other soldiers and chariots.',
  sections, terms, sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(claim => claim.id), sourceIds: sources.map(source => source.id),
  orientationMapModuleId: locator.id, mediaIds: diplomacyMedia.map(item => item.id), promptIds: prompts.map(prompt => prompt.id),
};

export const diplomacyContent: AuthoredContentModule = { sources, claims, lessons: [lesson], prompts, media: diplomacyMedia, cards: [tyreCard] };
