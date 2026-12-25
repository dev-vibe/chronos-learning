import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh101Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.americas.conquest-andes",
      "status": "draft",
      "legacyAliases": [],
      "title": "Civil War, Disease, and the Conquest of the Inca Empire",
      "masthead": "c. 1525–1572 CE",
      "place": "Cajamarca, Cusco and Vilcabamba in the Andes",
      "chronology": {
        "startYear": 1525,
        "endYear": 1572,
        "display": "c. 1525–1572 CE",
        "approximate": true
      },
      "significance": "How could a conquest supposedly won in one afternoon still be in doubt years later?",
      "learningOutcome": "An imperial succession struggle opened opportunities for invaders, but different Andean groups made their own alliances and Inca resistance lasted decades.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh101.story1",
          "heading": "The invaders under siege",
          "purpose": "Introduce the problem of feeding an army on either side of a siege.",
          "modules": [
            {
              "id": "module.wh101.story1",
              "type": "prose",
              "body": "In May 1536, Inca soldiers held the fortress high above Cusco, their own capital in the Andes of present-day Peru. Below them, Spanish invaders had taken shelter in the heart of the city.\n\nIf the Inca army could cut off the food supply, hunger might force the Spaniards to surrender. But many of the soldiers up on the slopes were farmers. What if their families needed them home before the food ran out down below?",
              "claimIds": [
                "claim.wh101.story1"
              ],
              "sourceIds": [
                "source.wh101.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh101.story2",
          "heading": "The emperor falls ill",
          "purpose": "Separate what the accounts tell us about Wayna Qhapaq’s death from what remains uncertain.",
          "modules": [
            {
              "id": "module.wh101.story2",
              "type": "prose",
              "body": "The trouble began about a decade earlier, when the Inca emperor Wayna Qhapaq fell ill and died. People wrapped his body in fine cloth, decorated it with feathers and gold, and carried it back to Cusco.\n\nWe know more about that journey than we do about the illness. Some writers later blamed smallpox. Others mentioned fever or measles. When a Spanish writer recorded what the emperor’s son Atahualpa said about the illness, he gave it no name.\n\nWho would take his place? The answer depended on where you asked.",
              "claimIds": [
                "claim.wh101.story2"
              ],
              "sourceIds": [
                "source.wh101.ref6",
                "source.wh101.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh101.story3",
          "heading": "Victory followed by capture",
          "purpose": "Show how the fight for the throne gave Pizarro an opening.",
          "modules": [
            {
              "id": "module.wh101.story3",
              "type": "prose",
              "body": "In Cusco, one son, Huáscar, held power. Far to the north, another son, Atahualpa, had an army based in Quito. Their struggle grew into a [[civil war]]. Atahualpa’s forces took Huáscar prisoner. His victory left bitter enemies across the empire.\n\nIn November 1532, Atahualpa agreed to meet a small Spanish force led by Francisco Pizarro at Cajamarca in northern Peru. Pizarro hid men around the town square. When Atahualpa entered, they attacked and captured him.\n\nThe victor had become a prisoner too. Even after people brought gold and silver to buy Atahualpa’s freedom, the Spaniards executed him in 1533.",
              "claimIds": [
                "claim.wh101.story3"
              ],
              "sourceIds": [
                "source.wh101.ref6",
                "source.wh101.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh101.story4",
          "heading": "Two sides at Cusco",
          "purpose": "Explain why getting food into Cusco mattered as much as keeping troops outside it.",
          "modules": [
            {
              "id": "module.wh101.story4",
              "type": "prose",
              "body": "On the march south to Cusco, the Spaniards found allies among people eager to escape Inca rule. Even Manco Inca, a young prince who had been an enemy of Atahualpa, lent them troops. Then the Spaniards imprisoned him. After his release, he escaped and raised the army that surrounded Cusco in 1536.\n\nInside the city, Cañari and Chachapoya fighters helped the Spaniards hold their ground. Under cover of darkness, local people brought food past the attackers.\n\nOutside, the harvest couldn’t wait. Many soldiers had to bring in crops to feed their communities. By August the first siege had broken up.",
              "claimIds": [
                "claim.wh101.story4"
              ],
              "sourceIds": [
                "source.wh101.ref3"
              ]
            },
            {
              "id": "module.wh101.evidence",
              "type": "knowledge",
              "eyebrow": "Repair two labels",
              "title": "Repair two labels",
              "body": "A museum has mixed up two dates on its labels. One says “1572 • Wayna Qhapaq dies of smallpox.” The other says “1532 • Last siege of Cusco ends.” Which date belongs to the writers? Which belongs to a capture? Fix both labels using the clues.",
              "items": [
                {
                  "label": "The succession",
                  "detail": "Wayna Qhapaq died probably in the 1520s. His sons fought for power. In 1532 the Spaniards captured the victor at Cajamarca."
                },
                {
                  "label": "Pedro Pizarro, writing in 1572",
                  "detail": "He named smallpox as the cause of the emperor’s death."
                },
                {
                  "label": "Pedro Sarmiento de Gamboa, also writing in 1572",
                  "detail": "He described fevers and reported that other people blamed smallpox or measles."
                },
                {
                  "label": "Two sieges",
                  "detail": "The first siege of Cusco broke up in August 1536. Manco Inca withdrew again in March 1537."
                }
              ],
              "sourceIds": [
                "source.wh101.ref6",
                "source.wh101.ref2",
                "source.wh101.ref3"
              ],
              "claimIds": [
                "claim.wh101.clue1",
                "claim.wh101.clue2",
                "claim.wh101.clue3",
                "claim.wh101.clue4",
                "claim.wh101.finding"
              ]
            },
            {
              "id": "module.wh101.finding",
              "type": "prose",
              "body": "Try “Probably in the 1520s • Wayna Qhapaq dies after an illness” and “1537 • Second siege of Cusco ends.” Both writers finished their accounts in 1572, long after the emperor died. Moving the date back still leaves the diagnosis uncertain. The capture in 1532 came before either siege.",
              "sourceIds": [
                "source.wh101.ref6",
                "source.wh101.ref2",
                "source.wh101.ref3"
              ],
              "claimIds": [
                "claim.wh101.clue1",
                "claim.wh101.clue2",
                "claim.wh101.clue3",
                "claim.wh101.clue4",
                "claim.wh101.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh101.story5",
          "heading": "An Inca court survives",
          "purpose": "Trace the survival of an independent Inca government and the lives of Andean people after its defeat.",
          "modules": [
            {
              "id": "module.wh101.story5",
              "type": "prose",
              "body": "Manco Inca’s army surrounded Cusco again. When the second siege failed in 1537, Manco withdrew to the Vilcabamba region. There he and his successors governed a smaller Inca state for decades.\n\nIn 1572 the Spaniards invaded Vilcabamba, captured its last ruler, Túpac Amaru, and executed him. Forty years had passed since the ambush at Cajamarca.\n\nFor Andean families, the struggle over who could command their labor continued. Two years later, a local leader spoke up for workers from Cusco who had to spend four months building houses and streets for the conquerors.",
              "claimIds": [
                "claim.wh101.story5"
              ],
              "sourceIds": [
                "source.wh101.ref3",
                "source.wh101.ref4",
                "source.wh101.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh101.think",
          "heading": "Your turn",
          "purpose": "The siege in 1536 or the survival of an Inca court until 1572 shows how long resistance continued.",
          "modules": [
            {
              "id": "module.wh101.think1",
              "type": "prompt",
              "promptId": "prompt.wh101.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh101.think2",
              "type": "prompt",
              "promptId": "prompt.wh101.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh101.word1",
          "label": "civil war",
          "kind": "word",
          "primarySectionId": "section.wh101.story3",
          "definition": "Fighting between groups within the same state, often over who should rule.",
          "gloss": "a war within one country",
          "featured": true,
          "claimIds": [
            "claim.wh101.story3"
          ],
          "sourceIds": [
            "source.wh101.ref6",
            "source.wh101.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh101.story1",
        "section.wh101.story2",
        "section.wh101.story3",
        "section.wh101.story4",
        "section.wh101.story5",
        "section.wh101.think"
      ],
      "claimIds": [
        "claim.wh101.story1",
        "claim.wh101.story2",
        "claim.wh101.story3",
        "claim.wh101.story4",
        "claim.wh101.story5",
        "claim.wh101.clue1",
        "claim.wh101.clue2",
        "claim.wh101.clue3",
        "claim.wh101.clue4",
        "claim.wh101.finding"
      ],
      "sourceIds": [
        "source.wh101.ref3",
        "source.wh101.ref6",
        "source.wh101.ref2",
        "source.wh101.ref4",
        "source.wh101.ref5"
      ],
      "mediaIds": [
        "media.wh101.hero"
      ],
      "promptIds": [
        "prompt.wh101.read",
        "prompt.wh101.apply"
      ],
      "heroMediaId": "media.wh101.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view of Cusco in May 1536. Andean fighters stood on both sides of the siege."
    }
  ],
  "claims": [
    {
      "id": "claim.wh101.story1",
      "statement": "In May 1536 Manco Inca’s forces surrounded Spanish-held Cusco and occupied the fortress above it.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.story2",
      "statement": "Accounts of Wayna Qhapaq’s fatal illness disagree about its cause.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref6",
        "source.wh101.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.story3",
      "statement": "In 1532 Francisco Pizarro’s men captured Atahualpa at Cajamarca soon after his forces defeated Huáscar’s.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref6",
        "source.wh101.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.story4",
      "statement": "Cañari and Chachapoya fighters helped defend Cusco alongside the Spaniards in 1536.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.story5",
      "statement": "In 1572 Spanish forces invaded Vilcabamba and captured Túpac Amaru, the last ruler of the Inca court there.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref3",
        "source.wh101.ref4",
        "source.wh101.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.clue1",
      "statement": "The succession — Wayna Qhapaq died probably in the 1520s. His sons fought for power. In 1532 the Spaniards captured the victor at Cajamarca.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref6",
        "source.wh101.ref2",
        "source.wh101.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.clue2",
      "statement": "Pedro Pizarro, writing in 1572 — He named smallpox as the cause of the emperor’s death.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref6",
        "source.wh101.ref2",
        "source.wh101.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.clue3",
      "statement": "Pedro Sarmiento de Gamboa, also writing in 1572 — He described fevers and reported that other people blamed smallpox or measles.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref6",
        "source.wh101.ref2",
        "source.wh101.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.clue4",
      "statement": "Two sieges — The first siege of Cusco broke up in August 1536. Manco Inca withdrew again in March 1537.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref6",
        "source.wh101.ref2",
        "source.wh101.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh101.finding",
      "statement": "Try “Probably in the 1520s • Wayna Qhapaq dies after an illness” and “1537 • Second siege of Cusco ends.” Both writers finished their accounts in 1572, long after the emperor died. Moving the date back still leaves the diagnosis uncertain. The capture in 1532 came before either siege.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh101.ref6",
        "source.wh101.ref2",
        "source.wh101.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh101.ref2",
      "title": "Why Blame Smallpox? The Death of the Inca Huayna Capac and the Demographic Destruction of Ancient Peru (Tawantinsuyu)",
      "publisher": "McCaa and colleagues, University of Minnesota",
      "url": "https://users.pop.umn.edu/~rmccaa/aha2004/whypox.htm",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. McCaa and colleagues, “The Death of Huayna Capac” and Table 1. The procession to Cusco, disputed death dates and Francisco de Xerez’s report that Atahualpa attributed his father’s death to an unnamed illness. Compare both 1572 rows, Pedro Pizarro and Pedro Sarmiento de Gamboa.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh101.ref3",
      "title": "The Siege of Cusco in 1536-7",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/2020/the-siege-of-cusco-in-1536-7/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Mark Cartwright, World History Encyclopedia. “Manco Inca Yupanqui” covers Manco’s changing alliances and imprisonment. “The First Attack” identifies Andean defenders and nighttime food deliveries. “Spanish Victory,” “The Second Siege” and “Aftermath” trace the harvest pressure, two withdrawals and move to Vilcabamba.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh101.ref4",
      "title": "New Spain annotations, Vilcabamba rulers",
      "publisher": "University of Chicago Press",
      "url": "https://press.uchicago.edu/dam/ucp/books/microsites/humboldt/documents/3_1_New_Spain_Annotations.pdf#page=191",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. University of Chicago Press, annotation I.405, PDF pp. 191–192. Identifies Túpac Amaru I as the last reigning Inca and dates his death to 1572.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh101.ref6",
      "title": "Atahualpa: Last of the Inca Rulers",
      "publisher": "Atahualpa: Last of the Inca Rulers",
      "url": "https://www.worldhistory.org/Atahualpa/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Mark Cartwright, World History Encyclopedia. Opening account of the succession and “Atahualpa is Captured” locate the brothers in Quito and Cusco, describe Huáscar’s defeat and the ambush, ransom and execution at Cajamarca. The diagnosis is disputed in ref 2."
    },
    {
      "id": "source.wh101.ref5",
      "title": "La ciudad de San Francisco de Victoria de Vilcabamba y el pueblo antiguo del Ynga nombrado Huaynapicchu",
      "publisher": "La ciudad de San Francisco de Victoria de Vilcabamba y el pueblo antiguo del Ynga nombrado Huaynapicchu",
      "url": "https://www.machupicchu.gob.pe/wp-content/uploads/2022/02/33-Art.-La-ciudad-de-San-Francisco-de-Victoria-de-Vilcabamba-y-el-pueblo-antiguo-del-Ynga-nombrado-Huaynapicchu.pdf#page=9",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Donato Amado Gonzales, PDF pp. 8–9, paragraphs beginning “A partir de 1537” through “En 1574.” Traces Manco’s successors and the invasion and execution in 1572. Records Miguel Rimache Mayta representing 35 relocated workers in 1574 and their four-month building obligation."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh101.read",
      "lessonId": "lesson.americas.conquest-andes",
      "kind": "supported-selection",
      "required": true,
      "question": "How did the Spaniards survive the attack on Cusco?",
      "hint": "Look again at “Two sides at Cusco”.",
      "explanation": "Different Andean groups chose different sides. Some helped the Spaniards hold Cusco.",
      "options": [
        {
          "label": "Andean allies helped them defend the city.",
          "feedback": "Different Andean groups chose different sides. Some helped the Spaniards hold Cusco.",
          "id": "option.wh101.choice1"
        },
        {
          "label": "Atahualpa ordered his army to protect them.",
          "feedback": "Look again at “Two sides at Cusco”. Who fought on the Spanish side inside Cusco?",
          "id": "option.wh101.choice2"
        },
        {
          "label": "The last Inca court had fallen before the attack.",
          "feedback": "Look again at “Two sides at Cusco”. Who fought on the Spanish side inside Cusco?",
          "id": "option.wh101.choice3"
        }
      ],
      "bestOptionId": "option.wh101.choice1"
    },
    {
      "id": "prompt.wh101.apply",
      "lessonId": "lesson.americas.conquest-andes",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A book ends the conquest in 1532. What later event would you add to change that ending? Use the story to explain in one or two sentences.",
      "hint": "Look again at “An Inca court survives”. I would add the year… because…",
      "explanation": "The siege in 1536 or the survival of an Inca court until 1572 shows how long resistance continued."
    }
  ],
  "cards": [
    {
      "id": "card.wh101.story",
      "title": "The siege of Cusco",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1525,
        "endYear": 1572,
        "display": "c. 1525–1572 CE",
        "approximate": true
      },
      "place": "Cajamarca, Cusco and Vilcabamba in the Andes",
      "significance": "The defenders could get food at night while many of the soldiers surrounding them needed to go home to gather crops.",
      "revealTitle": "The siege of Cusco",
      "revealBody": "An army of farmers faced a hard choice. Stay on the slopes above Cusco and risk losing the harvest, or return to the fields and give the defenders time to recover. The first siege broke up in August 1536. Manco Inca would try again.",
      "depictionLabel": "Reconstruction · The siege of Cusco",
      "facts": [
        "Inca soldiers held the fortress above Cusco early in the siege.",
        "Cañari and Chachapoya fighters helped defend the city.",
        "Local people brought food into Cusco at night.",
        "Manco Inca withdrew from the second siege in 1537."
      ],
      "lessonIds": [
        "lesson.americas.conquest-andes"
      ],
      "sourceIds": [
        "source.wh101.ref3",
        "source.wh101.ref6",
        "source.wh101.ref2",
        "source.wh101.ref4",
        "source.wh101.ref5"
      ],
      "mediaId": "media.wh101.hero",
      "unlockLessonId": "lesson.americas.conquest-andes",
      "recallPrompt": "Why could a harvest outside Cusco help the people trapped inside?"
    }
  ],
  "media": [
    {
      "id": "media.wh101.hero",
      "locator": mediaLocator('media.wh101.hero'),
      "alt": "An Inca soldier points downhill as another reaches for a stone. Andean and Spanish defenders gather by a gate among the thatched roofs of Cusco.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The siege of Cusco",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh101.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/americas-conquest-andes.md#image-lifecycle"
    }
  ]
};
