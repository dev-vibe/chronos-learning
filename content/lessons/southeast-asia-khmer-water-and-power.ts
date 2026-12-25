import type { AuthoredContentModule } from '../assemble';

export const wh70Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.southeast-asia.khmer-water-and-power",
      "status": "draft",
      "legacyAliases": [],
      "title": "Khmer States, Water, and Angkor",
      "masthead": "c. 800–1300 CE",
      "place": "Angkor in present-day Cambodia",
      "chronology": {
        "startYear": 800,
        "endYear": 1300,
        "display": "c. 800–1300 CE",
        "approximate": true
      },
      "significance": "Where did everyone who built and cared for the temples live?",
      "learningOutcome": "Khmer rulers and local communities built an enormous city around shrines, roads, ponds and canals. Managing water helped people cope with the long wait between rainy seasons.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh70.story1",
          "heading": "Five towers on an island",
          "purpose": "Cross the narrow raised road over the moat at Prasat Kravan and five reddish brick towers come into view, standing in a row.",
          "modules": [
            {
              "id": "module.wh70.story1",
              "type": "prose",
              "body": "Cross the narrow raised road over the moat at Prasat Kravan and five reddish brick towers come into view, standing in a row. This shrine at Angkor, in present-day Cambodia, was dedicated in 921 CE. A court official helped pay for it. Inside, builders carved the Hindu god Vishnu right into the brickwork.",
              "claimIds": [
                "claim.wh70.story1"
              ],
              "sourceIds": [
                "source.wh70.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh70.story2",
          "heading": "Houses beyond the temples",
          "purpose": "Khmer kings and officials left behind so many extraordinary temples that it’s easy to picture Angkor as a city of shrines.",
          "modules": [
            {
              "id": "module.wh70.story2",
              "type": "prose",
              "body": "Khmer kings and officials left behind so many extraordinary temples that it’s easy to picture Angkor as a city of shrines. But somebody had to feed the people who carved those walls. Where did the builders and their families live? The tall towers survived much better than the houses around them.",
              "claimIds": [
                "claim.wh70.story2"
              ],
              "sourceIds": [
                "source.wh70.ref1",
                "source.wh70.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh70.story3",
          "heading": "A map through the trees",
          "purpose": "Researchers flew over Angkor sending pulses of laser light toward the ground.",
          "modules": [
            {
              "id": "module.wh70.story3",
              "type": "prose",
              "body": "Researchers flew over Angkor sending pulses of laser light toward the ground. Some slipped through gaps in the leaves and bounced back from the earth. Measuring how long those pulses took to return let the team draw a map that left out the trees and showed tiny changes in the height of the land.",
              "claimIds": [
                "claim.wh70.story3"
              ],
              "sourceIds": [
                "source.wh70.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh70.story4",
          "heading": "Neighborhoods built around water",
          "purpose": "On the map, small patches of raised ground line up beside ponds.",
          "modules": [
            {
              "id": "module.wh70.story4",
              "type": "prose",
              "body": "On the map, small patches of raised ground line up beside ponds. Those patches made good places for houses. Long roads and canals tie parts of the city together. In a region where a rainy season gives way to long dry months, a pond close to home could save a family many trips for water.",
              "claimIds": [
                "claim.wh70.story4"
              ],
              "sourceIds": [
                "source.wh70.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh70.story5",
          "heading": "Keeping the city working",
          "purpose": "Clogged channels and damaged banks could interrupt the supply of water in Angkor.",
          "modules": [
            {
              "id": "module.wh70.story5",
              "type": "prose",
              "body": "Every season brought more work. Mud could fill a channel and heavy rains could damage an [[embankment]]. If a bank broke, families might lose water they needed for the dry months. Imagine hearing that a channel uphill from your house had filled with mud. Which neighbors would you call to help dig it out?",
              "claimIds": [
                "claim.wh70.story5"
              ],
              "sourceIds": [
                "source.wh70.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh70.think",
          "heading": "Your turn",
          "purpose": "A nearby pond would save families from carrying heavy water such a long way.",
          "modules": [
            {
              "id": "module.wh70.think1",
              "type": "prompt",
              "promptId": "prompt.wh70.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh70.think2",
              "type": "prompt",
              "promptId": "prompt.wh70.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh70.word1",
          "label": "embankment",
          "kind": "word",
          "primarySectionId": "section.wh70.story5",
          "definition": "A ridge made by piling up soil, often to hold back water.",
          "gloss": "raised bank of earth",
          "featured": true,
          "claimIds": [
            "claim.wh70.story5"
          ],
          "sourceIds": [
            "source.wh70.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh70.story1",
        "section.wh70.story2",
        "section.wh70.story3",
        "section.wh70.story4",
        "section.wh70.story5",
        "section.wh70.think"
      ],
      "claimIds": [
        "claim.wh70.story1",
        "claim.wh70.story2",
        "claim.wh70.story3",
        "claim.wh70.story4",
        "claim.wh70.story5"
      ],
      "sourceIds": [
        "source.wh70.ref1",
        "source.wh70.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh70.read",
        "prompt.wh70.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh70.story1",
      "statement": "Cross the narrow raised road over the moat at Prasat Kravan and five reddish brick towers come into view, standing in a row.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.story2",
      "statement": "Khmer kings and officials left behind so many extraordinary temples that it’s easy to picture Angkor as a city of shrines.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref1",
        "source.wh70.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.story3",
      "statement": "Researchers flew over Angkor sending pulses of laser light toward the ground.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.story4",
      "statement": "On the map, small patches of raised ground line up beside ponds.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.story5",
      "statement": "Clogged channels and damaged banks could interrupt the supply of water in Angkor.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh70.ref1",
      "title": "Prasat Kravan - APSARA National Authority",
      "publisher": "APSARA National Authority, Cambodia",
      "url": "https://apsaraauthority.gov.kh/2021/08/12/prasat-kravan/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Prasat Kravan, 921 dedication and restoration record. Patron, causeway and brickwork. Some bricks are replacements.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh70.ref2",
      "title": "Uncovering archaeological landscapes at Angkor using lidar",
      "publisher": "PNAS",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3732978/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Figure 2, settlement grid, ponds and coil-shaped features. Identifies topographic patterns. Several functions remain unresolved.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh70.read",
      "lessonId": "lesson.southeast-asia.khmer-water-and-power",
      "kind": "supported-selection",
      "required": true,
      "question": "How did researchers spot likely neighborhoods beneath the trees?",
      "hint": "Look again at “Neighborhoods built around water”.",
      "explanation": "Small rises in the land grouped around water helped reveal places where houses could stand.",
      "options": [
        {
          "label": "They measured the height of the tallest trees.",
          "feedback": "Look again at “Neighborhoods built around water”. Which shapes keep showing up together on the map?",
          "id": "option.wh70.choice3"
        },
        {
          "label": "They mapped repeated groups of low mounds and ponds.",
          "feedback": "Small rises in the land grouped around water helped reveal places where houses could stand.",
          "id": "option.wh70.choice1"
        },
        {
          "label": "They counted the figures carved inside the towers.",
          "feedback": "Look again at “Neighborhoods built around water”. Which shapes keep showing up together on the map?",
          "id": "option.wh70.choice2"
        }
      ],
      "bestOptionId": "option.wh70.choice1"
    },
    {
      "id": "prompt.wh70.apply",
      "lessonId": "lesson.southeast-asia.khmer-water-and-power",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you can put a new pond near a group of houses or beside an existing pond far away. Why might families prefer the first spot?",
      "hint": "Look again at “Neighborhoods built around water”. Think about a daily job in the dry months.",
      "explanation": "A nearby pond would save families from carrying heavy water such a long way."
    }
  ]
};
