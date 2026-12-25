import type { AuthoredContentModule } from '../assemble';

export const wh62Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.indian-ocean.monsoon-network",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Monsoon Indian Ocean",
      "masthead": "c. 600–1000 CE",
      "place": "Belitung and the Indian Ocean",
      "chronology": {
        "startYear": 600,
        "endYear": 1000,
        "display": "c. 600–1000 CE",
        "approximate": true
      },
      "significance": "Why might a sailor who made excellent time still have to wait months to go home?",
      "learningOutcome": "Seasonal winds gave Indian Ocean traders a timetable. Waiting for the return wind helped turn harbors into neighborhoods where people from far away lived and worked together.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh62.story1",
          "heading": "A date on a bowl",
          "purpose": "On the seabed near Belitung, an island in Indonesia, divers found the remains of a ship loaded with Chinese bowls.",
          "modules": [
            {
              "id": "module.wh62.story1",
              "type": "prose",
              "body": "On the seabed near Belitung, an island in Indonesia, divers found the remains of a ship loaded with Chinese bowls. One bowl carried a few scratched characters. They seem to give a date in 826 CE. The bowl would have had to reach the ship before it sank. How far was it meant to go?",
              "claimIds": [
                "claim.wh62.story1"
              ],
              "sourceIds": [
                "source.wh62.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh62.story2",
          "heading": "A ship held by stitches",
          "purpose": "The shipbuilders stitched the planks of the hull together with plant fiber cords.",
          "modules": [
            {
              "id": "module.wh62.story2",
              "type": "prose",
              "body": "The ship itself held another surprise. Along the edges of its thick wooden planks ran rows of holes. Shipbuilders had passed cords of plant fiber through the holes, stitching the hull together. A vessel built in a tradition familiar to sailors on the Indian Ocean was carrying a fortune in Chinese pottery.",
              "claimIds": [
                "claim.wh62.story2"
              ],
              "sourceIds": [
                "source.wh62.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh62.story3",
          "heading": "Routes between two empires",
          "purpose": "In those days the Tang family ruled China.",
          "modules": [
            {
              "id": "module.wh62.story3",
              "type": "prose",
              "body": "In those days the Tang family ruled China. Far to the west the Abbasid rulers governed from Baghdad. Narrow sea passages between the islands of Southeast Asia connected ships sailing from China to the Indian Ocean. Similar bowls reached Abbasid lands. A buyer might have passed them on to another ship at any stop.",
              "claimIds": [
                "claim.wh62.story3"
              ],
              "sourceIds": [
                "source.wh62.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh62.story4",
          "heading": "A wind that turns",
          "purpose": "Take a different voyage across the western Indian Ocean.",
          "modules": [
            {
              "id": "module.wh62.story4",
              "type": "prose",
              "body": "Take a different voyage across the western Indian Ocean. In summer a sailor leaving East Africa could catch winds blowing toward India. The same winds made the journey home a struggle. In winter the winds usually reversed. This seasonal change, called the [[monsoon]], gave sailors a powerful reason to wait.",
              "claimIds": [
                "claim.wh62.story4"
              ],
              "sourceIds": [
                "source.wh62.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh62.story5",
          "heading": "A season in port",
          "purpose": "Someone had to sell them food and provide space to store goods.",
          "modules": [
            {
              "id": "module.wh62.story5",
              "type": "prose",
              "body": "Think about what a crew would need for months in a port on India’s west coast. Someone had to sell them food and provide space to store goods. People far from home needed places to meet and pray. As traders came back season after season, some put down roots. A harbor could become home to people from across the ocean.",
              "claimIds": [
                "claim.wh62.story5"
              ],
              "sourceIds": [
                "source.wh62.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh62.think",
          "heading": "Your turn",
          "purpose": "A cook could sell meals for months to sailors who had no kitchen ashore.",
          "modules": [
            {
              "id": "module.wh62.think1",
              "type": "prompt",
              "promptId": "prompt.wh62.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh62.think2",
              "type": "prompt",
              "promptId": "prompt.wh62.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh62.word1",
          "label": "monsoon",
          "kind": "word",
          "primarySectionId": "section.wh62.story4",
          "definition": "A wind system that changes direction with the seasons and can bring heavy rains.",
          "gloss": "seasonal change in winds",
          "featured": true,
          "claimIds": [
            "claim.wh62.story4"
          ],
          "sourceIds": [
            "source.wh62.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh62.story1",
        "section.wh62.story2",
        "section.wh62.story3",
        "section.wh62.story4",
        "section.wh62.story5",
        "section.wh62.think"
      ],
      "claimIds": [
        "claim.wh62.story1",
        "claim.wh62.story2",
        "claim.wh62.story3",
        "claim.wh62.story4",
        "claim.wh62.story5"
      ],
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref2",
        "source.wh62.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh62.read",
        "prompt.wh62.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh62.story1",
      "statement": "On the seabed near Belitung, an island in Indonesia, divers found the remains of a ship loaded with Chinese bowls.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.story2",
      "statement": "The shipbuilders stitched the planks of the hull together with plant fiber cords.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.story3",
      "statement": "In those days the Tang family ruled China.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.story4",
      "statement": "Take a different voyage across the western Indian Ocean.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.story5",
      "statement": "Someone had to sell them food and provide space to store goods.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh62.ref1",
      "title": "Kan Shuyi, Sunken Treasure, A Ninth Century Shipwreck",
      "publisher": "National Heritage Board, Singapore",
      "url": "https://www.nhb.gov.sg/~/media/nhb/files/resources/publications/muse%20sg/bemuse_v5_issue2-vol5_issue2_cheongsam.pdf#page=14",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Sewn-plank discussion and caption for inscribed Changsha bowl. Hull construction and approximate voyage date. The exact sailing year remains uncertain.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh62.ref2",
      "title": "Asian Empires | Shipwrecked: Tang Treasures and Monsoon Winds",
      "publisher": "Smithsonian",
      "url": "https://archive.asia.si.edu/Shipwrecked/empires.asp",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Asian Empires, comparison of Abbasid and wreck ceramics. Straits and trading powers. Similar decoration cannot identify an owner.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh62.ref3",
      "title": "2.1 India and International Connections - World History Volume 2, from 1400 | OpenStax",
      "publisher": "OpenStax",
      "url": "https://openstax.org/books/world-history-volume-2/pages/2-1-india-and-international-connections",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. India and International Connections, monsoon and western ports paragraphs. Explains the seasonal mechanism. Regional background for the voyage model.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh62.read",
      "lessonId": "lesson.indian-ocean.monsoon-network",
      "kind": "supported-selection",
      "required": true,
      "question": "Why might a crew from East Africa spend months in India after selling its cargo?",
      "hint": "Look again at “A wind that turns”.",
      "explanation": "The wind that helped the crew reach India could work against them on the way back.",
      "options": [
        {
          "label": "The ship had to be sewn together after each trip.",
          "feedback": "Look again at “A wind that turns”. Which way did the summer wind blow?",
          "id": "option.wh62.choice3"
        },
        {
          "label": "The wind for the trip home came in another season.",
          "feedback": "The wind that helped the crew reach India could work against them on the way back.",
          "id": "option.wh62.choice1"
        },
        {
          "label": "The bowls had to stay in storage until summer.",
          "feedback": "Look again at “A wind that turns”. Which way did the summer wind blow?",
          "id": "option.wh62.choice2"
        }
      ],
      "bestOptionId": "option.wh62.choice1"
    },
    {
      "id": "prompt.wh62.apply",
      "lessonId": "lesson.indian-ocean.monsoon-network",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you live beside an Indian harbor. What business could you start to serve crews waiting for the winter winds, and why?",
      "hint": "Look again at “A season in port”. Think about something a crew needs every day.",
      "explanation": "A cook could sell meals for months to sailors who had no kitchen ashore."
    }
  ]
};
