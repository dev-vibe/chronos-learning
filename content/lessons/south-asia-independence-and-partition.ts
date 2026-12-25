import type { AuthoredContentModule } from '../assemble';

export const wh166Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.south-asia.independence-and-partition",
      "status": "draft",
      "legacyAliases": [],
      "title": "Independence and Partition in South Asia",
      "masthead": "1947–1948 CE",
      "place": "Punjab and Bengal, South Asia",
      "chronology": {
        "startYear": 1947,
        "endYear": 1948,
        "display": "1947–1948 CE",
        "approximate": false
      },
      "significance": "How could a family become refugees without ever moving house first?",
      "learningOutcome": "When British rule ended, new borders cut through Punjab and Bengal. Independence for two countries brought danger and forced journeys for millions.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh166.story1",
          "heading": "On the roof of a train",
          "purpose": "In a photograph from 1947, people sit shoulder to shoulder on the roof of a railway carriage.",
          "modules": [
            {
              "id": "module.wh166.story1",
              "type": "prose",
              "body": "In a photograph from 1947, people sit shoulder to shoulder on the roof of a railway carriage. The seats inside are already full. Another train may come, but waiting could be dangerous. Many passengers have brought only what they can carry. They are leaving home without knowing if they will ever return.",
              "claimIds": [
                "claim.wh166.story1"
              ],
              "sourceIds": [
                "source.wh166.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh166.story2",
          "heading": "Two new countries",
          "purpose": "In August 1947 Britain gave up its rule over British India.",
          "modules": [
            {
              "id": "module.wh166.story2",
              "type": "prose",
              "body": "In August 1947 Britain gave up its rule over British India. After years of struggle for independence and argument over how different communities could live together, leaders agreed to divide the territory. India and Pakistan became independent. The division became known as [[Partition]].",
              "claimIds": [
                "claim.wh166.story2"
              ],
              "sourceIds": [
                "source.wh166.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh166.story3",
          "heading": "A border through a province",
          "purpose": "Pakistan had two parts with India between them.",
          "modules": [
            {
              "id": "module.wh166.story3",
              "type": "prose",
              "body": "Pakistan had two parts with India between them. The new borders cut through Punjab in the west and Bengal in the east. In both provinces, people of different religions lived side by side. A family could go to sleep in the same house and wake to discover that its village now belonged to a country it had never expected to live in.",
              "claimIds": [
                "claim.wh166.story3"
              ],
              "sourceIds": [
                "source.wh166.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh166.story4",
          "heading": "Trains going both ways",
          "purpose": "Amid threats and terrible attacks, millions fled.",
          "modules": [
            {
              "id": "module.wh166.story4",
              "type": "prose",
              "body": "Amid threats and terrible attacks, millions fled. Many Muslims headed toward Pakistan. Many Hindus and Sikhs traveled toward India. In Punjab even the trains carrying passengers away from danger came under attack. Alongside passenger trains, railways pressed goods trains into service to move people across the borders.",
              "claimIds": [
                "claim.wh166.story4"
              ],
              "sourceIds": [
                "source.wh166.ref1",
                "source.wh166.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh166.story5",
          "heading": "What a photograph preserves",
          "purpose": "A photographer could capture a crowd, a bundle, a hand gripping the carriage.",
          "modules": [
            {
              "id": "module.wh166.story5",
              "type": "prose",
              "body": "Look again at the people on the roof. A photographer could capture a crowd, a bundle, a hand gripping the carriage. A whole village could be missing from the picture. To learn what someone had left behind or why they chose that particular day to go, you would need their story.",
              "claimIds": [
                "claim.wh166.story5"
              ],
              "sourceIds": [
                "source.wh166.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh166.think",
          "heading": "Your turn",
          "purpose": "A question about hoping to return or about the people left behind could bring out a story the photograph misses.",
          "modules": [
            {
              "id": "module.wh166.think1",
              "type": "prompt",
              "promptId": "prompt.wh166.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh166.think2",
              "type": "prompt",
              "promptId": "prompt.wh166.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh166.word1",
          "label": "Partition",
          "kind": "word",
          "primarySectionId": "section.wh166.story2",
          "definition": "The division in 1947 that created independent India and Pakistan and cut across long-established communities.",
          "gloss": "division of British India",
          "featured": true,
          "claimIds": [
            "claim.wh166.story2"
          ],
          "sourceIds": [
            "source.wh166.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh166.story1",
        "section.wh166.story2",
        "section.wh166.story3",
        "section.wh166.story4",
        "section.wh166.story5",
        "section.wh166.think"
      ],
      "claimIds": [
        "claim.wh166.story1",
        "claim.wh166.story2",
        "claim.wh166.story3",
        "claim.wh166.story4",
        "claim.wh166.story5"
      ],
      "sourceIds": [
        "source.wh166.ref1",
        "source.wh166.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh166.read",
        "prompt.wh166.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh166.story1",
      "statement": "In a photograph from 1947, people sit shoulder to shoulder on the roof of a railway carriage.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh166.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh166.story2",
      "statement": "In August 1947 Britain gave up its rule over British India.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh166.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh166.story3",
      "statement": "Pakistan had two parts with India between them.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh166.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh166.story4",
      "statement": "Amid threats and terrible attacks, millions fled.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh166.ref1",
        "source.wh166.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh166.story5",
      "statement": "A photographer could capture a crowd, a bundle, a hand gripping the carriage.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh166.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh166.ref1",
      "title": "The Railways and Partition — Google Arts & Culture",
      "publisher": "artsandculture.google.com",
      "url": "https://artsandculture.google.com/story/the-railways-and-partition-partition-museum/WgVBowz-A3aTIw?hl=en",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Train roofs and Railway Gazette photographs, October 1947. The Partition Museum documents crowded travel and displacement, with limited individual identification.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh166.ref2",
      "title": "Independence and Partition, 1947 | National Army Museum",
      "publisher": "nam.ac.uk",
      "url": "https://www.nam.ac.uk/explore/independence-and-partition-1947",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Refugee movements and attacks on trains. British military retrospective, useful for corroboration but limited as a family history.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh166.read",
      "lessonId": "lesson.south-asia.independence-and-partition",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did trains carry families in opposite directions across Punjab?",
      "hint": "Look again at “Trains going both ways”. Think about where different families hoped to be safe.",
      "explanation": "Many Muslims fled toward Pakistan while many Hindus and Sikhs fled toward India.",
      "options": [
        {
          "label": "The railways moved families to make room for goods.",
          "feedback": "Look again at “Trains going both ways”. Think about where different families hoped to be safe.",
          "id": "option.wh166.choice3"
        },
        {
          "label": "Different families feared attacks on different sides of the new border.",
          "feedback": "Many Muslims fled toward Pakistan while many Hindus and Sikhs fled toward India.",
          "id": "option.wh166.choice1"
        },
        {
          "label": "The passengers were all returning from independence celebrations.",
          "feedback": "Look again at “Trains going both ways”. Think about where different families hoped to be safe.",
          "id": "option.wh166.choice2"
        }
      ],
      "bestOptionId": "option.wh166.choice1"
    },
    {
      "id": "prompt.wh166.apply",
      "lessonId": "lesson.south-asia.independence-and-partition",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A passenger kept a key to a house across the border. What would you ask to learn what leaving meant to that person?",
      "hint": "Look again at “What a photograph preserves”. Think of something a picture of the train leaves out.",
      "explanation": "A question about hoping to return or about the people left behind could bring out a story the photograph misses."
    }
  ]
};
