import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Put the reader in a saver’s position on the morning of the run.",
          "modules": [
            {
              "id": "module.wh182.story1",
              "type": "prose",
              "body": "Imagine walking past your bank and seeing a line of people stretching down the street. They want their savings back. Do you join the line? If you wait, will there be enough money left for you?\n\nOn Friday, September 14, 2007, savers across Britain faced that choice at a bank called Northern Rock. Its website crashed. Callers struggled to get through. Part of the explanation lay thousands of miles away, in the American housing market.",
              "claimIds": [
                "claim.wh182.story1"
              ],
              "sourceIds": [
                "source.wh182.ref2",
                "source.wh182.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh182.story2",
          "heading": "A loan against a home",
          "purpose": "Show why falling prices could leave families in debt even after selling their homes.",
          "modules": [
            {
              "id": "module.wh182.story2",
              "type": "prose",
              "body": "A family buying a home often borrows money through a [[mortgage]]. The family pays the lender back a little each month, with interest. If payments stop, the lender can eventually take the home and sell it.\n\nIn the early 2000s, American lenders offered more loans to families who might struggle to repay them. Rising house prices gave many families a way out. They could sell and clear the debt.\n\nThen prices fell. Imagine owing $150,000 on a house that would now sell for $120,000. Where would the other $30,000 come from?",
              "claimIds": [
                "claim.wh182.story2"
              ],
              "sourceIds": [
                "source.wh182.ref1",
                "source.wh182.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh182.story3",
          "heading": "Who owned the payments",
          "purpose": "Trace the path from an American household’s payment to uncertainty among lenders.",
          "modules": [
            {
              "id": "module.wh182.story3",
              "type": "prose",
              "body": "Who would lose money if the family couldn’t pay? Even the lender might have sold the loan.\n\nFinancial companies grouped mortgages into pools. Investors bought the right to receive a share of the payments from a pool. Some deals paid certain investors first. Those at the back of the line would lose money first if the pool came up short.\n\nAs more families missed payments, banks struggled to tell which other banks faced big losses. Lending money to one another suddenly looked dangerous.",
              "claimIds": [
                "claim.wh182.story3"
              ],
              "sourceIds": [
                "source.wh182.ref1",
                "source.wh182.ref3",
                "source.wh182.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh182.story4",
          "heading": "A bank that borrowed",
          "purpose": "Compare a British homebuyer’s repayment schedule with the bank’s own deadlines.",
          "modules": [
            {
              "id": "module.wh182.story4",
              "type": "prose",
              "body": "Back in Britain, Northern Rock had two very different deadlines to keep track of.\n\nFamilies had years to repay their home loans. Northern Rock itself borrowed money from banks and other lenders around the world. Some of those loans came due in less than a year.\n\nEven if every family paid on time, the bank could still run short of cash. It counted on getting fresh loans to pay back old ones while the monthly payments trickled in.",
              "claimIds": [
                "claim.wh182.story4"
              ],
              "sourceIds": [
                "source.wh182.ref2",
                "source.wh182.ref4"
              ]
            },
            {
              "id": "module.wh182.evidence",
              "type": "knowledge",
              "eyebrow": "Where does the money stop?",
              "title": "Where does the money stop?",
              "body": "Trace two routes. On the American route, suppose $80 fails to arrive in a pool’s payments. How much does each investor lose? On the British route, suppose every homebuyer pays on time. Mark where money could still stop coming in.",
              "items": [
                {
                  "label": "American route · The pool",
                  "detail": "In a Federal Reserve example, payments from 400 loans go into one pool."
                },
                {
                  "label": "American route · The split",
                  "detail": "Four equal shares each get a quarter of the money. Imagine four investors with one share each."
                },
                {
                  "label": "British route · The deadline",
                  "detail": "Northern Rock lent to homebuyers for years. Some of its own borrowing lasted less than a year."
                },
                {
                  "label": "British route · August 9, 2007",
                  "detail": "Northern Rock’s traders first noticed trouble raising fresh money on the markets they usually used."
                }
              ],
              "sourceIds": [
                "source.wh182.ref2",
                "source.wh182.ref4",
                "source.wh182.ref5"
              ],
              "claimIds": [
                "claim.wh182.clue1",
                "claim.wh182.clue2",
                "claim.wh182.clue3",
                "claim.wh182.clue4",
                "claim.wh182.finding"
              ]
            },
            {
              "id": "module.wh182.finding",
              "type": "prose",
              "body": "Homebuyers’ payments went into the pool and then out to investors. Divide $80 by four and each investor gets $20 less. In Britain, the break could come when another lender refused to make Northern Rock a new loan. The bank could face a bill today with years of payments still to collect.",
              "sourceIds": [
                "source.wh182.ref2",
                "source.wh182.ref4",
                "source.wh182.ref5"
              ],
              "claimIds": [
                "claim.wh182.clue1",
                "claim.wh182.clue2",
                "claim.wh182.clue3",
                "claim.wh182.clue4",
                "claim.wh182.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh182.story5",
          "heading": "When lending slowed down",
          "purpose": "Establish what happened before the bank run and follow the wider crisis into the job market.",
          "modules": [
            {
              "id": "module.wh182.story5",
              "type": "prose",
              "body": "In August 2007, lenders pulled back. Northern Rock struggled to borrow again. On August 16, its chairman spoke to the head of the Bank of England about emergency help.\n\nFour weeks later, the BBC broke the news of the rescue. The next morning, the lines formed. Most withdrawals actually happened online, by phone or by mail. On September 17, Britain’s government promised to protect all existing savings at Northern Rock.\n\nThe wider crisis deepened in 2008. Businesses struggled to borrow and families spent less. In April 2009, another line formed in New York City. People outside a clothing store were waiting to apply for jobs.\n\nThe US recession ended in June 2009, but even in 2012 many people were still struggling to find work.",
              "claimIds": [
                "claim.wh182.story5"
              ],
              "sourceIds": [
                "source.wh182.ref1",
                "source.wh182.ref2",
                "source.wh182.ref3",
                "source.wh182.ref4"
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
            "source.wh182.ref1",
            "source.wh182.ref3"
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
        "claim.wh182.story5",
        "claim.wh182.clue1",
        "claim.wh182.clue2",
        "claim.wh182.clue3",
        "claim.wh182.clue4",
        "claim.wh182.finding"
      ],
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref4",
        "source.wh182.ref1",
        "source.wh182.ref3",
        "source.wh182.ref5"
      ],
      "mediaIds": [
        "media.wh182.hero"
      ],
      "promptIds": [
        "prompt.wh182.read",
        "prompt.wh182.apply"
      ],
      "heroMediaId": "media.wh182.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined scene outside a Northern Rock branch in Britain on September 14, 2007, the morning after news of emergency help broke."
    }
  ],
  "claims": [
    {
      "id": "claim.wh182.story1",
      "statement": "On Friday 14 September 2007, queues formed outside Northern Rock branches in Britain.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.story2",
      "statement": "As US house prices fell, some borrowers owed more on their mortgages than their homes would sell for.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref1",
        "source.wh182.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.story3",
      "statement": "Investors who bought shares in pools of US mortgages could lose money when borrowers stopped paying.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref1",
        "source.wh182.ref3",
        "source.wh182.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.story4",
      "statement": "Some of Northern Rock’s borrowing from financial markets came due in less than a year.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.story5",
      "statement": "Northern Rock’s chairman discussed possible support with the Bank of England on August 16, 2007, four weeks before the BBC reported the rescue.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref1",
        "source.wh182.ref2",
        "source.wh182.ref3",
        "source.wh182.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.clue1",
      "statement": "American route · The pool — In a Federal Reserve example, payments from 400 loans go into one pool.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref4",
        "source.wh182.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.clue2",
      "statement": "American route · The split — Four equal shares each get a quarter of the money. Imagine four investors with one share each.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref4",
        "source.wh182.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.clue3",
      "statement": "British route · The deadline — Northern Rock lent to homebuyers for years. Some of its own borrowing lasted less than a year.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref4",
        "source.wh182.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.clue4",
      "statement": "British route · August 9, 2007 — Northern Rock’s traders first noticed trouble raising fresh money on the markets they usually used.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref4",
        "source.wh182.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh182.finding",
      "statement": "Homebuyers’ payments went into the pool and then out to investors. Divide $80 by four and each investor gets $20 less. In Britain, the break could come when another lender refused to make Northern Rock a new loan. The bank could face a bill today with years of payments still to collect.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref4",
        "source.wh182.ref5"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. John V. Duca, How and Why the Crisis Occurred, paragraphs on pooling and on selling or refinancing, explains the loss of these options when prices fell, repossessions, and the effects on consumer spending and business funding.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh182.ref2",
      "title": "House of Commons - Treasury - Seventh Report",
      "publisher": "publications.parliament.uk",
      "url": "https://publications.parliament.uk/pa/cm200809/cmselect/cmtreasy/416/41606.htm",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. House of Commons Treasury Committee, Government support to Northern Rock, paragraphs 97–99, links US mortgage defaults and tighter funding to Northern Rock’s reliance on financial markets, then dates the savings guarantee and public ownership.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh182.ref3",
      "title": "The Great Recession and Its Aftermath",
      "publisher": "federalreservehistory.org",
      "url": "https://www.federalreservehistory.org/essays/great-recession-and-its-aftermath/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. John Weinberg, Effects on the Financial Sector and Effects on the Broader Economy, describes uncertainty over mortgage losses, the August 2007 strain and worsening downturn in autumn 2008. The opening photograph caption identifies the April 2, 2009 job queue at a New York clothing store. The closing paragraphs of Effects on the Broader Economy date the end of the recession and describe prolonged unemployment during the first four years of recovery.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh182.ref4",
      "title": "The run on the Rock",
      "publisher": "The run on the Rock",
      "url": "https://publications.parliament.uk/pa/cm200708/cmselect/cmtreasy/56/56i.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. House of Commons Treasury Committee, paragraphs 1, 16, 22–25 and 71–73, records the BBC report, branch queues, website and phone problems, borrowing periods, international funding, August 9 disruption and August 16 call. Paragraphs 151–152 document withdrawal channels, 72 branches, limited counters, processing time and savers’ dilemma."
    },
    {
      "id": "source.wh182.ref5",
      "title": "Report to the Congress on Risk Retention",
      "publisher": "Report to the Congress on Risk Retention",
      "url": "https://www.federalreserve.gov/BoardDocs/RptCongress/securitization/riskretention.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Federal Reserve Board, Structure of Securities, Figure 1 and surrounding paragraphs, illustrates 400 loans and four equal shares in the simple case, then explains how other deals prioritize payments."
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
  ],
  "cards": [
    {
      "id": "card.wh182.story",
      "title": "The Northern Rock bank run",
      "category": "event",
      "cardClass": "witness",
      "date": {
        "startYear": 2007,
        "endYear": 2012,
        "display": "2007–2012 CE",
        "approximate": false
      },
      "place": "The United States and Britain",
      "significance": "The queues made a global lending crisis visible on British streets.",
      "revealTitle": "The Northern Rock bank run",
      "revealBody": "A single large withdrawal could take a quarter of an hour. With just two counters in many branches, even a few customers could fill the waiting area. A camera outside would miss everyone trying to reach the bank from home.",
      "depictionLabel": "Reconstruction · The Northern Rock bank run",
      "facts": [
        "Northern Rock had 72 branches, only four of them in London.",
        "A large withdrawal could take up to 15 minutes to process.",
        "Northern Rock’s website crashed on the day the queues began.",
        "The British government took ownership of the bank in February 2008."
      ],
      "lessonIds": [
        "lesson.economy.global-financial-crisis"
      ],
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref4",
        "source.wh182.ref1",
        "source.wh182.ref3",
        "source.wh182.ref5"
      ],
      "mediaId": "media.wh182.hero",
      "unlockLessonId": "lesson.economy.global-financial-crisis",
      "recallPrompt": "How could a line stretch into the street when most people took money out from somewhere else?"
    }
  ],
  "media": [
    {
      "id": "media.wh182.hero",
      "locator": mediaLocator('media.wh182.hero'),
      "alt": "A woman in a red coat holds an envelope and looks back along a queue outside a glass-fronted bank. A man behind her is on his phone.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Northern Rock bank run",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh182.ref2",
        "source.wh182.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/economy-global-financial-crisis.md#image-lifecycle"
    }
  ]
};
