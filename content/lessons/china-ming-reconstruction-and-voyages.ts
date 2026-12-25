import type { AuthoredContentModule } from '../assemble';

export const wh88Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.china.ming-reconstruction-and-voyages",
      "status": "draft",
      "legacyAliases": [],
      "title": "Ming Reconstruction and Zheng He's Voyages",
      "masthead": "1368–1433 CE",
      "place": "China, Bengal and the Indian Ocean",
      "chronology": {
        "startYear": 1368,
        "endYear": 1433,
        "display": "1368–1433 CE",
        "approximate": false
      },
      "significance": "What made an animal from Africa such a powerful gift in China?",
      "learningOutcome": "Ming emperors used ships and gifts to win recognition across seas where merchants already knew the routes.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh88.story1",
          "heading": "An extraordinary arrival",
          "purpose": "In 1414 the ruler of Bengal sent a giraffe to the emperor of China.",
          "modules": [
            {
              "id": "module.wh88.story1",
              "type": "prose",
              "body": "In 1414 the ruler of Bengal sent a giraffe to the emperor of China. The animal came from Africa. By the time it reached the Ming court it had crossed a world of traders and sailors. People there saw something in its long neck and spotted coat that made it an extraordinary gift for a ruler.",
              "claimIds": [
                "claim.wh88.story1"
              ],
              "sourceIds": [
                "source.wh88.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh88.story2",
          "heading": "A new ruling family",
          "purpose": "Less than fifty years earlier the Ming had driven the Mongol rulers out of their capital in China.",
          "modules": [
            {
              "id": "module.wh88.story2",
              "type": "prose",
              "body": "Less than fifty years earlier the Ming had driven the Mongol rulers out of their capital in China. The first Ming emperor tried to put his court in charge of trade with distant lands. Foreign rulers could send representatives bearing gifts called [[tribute]]. The emperor gave gifts in return, and the visitors could trade.",
              "claimIds": [
                "claim.wh88.story2"
              ],
              "sourceIds": [
                "source.wh88.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh88.story3",
          "heading": "An admiral goes abroad",
          "purpose": "A later emperor sent out great fleets under Admiral Zheng He.",
          "modules": [
            {
              "id": "module.wh88.story3",
              "type": "prose",
              "body": "A later emperor sent out great fleets under Admiral Zheng He. His sailors could use winds that changed direction with the seasons to cross the Indian Ocean and come home again. In some ports they found Chinese merchants already living there. The emperor's ships were entering a busy trade that had gone on for generations.",
              "claimIds": [
                "claim.wh88.story3"
              ],
              "sourceIds": [
                "source.wh88.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh88.story4",
          "heading": "What the court saw",
          "purpose": "To people at court the giraffe looked like a qilin, a marvelous creature said to appear in the time of an especially good ruler.",
          "modules": [
            {
              "id": "module.wh88.story4",
              "type": "prose",
              "body": "To people at court the giraffe looked like a qilin, a marvelous creature said to appear in the time of an especially good ruler. A gift from Bengal had become a story about the emperor himself. Artists painted the animal for centuries afterward.",
              "claimIds": [
                "claim.wh88.story4"
              ],
              "sourceIds": [
                "source.wh88.ref1",
                "source.wh88.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh88.story5",
          "heading": "The cost of the fleets",
          "purpose": "Sending sailors and supplies across an ocean cost the Ming government a fortune.",
          "modules": [
            {
              "id": "module.wh88.story5",
              "type": "prose",
              "body": "Sending sailors and supplies across an ocean cost the Ming government a fortune. Other needs competed for that money. The last of Zheng He's great expeditions returned in 1433. The sailors who earned their living moving goods between ports could still put to sea, just as they had before the first imperial fleet arrived.",
              "claimIds": [
                "claim.wh88.story5"
              ],
              "sourceIds": [
                "source.wh88.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh88.think",
          "heading": "Your turn",
          "purpose": "Merchants already knew ports and seasonal winds before the emperor began paying for voyages.",
          "modules": [
            {
              "id": "module.wh88.think1",
              "type": "prompt",
              "promptId": "prompt.wh88.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh88.think2",
              "type": "prompt",
              "promptId": "prompt.wh88.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh88.word1",
          "label": "tribute",
          "kind": "word",
          "primarySectionId": "section.wh88.story2",
          "definition": "Gifts presented to a ruler as a formal sign of respect or submission.",
          "gloss": "gifts honoring a ruler",
          "featured": true,
          "claimIds": [
            "claim.wh88.story2"
          ],
          "sourceIds": [
            "source.wh88.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh88.story1",
        "section.wh88.story2",
        "section.wh88.story3",
        "section.wh88.story4",
        "section.wh88.story5",
        "section.wh88.think"
      ],
      "claimIds": [
        "claim.wh88.story1",
        "claim.wh88.story2",
        "claim.wh88.story3",
        "claim.wh88.story4",
        "claim.wh88.story5"
      ],
      "sourceIds": [
        "source.wh88.ref1",
        "source.wh88.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh88.read",
        "prompt.wh88.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh88.story1",
      "statement": "In 1414 the ruler of Bengal sent a giraffe to the emperor of China.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh88.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh88.story2",
      "statement": "Less than fifty years earlier the Ming had driven the Mongol rulers out of their capital in China.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh88.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh88.story3",
      "statement": "A later emperor sent out great fleets under Admiral Zheng He.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh88.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh88.story4",
      "statement": "To people at court the giraffe looked like a qilin, a marvelous creature said to appear in the time of an especially good ruler.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh88.ref1",
        "source.wh88.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh88.story5",
      "statement": "Sending sailors and supplies across an ocean cost the Ming government a fortune.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh88.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh88.ref1",
      "title": "Unidentified artist - Giraffe with Two Keepers - China - Qing dynasty (1644–1911)",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/art/collection/search/51649",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Object overview and attribution, seventeenth century or later. Bengal’s gift and its auspicious interpretation. Later image, not eyewitness art.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh88.ref2",
      "title": "2.3 Exchange in East Asia",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/2-3-exchange-in-east-asia",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §2.3 Hongwu, Yongle, Figure 2.20 and final expedition. Existing ports, tribute and expense. Court motives varied.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh88.read",
      "lessonId": "lesson.china.ming-reconstruction-and-voyages",
      "kind": "supported-selection",
      "required": true,
      "question": "Why could a giraffe from Bengal make the Chinese emperor look good?",
      "hint": "Look again at “What the court saw”. What did people at court think the giraffe looked like?",
      "explanation": "A qilin was said to appear when a country had a particularly good ruler.",
      "options": [
        {
          "label": "People thought the emperor had discovered a sea route to Africa.",
          "feedback": "Look again at “What the court saw”. What did people at court think the giraffe looked like?",
          "id": "option.wh88.choice2"
        },
        {
          "label": "People took the gift to mean that the emperor now ruled Bengal.",
          "feedback": "Look again at “What the court saw”. What did people at court think the giraffe looked like?",
          "id": "option.wh88.choice3"
        },
        {
          "label": "People saw a creature linked with the rule of a good emperor.",
          "feedback": "A qilin was said to appear when a country had a particularly good ruler.",
          "id": "option.wh88.choice1"
        }
      ],
      "bestOptionId": "option.wh88.choice1"
    },
    {
      "id": "prompt.wh88.apply",
      "lessonId": "lesson.china.ming-reconstruction-and-voyages",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A merchant sailed to China after 1433. Why could he still make the trip? Use the story to explain in one or two sentences.",
      "hint": "Look again at “An admiral goes abroad”. He could follow…",
      "explanation": "Merchants already knew ports and seasonal winds before the emperor began paying for voyages."
    }
  ]
};
