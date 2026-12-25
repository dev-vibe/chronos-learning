import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "One load of grain might be going to market, where a seller hoped to get something in return.",
          "modules": [
            {
              "id": "module.wh86.story1",
              "type": "prose",
              "body": "Imagine a canoe carrying maize across a lake toward Tenochtitlan, the island capital of the Mexica. One load of grain might be going to market, where a seller hoped to get something in return. Another might be going to a ruler who had already decided exactly how much a distant town owed him.",
              "claimIds": [
                "claim.wh86.story1"
              ],
              "sourceIds": [
                "source.wh86.ref2",
                "source.wh86.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh86.story2",
          "heading": "Gardens in the lake",
          "purpose": "The Valley of Mexico had shallow waters where farmers could build up plots of rich soil above the waterline.",
          "modules": [
            {
              "id": "module.wh86.story2",
              "type": "prose",
              "body": "The Valley of Mexico had shallow waters where farmers could build up plots of rich soil above the waterline. These fields, called [[chinampas]], stayed in place. Canoes moved through the channels between them. A farmer could load produce almost at the edge of the field and take it by water toward hungry customers.",
              "claimIds": [
                "claim.wh86.story2"
              ],
              "sourceIds": [
                "source.wh86.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh86.story3",
          "heading": "Three cities join forces",
          "purpose": "As Tenochtitlan grew, its rulers made an alliance with two other cities, Texcoco and Tlacopan.",
          "modules": [
            {
              "id": "module.wh86.story3",
              "type": "prose",
              "body": "As Tenochtitlan grew, its rulers made an alliance with two other cities, Texcoco and Tlacopan. Together their armies defeated towns far beyond the lakes. Many conquered communities had to send regular deliveries to the victors. These payments, called tribute, could include maize, fine cloth and other valuables.",
              "claimIds": [
                "claim.wh86.story3"
              ],
              "sourceIds": [
                "source.wh86.ref1",
                "source.wh86.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh86.story4",
          "heading": "A painter records the debt",
          "purpose": "After the Spanish conquest, painters made a record of earlier demands for tribute in a book now called the Codex Mendoza.",
          "modules": [
            {
              "id": "module.wh86.story4",
              "type": "prose",
              "body": "After the Spanish conquest, painters made a record of earlier demands for tribute in a book now called the Codex Mendoza. Pictures show goods and signs for quantities. A reader could use the page to work out what rulers expected from a place. Whether every delivery arrived in full is another question.",
              "claimIds": [
                "claim.wh86.story4"
              ],
              "sourceIds": [
                "source.wh86.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh86.story5",
          "heading": "The view from a village",
          "purpose": "Families needed grain to eat and seed for next year.",
          "modules": [
            {
              "id": "module.wh86.story5",
              "type": "prose",
              "body": "Picture harvest time in a town that owed maize to the victors. Families needed grain to eat and seed for next year. They also had to set aside the ruler’s share. If the crop was small, that demand would hurt all the more. Behind the canoes arriving at the capital were people whose choices about their own food had narrowed.",
              "claimIds": [
                "claim.wh86.story5"
              ],
              "sourceIds": [
                "source.wh86.ref1",
                "source.wh86.ref2"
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
            "source.wh86.ref3"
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
        "claim.wh86.story5"
      ],
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref2",
        "source.wh86.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh86.read",
        "prompt.wh86.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh86.story1",
      "statement": "One load of grain might be going to market, where a seller hoped to get something in return.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref2",
        "source.wh86.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.story2",
      "statement": "The Valley of Mexico had shallow waters where farmers could build up plots of rich soil above the waterline.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.story3",
      "statement": "As Tenochtitlan grew, its rulers made an alliance with two other cities, Texcoco and Tlacopan.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.story4",
      "statement": "After the Spanish conquest, painters made a record of earlier demands for tribute in a book now called the Codex Mendoza.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh86.story5",
      "statement": "Families needed grain to eat and seed for next year.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh86.ref1",
        "source.wh86.ref2"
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Codex Mendoza f. 32r, caption and tribute discussion. Visual evidence of assessment and diplomacy. Postconquest record.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh86.ref2",
      "title": "American Origins — The American Yawp",
      "publisher": "American Yawp, Stanford University Press",
      "url": "https://web.stanford.edu/dept/press/cgi-bin/yawp/chapter-01-american-origins.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. American Origins, Triple Alliance and tribute paragraph. Conquered towns supplied food and luxury goods. Distribution shares remain open.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh86.ref3",
      "title": "1.1 The Americas - U.S. History",
      "publisher": "OpenStax, U.S. History",
      "url": "https://openstax.org/books/us-history/pages/1-1-the-americas",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §1.1 Aztec capital and agriculture. Lake agriculture and connections. Avoid its misleading floating barge description.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh86.read",
      "lessonId": "lesson.mesoamerica.tenochtitlan-and-tribute",
      "kind": "supported-selection",
      "required": true,
      "question": "How did tribute differ from an ordinary sale at the market?",
      "hint": "Look again at “Three cities join forces”. Think about the relationship between the towns and the three cities.",
      "explanation": "The victors demanded regular deliveries whether or not the town wanted to sell anything.",
      "options": [
        {
          "label": "Only farmers near the capital had to pay tribute.",
          "feedback": "Look again at “Three cities join forces”. Think about the relationship between the towns and the three cities.",
          "id": "option.wh86.choice3"
        },
        {
          "label": "Conquered towns had to send goods to the victors.",
          "feedback": "The victors demanded regular deliveries whether or not the town wanted to sell anything.",
          "id": "option.wh86.choice1"
        },
        {
          "label": "Only market sellers could send grain by canoe.",
          "feedback": "Look again at “Three cities join forces”. Think about the relationship between the towns and the three cities.",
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
  ]
};
