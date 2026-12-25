import type { AuthoredContentModule } from '../assemble';

export const wh160Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.china.revolution-and-peoples-republic",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Chinese Revolution and the People's Republic",
      "masthead": "1945–1949 CE",
      "place": "Mainland China and Taiwan",
      "chronology": {
        "startYear": 1945,
        "endYear": 1949,
        "display": "1945–1949 CE",
        "approximate": false
      },
      "significance": "How did the government that won the war against Japan lose control of mainland China four years later?",
      "learningOutcome": "Rural support, military victories and collapsing confidence in Nationalist rule helped the Communists win the mainland. The defeated government continued on Taiwan.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh160.story1",
          "heading": "A victory with two armies",
          "purpose": "After eight years of full-scale war, people in China could finally look ahead to life without the invading army.",
          "modules": [
            {
              "id": "module.wh160.story1",
              "type": "prose",
              "body": "In 1945 Japan surrendered. After eight years of full-scale war, people in China could finally look ahead to life without the invading army. Yet two great fighting forces were still in the country, and each had a different plan for China. They had fought each other before they fought Japan.",
              "claimIds": [
                "claim.wh160.story1"
              ],
              "sourceIds": [
                "source.wh160.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh160.story2",
          "heading": "Old rivals face each other",
          "purpose": "Chiang Kai-shek led the Nationalist government.",
          "modules": [
            {
              "id": "module.wh160.story2",
              "type": "prose",
              "body": "Chiang Kai-shek led the Nationalist government. It had powerful friends, including the United States. Mao Zedong led the Communists, who had built up armies and support in the countryside. Talks over how the two sides might share power broke down. Fighting spread again.",
              "claimIds": [
                "claim.wh160.story2"
              ],
              "sourceIds": [
                "source.wh160.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh160.story3",
          "heading": "The price of a meal",
          "purpose": "In cities run by the Nationalists, prices rose so rapidly that a family could watch its savings shrink without spending a single bill.",
          "modules": [
            {
              "id": "module.wh160.story3",
              "type": "prose",
              "body": "In cities run by the Nationalists, prices rose so rapidly that a family could watch its savings shrink without spending a single bill. That’s what severe [[inflation]] does. If the price of a meal doubles while your pay stays the same, a day’s wages buy half as much to eat. People blamed their leaders.",
              "claimIds": [
                "claim.wh160.story3"
              ],
              "sourceIds": [
                "source.wh160.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh160.story4",
          "heading": "The struggle for villages",
          "purpose": "In the countryside the Communists promised poor farmers land.",
          "modules": [
            {
              "id": "module.wh160.story4",
              "type": "prose",
              "body": "In the countryside the Communists promised poor farmers land. For people who had spent years paying rent to a landlord, the chance to farm their own fields could be a powerful reason to help. An army needed villagers willing to supply food, carry loads and join its ranks. American aid to the Nationalists couldn’t guarantee that kind of help.",
              "claimIds": [
                "claim.wh160.story4"
              ],
              "sourceIds": [
                "source.wh160.ref1",
                "source.wh160.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh160.story5",
          "heading": "Two governments survived",
          "purpose": "In Beijing on October 1, 1949, Mao announced the People’s Republic of China.",
          "modules": [
            {
              "id": "module.wh160.story5",
              "type": "prose",
              "body": "In Beijing on October 1, 1949, Mao announced the People’s Republic of China. The Communists now ruled most of the mainland. After devastating military defeats, Chiang and his government retreated to Taiwan. Across the water, Chiang’s government still called itself the Republic of China and still claimed to speak for the country.",
              "claimIds": [
                "claim.wh160.story5"
              ],
              "sourceIds": [
                "source.wh160.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh160.think",
          "heading": "Your turn",
          "purpose": "An army needs food and people to carry it. Villagers who back that army can help with both.",
          "modules": [
            {
              "id": "module.wh160.think1",
              "type": "prompt",
              "promptId": "prompt.wh160.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh160.think2",
              "type": "prompt",
              "promptId": "prompt.wh160.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh160.word1",
          "label": "inflation",
          "kind": "word",
          "primarySectionId": "section.wh160.story3",
          "definition": "When prices in general rise, the same money buys less than it used to.",
          "gloss": "rising prices across the economy",
          "featured": true,
          "claimIds": [
            "claim.wh160.story3"
          ],
          "sourceIds": [
            "source.wh160.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh160.story1",
        "section.wh160.story2",
        "section.wh160.story3",
        "section.wh160.story4",
        "section.wh160.story5",
        "section.wh160.think"
      ],
      "claimIds": [
        "claim.wh160.story1",
        "claim.wh160.story2",
        "claim.wh160.story3",
        "claim.wh160.story4",
        "claim.wh160.story5"
      ],
      "sourceIds": [
        "source.wh160.ref1",
        "source.wh160.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh160.read",
        "prompt.wh160.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh160.story1",
      "statement": "After eight years of full-scale war, people in China could finally look ahead to life without the invading army.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.story2",
      "statement": "Chiang Kai-shek led the Nationalist government.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.story3",
      "statement": "In cities run by the Nationalists, prices rose so rapidly that a family could watch its savings shrink without spending a single bill.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.story4",
      "statement": "In the countryside the Communists promised poor farmers land.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref1",
        "source.wh160.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.story5",
      "statement": "In Beijing on October 1, 1949, Mao announced the People’s Republic of China.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh160.ref1",
      "title": "The Chinese Revolution of 1949",
      "publisher": "history.state.gov",
      "url": "https://history.state.gov//milestones/1945-1952/chinese-rev",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Civil war, US aid and the October proclamation. US diplomatic retrospective with a Washington perspective.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh160.ref2",
      "title": "The Chinese Civil War",
      "publisher": "cdn.nationalarchives.gov.uk",
      "url": "https://cdn.nationalarchives.gov.uk/documents/education/the-chinese-civil-war.pdf#page=7",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Stages of the war and rural support. UK educational synthesis of competing pressures, not a village survey.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh160.read",
      "lessonId": "lesson.china.revolution-and-peoples-republic",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did some poor farmers help the Communists?",
      "hint": "Look again at “The struggle for villages”. Think about what a family paid to use someone else’s fields.",
      "explanation": "A promise of land mattered to people who had to pay rent to farm.",
      "options": [
        {
          "label": "They wanted American aid for the Nationalist army.",
          "feedback": "Look again at “The struggle for villages”. Think about what a family paid to use someone else’s fields.",
          "id": "option.wh160.choice2"
        },
        {
          "label": "They hoped to move their farms to Taiwan.",
          "feedback": "Look again at “The struggle for villages”. Think about what a family paid to use someone else’s fields.",
          "id": "option.wh160.choice3"
        },
        {
          "label": "They hoped to get fields of their own.",
          "feedback": "A promise of land mattered to people who had to pay rent to farm.",
          "id": "option.wh160.choice1"
        }
      ],
      "bestOptionId": "option.wh160.choice1"
    },
    {
      "id": "prompt.wh160.apply",
      "lessonId": "lesson.china.revolution-and-peoples-republic",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you’re leading an army far from a city. Why might winning over villagers matter as much as getting money from abroad?",
      "hint": "Look again at “The struggle for villages”. Think about what soldiers need every day.",
      "explanation": "An army needs food and people to carry it. Villagers who back that army can help with both."
    }
  ]
};
