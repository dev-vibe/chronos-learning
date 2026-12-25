import type { AuthoredContentModule } from '../assemble';

export const wh182Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.economy.global-financial-crisis",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Global Financial Crisis",
      "masthead": "2007–2012 CE",
      "place": "The United States and Britain",
      "chronology": {
        "startYear": 2007,
        "endYear": 2012,
        "display": "2007–2012 CE",
        "approximate": false
      },
      "significance": "How could missed house payments on one side of the Atlantic put a bank on the other side in danger?",
      "learningOutcome": "Banks sold loans to investors and borrowed from one another. When losses became hard to locate, the flow of credit seized up.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh182.story1",
          "heading": "A queue outside a British bank",
          "purpose": "In September 2007, customers in Britain stood in long lines to get their savings out of a bank called Northern Rock.",
          "modules": [
            {
              "id": "module.wh182.story1",
              "type": "prose",
              "body": "In September 2007, customers in Britain stood in long lines to get their savings out of a bank called Northern Rock. One reason for their alarm lay across the Atlantic, in American neighborhoods where families were struggling to make their monthly house payments. How could that put British savings at risk?",
              "claimIds": [
                "claim.wh182.story1"
              ],
              "sourceIds": [
                "source.wh182.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh182.story2",
          "heading": "A loan against a home",
          "purpose": "A mortgage lets someone buy a home with borrowed money.",
          "modules": [
            {
              "id": "module.wh182.story2",
              "type": "prose",
              "body": "A [[mortgage]] lets someone buy a home with borrowed money. If the borrower stops paying, the lender can eventually take the house and sell it. While prices were climbing, a family struggling to keep up could often sell the house or replace the loan. Then prices fell. A house might sell for less than the family still owed.",
              "claimIds": [
                "claim.wh182.story2"
              ],
              "sourceIds": [
                "source.wh182.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh182.story3",
          "heading": "Who owned the payments",
          "purpose": "Financial companies combined mortgages and sold investors rights to shares of the repayments.",
          "modules": [
            {
              "id": "module.wh182.story3",
              "type": "prose",
              "body": "Many lenders had sold mortgages on. Financial companies grouped thousands together and sold investors the right to receive shares of the payments. That spread risk across many people. But once payments started failing, it was hard to tell which investments would lose money and which banks were in trouble.",
              "claimIds": [
                "claim.wh182.story3"
              ],
              "sourceIds": [
                "source.wh182.ref1",
                "source.wh182.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh182.story4",
          "heading": "A bank that borrowed",
          "purpose": "Northern Rock made home loans that families would repay over many years.",
          "modules": [
            {
              "id": "module.wh182.story4",
              "type": "prose",
              "body": "Northern Rock made home loans that families would repay over many years. To get money for those loans, the bank itself borrowed from other lenders, often for much shorter periods. It had to borrow again and again. When lenders became afraid to trust one another, Northern Rock struggled to get its next loan.",
              "claimIds": [
                "claim.wh182.story4"
              ],
              "sourceIds": [
                "source.wh182.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh182.story5",
          "heading": "When lending slowed down",
          "purpose": "News that the bank needed emergency help brought savers to its doors.",
          "modules": [
            {
              "id": "module.wh182.story5",
              "type": "prose",
              "body": "News that the bank needed emergency help brought savers to its doors. The bank’s trouble had begun before the lines formed. Governments stepped in to support banks as the crisis spread. Even businesses far from the housing market had trouble borrowing. Families cut spending, sales dropped and millions of people lost jobs in the recession that followed.",
              "claimIds": [
                "claim.wh182.story5"
              ],
              "sourceIds": [
                "source.wh182.ref2",
                "source.wh182.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh182.think",
          "heading": "Your turn",
          "purpose": "Other lenders had already grown reluctant to lend Northern Rock the money it needed. The lines came later.",
          "modules": [
            {
              "id": "module.wh182.think1",
              "type": "prompt",
              "promptId": "prompt.wh182.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh182.think2",
              "type": "prompt",
              "promptId": "prompt.wh182.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh182.word1",
          "label": "mortgage",
          "kind": "word",
          "primarySectionId": "section.wh182.story2",
          "definition": "A loan backed by a home or other property. The lender can take the property if the borrower fails to pay.",
          "gloss": "loan to buy property",
          "featured": true,
          "claimIds": [
            "claim.wh182.story2"
          ],
          "sourceIds": [
            "source.wh182.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh182.story1",
        "section.wh182.story2",
        "section.wh182.story3",
        "section.wh182.story4",
        "section.wh182.story5",
        "section.wh182.think"
      ],
      "claimIds": [
        "claim.wh182.story1",
        "claim.wh182.story2",
        "claim.wh182.story3",
        "claim.wh182.story4",
        "claim.wh182.story5"
      ],
      "sourceIds": [
        "source.wh182.ref1",
        "source.wh182.ref2",
        "source.wh182.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh182.read",
        "prompt.wh182.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh182.story1",
      "statement": "In September 2007, customers in Britain stood in long lines to get their savings out of a bank called Northern Rock.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.story2",
      "statement": "A mortgage lets someone buy a home with borrowed money.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.story3",
      "statement": "Financial companies combined mortgages and sold investors rights to shares of the repayments.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref1",
        "source.wh182.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.story4",
      "statement": "Northern Rock made home loans that families would repay over many years.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.story5",
      "statement": "News that the bank needed emergency help brought savers to its doors.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh182.ref1",
      "title": "Subprime Mortgage Crisis",
      "publisher": "federalreservehistory.org",
      "url": "https://www.federalreservehistory.org/essays/subprime-mortgage-crisis",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Subprime crisis, house prices and mortgage securities. US housing and credit mechanism.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh182.ref2",
      "title": "House of Commons - Treasury - Seventh Report",
      "publisher": "publications.parliament.uk",
      "url": "https://publications.parliament.uk/pa/cm200809/cmselect/cmtreasy/416/41606.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Treasury Committee, Government support to Northern Rock §§97 onward. Identifies the bank’s funding exposure and domestic oversight failures.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh182.ref3",
      "title": "The Great Recession and Its Aftermath",
      "publisher": "federalreservehistory.org",
      "url": "https://www.federalreservehistory.org/essays/great-recession-and-its-aftermath/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Housing contraction and recession. US macroeconomic context, not evidence about a single UK balance sheet.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh182.read",
      "lessonId": "lesson.economy.global-financial-crisis",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Northern Rock need new loans so often?",
      "hint": "Look again at “A bank that borrowed”.",
      "explanation": "The bank borrowed for short periods and lent to families for years. It needed new loans to cover the gap.",
      "options": [
        {
          "label": "American families made their monthly payments directly to its British branches.",
          "feedback": "Look again at “A bank that borrowed”. Compare how long each side had to pay back its loan.",
          "id": "option.wh182.choice3"
        },
        {
          "label": "It had to repay lenders before homebuyers finished paying it back.",
          "feedback": "The bank borrowed for short periods and lent to families for years. It needed new loans to cover the gap.",
          "id": "option.wh182.choice1"
        },
        {
          "label": "It had promised to buy homes for all its savers.",
          "feedback": "Look again at “A bank that borrowed”. Compare how long each side had to pay back its loan.",
          "id": "option.wh182.choice2"
        }
      ],
      "bestOptionId": "option.wh182.choice1"
    },
    {
      "id": "prompt.wh182.apply",
      "lessonId": "lesson.economy.global-financial-crisis",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A neighbor says the long lines started the bank’s trouble. What happened before savers lined up that would change that story?",
      "hint": "Look again at “When lending slowed down”. Think about why the bank needed emergency help.",
      "explanation": "Other lenders had already grown reluctant to lend Northern Rock the money it needed. The lines came later."
    }
  ]
};
