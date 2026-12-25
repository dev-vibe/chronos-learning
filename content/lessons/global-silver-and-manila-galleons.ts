import type { AuthoredContentModule } from '../assemble';

export const wh103Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.global.silver-and-manila-galleons",
      "status": "draft",
      "legacyAliases": [],
      "title": "Silver, Manila, and the First Global Trade Circuit",
      "masthead": "1565–1815 CE",
      "place": "Cebu, Manila, Acapulco and the Atlantic",
      "chronology": {
        "startYear": 1565,
        "endYear": 1815,
        "display": "1565–1815 CE",
        "approximate": false
      },
      "significance": "Who actually connected the silver mines of the Americas with the workshops of China?",
      "learningOutcome": "Asian intermediaries and regular Pacific sailings joined existing markets to the Atlantic, making a new circuit possible without inventing long-distance trade.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh103.story1",
          "heading": "Cinnamon or silver",
          "purpose": "In 1569 a Spanish official in the Philippines reported disappointing news about cinnamon.",
          "modules": [
            {
              "id": "module.wh103.story1",
              "type": "prose",
              "body": "In 1569 a Spanish official in the Philippines reported disappointing news about cinnamon. There was little money to be made from it. Merchants from nearby islands, however, had heard something promising about the Spaniards. They had silver from the Americas, and the merchants knew people who would trade valuable goods for it.",
              "claimIds": [
                "claim.wh103.story1"
              ],
              "sourceIds": [
                "source.wh103.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh103.story2",
          "heading": "Before Manila changed hands",
          "purpose": "Merchants from Mindoro and Luzon already knew how to reach Chinese traders.",
          "modules": [
            {
              "id": "module.wh103.story2",
              "type": "prose",
              "body": "Merchants from Mindoro and Luzon already knew how to reach Chinese traders. They brought goods to the Spaniards at Cebu. Some historians trace exchanges of Chinese goods for American silver there as far back as 1565. Manila had its own trading partners before the Spaniards took the city in 1571.",
              "claimIds": [
                "claim.wh103.story2"
              ],
              "sourceIds": [
                "source.wh103.ref1",
                "source.wh103.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh103.story3",
          "heading": "A regular Pacific crossing",
          "purpose": "Under Spanish rule Manila became a meeting place for ships from opposite sides of the Pacific.",
          "modules": [
            {
              "id": "module.wh103.story3",
              "type": "prose",
              "body": "Under Spanish rule Manila became a meeting place for ships from opposite sides of the Pacific. Chinese merchants brought silk and porcelain. Large sailing ships called [[galleons]] brought silver from Acapulco in Mexico. The same ships could carry a cargo of dishes and fine cloth back across the ocean.",
              "claimIds": [
                "claim.wh103.story3"
              ],
              "sourceIds": [
                "source.wh103.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh103.story4",
          "heading": "What stayed in Mexico",
          "purpose": "At Acapulco the cargo could go two ways.",
          "modules": [
            {
              "id": "module.wh103.story4",
              "type": "prose",
              "body": "At Acapulco the cargo could go two ways. Merchants sent some goods overland to Mexico's Atlantic coast, where another fleet could carry them to Spain. Other goods found buyers in the Americas. A porcelain dish made in China could end its journey on a Mexican table without anyone in Europe ever seeing it.",
              "claimIds": [
                "claim.wh103.story4"
              ],
              "sourceIds": [
                "source.wh103.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh103.story5",
          "heading": "When did trade go global",
          "purpose": "Long before the galleons sailed, ports such as Malacca linked merchants across Asia and Africa.",
          "modules": [
            {
              "id": "module.wh103.story5",
              "type": "prose",
              "body": "Long before the galleons sailed, ports such as Malacca linked merchants across Asia and Africa. The Pacific crossings gave those older markets a regular route through the Americas to the Atlantic. Should we date the change to an early deal at Cebu or to the growth of Manila? It depends on whether we're looking for a first exchange or a route people could count on using again.",
              "claimIds": [
                "claim.wh103.story5"
              ],
              "sourceIds": [
                "source.wh103.ref2",
                "source.wh103.ref3",
                "source.wh103.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh103.think",
          "heading": "Your turn",
          "purpose": "A galleon could carry the dish to Acapulco, where someone could buy it for use in Mexico.",
          "modules": [
            {
              "id": "module.wh103.think1",
              "type": "prompt",
              "promptId": "prompt.wh103.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh103.think2",
              "type": "prompt",
              "promptId": "prompt.wh103.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh103.word1",
          "label": "galleons",
          "kind": "word",
          "primarySectionId": "section.wh103.story3",
          "definition": "Ships used to carry valuable cargo across oceans, including the route between Mexico and the Philippines.",
          "gloss": "large sailing ships",
          "featured": true,
          "claimIds": [
            "claim.wh103.story3"
          ],
          "sourceIds": [
            "source.wh103.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh103.story1",
        "section.wh103.story2",
        "section.wh103.story3",
        "section.wh103.story4",
        "section.wh103.story5",
        "section.wh103.think"
      ],
      "claimIds": [
        "claim.wh103.story1",
        "claim.wh103.story2",
        "claim.wh103.story3",
        "claim.wh103.story4",
        "claim.wh103.story5"
      ],
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref2",
        "source.wh103.ref3",
        "source.wh103.ref4"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh103.read",
        "prompt.wh103.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh103.story1",
      "statement": "In 1569 a Spanish official in the Philippines reported disappointing news about cinnamon.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.story2",
      "statement": "Merchants from Mindoro and Luzon already knew how to reach Chinese traders.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.story3",
      "statement": "Under Spanish rule Manila became a meeting place for ships from opposite sides of the Pacific.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.story4",
      "statement": "At Acapulco the cargo could go two ways.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.story5",
      "statement": "Long before the galleons sailed, ports such as Malacca linked merchants across Asia and Africa.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref2",
        "source.wh103.ref3",
        "source.wh103.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh103.ref1",
      "title": "Negotiating Empire, Part I: From Magellan to the Founding of Manila, 16th-18th Centuries",
      "publisher": "Library of Congress",
      "url": "https://blogs.loc.gov/international-collections/2021/10/negotiating-empire-part-i-from-magellan-to-the-founding-of-manila-16th-18th-centuries/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Legazpi’s 1569 assessment and the Mindoro and Luzon intermediaries. Local initiative in establishing commerce. Spanish documents mediate the accounts.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh103.ref2",
      "title": "The Manila Galleon Trade (1565–1815)",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/the-manila-galleon-trade-1565-1815",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Opening paragraphs on silver, Acapulco and goods retained in America. Route and alternate destinations. Surviving objects favor luxury goods.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh103.ref3",
      "title": "2.2 The Malacca Sultanate",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/2-2-the-malacca-sultanate",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §2.2 port communities at Malacca before 1511. Earlier linked markets. This comparison cannot establish worldwide priority.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh103.ref4",
      "title": "The Birth of Globalization",
      "publisher": "Northeastern University dissertation repository",
      "url": "https://repository.library.northeastern.edu/files/neu%3A336763/fulltext.pdf#page=24",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Introduction, note 10 and discussion of Moro merchants in Cebu. Challenges the 1571 starting date with 1565 trade. This interpretation uses silver exchange to define the starting point.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh103.read",
      "lessonId": "lesson.global.silver-and-manila-galleons",
      "kind": "supported-selection",
      "required": true,
      "question": "How did merchants from the Philippines help the Spaniards trade American silver for Chinese goods?",
      "hint": "Look again at “Before Manila changed hands”. What had already happened in Cebu before 1571?",
      "explanation": "Sailors from Mindoro and Luzon brought established trading partners into a new exchange.",
      "options": [
        {
          "label": "They already knew traders who could bring goods from China.",
          "feedback": "Sailors from Mindoro and Luzon brought established trading partners into a new exchange.",
          "id": "option.wh103.choice1"
        },
        {
          "label": "They opened the first silver mines in Mexico.",
          "feedback": "Look again at “Before Manila changed hands”. What had already happened in Cebu before 1571?",
          "id": "option.wh103.choice2"
        },
        {
          "label": "They sent cinnamon to Spain to pay for the silver.",
          "feedback": "Look again at “Before Manila changed hands”. What had already happened in Cebu before 1571?",
          "id": "option.wh103.choice3"
        }
      ],
      "bestOptionId": "option.wh103.choice1"
    },
    {
      "id": "prompt.wh103.apply",
      "lessonId": "lesson.global.silver-and-manila-galleons",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A Chinese dish turns up in an old house in Mexico. How could it have reached that house through Manila? Use the story to explain in one or two sentences.",
      "hint": "Look again at “What stayed in Mexico”. After crossing the Pacific…",
      "explanation": "A galleon could carry the dish to Acapulco, where someone could buy it for use in Mexico."
    }
  ]
};
