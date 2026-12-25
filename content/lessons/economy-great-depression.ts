import type { AuthoredContentModule } from '../assemble';

export const wh151Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.economy.great-depression",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Great Depression",
      "masthead": "1929–1939 CE",
      "place": "Boston and the United States, with a return to Germany",
      "chronology": {
        "startYear": 1929,
        "endYear": 1939,
        "display": "1929–1939 CE",
        "approximate": false
      },
      "significance": "Why would closing every bank make people trust banks again?",
      "learningOutcome": "Fear could turn one bank’s trouble into lost jobs miles away. Reopening sound banks helped break the panic, but families still needed work.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh151.story1",
          "heading": "Outside a closed bank",
          "purpose": "In March 1933 Boston police had to explain to people why they couldn’t get into the bank.",
          "modules": [
            {
              "id": "module.wh151.story1",
              "type": "prose",
              "body": "In March 1933 Boston police had to explain to people why they couldn’t get into the bank. Some customers had come to put money in. Just days earlier, all across the United States, frightened customers had rushed to get their money out. The whole banking system had come close to breaking down.",
              "claimIds": [
                "claim.wh151.story1"
              ],
              "sourceIds": [
                "source.wh151.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh151.story2",
          "heading": "A rush for cash",
          "purpose": "A bank keeps some of its customers’ money ready as cash and lends money to people who will pay it back over time.",
          "modules": [
            {
              "id": "module.wh151.story2",
              "type": "prose",
              "body": "A bank keeps some of its customers’ money ready as cash and lends money to people who will pay it back over time. Usually only a few customers want their savings all at once. Spread a rumor that a bank is in trouble and suddenly everyone wants cash before anyone else gets it. Even a bank with good loans can run short.",
              "claimIds": [
                "claim.wh151.story2"
              ],
              "sourceIds": [
                "source.wh151.ref1",
                "source.wh151.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh151.story3",
          "heading": "How trouble spread to shops",
          "purpose": "The owner buys less cloth and cuts a worker’s hours.",
          "modules": [
            {
              "id": "module.wh151.story3",
              "type": "prose",
              "body": "Imagine a shop that borrows money to buy cloth before the busy season. The bank stops lending. The owner buys less cloth and cuts a worker’s hours. Now the worker spends less at the bakery. Across the world, falling prices, shrinking trade and lost jobs helped turn a crisis that began in 1929 into the long slump called the [[Great Depression]].",
              "claimIds": [
                "claim.wh151.story3"
              ],
              "sourceIds": [
                "source.wh151.ref2",
                "source.wh151.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh151.story4",
          "heading": "The government steps in",
          "purpose": "President Franklin Roosevelt closed banks across the United States for a few days so officials could check which ones could safely reopen.",
          "modules": [
            {
              "id": "module.wh151.story4",
              "type": "prose",
              "body": "President Franklin Roosevelt closed banks across the United States for a few days so officials could check which ones could safely reopen. The rush for cash eased. Getting people back to work took much longer. One government plan called for sharing available work and paying people to build public projects.",
              "claimIds": [
                "claim.wh151.story4"
              ],
              "sourceIds": [
                "source.wh151.ref1",
                "source.wh151.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh151.story5",
          "heading": "Hard times at the polls",
          "purpose": "In Germany, the Nazi Party had won fewer than three votes in a hundred in 1928.",
          "modules": [
            {
              "id": "module.wh151.story5",
              "type": "prose",
              "body": "In Germany, the Nazi Party had won fewer than three votes in a hundred in 1928. Two years later, as jobs disappeared, it won eighteen in a hundred. Anger and fear gave the party an opening. It still took a decision by Germany’s president to put Hitler in charge of the government in 1933.",
              "claimIds": [
                "claim.wh151.story5"
              ],
              "sourceIds": [
                "source.wh151.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh151.think",
          "heading": "Your turn",
          "purpose": "Without customers who can afford cloth, the shop might still sell too little to pay another worker.",
          "modules": [
            {
              "id": "module.wh151.think1",
              "type": "prompt",
              "promptId": "prompt.wh151.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh151.think2",
              "type": "prompt",
              "promptId": "prompt.wh151.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh151.word1",
          "label": "Great Depression",
          "kind": "word",
          "primarySectionId": "section.wh151.story3",
          "definition": "A crisis beginning in 1929 when businesses failed and millions of people lost work.",
          "gloss": "long worldwide economic slump",
          "featured": true,
          "claimIds": [
            "claim.wh151.story3"
          ],
          "sourceIds": [
            "source.wh151.ref2",
            "source.wh151.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh151.story1",
        "section.wh151.story2",
        "section.wh151.story3",
        "section.wh151.story4",
        "section.wh151.story5",
        "section.wh151.think"
      ],
      "claimIds": [
        "claim.wh151.story1",
        "claim.wh151.story2",
        "claim.wh151.story3",
        "claim.wh151.story4",
        "claim.wh151.story5"
      ],
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref2",
        "source.wh151.ref3",
        "source.wh151.ref4"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh151.read",
        "prompt.wh151.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh151.story1",
      "statement": "In March 1933 Boston police had to explain to people why they couldn’t get into the bank.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.story2",
      "statement": "A bank keeps some of its customers’ money ready as cash and lends money to people who will pay it back over time.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.story3",
      "statement": "The owner buys less cloth and cuts a worker’s hours.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref2",
        "source.wh151.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.story4",
      "statement": "President Franklin Roosevelt closed banks across the United States for a few days so officials could check which ones could safely reopen.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.story5",
      "statement": "In Germany, the Nazi Party had won fewer than three votes in a hundred in 1928.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh151.ref1",
      "title": "Bank Holiday of 1933",
      "publisher": "federalreservehistory.org",
      "url": "https://www.federalreservehistory.org/essays/bank-holiday-of-1933",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. March 6 proclamation and reopening accounts. Reports a reversal in cash flows at particular banks, no national job count.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh151.ref2",
      "title": "The Great Depression",
      "publisher": "federalreservehistory.org",
      "url": "https://www.federalreservehistory.org/essays/great-depression/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Monetary contraction, 1930–33. Explains falling money supply and deflation from the Fed’s retrospective perspective.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh151.ref3",
      "title": "Research Guides: National Recovery Administration (NRA) and the New Deal: A Resource Guide: Introduction",
      "publisher": "guides.loc.gov",
      "url": "https://guides.loc.gov/national-recovery-administration",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Opening and NIRA objectives. Work sharing and public works were aims, not measured results.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh151.ref4",
      "title": "The Nazi Party",
      "publisher": "encyclopedia.ushmm.org",
      "url": "https://encyclopedia.ushmm.org/content/en/article/the-nazi-party-1",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. 1928 results and the 1930 Reichstag elections. Election results show a change in support. Economic hardship alone cannot explain how Hitler became chancellor.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh151.read",
      "lessonId": "lesson.economy.great-depression",
      "kind": "supported-selection",
      "required": true,
      "question": "How could a bank in trouble cost someone a job across town?",
      "hint": "Look again at “How trouble spread to shops”. What did the cloth shop need before its busy season?",
      "explanation": "A shop that couldn’t borrow might buy less and cut its workers’ hours.",
      "options": [
        {
          "label": "A shop might lose the loan it needed to keep buying supplies.",
          "feedback": "A shop that couldn’t borrow might buy less and cut its workers’ hours.",
          "id": "option.wh151.choice1"
        },
        {
          "label": "A shop might have to hire more people to handle extra orders.",
          "feedback": "Look again at “How trouble spread to shops”. What did the cloth shop need before its busy season?",
          "id": "option.wh151.choice2"
        },
        {
          "label": "The shop owner might have to pay the bank’s workers.",
          "feedback": "Look again at “How trouble spread to shops”. What did the cloth shop need before its busy season?",
          "id": "option.wh151.choice3"
        }
      ],
      "bestOptionId": "option.wh151.choice1"
    },
    {
      "id": "prompt.wh151.apply",
      "lessonId": "lesson.economy.great-depression",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "The bank reopens but the cloth shop’s customers still have no work. Why might the owner wait before hiring anyone back?",
      "hint": "Look again at “How trouble spread to shops”. What else does a shop need besides money to buy cloth?",
      "explanation": "Without customers who can afford cloth, the shop might still sell too little to pay another worker."
    }
  ]
};
