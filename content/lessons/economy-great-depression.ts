import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Ask why anyone would bring cash to a bank during a panic.",
          "modules": [
            {
              "id": "module.wh151.story1",
              "type": "prose",
              "body": "Boston, March 1933. Police officers outside locked banks had a curious job. People had come to deposit money. The officers had to explain why they’d have to take it home again. Some found it funny, the Boston Post reported.\n\nEven buying an apple could be tricky. Boston fruit sellers turned away customers who offered large bills. With the banks shut, where could anyone get change?",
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
          "purpose": "Show how trying to protect your savings could put a bank in danger.",
          "modules": [
            {
              "id": "module.wh151.story2",
              "type": "prose",
              "body": "The US economy had been shrinking since 1929, the year the stock market crashed. By March 1933, thousands of US banks had failed.\n\nImagine hearing that your bank might be next. Would you race there to take out your savings? What if all your neighbors beat you to the door?\n\nA bank keeps some cash handy and lends money to borrowers who pay it back over time. Even if every borrower pays on schedule, money due next year is little use to a teller facing a crowd today.",
              "claimIds": [
                "claim.wh151.story2"
              ],
              "sourceIds": [
                "source.wh151.ref1",
                "source.wh151.ref2",
                "source.wh151.ref5",
                "source.wh151.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh151.story3",
          "heading": "How trouble spread to shops",
          "purpose": "Trace how a lost loan could shrink paychecks and sales across town.",
          "modules": [
            {
              "id": "module.wh151.story3",
              "type": "prose",
              "body": "As people pulled cash out, banks cut back on loans. Imagine a cloth shop that needs a loan to fill its shelves before the busy season. Without it, the owner orders fewer rolls of cloth and cuts an assistant’s hours.\n\nThe assistant now spends less at the bakery. If the baker loses enough sales, the cloth for a new apron can wait. There goes a customer for the cloth shop.\n\nAs prices fell, the shop had to sell more yards of cloth to pay the same debts.\n\nTrouble crossed oceans, too. Rules tying currencies to gold helped spread higher borrowing costs from the US to other countries. World trade shrank and millions lost work. The slump lasted years. We call it the [[Great Depression]].",
              "claimIds": [
                "claim.wh151.story3"
              ],
              "sourceIds": [
                "source.wh151.ref2",
                "source.wh151.ref6"
              ]
            },
            {
              "id": "module.wh151.evidence",
              "type": "knowledge",
              "eyebrow": "Which way did the cash go?",
              "title": "Which way did the cash go?",
              "body": "Imagine a bank door at the edge of a table. Slide a coin onto the table for a deposit or off it for a withdrawal. Stop at the edge if the rules block it. Which clue gives the strongest evidence that people trusted banks with their cash again?",
              "items": [
                {
                  "label": "Before March 6 · Roosevelt’s radio account",
                  "detail": "People rushed to exchange the savings in their accounts for paper money or gold."
                },
                {
                  "label": "March 6 · The president’s order",
                  "detail": "Banks had to suspend ordinary business. Customers could neither withdraw cash nor make deposits."
                },
                {
                  "label": "During the closure · Boston Post",
                  "detail": "Police saw few people seeking cash. Some customers joked about being turned away when they came to leave money."
                },
                {
                  "label": "By March 15 · Reopening results",
                  "detail": "At reopened banks, people deposited far more money than they took out."
                }
              ],
              "sourceIds": [
                "source.wh151.ref1",
                "source.wh151.ref5"
              ],
              "claimIds": [
                "claim.wh151.clue1",
                "claim.wh151.clue2",
                "claim.wh151.clue3",
                "claim.wh151.clue4",
                "claim.wh151.finding"
              ]
            },
            {
              "id": "module.wh151.finding",
              "type": "prose",
              "body": "The coin moves out, stops, then moves in. In Boston it reached the door but couldn’t cross. The strongest clue comes from March 15. Once people could choose again, they actually left more cash in banks than they took home. That tells us little about whether the baker could afford an apron.",
              "sourceIds": [
                "source.wh151.ref1",
                "source.wh151.ref5"
              ],
              "claimIds": [
                "claim.wh151.clue1",
                "claim.wh151.clue2",
                "claim.wh151.clue3",
                "claim.wh151.clue4",
                "claim.wh151.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh151.story4",
          "heading": "The government steps in",
          "purpose": "Explain how the pause helped restore trust and why jobs needed separate attention.",
          "modules": [
            {
              "id": "module.wh151.story4",
              "type": "prose",
              "body": "President Franklin Roosevelt ordered the nationwide bank holiday on March 6. The pause gave officials time to check banks and arrange extra cash for those allowed to reopen.\n\nOn March 12, Roosevelt explained the plan over the radio. If you trusted the bank to pay you tomorrow, you could leave your money there today.\n\nBanks began reopening the next morning. Jobs took far longer to return. In June, a New Deal law aimed to put more people to work by limiting hours per worker and funding public building projects.",
              "claimIds": [
                "claim.wh151.story4"
              ],
              "sourceIds": [
                "source.wh151.ref1",
                "source.wh151.ref2",
                "source.wh151.ref3",
                "source.wh151.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh151.story5",
          "heading": "Hard times at the polls",
          "purpose": "Distinguish a surge in Nazi support during the slump from the later decision to appoint Hitler.",
          "modules": [
            {
              "id": "module.wh151.story5",
              "type": "prose",
              "body": "In Germany, the slump shook faith in democracy. As jobs vanished, Adolf Hitler’s Nazi Party used rallies to attack democracy and demand a single powerful leader. Its share of the vote for parliament jumped from 2.6% in 1928 to 18% in 1930.\n\nBy July 1932 the Nazis were the largest party. Then they lost two million votes that November.\n\nHow did Hitler become head of government after losing ground? Conservative advisers convinced President Paul von Hindenburg they could control Hitler. In January 1933, Hindenburg appointed him chancellor. Within months the Nazis had abolished every other party.",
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
            "source.wh151.ref6"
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
        "claim.wh151.story5",
        "claim.wh151.clue1",
        "claim.wh151.clue2",
        "claim.wh151.clue3",
        "claim.wh151.clue4",
        "claim.wh151.finding"
      ],
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref2",
        "source.wh151.ref5",
        "source.wh151.ref6",
        "source.wh151.ref3",
        "source.wh151.ref4"
      ],
      "mediaIds": [
        "media.wh151.hero"
      ],
      "promptIds": [
        "prompt.wh151.read",
        "prompt.wh151.apply"
      ],
      "heroMediaId": "media.wh151.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined Boston bank entrance in March 1933. Police reported that some customers found it funny to be sent home with the money they meant to deposit."
    }
  ],
  "claims": [
    {
      "id": "claim.wh151.story1",
      "statement": "The Boston Post reported that police at closed banks in March 1933 met people trying to make deposits.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.story2",
      "statement": "In early March 1933 even sound US banks struggled to meet the sudden demand for cash.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref2",
        "source.wh151.ref5",
        "source.wh151.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.story3",
      "statement": "During the Great Depression, bank runs reduced lending, and falling spending led businesses to lay off workers.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref2",
        "source.wh151.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.story4",
      "statement": "In March 1933 the US Treasury licensed banks to reopen in stages after a nationwide closure.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref2",
        "source.wh151.ref3",
        "source.wh151.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.story5",
      "statement": "Germany’s president appointed Hitler chancellor in January 1933 after the Nazi Party lost votes in the November 1932 election.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.clue1",
      "statement": "Before March 6 · Roosevelt’s radio account — People rushed to exchange the savings in their accounts for paper money or gold.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.clue2",
      "statement": "March 6 · The president’s order — Banks had to suspend ordinary business. Customers could neither withdraw cash nor make deposits.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.clue3",
      "statement": "During the closure · Boston Post — Police saw few people seeking cash. Some customers joked about being turned away when they came to leave money.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.clue4",
      "statement": "By March 15 · Reopening results — At reopened banks, people deposited far more money than they took out.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh151.finding",
      "statement": "The coin moves out, stops, then moves in. In Boston it reached the door but couldn’t cross. The strongest clue comes from March 15. Once people could choose again, they actually left more cash in banks than they took home. That tells us little about whether the baker could afford an apron.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref5"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Robert Jabaily, Federal Reserve History. Opening on Proclamation 2039, Boston Post and Associated Press reports, Boston pushcart account, then the bank classifications and March 13–15 reopening totals. The Post reports police observations at Boston doors. It does not count national deposits.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh151.ref2",
      "title": "The Great Depression",
      "publisher": "federalreservehistory.org",
      "url": "https://www.federalreservehistory.org/essays/great-depression/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Gary Richardson, Federal Reserve History. Opening chronology of the 1929 contraction and banking panics, discussion of the international gold standard and rising interest rates, and the 1930–33 money supply decline. Falling prices increased debt burdens and unemployment.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh151.ref3",
      "title": "Research Guides: National Recovery Administration (NRA) and the New Deal: A Resource Guide: Introduction",
      "publisher": "guides.loc.gov",
      "url": "https://guides.loc.gov/national-recovery-administration",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Library of Congress, introduction. The paragraphs on the June 16, 1933 National Industrial Recovery Act describe the aims of spreading work by limiting hours and launching public works.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh151.ref4",
      "title": "The Nazi Party",
      "publisher": "encyclopedia.ushmm.org",
      "url": "https://encyclopedia.ushmm.org/content/en/article/the-nazi-party-1",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. United States Holocaust Memorial Museum, sections on the 1928, 1930 and 1932 Reichstag elections and Germany’s turn to dictatorship. Vote shares, propaganda, July to November decline, Hindenburg’s advisers, appointment on January 30 and abolition of other parties by July 1933.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh151.ref5",
      "title": "Fireside Chat on Banking",
      "publisher": "Fireside Chat on Banking",
      "url": "https://www.presidency.ucsb.edu/documents/fireside-chat-banking",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Franklin D. Roosevelt, radio address of March 12, 1933, American Presidency Project transcript. Opening explanation of bank loans and currency, late February and early March withdrawals, then government checks and extra cash. His appeal for confidence shows his intention."
    },
    {
      "id": "source.wh151.ref6",
      "title": "Measuring the Great Depression, Handout A1.4, The Great Depression: An Overview",
      "publisher": "Measuring the Great Depression, Handout A1.4, The Great Depression: An Overview",
      "url": "https://www.federalreserveeducation.org/resources/lessons/lesson--great-depression1-measuring-the-depression.pdf#page=30",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Federal Reserve Bank of St. Louis, Handout A1.4, pages 2–3 of 5. The discussion of trade and the section on money, banking and deflation connect withdrawals, restricted lending, falling purchases, job losses and heavier debt burdens."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh151.read",
      "lessonId": "lesson.economy.great-depression",
      "kind": "supported-selection",
      "required": true,
      "question": "How could a bank in trouble cost someone a job across town?",
      "hint": "Look again at “How trouble spread to shops”.",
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
  ],
  "cards": [
    {
      "id": "card.wh151.story",
      "title": "The Bank Holiday of 1933",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1929,
        "endYear": 1939,
        "display": "1929–1939 CE",
        "approximate": false
      },
      "place": "Boston and the United States, with a return to Germany",
      "significance": "The week banks closed showed how much even a street vendor relied on an open bank.",
      "revealTitle": "The Bank Holiday of 1933",
      "revealBody": "Making change could use up a vendor’s small bills and coins. With the bank closed, replacing them could be difficult. A seller who took one large bill might have to turn away other customers later that day.",
      "depictionLabel": "Reconstruction · The Bank Holiday of 1933",
      "facts": [
        "Roosevelt issued the order at 1 a.m. on March 6.",
        "Some stores let families buy necessities and pay later.",
        "The first banks reopened on March 13.",
        "Around 4,000 banks never reopened."
      ],
      "lessonIds": [
        "lesson.economy.great-depression"
      ],
      "sourceIds": [
        "source.wh151.ref1",
        "source.wh151.ref2",
        "source.wh151.ref5",
        "source.wh151.ref6",
        "source.wh151.ref3",
        "source.wh151.ref4"
      ],
      "mediaId": "media.wh151.hero",
      "unlockLessonId": "lesson.economy.great-depression",
      "recallPrompt": "Why might a Boston fruit seller turn down a perfectly good large bill for a few apples?"
    }
  ],
  "media": [
    {
      "id": "media.wh151.hero",
      "locator": mediaLocator('media.wh151.hero'),
      "alt": "A Boston police officer gestures toward closed bronze doors as a woman holding a banknote and a small book smiles and a man leans in to listen.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Bank Holiday of 1933",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh151.ref1"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/economy-great-depression.md#image-lifecycle"
    }
  ]
};
