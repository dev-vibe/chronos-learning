import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh95Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.columbian-exchange.people-plants-pathogens",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Columbian Exchange",
      "masthead": "c. 1492–1700 CE",
      "place": "The Americas, Africa and Europe",
      "chronology": {
        "startYear": 1492,
        "endYear": 1700,
        "display": "c. 1492–1700 CE",
        "approximate": true
      },
      "significance": "Why did moving a plant sometimes mean forcing people to move too?",
      "learningOutcome": "American maize gave farmers overseas new choices, while the rush to grow sugar in the Caribbean expanded plantations and forced migration amid devastating epidemics.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh95.story1",
          "heading": "Two crossings in opposite directions",
          "purpose": "Compare how long two Atlantic crops could wait after harvest.",
          "modules": [
            {
              "id": "module.wh95.story1",
              "type": "prose",
              "body": "Which harvest could you tuck away until next spring? A jar of dried maize could wait that long. Freshly cut sugarcane would start to spoil within days.\n\nAfter 1492, ships carried maize east from the Americas across the Atlantic. Sugarcane traveled west to the Caribbean. Why would the short life of a cut stalk matter to people on both sides of the ocean?",
              "claimIds": [
                "claim.wh95.story1"
              ],
              "sourceIds": [
                "source.wh95.ref1",
                "source.wh95.ref2",
                "source.wh95.ref3",
                "source.wh95.ref4",
                "source.wh95.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh95.story2",
          "heading": "A crop for new fields",
          "purpose": "Examine how a single harvest could feed a family and supply its next crop.",
          "modules": [
            {
              "id": "module.wh95.story2",
              "type": "prose",
              "body": "Indigenous farmers in the Americas had spent thousands of years developing maize, also called corn. In what is now New Mexico, Ancestral Pueblo families sealed dry kernels in pottery jars. They even buried some jars beneath the floors of their homes.\n\nFamilies could grind those kernels into flour or save them to plant. When maize reached Europe and Africa, farmers there gained another crop to try. They had to find out how well it would grow in their own fields.",
              "claimIds": [
                "claim.wh95.story2"
              ],
              "sourceIds": [
                "source.wh95.ref2",
                "source.wh95.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh95.story3",
          "heading": "Cane reaches the Caribbean",
          "purpose": "Follow a bundle from the field through a water-powered mill.",
          "modules": [
            {
              "id": "module.wh95.story3",
              "type": "prose",
              "body": "In 1493, Columbus brought sugarcane to Hispaniola, the Caribbean island now shared by Haiti and the Dominican Republic. Spanish settlers soon saw a chance to earn money selling sugar.\n\nBy the early 1500s they were building mills. Once workers cut the cane, they had about a day to get it crushed. Heavy rollers squeezed the juice from the stalks. Workers boiled down the juice in large pans to make sugar.\n\nAt the Diego Caballero mill, a channel brought water from the Nigua River to power the machinery. Five furnaces heated five pans in a row. Workers cut wood from nearby forests to feed the fires.",
              "claimIds": [
                "claim.wh95.story3"
              ],
              "sourceIds": [
                "source.wh95.ref1",
                "source.wh95.ref3",
                "source.wh95.ref5",
                "source.wh95.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh95.story4",
          "heading": "Who did the work",
          "purpose": "Distinguish settlers’ decisions, forced migration and the unintentional spread of disease.",
          "modules": [
            {
              "id": "module.wh95.story4",
              "type": "prose",
              "body": "Some Spanish settlers chose to cross the ocean in search of land. They seized Taíno land and forced Indigenous people to work. Violence and exhausting labor cost many lives. Travelers also carried infections such as smallpox without knowing it. Epidemics devastated Indigenous communities, though losses varied from place to place.\n\nThrough the 1500s and 1600s, rising demand for sugar pushed Caribbean growers to expand their [[plantations]], large farms growing crops for sale. Slave traders forced African captives across the Atlantic to work on them.\n\nIn December 1521, enslaved workers on Hispaniola left a sugar estate to join allies in a rebellion. The estate belonged to Diego Colón, the son of Christopher Columbus.",
              "claimIds": [
                "claim.wh95.story4"
              ],
              "sourceIds": [
                "source.wh95.ref1",
                "source.wh95.ref2",
                "source.wh95.ref3",
                "source.wh95.ref5",
                "source.wh95.ref6"
              ]
            },
            {
              "id": "module.wh95.evidence",
              "type": "knowledge",
              "eyebrow": "Fix the map key",
              "title": "Fix the map key",
              "body": "Picture the Americas on the left, Europe and Africa on the right. Trace each crossing with a finger. Which arrow points east? Give the three westbound arrows separate labels to show what was grown on purpose, what spread by accident and who was forced to travel.",
              "items": [
                {
                  "label": "Maize",
                  "detail": "Farmers in Europe and Africa began growing a grain that people in the Americas had cultivated for thousands of years."
                },
                {
                  "label": "Sugarcane",
                  "detail": "In 1493 Columbus took cane on his second voyage from Europe to the Caribbean island of Hispaniola."
                },
                {
                  "label": "Smallpox",
                  "detail": "Travelers from Europe could carry the infection to the Americas without realizing it."
                },
                {
                  "label": "African captives",
                  "detail": "Slave traders put people aboard ships in Africa against their will and took them to Caribbean sugar estates."
                }
              ],
              "sourceIds": [
                "source.wh95.ref1",
                "source.wh95.ref2",
                "source.wh95.ref3",
                "source.wh95.ref4",
                "source.wh95.ref6"
              ],
              "claimIds": [
                "claim.wh95.clue1",
                "claim.wh95.clue2",
                "claim.wh95.clue3",
                "claim.wh95.clue4",
                "claim.wh95.finding"
              ]
            },
            {
              "id": "module.wh95.finding",
              "type": "prose",
              "body": "Maize points east. For the three westbound arrows, mark cane “planned planting,” smallpox “unintentional spread” and the captives’ crossing “forced migration.” Slave traders planned that voyage and denied the captives a choice.",
              "sourceIds": [
                "source.wh95.ref1",
                "source.wh95.ref2",
                "source.wh95.ref3",
                "source.wh95.ref4",
                "source.wh95.ref6"
              ],
              "claimIds": [
                "claim.wh95.clue1",
                "claim.wh95.clue2",
                "claim.wh95.clue3",
                "claim.wh95.clue4",
                "claim.wh95.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh95.story5",
          "heading": "What the ships carried",
          "purpose": "Separate the pressure to process cane quickly from the decision to enslave people.",
          "modules": [
            {
              "id": "module.wh95.story5",
              "type": "prose",
              "body": "Historians call the movement of plants, animals and germs between the Americas and other continents after 1492 the Columbian Exchange.\n\nThink back to the bundle of cane. Its juice would spoil, so getting it to the mill was urgent.\n\nWho would carry it, and on whose terms? Plantation owners chose to enslave people to keep more of the profits. The workers who walked off Diego Colón’s estate fought for the freedom to decide for themselves.",
              "claimIds": [
                "claim.wh95.story5"
              ],
              "sourceIds": [
                "source.wh95.ref1",
                "source.wh95.ref2",
                "source.wh95.ref3",
                "source.wh95.ref6",
                "source.wh95.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh95.think",
          "heading": "Your turn",
          "purpose": "A map could show the same journey for settlers seeking land and captives forced to work on it.",
          "modules": [
            {
              "id": "module.wh95.think1",
              "type": "prompt",
              "promptId": "prompt.wh95.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh95.think2",
              "type": "prompt",
              "promptId": "prompt.wh95.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh95.word1",
          "label": "plantations",
          "kind": "word",
          "primarySectionId": "section.wh95.story4",
          "definition": "Estates producing crops such as sugarcane, often through the forced labor of enslaved people.",
          "gloss": "large farms growing for sale",
          "featured": true,
          "claimIds": [
            "claim.wh95.story4"
          ],
          "sourceIds": [
            "source.wh95.ref1",
            "source.wh95.ref2",
            "source.wh95.ref3",
            "source.wh95.ref5",
            "source.wh95.ref6"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh95.story1",
        "section.wh95.story2",
        "section.wh95.story3",
        "section.wh95.story4",
        "section.wh95.story5",
        "section.wh95.think"
      ],
      "claimIds": [
        "claim.wh95.story1",
        "claim.wh95.story2",
        "claim.wh95.story3",
        "claim.wh95.story4",
        "claim.wh95.story5",
        "claim.wh95.clue1",
        "claim.wh95.clue2",
        "claim.wh95.clue3",
        "claim.wh95.clue4",
        "claim.wh95.finding"
      ],
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref4",
        "source.wh95.ref7",
        "source.wh95.ref5",
        "source.wh95.ref6"
      ],
      "mediaIds": [
        "media.wh95.hero"
      ],
      "promptIds": [
        "prompt.wh95.read",
        "prompt.wh95.apply"
      ],
      "heroMediaId": "media.wh95.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined harvest on Hispaniola around 1550. Enslaved workers hurry cut cane to a water-powered mill before it spoils."
    }
  ],
  "claims": [
    {
      "id": "claim.wh95.story1",
      "statement": "After 1492 maize crossed the Atlantic eastward from the Americas and sugarcane traveled west to the Caribbean.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref4",
        "source.wh95.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh95.story2",
      "statement": "Ancestral Pueblo farmers stored dried maize kernels for food and future planting.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh95.ref2",
        "source.wh95.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh95.story3",
      "statement": "A channel from the Nigua River supplied power to a sixteenth-century sugar mill on Hispaniola.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref3",
        "source.wh95.ref5",
        "source.wh95.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh95.story4",
      "statement": "Spanish colonists on Hispaniola forced enslaved Africans to work on sugar estates, where some organized a revolt in 1521.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref5",
        "source.wh95.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh95.story5",
      "statement": "The Columbian Exchange included the spread of crops, animals and diseases across the Atlantic after 1492.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref6",
        "source.wh95.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh95.clue1",
      "statement": "Maize — Farmers in Europe and Africa began growing a grain that people in the Americas had cultivated for thousands of years.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref4",
        "source.wh95.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh95.clue2",
      "statement": "Sugarcane — In 1493 Columbus took cane on his second voyage from Europe to the Caribbean island of Hispaniola.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref4",
        "source.wh95.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh95.clue3",
      "statement": "Smallpox — Travelers from Europe could carry the infection to the Americas without realizing it.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref4",
        "source.wh95.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh95.clue4",
      "statement": "African captives — Slave traders put people aboard ships in Africa against their will and took them to Caribbean sugar estates.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref4",
        "source.wh95.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh95.finding",
      "statement": "Maize points east. For the three westbound arrows, mark cane “planned planting,” smallpox “unintentional spread” and the captives’ crossing “forced migration.” Slave traders planned that voyage and denied the captives a choice.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref4",
        "source.wh95.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh95.ref1",
      "title": "2.4 New Worlds in the Americas: Labor, Commerce, and the Columbian Exchange - U.S. History",
      "publisher": "OpenStax, U.S. History",
      "url": "https://openstax.org/books/us-history/pages/2-4-new-worlds-in-the-americas-labor-commerce-and-the-columbian-exchange",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax U.S. History §2.4, Labor Systems and Figures 2.15–2.16 with adjacent paragraphs. Spanish claims to Indigenous labor and land, crop directions, cane in 1493, mills and inadvertent transmission of infections.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh95.ref2",
      "title": "Columbian Exchange (1492-1800) – History of Science in Latin America and the Caribbean",
      "publisher": "University System of New Hampshire, HOSLAC",
      "url": "https://sites.usnh.edu/hoslac/columbian-exchange-1492-1800/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. HOSLAC, opening discussion of epidemics, war and enslavement and the eastward movement of food plants, plus Ear of Maize (1556). Supports maize reaching Europe and Africa and overlapping harms of colonization.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh95.ref3",
      "title": "5.4 The Atlantic Slave Trade",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/5-4-the-atlantic-slave-trade",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax World History Volume 2 §5.4, Slavery and the Triangular Trade, opening paragraphs and discussion of cutting and crushing cane. Taíno losses, forced Atlantic crossings, profit, plantation labor and the roughly one-day milling window.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh95.ref4",
      "title": "Aztec Ruins National Monument, Teachers Guide, Lesson 4 — Corn",
      "publisher": "Aztec Ruins National Monument, Teachers Guide, Lesson 4 — Corn",
      "url": "https://www.nps.gov/azru/learn/education/upload/Updated_Lesson4Corn.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. National Park Service, Background, pp. 22–23. Describes Ancestral Pueblo flour grinding, sealed pottery storage below floors, seed reserves, and the development of maize over millennia."
    },
    {
      "id": "source.wh95.ref5",
      "title": "Primeros Ingenios Coloniales Azucareros de América",
      "publisher": "Primeros Ingenios Coloniales Azucareros de América",
      "url": "https://whc.unesco.org/en/tentativelists/6291/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Dominican Republic’s submission to UNESCO, Description, Ingenio de Diego Caballero. Sixteenth-century hydraulic mill with a channel from the Nigua River and five furnace-and-pan stations. Criteria (ii) and (iv) address Indigenous and African labor."
    },
    {
      "id": "source.wh95.ref6",
      "title": "The Santo Domingo Slave Revolt of 1521 and the Slave Laws of 1522",
      "publisher": "The Santo Domingo Slave Revolt of 1521 and the Slave Laws of 1522",
      "url": "https://www.ccny.cuny.edu/sites/default/files/2025-06/17%20WEB%20-%20The%20Santo%20Domingo%20Slave%20Revolt%20of%201521%20and%20the%20Slave%20Laws%20of%201522.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. CUNY Dominican Studies Institute, introduction and pp. 20–22, 41. Dating of the December 1521 uprising, forced crossings via Iberia and directly from Africa, Diego Colón’s ownership and Oviedo’s account of rebels joining allies."
    },
    {
      "id": "source.wh95.ref7",
      "title": "World History for Us All, The Industrial Revolution as a World Event",
      "publisher": "World History for Us All, The Industrial Revolution as a World Event",
      "url": "https://whfua.history.ucla.edu/units/seven/landscape/07_landscape1.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Landscape Teaching Unit 7.1, Student Handout 2.2, pp. 15–16. General process of wood gathering, crushing, boiling juice and crystallizing sugar before spoilage. This later comparison supports the process only."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh95.read",
      "lessonId": "lesson.columbian-exchange.people-plants-pathogens",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did sugar growers on Hispaniola need mills?",
      "hint": "Look again at “Cane reaches the Caribbean”.",
      "explanation": "Workers crushed the stalks for juice and boiled it down into sugar.",
      "options": [
        {
          "label": "Workers had to crush the cut stalks to get the juice.",
          "feedback": "Workers crushed the stalks for juice and boiled it down into sugar.",
          "id": "option.wh95.choice1"
        },
        {
          "label": "Cane seeds needed crushing before farmers could plant them.",
          "feedback": "Look again at “Cane reaches the Caribbean”. Follow the cane from the field to the boiling pot.",
          "id": "option.wh95.choice2"
        },
        {
          "label": "The growers used mills to carry cane across the ocean.",
          "feedback": "Look again at “Cane reaches the Caribbean”. Follow the cane from the field to the boiling pot.",
          "id": "option.wh95.choice3"
        }
      ],
      "bestOptionId": "option.wh95.choice1"
    },
    {
      "id": "prompt.wh95.apply",
      "lessonId": "lesson.columbian-exchange.people-plants-pathogens",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Two families crossed the Atlantic, one by choice and one by force. Why would a map of their routes miss something important? Use the story to explain in one or two sentences.",
      "hint": "Look again at “Who did the work”. Both arrows could look alike even though…",
      "explanation": "A map could show the same journey for settlers seeking land and captives forced to work on it."
    }
  ],
  "cards": [
    {
      "id": "card.wh95.story",
      "title": "The sugar mill on the Nigua River",
      "category": "place",
      "cardClass": "witness",
      "date": {
        "startYear": 1492,
        "endYear": 1700,
        "display": "c. 1492–1700 CE",
        "approximate": true
      },
      "place": "The Americas, Africa and Europe",
      "significance": "The remains of a mill on Hispaniola show how much power, fuel and human work went into making sugar.",
      "revealTitle": "The sugar mill on the Nigua River",
      "revealBody": "A channel brought river water to drive the mill. Wood from nearby forests fueled the fires beneath five boiling pans. Enslaved people had to cut and haul wood as well as harvest cane.",
      "depictionLabel": "Reconstruction · The sugar mill on the Nigua River",
      "facts": [
        "The Diego Caballero mill operated on Hispaniola in the 1500s.",
        "A channel carried water from the Nigua River.",
        "Workers had about a day to crush freshly cut cane.",
        "Five furnaces heated a row of five pans."
      ],
      "lessonIds": [
        "lesson.columbian-exchange.people-plants-pathogens"
      ],
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref4",
        "source.wh95.ref7",
        "source.wh95.ref5",
        "source.wh95.ref6"
      ],
      "mediaId": "media.wh95.hero",
      "unlockLessonId": "lesson.columbian-exchange.people-plants-pathogens",
      "recallPrompt": "Why would a Caribbean mill owner want both a river and a forest nearby?"
    }
  ],
  "media": [
    {
      "id": "media.wh95.hero",
      "locator": mediaLocator('media.wh95.hero'),
      "alt": "Two workers lift a bundle of cut sugarcane while others carry stalks toward a stone mill with a wooden waterwheel.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The sugar mill on the Nigua River",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh95.ref1",
        "source.wh95.ref2",
        "source.wh95.ref3",
        "source.wh95.ref4",
        "source.wh95.ref7"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/columbian-exchange-people-plants-pathogens.md#image-lifecycle"
    }
  ]
};
