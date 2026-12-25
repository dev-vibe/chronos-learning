import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh86Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.mesoamerica.tenochtitlan-and-tribute",
      "status": "draft",
      "legacyAliases": [],
      "title": "Tenochtitlan and the Mexica Tribute Empire",
      "masthead": "1325–1521 CE",
      "place": "Tenochtitlan in the Valley of Mexico",
      "chronology": {
        "startYear": 1325,
        "endYear": 1521,
        "display": "1325–1521 CE",
        "approximate": false
      },
      "significance": "How could so many people eat in a city built on a lake?",
      "learningOutcome": "Lake farming and markets fed Tenochtitlan while its rulers and their allies made conquered communities supply food and valuables.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh86.story1",
          "heading": "Canoes headed for a city",
          "purpose": "Ask who gets to decide what happens to a basket of maize.",
          "modules": [
            {
              "id": "module.wh86.story1",
              "type": "prose",
              "body": "At dawn around 1500, imagine a farmer pushing a canoe away from the bank. A basket of maize rocks in the bottom. Across the water stands Tenochtitlan, the Mexica capital, where Mexico City stands today.\n\nWatch that basket all the way into the city and you might still miss something important. Can the farmer turn down a bad offer and take the maize home? That depends on why the basket left the village.",
              "claimIds": [
                "claim.wh86.story1"
              ],
              "sourceIds": [
                "source.wh86.ref2",
                "source.wh86.ref3",
                "source.wh86.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh86.story2",
          "heading": "Gardens in the lake",
          "purpose": "Trace a crop from a raised field to a market by water.",
          "modules": [
            {
              "id": "module.wh86.story2",
              "type": "prose",
              "body": "The Mexica founded Tenochtitlan on an island in Lake Texcoco around 1325. South of the city, on shallow Lake Xochimilco, farmers built fields called [[chinampas]]. They piled up plants, mud and soil until a strip of ground rose above the water. Willows helped hold the banks in place.\n\nThe canals between fields did two jobs. Farmers scooped rich mud from the bottom to feed the soil. Then, come harvest, they could pull a canoe right up beside the maize and load it for market.",
              "claimIds": [
                "claim.wh86.story2"
              ],
              "sourceIds": [
                "source.wh86.ref2",
                "source.wh86.ref3",
                "source.wh86.ref4",
                "source.wh86.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh86.story3",
          "heading": "Three cities join forces",
          "purpose": "Explain how military victories gave rulers a claim on distant harvests.",
          "modules": [
            {
              "id": "module.wh86.story3",
              "type": "prose",
              "body": "At the great market of Tlatelolco, just north of Tenochtitlan, a seller could bargain over what to take in exchange for maize. But some grain had a destination picked out before the harvest.\n\nIn the late 1420s, Tenochtitlan joined Texcoco and Tlacopan in the Triple Alliance. Their armies conquered towns far beyond the lakes. The victors demanded regular payments called tribute. A town might owe maize, cloth or even gold. It had to pay whether anyone there wanted to sell or not.",
              "claimIds": [
                "claim.wh86.story3"
              ],
              "sourceIds": [
                "source.wh86.ref1",
                "source.wh86.ref2",
                "source.wh86.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh86.story4",
          "heading": "A painter records the debt",
          "purpose": "Read a tribute record for the demands it preserves and the questions it leaves open.",
          "modules": [
            {
              "id": "module.wh86.story4",
              "type": "prose",
              "body": "Around 1540, some twenty years after the Spanish conquest of Tenochtitlan, Indigenous artists painted a book we call the Codex Mendoza. They drew on earlier records to show what the empire had demanded.\n\nTake the mountain province of Quahuacan. Its towns owed maize once a year. Firewood came due much more often, every eighty days. Imagine getting the wood ready again and again between harvests. The page gives us the schedule. Did every load arrive on time?",
              "claimIds": [
                "claim.wh86.story4"
              ],
              "sourceIds": [
                "source.wh86.ref1",
                "source.wh86.ref6"
              ]
            },
            {
              "id": "module.wh86.evidence",
              "type": "knowledge",
              "eyebrow": "How many shields do three pictures make?",
              "title": "How many shields do three pictures make?",
              "body": "A reader labels folio 32r “Three shields bought at market.” Check both the number and the word “bought.” What label would you give the page?",
              "items": [
                {
                  "label": "Around the edges",
                  "detail": "Signs for thirteen towns run down the left side and across the bottom. Together they name the communities responsible for one province’s tribute."
                },
                {
                  "label": "Under the warrior outfits",
                  "detail": "There are three round shields. The first has no flag. The second and third each have a little flag beside them."
                },
                {
                  "label": "The counting rule",
                  "detail": "Here a plain shield picture counts as one. A shield with a flag stands for twenty."
                },
                {
                  "label": "The schedule",
                  "detail": "The account lists shields among the goods due every year, along with maize and beans."
                }
              ],
              "sourceIds": [
                "source.wh86.ref1",
                "source.wh86.ref6"
              ],
              "claimIds": [
                "claim.wh86.clue1",
                "claim.wh86.clue2",
                "claim.wh86.clue3",
                "claim.wh86.clue4",
                "claim.wh86.finding"
              ]
            },
            {
              "id": "module.wh86.finding",
              "type": "prose",
              "body": "Try “Quahuacan owes 41 shields each year.” Count 1 + 20 + 20 for the whole province. The towns owed those shields as tribute. The page gives no price and no proof that all 41 arrived.",
              "sourceIds": [
                "source.wh86.ref1",
                "source.wh86.ref6"
              ],
              "claimIds": [
                "claim.wh86.clue1",
                "claim.wh86.clue2",
                "claim.wh86.clue3",
                "claim.wh86.clue4",
                "claim.wh86.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh86.story5",
          "heading": "The view from a village",
          "purpose": "Show how a tribute demand could put a future crop at risk.",
          "modules": [
            {
              "id": "module.wh86.story5",
              "type": "prose",
              "body": "Back at the water’s edge, suppose the maize in our canoe is part of the town’s tribute. Even after a poor harvest, the farmer has no offer to turn down. The town already owes the grain.\n\nNow look at the grain left at home. Some kernels will go into meals. Others must go into the ground. If families have to eat the seed they saved, they’ll have less to plant next year. A basket that helps feed the capital could leave a gap in a village field.",
              "claimIds": [
                "claim.wh86.story5"
              ],
              "sourceIds": [
                "source.wh86.ref1",
                "source.wh86.ref2",
                "source.wh86.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh86.think",
          "heading": "Your turn",
          "purpose": "After paying tribute and feeding families, the town might have too little grain left for seed.",
          "modules": [
            {
              "id": "module.wh86.think1",
              "type": "prompt",
              "promptId": "prompt.wh86.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh86.think2",
              "type": "prompt",
              "promptId": "prompt.wh86.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh86.word1",
          "label": "chinampas",
          "kind": "word",
          "primarySectionId": "section.wh86.story2",
          "definition": "Plots built up above the waterline with soil, separated by channels for canoes.",
          "gloss": "raised fields in shallow water",
          "featured": true,
          "claimIds": [
            "claim.wh86.story2"
          ],
          "sourceIds": [
            "source.wh86.ref2",
            "source.wh86.ref3",
            "source.wh86.ref4",
            "source.wh86.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh86.story1",
        "section.wh86.story2",
        "section.wh86.story3",
        "section.wh86.story4",
        "section.wh86.story5",
        "section.wh86.think"
      ],
      "claimIds": [
        "claim.wh86.story1",
        "claim.wh86.story2",
        "claim.wh86.story3",
        "claim.wh86.story4",
        "claim.wh86.story5",
        "claim.wh86.clue1",
        "claim.wh86.clue2",
        "claim.wh86.clue3",
        "claim.wh86.clue4",
        "claim.wh86.finding"
      ],
      "sourceIds": [
        "source.wh86.ref2",
        "source.wh86.ref3",
        "source.wh86.ref5",
        "source.wh86.ref4",
        "source.wh86.ref1",
        "source.wh86.ref6"
      ],
      "mediaIds": [
        "media.wh86.hero"
      ],
      "promptIds": [
        "prompt.wh86.read",
        "prompt.wh86.apply"
      ],
      "heroMediaId": "media.wh86.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined dawn journey toward Tenochtitlan around 1500. A farmer can load produce at the very edge of a raised field."
    }
  ],
  "claims": [
    {
      "id": "claim.wh86.story1",
      "statement": "Maize reached Tenochtitlan through both market exchange and tribute.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref2",
        "source.wh86.ref3",
        "source.wh86.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.story2",
      "statement": "Farmers at Lake Xochimilco fertilized raised plots with canal mud and sent crops to Tenochtitlan.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref2",
        "source.wh86.ref3",
        "source.wh86.ref4",
        "source.wh86.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.story3",
      "statement": "The Triple Alliance of Tenochtitlan, Texcoco and Tlacopan demanded regular tribute from conquered communities.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref2",
        "source.wh86.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.story4",
      "statement": "Indigenous artists recorded tribute demands from Quahuacan province in the Codex Mendoza after the Spanish conquest.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.story5",
      "statement": "Maize was among the crops that towns in Quahuacan owed as annual tribute.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref2",
        "source.wh86.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.clue1",
      "statement": "Around the edges — Signs for thirteen towns run down the left side and across the bottom. Together they name the communities responsible for one province’s tribute.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.clue2",
      "statement": "Under the warrior outfits — There are three round shields. The first has no flag. The second and third each have a little flag beside them.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.clue3",
      "statement": "The counting rule — Here a plain shield picture counts as one. A shield with a flag stands for twenty.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.clue4",
      "statement": "The schedule — The account lists shields among the goods due every year, along with maize and beans.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.finding",
      "statement": "Try “Quahuacan owes 41 shields each year.” Count 1 + 20 + 20 for the whole province. The towns owed those shields as tribute. The page gives no price and no proof that all 41 arrived.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh86.ref1",
      "title": "Tenochtitlan and the Codex Mendoza",
      "publisher": "UC Davis California History–Social Science Project",
      "url": "https://chssp.ucdavis.edu/resources/curriculum/lessons/tenochtitlan",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. UC Davis, f. 32r image and caption, c. 1540. The image shows place signs along two margins, three shields beneath outfits, and two flags beside shields. The accompanying paragraph explains periodic tribute from conquered cities.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh86.ref2",
      "title": "American Origins — The American Yawp",
      "publisher": "American Yawp, Stanford University Press",
      "url": "https://web.stanford.edu/dept/press/cgi-bin/yawp/chapter-01-american-origins.html",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Chapter 1, paragraphs on the founding of Tenochtitlan, the 1427 war and subsequent Triple Alliance, its expansion, regular demands for corn and gold, chinampa crops and urban markets.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh86.ref3",
      "title": "1.1 The Americas - U.S. History",
      "publisher": "OpenStax, U.S. History",
      "url": "https://openstax.org/books/us-history/pages/1-1-the-americas",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax, “The Aztec,” first paragraph and figure 1.6. Mexica capital on Lake Texcoco, traditional 1325 date and present-day Mexico City. Use NASA for the construction of fixed fields.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh86.ref4",
      "title": "Relic Chinampas in Mexico City",
      "publisher": "Relic Chinampas in Mexico City",
      "url": "https://science.nasa.gov/earth/earth-observatory/relic-chinampas-in-mexico-city-150719/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. NASA Earth Observatory, opening paragraphs on Lake Xochimilco. Stationary beds, willows, plant layers, canal mud as fertilizer and crops shipped to the capital."
    },
    {
      "id": "source.wh86.ref5",
      "title": "The Basin of Mexico",
      "publisher": "The Basin of Mexico",
      "url": "https://www.iia.unam.mx/sites/default/files/archivos/MANL510125/2014_Manzanilla_The_Basin_Mexico.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Linda R. Manzanilla, p. 999, final paragraphs before map 2.19.5. Tlatelolco market location, canoe travel, maize and squash in chinampa fields, and the distinction between tribute and market exchange."
    },
    {
      "id": "source.wh86.ref6",
      "title": "The Essential Codex Mendoza",
      "publisher": "The Essential Codex Mendoza",
      "url": "https://calmecacanahuac.com/amoxtin/CodexMendoza.pdf#page=73",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Frances F. Berdan and Patricia Rieff Anawalt, introduction and “A Brief History of the Codex Mendoza” on Indigenous scribes and earlier pictorial records. Folios 31v–32r, pp. 63–65, list thirteen towns, annual grain and shields, and wood due every eighty days. Note 13 confirms forty-one shields and the twenty sign."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh86.read",
      "lessonId": "lesson.mesoamerica.tenochtitlan-and-tribute",
      "kind": "supported-selection",
      "required": true,
      "question": "How did tribute differ from an ordinary sale at the market?",
      "hint": "Look again at “Three cities join forces”.",
      "explanation": "The victors demanded regular deliveries whether or not the town wanted to sell anything.",
      "options": [
        {
          "label": "Only farmers near the capital had to pay tribute.",
          "feedback": "Look again at “Three cities join forces”. What happened between the towns and the three cities before the deliveries began?",
          "id": "option.wh86.choice3"
        },
        {
          "label": "Conquered towns had to send goods to the victors.",
          "feedback": "The victors demanded regular deliveries whether or not the town wanted to sell anything.",
          "id": "option.wh86.choice1"
        },
        {
          "label": "Only market sellers could send grain by canoe.",
          "feedback": "Look again at “Three cities join forces”. What happened between the towns and the three cities before the deliveries began?",
          "id": "option.wh86.choice2"
        }
      ],
      "bestOptionId": "option.wh86.choice1"
    },
    {
      "id": "prompt.wh86.apply",
      "lessonId": "lesson.mesoamerica.tenochtitlan-and-tribute",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine two towns grow the same amount of maize, but one owes half its harvest in tribute. Why might that town have more trouble planting next year?",
      "hint": "Look again at “The view from a village”. What do farmers need to keep after harvest besides food?",
      "explanation": "After paying tribute and feeding families, the town might have too little grain left for seed."
    }
  ],
  "cards": [
    {
      "id": "card.wh86.story",
      "title": "Codex Mendoza, folio 32r",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1325,
        "endYear": 1521,
        "display": "1325–1521 CE",
        "approximate": false
      },
      "place": "Tenochtitlan in the Valley of Mexico",
      "significance": "A tiny flag changes the size of a demand made on thirteen towns.",
      "revealTitle": "Codex Mendoza, folio 32r",
      "revealBody": "The painter put a flag for twenty beside each of two shields. With the single unmarked shield, that made forty-one due each year. The towns appear together around the edge of the page, so the total belongs to the province as a whole.",
      "depictionLabel": "Reconstruction · Codex Mendoza, folio 32r",
      "facts": [
        "Indigenous artists made the book under Spanish rule.",
        "Thirteen place signs identify towns in Quahuacan province.",
        "Three shield pictures represent forty-one shields.",
        "Firewood came due every eighty days."
      ],
      "lessonIds": [
        "lesson.mesoamerica.tenochtitlan-and-tribute"
      ],
      "sourceIds": [
        "source.wh86.ref2",
        "source.wh86.ref3",
        "source.wh86.ref5",
        "source.wh86.ref4",
        "source.wh86.ref1",
        "source.wh86.ref6"
      ],
      "mediaId": "media.wh86.hero",
      "unlockLessonId": "lesson.mesoamerica.tenochtitlan-and-tribute",
      "recallPrompt": "How could a painter fit forty-one shields into a row of three?"
    }
  ],
  "media": [
    {
      "id": "media.wh86.hero",
      "locator": mediaLocator('media.wh86.hero'),
      "alt": "A farmer poles a canoe carrying maize and squash past raised fields toward a distant city with a twin temple.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Codex Mendoza, folio 32r",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh86.ref2",
        "source.wh86.ref3",
        "source.wh86.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/mesoamerica-tenochtitlan-and-tribute.md#image-lifecycle"
    }
  ]
};
