import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh100Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.americas.conquest-mexico",
      "status": "draft",
      "legacyAliases": [],
      "title": "Allies, Disease, and the Conquest of Mexico",
      "masthead": "1519–1521 CE",
      "place": "Tlaxcala and Tenochtitlan in Mexico",
      "chronology": {
        "startYear": 1519,
        "endYear": 1521,
        "display": "1519–1521 CE",
        "approximate": false
      },
      "significance": "How did an army that had been driven out come back and take the city?",
      "learningOutcome": "Indigenous alliances gave Cortés a much larger force, epidemic disease weakened households and a siege cut the island capital off from supplies.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh100.story1",
          "heading": "Hunger during an outbreak",
          "purpose": "Show how illness could leave people hungry even before an army cut off supplies.",
          "modules": [
            {
              "id": "module.wh100.story1",
              "type": "prose",
              "body": "Imagine a bowl of food just beyond your reach. Who could bring it to you if everyone at home was sick?\n\nIn 1520, smallpox swept through Tenochtitlan, the Mexica capital in central Mexico. A Mexica account written down years later describes people too ill even to roll over. Some died of hunger because nobody could care for them.\n\nThe account remembers sixty days of illness. Before the outbreak, Mexica fighters had driven an invading army out of their city. Where had it gone?",
              "claimIds": [
                "claim.wh100.story1"
              ],
              "sourceIds": [
                "source.wh100.ref1",
                "source.wh100.ref5",
                "source.wh100.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh100.story2",
          "heading": "A choice in Tlaxcala",
          "purpose": "Explain why people who fought the Spaniards might later give them shelter.",
          "modules": [
            {
              "id": "module.wh100.story2",
              "type": "prose",
              "body": "The survivors found shelter in Tlaxcala. A year earlier, in 1519, warriors there had fought the very same Spaniards as Hernán Cortés led them inland from the coast.\n\nTlaxcalan leaders had faced a dangerous choice. The Mexica were powerful enemies of Tlaxcala. Could joining forces with the newcomers protect Tlaxcala’s independence? Or would that give another invading army a foothold?\n\nThe leaders who favored an alliance won the argument. Tlaxcalan fighters joined the march to Tenochtitlan.",
              "claimIds": [
                "claim.wh100.story2"
              ],
              "sourceIds": [
                "source.wh100.ref3",
                "source.wh100.ref5",
                "source.wh100.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh100.story3",
          "heading": "The allies are driven out",
          "purpose": "Show how the island setting helped the Mexica resist the invasion.",
          "modules": [
            {
              "id": "module.wh100.story3",
              "type": "prose",
              "body": "In November 1519, the Mexica ruler Moctezuma welcomed the visitors into his island city on Lake Texcoco. Months later, Spanish soldiers killed unarmed Mexica nobles during a festival. The city rose up.\n\nOn the night of June 30, 1520, the Spaniards and their allies tried to escape along the western causeway, a raised road across the lake. Horses had little room to move. Mexica fighters could attack from canoes on either side. Many of the retreating soldiers never reached shore.",
              "claimIds": [
                "claim.wh100.story3"
              ],
              "sourceIds": [
                "source.wh100.ref5",
                "source.wh100.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh100.story4",
          "heading": "Cutting off the capital",
          "purpose": "Trace how Indigenous skill and labor helped the returning army block both routes for food.",
          "modules": [
            {
              "id": "module.wh100.story4",
              "type": "prose",
              "body": "Early in 1521, a fleet crossed the mountains on people’s backs. Indigenous porters carried ship parts from Tlaxcala for about 60 miles. Builders fitted numbered beams together near the lake. Thousands of workers dug a canal to float thirteen sailing vessels out to open water.\n\nIn May, Cortés and tens of thousands of Indigenous allies began a [[siege]]. Troops fought their way along the causeways, cutting off food deliveries by road. The new vessels could intercept supply canoes. Families who had survived smallpox now faced hunger again. Tenochtitlan fell on August 13.",
              "claimIds": [
                "claim.wh100.story4"
              ],
              "sourceIds": [
                "source.wh100.ref1",
                "source.wh100.ref2",
                "source.wh100.ref4",
                "source.wh100.ref5",
                "source.wh100.ref6"
              ]
            },
            {
              "id": "module.wh100.evidence",
              "type": "knowledge",
              "eyebrow": "Where did the food get stuck?",
              "title": "Where did the food get stuck?",
              "body": "Imagine taking a basket of food to the island in 1521. At the bridge, would you go on foot or by canoe? Find a risk on your route. Then look back at 1520. Why might even a successful delivery have failed to save someone?",
              "items": [
                {
                  "label": "Inside a home · 1520",
                  "detail": "The Florentine Codex describes sick people who could barely move and had nobody to feed them."
                },
                {
                  "label": "At the city entrance · 1521",
                  "detail": "In his third letter, Cortés describes a raised bridge with a broad channel underneath. His troops reached it on foot."
                },
                {
                  "label": "Beside the road · 1521",
                  "detail": "Cortés says he sent sailing vessels along both sides of the causeway to support his troops."
                }
              ],
              "sourceIds": [
                "source.wh100.ref1",
                "source.wh100.ref2",
                "source.wh100.ref6"
              ],
              "claimIds": [
                "claim.wh100.clue1",
                "claim.wh100.clue2",
                "claim.wh100.clue3",
                "claim.wh100.finding"
              ]
            },
            {
              "id": "module.wh100.finding",
              "type": "prose",
              "body": "On foot, the raised bridge would stop you. A canoe could take the basket through the channel, though ships patrolling both sides could intercept it. In 1520 the last few steps could be the hardest. Food could reach the house and still go uneaten if no one could help the sick person.",
              "sourceIds": [
                "source.wh100.ref1",
                "source.wh100.ref2",
                "source.wh100.ref6"
              ],
              "claimIds": [
                "claim.wh100.clue1",
                "claim.wh100.clue2",
                "claim.wh100.clue3",
                "claim.wh100.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh100.story5",
          "heading": "Who won the war",
          "purpose": "Compare the emperor’s claim to the city with the interests of a Tlaxcalan ally.",
          "modules": [
            {
              "id": "module.wh100.story5",
              "type": "prose",
              "body": "In a letter to his emperor, Cortés described how he gave orders to the fleet. The Spanish crown claimed the city. A Tlaxcalan warrior who fought to keep the Mexica out of his homeland might have measured victory by how much freedom his own people kept.\n\nMore than forty years later, people in Tlaxcala asked Spanish veterans to testify about what Tlaxcalans had done during the war. One question was about the ships. Who deserved credit for getting that fleet onto the lake?",
              "claimIds": [
                "claim.wh100.story5"
              ],
              "sourceIds": [
                "source.wh100.ref2",
                "source.wh100.ref3",
                "source.wh100.ref5",
                "source.wh100.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh100.think",
          "heading": "Your turn",
          "purpose": "A Tlaxcalan could have fought to escape Mexica power while Cortés claimed the city for his emperor.",
          "modules": [
            {
              "id": "module.wh100.think1",
              "type": "prompt",
              "promptId": "prompt.wh100.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh100.think2",
              "type": "prompt",
              "promptId": "prompt.wh100.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh100.word1",
          "label": "siege",
          "kind": "word",
          "primarySectionId": "section.wh100.story4",
          "definition": "An attack that surrounds a place and cuts off help or supplies to force people to surrender.",
          "gloss": "surrounding a defended place",
          "featured": true,
          "claimIds": [
            "claim.wh100.story4"
          ],
          "sourceIds": [
            "source.wh100.ref1",
            "source.wh100.ref2",
            "source.wh100.ref4",
            "source.wh100.ref5",
            "source.wh100.ref6"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh100.story1",
        "section.wh100.story2",
        "section.wh100.story3",
        "section.wh100.story4",
        "section.wh100.story5",
        "section.wh100.think"
      ],
      "claimIds": [
        "claim.wh100.story1",
        "claim.wh100.story2",
        "claim.wh100.story3",
        "claim.wh100.story4",
        "claim.wh100.story5",
        "claim.wh100.clue1",
        "claim.wh100.clue2",
        "claim.wh100.clue3",
        "claim.wh100.finding"
      ],
      "sourceIds": [
        "source.wh100.ref1",
        "source.wh100.ref5",
        "source.wh100.ref8",
        "source.wh100.ref3",
        "source.wh100.ref7",
        "source.wh100.ref2",
        "source.wh100.ref4",
        "source.wh100.ref6"
      ],
      "mediaIds": [
        "media.wh100.hero"
      ],
      "promptIds": [
        "prompt.wh100.read",
        "prompt.wh100.apply"
      ],
      "heroMediaId": "media.wh100.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined encounter on Lake Texcoco during the 1521 siege. Sailing vessels could follow canoes alongside the raised road to Tenochtitlan."
    }
  ],
  "claims": [
    {
      "id": "claim.wh100.story1",
      "statement": "A Mexica account links deaths from hunger during the smallpox outbreak to the loss of care for the sick.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh100.ref1",
        "source.wh100.ref5",
        "source.wh100.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh100.story2",
      "statement": "Tlaxcalan leaders disagreed about joining forces with the Spaniards against the Mexica.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh100.ref3",
        "source.wh100.ref5",
        "source.wh100.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh100.story3",
      "statement": "Mexica fighters attacked the Spaniards and their allies as they fled along the western causeway in June 1520.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh100.ref5",
        "source.wh100.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh100.story4",
      "statement": "During the 1521 siege, the allied army attacked along the causeways while sailing vessels helped block supplies on the lake.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh100.ref1",
        "source.wh100.ref2",
        "source.wh100.ref4",
        "source.wh100.ref5",
        "source.wh100.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh100.story5",
      "statement": "In 1565, Tlaxcalans sought testimony about their contribution to the construction of the fleet.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh100.ref2",
        "source.wh100.ref3",
        "source.wh100.ref5",
        "source.wh100.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh100.clue1",
      "statement": "Inside a home · 1520 — The Florentine Codex describes sick people who could barely move and had nobody to feed them.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh100.ref1",
        "source.wh100.ref2",
        "source.wh100.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh100.clue2",
      "statement": "At the city entrance · 1521 — In his third letter, Cortés describes a raised bridge with a broad channel underneath. His troops reached it on foot.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh100.ref1",
        "source.wh100.ref2",
        "source.wh100.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh100.clue3",
      "statement": "Beside the road · 1521 — Cortés says he sent sailing vessels along both sides of the causeway to support his troops.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh100.ref1",
        "source.wh100.ref2",
        "source.wh100.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh100.finding",
      "statement": "On foot, the raised bridge would stop you. A canoe could take the basket through the channel, though ships patrolling both sides could intercept it. In 1520 the last few steps could be the hardest. Food could reach the house and still go uneaten if no one could help the sick person.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh100.ref1",
        "source.wh100.ref2",
        "source.wh100.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh100.ref1",
      "title": "Plague Strikes Tenochtitlan – AHA",
      "publisher": "American Historical Association",
      "url": "https://www.historians.org/resource/plague-strikes-tenochtitlan/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Florentine Codex, Book XII, chapter 29, from the description of immobility to the return of the Spaniards. The account connects hunger with a loss of care during sixty days of illness, then describes Mexica fighters in boats.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh100.ref2",
      "title": "Spaniards Assault Tenochtitlan – AHA",
      "publisher": "American Historical Association",
      "url": "https://www.historians.org/resource/spaniards-assault-tenochtitlan/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Third letter to Charles V, pp. 270–72. Cortés stations brigantines on both sides of the causeway, describes crossing at a raised bridge, names several allied forces and recounts the removal of a last timber at another crossing.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh100.ref3",
      "title": "Divisions and Conflicts between the Tlaxacalans and the Mexicas – AHA",
      "publisher": "American Historical Association",
      "url": "https://www.historians.org/resource/divisions-and-conflicts-between-the-tlaxacalans-and-the-mexicas/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Discussion of the inland march from Veracruz and the two Xicotencatls. Tlaxcalans fought the Spaniards and disagreed over an alliance against the Mexica.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh100.ref4",
      "title": "Digital History",
      "publisher": "University of Houston, Digital History",
      "url": "https://www.digitalhistory.uh.edu/disp_textbook.cfm?filepath=http%3A%2F%2Fwww.digitalhistory.uh.edu%2Fprimarysources_upload%2Fimages%2FThe_Conquest_of_Tenochtitl%C3%A1n_LG.jpg&psid=3982&smtID=8",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Digital History ID 3982, annotation, first and final paragraphs. The lake blockade, causeway assault, scarcity of food and water and the May–August 1521 siege. The painting is later.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh100.ref5",
      "title": "Masters of the Land: Native Ship and Canal Building During the Spanish-Aztec War",
      "publisher": "Masters of the Land: Native Ship and Canal Building During the Spanish-Aztec War",
      "url": "https://www.cambridge.org/core/journals/americas/article/masters-of-the-land-native-ship-and-canal-building-during-the-spanishaztec-war/4437500B20D502903415F885D4ACACA0",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Kristian J. Fabian, The Americas. Opening account of the convoy and canal, discussion around figure 2 of the festival killings and retreat, and figures 4–5 on porters and assembly. Supports the 13 ships, numbered beams, 60-mile journey, canal and importance of Indigenous expertise. The discussion of question 16 in the 1565 Tlaxcalan inquiry explains the later claim to credit."
    },
    {
      "id": "source.wh100.ref6",
      "title": "The Reconquest of Mexico – AHA",
      "publisher": "The Reconquest of Mexico – AHA",
      "url": "https://www.historians.org/resource/the-reconquest-of-mexico/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Nancy Fitch, paragraphs on the brigantines, canoes, three causeways and the cutting of aqueducts. Supports the action of the blockade against supplies on Lake Texcoco. Use the Codex sequence for the epidemic."
    },
    {
      "id": "source.wh100.ref7",
      "title": "Conquista de Tenochtitlan | Portal Académico del CCH, UNAM",
      "publisher": "Portal Académico del CCH, UNAM",
      "url": "https://e1.portalacademico.cch.unam.mx/alumno/historiademexico1/unidad3/conquistademexico/conquistadetenochtitlan",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening overview, entry into Tenochtitlan and retreat sections. The conquest served the Spanish crown. The allies entered in November 1519 and retreated toward Tlaxcala in 1520. The city fell on August 13, 1521."
    },
    {
      "id": "source.wh100.ref8",
      "title": "A Rare 500-Year-Old Manuscript Gets a Second Life Online | Getty",
      "publisher": "Getty",
      "url": "https://www.getty.edu/news/a-rare-500-year-old-manuscript-gets-a-second-life-online/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Discussion accompanying the Book 12 illustration of Tzilcatzin dates the manuscript to 1577. Berenice Alcántara Rojas explains the roles of Indigenous opposition to Mexica power, the Spanish expulsion and smallpox in the eventual defeat."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh100.read",
      "lessonId": "lesson.americas.conquest-mexico",
      "kind": "supported-selection",
      "required": true,
      "question": "What made the return to Tenochtitlan in 1521 so dangerous for the city?",
      "hint": "Look again at “Cutting off the capital”.",
      "explanation": "Blocking roads and stopping supply canoes left the island with fewer ways to get food.",
      "options": [
        {
          "label": "The Mexica left the island to build a capital on land.",
          "feedback": "Look again at “Cutting off the capital”. How did people get food into the city before the siege?",
          "id": "option.wh100.choice3"
        },
        {
          "label": "Allied troops and boats could cut off food by land and water.",
          "feedback": "Blocking roads and stopping supply canoes left the island with fewer ways to get food.",
          "id": "option.wh100.choice1"
        },
        {
          "label": "The Spaniards brought their first steel weapons to Mexico.",
          "feedback": "Look again at “Cutting off the capital”. How did people get food into the city before the siege?",
          "id": "option.wh100.choice2"
        }
      ],
      "bestOptionId": "option.wh100.choice1"
    },
    {
      "id": "prompt.wh100.apply",
      "lessonId": "lesson.americas.conquest-mexico",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Why might a Tlaxcalan fighter describe the victory differently from Cortés? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A choice in Tlaxcala”. The fighter might care most about…",
      "explanation": "A Tlaxcalan could have fought to escape Mexica power while Cortés claimed the city for his emperor."
    }
  ],
  "cards": [
    {
      "id": "card.wh100.story",
      "title": "The fleet that crossed the mountains",
      "category": "artifact",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1519,
        "endYear": 1521,
        "display": "1519–1521 CE",
        "approximate": false
      },
      "place": "Tlaxcala and Tenochtitlan in Mexico",
      "significance": "The boats that helped close off Tenochtitlan depended on Indigenous porters, builders and workers who knew how to move water.",
      "revealTitle": "The fleet that crossed the mountains",
      "revealBody": "The fleet traveled in pieces. Porters took the timbers to a shipyard near Lake Texcoco. Once the ships were ready, workers had to connect the yard to the lake.",
      "depictionLabel": "Reconstruction · The fleet that crossed the mountains",
      "facts": [
        "Porters carried ship parts about 60 miles from Tlaxcala.",
        "Builders matched numbered beams at the shipyard.",
        "A new canal carried thirteen vessels onto Lake Texcoco.",
        "In 1565, Tlaxcalans sought testimony about their part in building the fleet."
      ],
      "lessonIds": [
        "lesson.americas.conquest-mexico"
      ],
      "sourceIds": [
        "source.wh100.ref1",
        "source.wh100.ref5",
        "source.wh100.ref8",
        "source.wh100.ref3",
        "source.wh100.ref7",
        "source.wh100.ref2",
        "source.wh100.ref4",
        "source.wh100.ref6"
      ],
      "mediaId": "media.wh100.hero",
      "unlockLessonId": "lesson.americas.conquest-mexico",
      "recallPrompt": "How could a fleet cross a mountain range and still need a canal before its first voyage?"
    }
  ],
  "media": [
    {
      "id": "media.wh100.hero",
      "locator": mediaLocator('media.wh100.hero'),
      "alt": "Three men paddle a canoe as a sailboat closes in. A crowded stone causeway leads across the lake to twin shrines above the city.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The fleet that crossed the mountains",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh100.ref1",
        "source.wh100.ref5",
        "source.wh100.ref8"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/americas-conquest-mexico.md#image-lifecycle"
    }
  ]
};
