import type { AuthoredContentModule } from '../assemble';

export const wh91Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.oceans.african-and-asian-route-building",
      "status": "draft",
      "legacyAliases": [],
      "title": "Portuguese Route Building in African and Asian Seas",
      "masthead": "c. 1415–1600 CE",
      "place": "East Africa and the Strait of Malacca",
      "chronology": {
        "startYear": 1415,
        "endYear": 1600,
        "display": "c. 1415–1600 CE",
        "approximate": true
      },
      "significance": "What good is capturing a harbor if the customers can sail away?",
      "learningOutcome": "Portugal could use armed ships and forts to force its way into ocean trade, but local rulers and merchants still shaped where goods went.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh91.story1",
          "heading": "The ships that stayed away",
          "purpose": "In 1511 Portuguese soldiers captured Malacca, a rich port on a narrow stretch of water in Southeast Asia.",
          "modules": [
            {
              "id": "module.wh91.story1",
              "type": "prose",
              "body": "In 1511 Portuguese soldiers captured Malacca, a rich port on a narrow stretch of water in Southeast Asia. They built a fortress to keep it. From the walls they could watch ships passing between the Indian Ocean and the seas leading to China. Getting those ships to stop and unload was another matter.",
              "claimIds": [
                "claim.wh91.story1"
              ],
              "sourceIds": [
                "source.wh91.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh91.story2",
          "heading": "Trading on the African coast",
          "purpose": "Portuguese crews had already faced that problem on their way east around Africa.",
          "modules": [
            {
              "id": "module.wh91.story2",
              "type": "prose",
              "body": "Portuguese crews had already faced that problem on their way east around Africa. On the Swahili coast, merchants had been sending goods across the Indian Ocean for centuries. They had trading partners of their own. In one port a ruler might welcome a new ally. In another, armed ships met resistance.",
              "claimIds": [
                "claim.wh91.story2"
              ],
              "sourceIds": [
                "source.wh91.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh91.story3",
          "heading": "A merchant helps the newcomers",
          "purpose": "In Malacca, too, people made different choices.",
          "modules": [
            {
              "id": "module.wh91.story3",
              "type": "prose",
              "body": "In Malacca, too, people made different choices. Nina Chatu, a merchant from southern India, helped the Portuguese. After the conquest he took on important duties in running the city. Even with a fortress, the new rulers needed people who knew local business and could deal with other traders.",
              "claimIds": [
                "claim.wh91.story3"
              ],
              "sourceIds": [
                "source.wh91.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh91.story4",
          "heading": "A buyer in Aceh",
          "purpose": "Other merchants carried their goods elsewhere.",
          "modules": [
            {
              "id": "module.wh91.story4",
              "type": "prose",
              "body": "Other merchants carried their goods elsewhere. Ports such as Aceh on the island of Sumatra and Johor on the Malay Peninsula gained trade. A buyer who once went to Malacca could now look for goods at a rival port. Each new seller gave buyers another reason to make the trip.",
              "claimIds": [
                "claim.wh91.story4"
              ],
              "sourceIds": [
                "source.wh91.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh91.story5",
          "heading": "The limits of a fort",
          "purpose": "A strait is a narrow passage between two larger bodies of water.",
          "modules": [
            {
              "id": "module.wh91.story5",
              "type": "prose",
              "body": "A [[strait]] is a narrow passage between two larger bodies of water. Holding a port on one gave Portugal a real advantage. Armed crews could threaten ships nearby. But patrolling an ocean took more ships than Portugal could supply. The routes merchants chose helped decide which waterfronts filled with customers and which lost them.",
              "claimIds": [
                "claim.wh91.story5"
              ],
              "sourceIds": [
                "source.wh91.ref1",
                "source.wh91.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh91.think",
          "heading": "Your turn",
          "purpose": "As sellers arrived, buyers followed. The captain might find more customers for the cargo there.",
          "modules": [
            {
              "id": "module.wh91.think1",
              "type": "prompt",
              "promptId": "prompt.wh91.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh91.think2",
              "type": "prompt",
              "promptId": "prompt.wh91.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh91.word1",
          "label": "strait",
          "kind": "word",
          "primarySectionId": "section.wh91.story5",
          "definition": "A stretch of water with land on both sides that links two larger bodies of water.",
          "gloss": "a narrow water passage",
          "featured": true,
          "claimIds": [
            "claim.wh91.story5"
          ],
          "sourceIds": [
            "source.wh91.ref1",
            "source.wh91.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh91.story1",
        "section.wh91.story2",
        "section.wh91.story3",
        "section.wh91.story4",
        "section.wh91.story5",
        "section.wh91.think"
      ],
      "claimIds": [
        "claim.wh91.story1",
        "claim.wh91.story2",
        "claim.wh91.story3",
        "claim.wh91.story4",
        "claim.wh91.story5"
      ],
      "sourceIds": [
        "source.wh91.ref1",
        "source.wh91.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh91.read",
        "prompt.wh91.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh91.story1",
      "statement": "In 1511 Portuguese soldiers captured Malacca, a rich port on a narrow stretch of water in Southeast Asia.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh91.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh91.story2",
      "statement": "Portuguese crews had already faced that problem on their way east around Africa.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh91.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh91.story3",
      "statement": "In Malacca, too, people made different choices.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh91.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh91.story4",
      "statement": "Other merchants carried their goods elsewhere.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh91.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh91.story5",
      "statement": "A strait is a narrow passage between two larger bodies of water.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh91.ref1",
        "source.wh91.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh91.ref1",
      "title": "2.2 The Malacca Sultanate",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/2-2-the-malacca-sultanate",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §2.2 Albuquerque’s demands, Nina Chatu and trade diversion. Local alliances, fort and competing ports. Group motives are inferred.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh91.ref2",
      "title": "The Portuguese in East Africa",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/1798/the-portuguese-in-east-africa/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Swahili coast trading posts and limits of patrols. East African comparison. Broad account, no merchant ledger.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh91.read",
      "lessonId": "lesson.oceans.african-and-asian-route-building",
      "kind": "supported-selection",
      "required": true,
      "question": "How did some merchants keep trading after Portugal captured Malacca?",
      "hint": "Look again at “A buyer in Aceh”. What changed for buyers in Aceh?",
      "explanation": "Merchants could make deals in Aceh or Johor instead.",
      "options": [
        {
          "label": "They moved all their business into the new fort.",
          "feedback": "Look again at “A buyer in Aceh”. What changed for buyers in Aceh?",
          "id": "option.wh91.choice2"
        },
        {
          "label": "They waited for Portugal to leave the Indian Ocean.",
          "feedback": "Look again at “A buyer in Aceh”. What changed for buyers in Aceh?",
          "id": "option.wh91.choice3"
        },
        {
          "label": "They took their goods to other ports nearby.",
          "feedback": "Merchants could make deals in Aceh or Johor instead.",
          "id": "option.wh91.choice1"
        }
      ],
      "bestOptionId": "option.wh91.choice1"
    },
    {
      "id": "prompt.wh91.apply",
      "lessonId": "lesson.oceans.african-and-asian-route-building",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Why might a ship captain follow other merchants to a rival port even if the trip took longer? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A buyer in Aceh”. A longer trip might pay because…",
      "explanation": "As sellers arrived, buyers followed. The captain might find more customers for the cargo there."
    }
  ]
};
