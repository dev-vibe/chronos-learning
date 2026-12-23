import type { Claim, Lesson, Source, UnderstandingPrompt } from '../../src/domains/contracts';
import type { AuthoredContentModule } from '../assemble';

const lessonId = 'lesson.bronze-age.transformation';

const sources: Source[] = [
  {
    "id": "source.collapse.ugarit.letter",
    "publisher": "F. C. Woudhuizen, Erasmus University Rotterdam, 2006",
    "title": "The Ethnicity of the Sea Peoples",
    "url": "https://pure.eur.nl/ws/portalfiles/portal/46313102/Woudhuizen%20bw.pdf#page=50",
    "licenseOrUse": "RS 20.238, lines 1–5 sender and addressee, 12–18 attacks on towns, 19–25 absent ships in Lukka, 26–36 seven ships and request for intelligence Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.ugarit.texts",
    "publisher": "I. K. H. Halayqa, Ugarit-Forschungen 42",
    "title": "The Demise of Ugarit",
    "url": "https://fada.birzeit.edu/jspui/bitstream/20.500.11889/4717/1/Halayqa-%20UF-42%20%20the%20Demise%20of%20Ugarit.pdf",
    "licenseOrUse": "pp. 321–22, RS 20.238 and RS L 1, request for reports versus advice to fortify. p. 323, ash, plaster and fallen ceilings in palace Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.ugarit.oven",
    "publisher": "Itamar Singer, Society of Biblical Literature",
    "title": "A Political History of Ugarit, in The Calm Before the Storm",
    "url": "https://www.sbl-site.org/wp-content/uploads/2024/11/Singer_CalmStorm_SBL.pdf",
    "licenseOrUse": "p. 104, Court V discussion and n. 341. pp. 126–27 §7.2, slight later reuse at the capital and more occupation at coastal sites Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.region.crisis",
    "publisher": "A. B. Knapp & S. W. Manning, AJA 120, 2016",
    "title": "Crisis in Context: The End of the Late Bronze Age in the Eastern Mediterranean",
    "url": "https://www.ajaonline.org/sites/default/files/1201_Knapp.pdf",
    "licenseOrUse": "pp. 119–20 nn. 138–46, reports about ships, oven correction and separate promise of reinforcements RS 88.2009. pp. 126–27 on Hattusa. Fig. 2 models Tell Tweini dates Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.ugarit.trade",
    "publisher": "A. Bernard Knapp, ANE Today 13.3, 2025",
    "title": "Cyprus and Ugarit: A Tale of Two Late Bronze Age Mercantile Polities",
    "url": "https://anetoday.org/cyprus-and-ugarit/",
    "licenseOrUse": "Figs. 1–2 and opening for geography. Text between Figs. 3 and 4 on copper, mould, workshop and tools. Merchant households paragraph on palace and private work Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.port.shovel",
    "publisher": "Musée du Louvre, Département des Antiquités orientales",
    "title": "Pelle, AO 14752",
    "url": "https://collections.louvre.fr/ark:/53355/cl010139591",
    "licenseOrUse": "Description, dimensions, material and findspot. Bronze shovel, 60 cm overall, Minet el-Beida, recovered 1931, catalogued 1550–1150 BCE Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.region.sites",
    "publisher": "Jesse M. Millek, Tübingen, 2019",
    "title": "Exchange, Destruction, and a Transitioning Society: Interregional Exchange in the Southern Levant from the Late Bronze Age to the Iron I",
    "url": "https://publikationen.uni-tuebingen.de/xmlui/bitstream/handle/10900/95107/SFB_09_Millek_ONLINE_28-11-2019_ps.pdf?isAllowed=y&sequence=1#page=52",
    "licenseOrUse": "Ch. 2, Ugarit discussion esp. pp. 48–49, fire debris, arrowheads, end of government, slight reuse. §2.5.4 pp. 49–52 on Alashiya, Enkomi IIB and rebuilding Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.cyprus.town",
    "publisher": "Ioannis Voskos & A. Bernard Knapp, AJA 112, 2008",
    "title": "Cyprus at the End of the Late Bronze Age: Crisis and Colonization or Continuity and Hybridization?",
    "url": "https://ajaonline.org/wp-content/uploads/2011/12/1124_Voskos.pdf",
    "licenseOrUse": "pp. 664–65 rebuilt and abandoned sites, Architecture opening, fig. 4 Enkomi IIIA street plan, pp. 668–69 ceramic changes Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.cyprus.metal",
    "publisher": "D. Ioannides, V. Kassianidou & G. Papasavvas, Archaeological and Anthropological Sciences 16, 165, 2024",
    "title": "One city to rule them all? The production of copper in Enkomi, Cyprus: the evidence from the metallurgical ceramic assemblage",
    "url": "https://doi.org/10.1007/s12520-024-02067-5",
    "licenseOrUse": "Materials and methods, Area III sampling and microscopy. Fig. 13 and surrounding discussion of tin and arsenic in prills in crucible slag, explicit Level IIIA example. Conclusions on later activity Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.region.dry",
    "publisher": "S. W. Manning et al., Nature 614, 2023",
    "title": "Severe multi-year drought coincident with Hittite collapse around 1198–1196 BC",
    "url": "https://doi.org/10.1038/s41586-022-05693-y",
    "licenseOrUse": "Opening Hittite historical context, Fig. 1 and Gordion chronology discussion, lowest-growth runs and multiple detrendings Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.syria.crops",
    "publisher": "B. T. Fuller et al., PLOS ONE, 2024",
    "title": "Agropastoral and dietary practices of the northern Levant facing Late Holocene climate and environmental change: Isotopic analysis of plants, animals and humans from Bronze to Iron Age Tell Tweini",
    "url": "https://doi.org/10.1371/journal.pone.0301775",
    "licenseOrUse": "Fig. 6A, emmer and free-threshing wheat discussion, concluding cross-period comparison including grapes. Relatively good water availability for many crops Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.syria.audit",
    "publisher": "Jesse Millek, ANE Today 8.7, 2020",
    "title": "What Actually Happened in Syria at the end of the Late Bronze Age?",
    "url": "https://anetoday.org/syria-bronze-age/",
    "licenseOrUse": "Tell Tweini reappraisal, Ugarit weapons plan after Callot fig. 309, Medinet Habu discussion on Carchemish and omission of Ugarit Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.region.raids",
    "publisher": "J. Bretschneider, J. Driessen & A. Kanta, Ougarit, un anniversaire",
    "title": "Cyprus and Ugarit at the End of the Late Bronze Age: Insights from Pyla-Kokkinokremos",
    "url": "https://backoffice.biblio.ugent.be/download/8705278/8705282#page=3",
    "licenseOrUse": "p. 3 nn. 9–13, RS 20.238 versus separate RS 94.2169 describing danger close to the capital Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.region.systems",
    "publisher": "E. Cline, ANE Today, Sept. 2026",
    "title": "Who Were the Sea Peoples? And Did They Bring About the End of the Bronze Age?",
    "url": "https://anetoday.org/sea-peoples-bronze-age/",
    "licenseOrUse": "Opening history of Maspero’s theory, two Ugarit reports, closing discussion of interacting stresses Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.egypt.reliefs",
    "publisher": "James Henry Breasted",
    "title": "Ancient Records of Egypt IV",
    "url": "https://opusmagnum.org/wp-content/uploads/2018/05/Ancient-Records-of-Egypt-4.pdf#page=69",
    "licenseOrUse": "pp. 43–44 §§73–74, northern war, land carts and capsized ship Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.egypt.war",
    "publisher": "Peter James, Antiguo Oriente 15 (2017)",
    "title": "The Levantine War-Records of Ramesses III: Changing Attitudes, Past, Present and Future",
    "url": "https://repositorio.uca.edu.ar/bitstream/123456789/7248/4/the-levantine-war-records.pdf#page=6",
    "licenseOrUse": "pp. 62–63, plates 32–34 land scene, 37–39 ships, 46 the Year 8 claim Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.egypt.groups",
    "publisher": "Adams and Cohen, in Killebrew and Lehmann (2013)",
    "title": "The “Sea Peoples” in Primary Sources",
    "url": "https://www.ancientportsantiques.com/wp-content/uploads/Documents/AUTHORS/SeaPeoples/SeaPeoples-Killebrew2013.pdf#page=44",
    "licenseOrUse": "passage on Shekelesh under Ramesses III, Medinet Habu pl. 46 line 18, five named allies Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.greece.records",
    "publisher": "Thomas G. Palaima (1984)",
    "title": "Scribal Organization and Palatial Activity",
    "url": "https://sites.utexas.edu/scripts/wp-content/uploads/sites/3428/2019/10/1984-TGP-ScribalOrganizationAndPalatialActivity.pdf#page=2",
    "licenseOrUse": "p. 32 Date of Inscriptions and Number of Scribes, Archives Complex lists Aa/Ab/Ad and Ja/Jn Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.greece.fire",
    "publisher": "Max K. MacDonald, University of Southampton (2024)",
    "title": "Harbours and Hinterlands: Experiencing the Sea in Mycenaean Messenia",
    "url": "https://eprints.soton.ac.uk/491432/1/MacDonald_2024_harbours_and_hinterlands.pdf#page=122",
    "licenseOrUse": "section 3.3.1, Linear B and the Sea, discussion by fig. 3.7, Pylos tablets hardened by fire around 1200 BCE Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  },
  {
    "id": "source.collapse.greece.writing",
    "publisher": "Willemijn Waal, Oxford University Press",
    "title": "Closing the Gap: Writing in the Aegean from the Late Bronze Age to the Iron Age",
    "url": "https://academic.oup.com/book/58672/chapter/485387865",
    "licenseOrUse": "pp. 71–86, fig. 4.4 and discussion of last Linear B documents and possible perishable texts Research and paraphrase.",
    "accessedOn": "2026-12-23",
    "reviewStatus": "reviewed"
  }
];

const claims: Claim[] = [
  {
    "id": "claim.collapse.letter",
    "statement": "The king of Ugarit reported seven hostile ships, towns burning, his own ships away and a request for news addressed to the king of Alashiya.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.ugarit.letter",
      "source.collapse.ugarit.texts",
      "source.collapse.region.raids"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.fleet",
    "statement": "The danger reported at Ugarit cannot be assigned securely to a named group or the kingdom’s final day.",
    "kind": "interpretation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.ugarit.oven",
      "source.collapse.region.crisis",
      "source.collapse.region.raids",
      "source.collapse.syria.audit"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.ports",
    "statement": "Late Bronze Age Ugarit on the Syrian coast used ports linked to Cyprus, its chief copper supplier, and merchants traded privately and on palace business.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.ugarit.trade",
      "source.collapse.region.sites"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.work",
    "statement": "The region’s bronze workers used copper and tin. A bronze shovel survives from the port of Minet el-Beida.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.ugarit.trade",
      "source.collapse.port.shovel"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.wall",
    "statement": "Ramesses III’s Egyptian monument claims victory. The ship scene includes a capsized vessel. In a separate battle on land women and children travel with ox carts.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.egypt.reliefs",
      "source.collapse.egypt.war"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.peoples",
    "statement": "The modern name Sea Peoples covers several groups. A royal inscription lists five allies including the Peleset and Tjekker. The account belongs to the early twelfth century and omits Ugarit from its list of fallen places.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.egypt.groups",
      "source.collapse.egypt.war",
      "source.collapse.region.systems",
      "source.collapse.syria.audit",
      "source.collapse.region.dry"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.loss",
    "statement": "Ugarit suffered violent destruction around 1200 BCE. The palace and homes burned, arrowheads lay in streets and houses, and the royal government disappeared.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.region.sites",
      "source.collapse.ugarit.texts",
      "source.collapse.syria.audit"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.orders",
    "statement": "The loss of this court ended its role commissioning work. Losing a particular buyer could affect suppliers elsewhere.",
    "kind": "interpretation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.ugarit.trade",
      "source.collapse.region.sites"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.empire",
    "statement": "The Hittites fought Egypt at Kadesh. Their imperial government in what is now Turkey collapsed around 1200 BCE.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.region.dry",
      "source.collapse.region.crisis"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.clay",
    "statement": "At Pylos in Greece, palace scribes recorded workers’ food and bronze allotments. The palace fire baked clay documents. Known Linear B texts end around 1200 BCE.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.greece.fire",
      "source.collapse.greece.records",
      "source.collapse.greece.writing"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.dry",
    "statement": "Junipers in central Turkey record three consecutive years of unusually poor growth that suggest severe drought.",
    "kind": "interpretation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.region.dry"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.pressure",
    "statement": "Repeated crop failures, disrupted shipping and fighting could worsen one another. The sequence and relative causes across the region remain unresolved.",
    "kind": "interpretation",
    "certainty": "moderate",
    "sourceIds": [
      "source.collapse.region.dry",
      "source.collapse.syria.crops",
      "source.collapse.region.systems",
      "source.collapse.region.crisis"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.town",
    "statement": "People rebuilt Enkomi on Cyprus, with houses and intersecting streets in the later town.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.cyprus.town",
      "source.collapse.region.sites"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.metal",
    "statement": "Twelfth-century metalworking at Enkomi included likely remelting of bronze scrap, a practice already known there.",
    "kind": "interpretation",
    "certainty": "moderate",
    "sourceIds": [
      "source.collapse.cyprus.metal"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.scale",
    "statement": "Over decades around 1200 BCE a system of palaces and exchange broke down across much of the eastern Mediterranean, while some towns and crafts continued.",
    "kind": "interpretation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.region.crisis",
      "source.collapse.region.sites",
      "source.collapse.cyprus.town",
      "source.collapse.region.systems"
    ],
    "reviewStatus": "editorial-review-required"
  },
  {
    "id": "claim.collapse.help",
    "statement": "In RS 88.2009 an official tells Ugarit’s elders to defend the town until reinforcements arrive.",
    "kind": "observation",
    "certainty": "high",
    "sourceIds": [
      "source.collapse.region.crisis"
    ],
    "reviewStatus": "editorial-review-required"
  }
];

const prompts: UnderstandingPrompt[] = [
  {
    "id": "prompt.collapse.suspects",
    lessonId,
    "kind": "supported-selection",
    "question": "What’s one reason people suspect the Sea Peoples attacked Ugarit?",
    "bestOptionId": "option.collapse.ships",
    "required": true,
    "options": [
      {
        "id": "option.collapse.letter",
        "label": "Ugarit’s king named two of their groups in his letter.",
        "feedback": "At the end of “The Sea Peoples,” what does the king of Ugarit call the crews?"
      },
      {
        "id": "option.collapse.ships",
        "label": "Egypt’s carvings show them fighting at sea around that time.",
        "feedback": "The fighting at sea fits the time of the attack, even though the crews are still a mystery."
      },
      {
        "id": "option.collapse.list",
        "label": "Egypt’s pharaoh listed Ugarit among the cities they attacked.",
        "feedback": "Read the last paragraph of “The Sea Peoples.” What does it say about the pharaoh’s list of places?"
      }
    ],
    "hint": "Go back to “The Sea Peoples.” Compare the king’s letter with the pharaoh’s account. Which details come from each one?",
    "explanation": "Egypt’s account makes them possible suspects. The king’s letter leaves the attackers unnamed."
  },
  {
    "id": "prompt.collapse.sail",
    lessonId,
    "kind": "concise-explanation",
    "required": true,
    "question": "Enemy ships are nearby. Would you send a ship full of grain to a hungry town or wait? Give one reason from the story in a sentence or two. Start with “I’d … because …”",
    "hint": "Think about the people on the ship and the people waiting for food in “Why so many kingdoms fell.”",
    "minimumResponseLength": 15,
    "explanation": "You can argue for either choice. Explain whose safety or need for food mattered most to you."
  }
];

const sections: Lesson['sections'] = [
  {
    "id": "section.collapse.ships",
    "heading": "Seven enemy ships",
    "purpose": "A king needed a warning because his ships were away.",
    "modules": [
      {
        "id": "module.collapse.ships",
        "type": "prose",
        "body": "Seven enemy ships had turned up off the coast of what’s now Syria. Towns were burning. And the king of [[Ugarit]] had a fleet, but every one of his ships was away.\n\nIn a letter pressed into clay, he asked the king across the water on the island of [[Cyprus]] to send word if he spotted any more.\n\nDid anyone come to help? A different letter found in Ugarit tells the city’s leaders to hold out until more soldiers arrive. We don’t know whether it’s about the same attack, or whether those soldiers ever got there.\n\nWe know how the story of Ugarit ends. Its kingdom disappeared. Around 1200 BCE, in the space of a few generations, kingdoms that had dominated the eastern Mediterranean for centuries fell apart.\n\nHow did so many powerful kingdoms fall apart so fast?",
        "claimIds": [
          "claim.collapse.letter",
          "claim.collapse.fleet",
          "claim.collapse.ports",
          "claim.collapse.scale",
          "claim.collapse.help"
        ],
        "sourceIds": [
          "source.collapse.ugarit.letter",
          "source.collapse.ugarit.texts",
          "source.collapse.region.raids",
          "source.collapse.ugarit.oven",
          "source.collapse.region.crisis",
          "source.collapse.syria.audit",
          "source.collapse.ugarit.trade",
          "source.collapse.region.sites",
          "source.collapse.cyprus.town",
          "source.collapse.region.systems"
        ]
      }
    ]
  },
  {
    "id": "section.collapse.sea-peoples",
    "heading": "The Sea Peoples",
    "purpose": "An Egyptian king named several enemies. His artists showed children as well as fighters.",
    "modules": [
      {
        "id": "module.collapse.sea-peoples",
        "type": "prose",
        "body": "For years, people have blamed the collapse on the [[Sea Peoples]]. Who were they?\n\nIn the years around the collapse, Egypt’s pharaoh, Ramesses III, had his victories carved into the walls of his temple. In one scene, Egyptian archers fire into a tangle of ships. One ship has flipped upside down.\n\nIn another scene, the fighting is on land. Amid the chariots and spears are oxen pulling heavy carts. Riding in the carts are women and children.\n\nWhat were children doing there?\n\nIf the people in the carts were moving to a new home, the very same journey could look like an invasion to the people in their path. We have the pharaoh’s version. We don’t know what anyone in those carts would have called it.\n\nThe pharaoh says five groups joined forces against him. He gives each a name. One was the Peleset. “Sea Peoples” is a name historians came up with much later to talk about groups like these.\n\nCould some of them have been aboard those seven ships? The king of Ugarit calls the crews his enemies. He never gives us their names. And the pharaoh never mentions Ugarit in his list of places that fell.",
        "claimIds": [
          "claim.collapse.wall",
          "claim.collapse.peoples",
          "claim.collapse.fleet",
          "claim.collapse.letter",
          "claim.collapse.empire",
          "claim.collapse.loss"
        ],
        "sourceIds": [
          "source.collapse.egypt.reliefs",
          "source.collapse.egypt.war",
          "source.collapse.egypt.groups",
          "source.collapse.region.systems",
          "source.collapse.syria.audit",
          "source.collapse.region.dry",
          "source.collapse.ugarit.oven",
          "source.collapse.region.crisis",
          "source.collapse.region.raids",
          "source.collapse.ugarit.letter",
          "source.collapse.ugarit.texts",
          "source.collapse.region.sites"
        ]
      }
    ]
  },
  {
    "id": "section.collapse.port",
    "heading": "A merchant in Ugarit",
    "purpose": "The palace could place an order that sent people to work across the sea.",
    "modules": [
      {
        "id": "module.collapse.port",
        "type": "prose",
        "body": "Whoever the raiders were, they were attacking a kingdom that depended on ships. At Ugarit’s ports, sailors unloaded copper from [[Cyprus]]. Metalworkers mixed it with tin to make bronze. A merchant could trade for his own family one day and do business for the palace the next.\n\nImagine the palace orders a load of copper. Someone has to arrange the deal, load the metal and sail it across the water. A decision in one room gives work to people on two shores.\n\nNow imagine making that trip and finding the palace in ashes.",
        "claimIds": [
          "claim.collapse.ports",
          "claim.collapse.work",
          "claim.collapse.orders"
        ],
        "sourceIds": [
          "source.collapse.ugarit.trade",
          "source.collapse.region.sites",
          "source.collapse.port.shovel"
        ]
      }
    ]
  },
  {
    "id": "section.collapse.collapse",
    "heading": "The fall of the palaces",
    "purpose": "In several kingdoms the people who sent out orders for food, metal and troops lost their power.",
    "modules": [
      {
        "id": "module.collapse.collapse",
        "type": "prose",
        "body": "At Ugarit, fire brought the palace roofs down. Houses burned too. Archaeologists found arrowheads scattered in homes and streets. Whoever fought there, the kingdom was finished. The city never became a royal capital again.\n\nThe merchants who took orders from the palace had lost a customer for good.\n\nTo the north, in what’s now Turkey, the Hittites had ruled an empire powerful enough to take on Egypt. In those same decades, the government that held their empire together fell apart.\n\nFarther west, in Greece, a palace at [[Pylos]] burned. Its scribes had kept track of how much food went to women working for the palace and how much bronze went to metalworkers. They wrote on soft clay.\n\nThe fire that destroyed their workplace baked their records hard. More than a thousand clay tablets survived at Pylos. The last records we have in that kind of writing date to around the time the palaces fell.\n\nImagine your family depended on grain from that palace. What would you do when your next share of food was due?",
        "claimIds": [
          "claim.collapse.loss",
          "claim.collapse.orders",
          "claim.collapse.ports",
          "claim.collapse.empire",
          "claim.collapse.clay",
          "claim.collapse.scale"
        ],
        "sourceIds": [
          "source.collapse.region.sites",
          "source.collapse.ugarit.texts",
          "source.collapse.syria.audit",
          "source.collapse.ugarit.trade",
          "source.collapse.region.dry",
          "source.collapse.region.crisis",
          "source.collapse.greece.fire",
          "source.collapse.greece.records",
          "source.collapse.greece.writing",
          "source.collapse.cyprus.town",
          "source.collapse.region.systems"
        ]
      }
    ]
  },
  {
    "id": "section.collapse.causes",
    "heading": "Why so many kingdoms fell",
    "purpose": "Fighting, hunger and lost shipments could make each other worse. We still have to explain why different places fared differently.",
    "modules": [
      {
        "id": "module.collapse.causes",
        "type": "prose",
        "body": "The Sea Peoples could help explain some of the fighting. But even if we knew who set each fire, we’d still have a mystery. Why did so many kingdoms fall apart so close together in time?\n\nOne possible answer comes from trees. Around 1200 BCE in central Turkey, juniper trees grew so little for three years in a row that they left three very thin rings in the wood. It looks like a terrible drought struck part of the Hittite world.\n\nA family might have enough grain stored to get through one bad harvest. By the third, how much would be left?\n\nNow suppose a ship could bring grain from somewhere with a better harvest. If its crew heard that raiders were attacking ships along the coast, they might decide to turn back. A family could go hungry even with plenty of grain across the sea.\n\nHunger could drive people from home. Fighting could cut off help just when they needed it most. Historians still disagree about which troubles came first and how they spread.",
        "claimIds": [
          "claim.collapse.dry",
          "claim.collapse.pressure",
          "claim.collapse.fleet",
          "claim.collapse.loss",
          "claim.collapse.scale"
        ],
        "sourceIds": [
          "source.collapse.region.dry",
          "source.collapse.syria.crops",
          "source.collapse.region.systems",
          "source.collapse.region.crisis",
          "source.collapse.ugarit.oven",
          "source.collapse.region.raids",
          "source.collapse.syria.audit",
          "source.collapse.region.sites",
          "source.collapse.ugarit.texts",
          "source.collapse.cyprus.town"
        ]
      }
    ]
  },
  {
    "id": "section.collapse.cyprus",
    "heading": "Bronze workers on Cyprus",
    "purpose": "A kingdom disappeared, but people across the sea rebuilt and kept making things from bronze.",
    "modules": [
      {
        "id": "module.collapse.cyprus",
        "type": "prose",
        "body": "Across the water from Ugarit, people in a town called [[Enkomi]] rebuilt. While the palace at Ugarit lay in ruins, the furnaces at Enkomi were hot.\n\nWe know because tiny beads of metal got stuck in the crust inside clay pots used to melt metal. The mix of metals in some beads suggests that workers were melting down old bronze. They’d known how to do that long before the trouble began.\n\nA broken tool could supply the metal for a new one.\n\nWe call this the [[Bronze Age collapse]]. In just a few generations, a whole way of running kingdoms, feeding workers and moving goods broke down across much of the eastern Mediterranean. At Enkomi, the skills to make bronze survived it. How much of the collapse was the work of the Sea Peoples? Even now, we can’t put a name to the crews of those seven ships. But picture a sailor from Cyprus making the same crossing his grandfather made. The coast is still there. The kingdom is gone.",
        "claimIds": [
          "claim.collapse.town",
          "claim.collapse.metal",
          "claim.collapse.scale",
          "claim.collapse.orders",
          "claim.collapse.fleet"
        ],
        "sourceIds": [
          "source.collapse.cyprus.town",
          "source.collapse.region.sites",
          "source.collapse.cyprus.metal",
          "source.collapse.region.crisis",
          "source.collapse.region.systems",
          "source.collapse.ugarit.trade",
          "source.collapse.ugarit.oven",
          "source.collapse.region.raids",
          "source.collapse.syria.audit"
        ]
      }
    ]
  },
  {
    "id": "section.collapse.choice",
    "heading": "A decision at the harbor",
    "purpose": "Weigh a warning against the cost of stopping ships.",
    "modules": [
      {
        "id": "module.collapse.suspects",
        "type": "prompt",
        "promptId": "prompt.collapse.suspects",
        "claimIds": [],
        "sourceIds": []
      },
      {
        "id": "module.collapse.sail",
        "type": "prompt",
        "promptId": "prompt.collapse.sail",
        "claimIds": [],
        "sourceIds": []
      }
    ]
  }
];

const terms: Lesson['terms'] = [
  {
    "id": "term.collapse.ugarit",
    "label": "Ugarit",
    "kind": "place",
    "definition": "A trading city on the Syrian coast and the kingdom it ruled. Its king wrote about seven enemy ships.",
    "featured": true,
    "gloss": "The king’s city",
    "primarySectionId": "section.collapse.ships",
    "claimIds": [
      "claim.collapse.ports",
      "claim.collapse.letter"
    ],
    "sourceIds": [
      "source.collapse.ugarit.trade",
      "source.collapse.region.sites",
      "source.collapse.ugarit.letter",
      "source.collapse.ugarit.texts",
      "source.collapse.region.raids"
    ]
  },
  {
    "id": "term.collapse.peoples",
    "label": "Sea Peoples",
    "kind": "people",
    "definition": "A modern name for several groups mentioned in ancient accounts, including enemies an Egyptian pharaoh claimed to have beaten.",
    "featured": true,
    "gloss": "Several groups in ancient accounts",
    "primarySectionId": "section.collapse.sea-peoples",
    "claimIds": [
      "claim.collapse.peoples"
    ],
    "sourceIds": [
      "source.collapse.egypt.groups",
      "source.collapse.egypt.war",
      "source.collapse.region.systems",
      "source.collapse.syria.audit",
      "source.collapse.region.dry"
    ]
  },
  {
    "id": "term.collapse.cyprus",
    "label": "Cyprus",
    "kind": "place",
    "definition": "An island that supplied much of the copper used in Ugarit.",
    "featured": true,
    "gloss": "Copper came from this island",
    "primarySectionId": "section.collapse.port",
    "claimIds": [
      "claim.collapse.ports"
    ],
    "sourceIds": [
      "source.collapse.ugarit.trade",
      "source.collapse.region.sites"
    ]
  },
  {
    "id": "term.collapse.pylos",
    "label": "Pylos",
    "kind": "place",
    "definition": "A place in Greece where fire destroyed a palace and preserved its clay records.",
    "featured": true,
    "gloss": "The palace with the baked tablets",
    "primarySectionId": "section.collapse.collapse",
    "claimIds": [
      "claim.collapse.clay"
    ],
    "sourceIds": [
      "source.collapse.greece.fire",
      "source.collapse.greece.records",
      "source.collapse.greece.writing"
    ]
  },
  {
    "id": "term.collapse.enkomi",
    "label": "Enkomi",
    "kind": "place",
    "definition": "A town on Cyprus where people rebuilt and worked metal as other kingdoms fell.",
    "featured": true,
    "gloss": "A town that rebuilt",
    "primarySectionId": "section.collapse.cyprus",
    "claimIds": [
      "claim.collapse.town",
      "claim.collapse.metal"
    ],
    "sourceIds": [
      "source.collapse.cyprus.town",
      "source.collapse.region.sites",
      "source.collapse.cyprus.metal"
    ]
  },
  {
    "id": "term.collapse.collapse",
    "label": "Bronze Age collapse",
    "kind": "word",
    "definition": "The time around 1200 BCE when several powerful kingdoms in the eastern Mediterranean fell apart.",
    "featured": true,
    "gloss": "The fall of several kingdoms",
    "primarySectionId": "section.collapse.cyprus",
    "claimIds": [
      "claim.collapse.scale"
    ],
    "sourceIds": [
      "source.collapse.region.crisis",
      "source.collapse.region.sites",
      "source.collapse.cyprus.town",
      "source.collapse.region.systems"
    ]
  }
];

const lesson: Lesson = {
  id: lessonId, status: 'draft', legacyAliases: [],
  title: 'The Late Bronze Age Transformation', masthead: 'About 3,200 years ago',
  place: 'The eastern Mediterranean',
  chronology: { startYear: -1250, endYear: -1050, display: 'About 1250–1050 BCE', approximate: true },
  significance: 'Who were the Sea Peoples, and did they bring down the great kingdoms of the Bronze Age?',
  orientationPlacement: 'after-opening',
  learningOutcome: 'You followed a warning about seven ships and saw what happened when the palaces fell.',
  sections, terms, sectionIdsRequired: sections.map(section => section.id),
  claimIds: claims.map(claim => claim.id), sourceIds: sources.map(source => source.id),
  mediaIds: [], promptIds: prompts.map(prompt => prompt.id),
};

export const transformationContent: AuthoredContentModule = { sources, claims, lessons: [lesson], prompts };
