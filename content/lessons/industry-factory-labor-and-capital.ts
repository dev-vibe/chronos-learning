import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh123Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.industry.factory-labor-and-capital",
      "status": "draft",
      "legacyAliases": [],
      "title": "Factory Labor and Industrial Capital",
      "masthead": "c. 1800–1870 CE",
      "place": "Lowell, Massachusetts",
      "chronology": {
        "startYear": 1800,
        "endYear": 1870,
        "display": "c. 1800–1870 CE",
        "approximate": true
      },
      "significance": "How could a mill cut what a worker took home without changing her pay rate?",
      "learningOutcome": "Companies could control the workday, wages and rent. Workers organized together, even when the decision put another family income at risk.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh123.story1",
          "heading": "The youngest workers walk out",
          "purpose": "Meet the child whose family depended on two jobs at one mill.",
          "modules": [
            {
              "id": "module.wh123.story1",
              "type": "prose",
              "body": "On payday, Harriet Hanson used to climb onto a box to sign her name in the paymaster’s book. She remembered how proud she felt to earn money at the Tremont cotton mills in Lowell, Massachusetts.\n\nIn October 1836, when Harriet was eleven, workers upstairs walked off the job. Downstairs, she recalled, the women hesitated. Should she join the strike? The very change her friends wanted to stop could help her mother earn a living.",
              "claimIds": [
                "claim.wh123.story1"
              ],
              "sourceIds": [
                "source.wh123.ref1",
                "source.wh123.ref5",
                "source.wh123.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh123.story2",
          "heading": "Time belongs to the mill",
          "purpose": "Trace how a large investment in machinery shaped a child’s day.",
          "modules": [
            {
              "id": "module.wh123.story2",
              "type": "prose",
              "body": "Boston investors put money together to build mills and canals along the Merrimack River. That money was their capital. Water powered machines that spun cotton into yarn and wove it into cloth. Bells told workers when to leave for meals and when to hurry back.\n\nWhen the spinning machines stopped, children like Harriet raced to swap full spools of yarn for empty ones. Harriet remembered working about fifteen minutes each hour. Sometimes she could even go outside to play. The catch? She had to be ready to do it again, from five in the morning until seven at night.",
              "claimIds": [
                "claim.wh123.story2"
              ],
              "sourceIds": [
                "source.wh123.ref2",
                "source.wh123.ref3",
                "source.wh123.ref6",
                "source.wh123.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh123.story3",
          "heading": "What a bed cost",
          "purpose": "See how the same payment supported one worker and cost another.",
          "modules": [
            {
              "id": "module.wh123.story3",
              "type": "prose",
              "body": "Many young women came from New England farms. The mills paid them in cash, and some tucked money away in the savings bank. The companies also told them where to live.\n\nIn a company house, workers paid for [[board]], which bought meals and a bed. Harriet’s widowed mother ran one of those houses. Harriet knew what it took to feed a crowd. She remembered scrubbing the knives and forks of forty boarders.",
              "claimIds": [
                "claim.wh123.story3"
              ],
              "sourceIds": [
                "source.wh123.ref1",
                "source.wh123.ref2",
                "source.wh123.ref4",
                "source.wh123.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh123.story4",
          "heading": "A smaller payday",
          "purpose": "Follow a rise in living costs from the boardinghouse kitchen to a worker’s pocket.",
          "modules": [
            {
              "id": "module.wh123.story4",
              "type": "prose",
              "body": "By October 1836 prices were climbing. Boardinghouse keepers told mill managers they could no longer cover their costs. The managers decided that more of the money for meals and beds would come out of the workers’ wages.\n\nLook at that decision from opposite sides of the kitchen table. For a keeper like Harriet’s mother, the extra money could help feed everyone. For a worker earning the same wage, every extra cent she paid for board meant one cent less to save or spend.",
              "claimIds": [
                "claim.wh123.story4"
              ],
              "sourceIds": [
                "source.wh123.ref1",
                "source.wh123.ref2",
                "source.wh123.ref5"
              ]
            },
            {
              "id": "module.wh123.evidence",
              "type": "knowledge",
              "eyebrow": "Can you prove Harriet kept $1.65?",
              "title": "Can you prove Harriet kept $1.65?",
              "body": "Try to make $1.65 from two of these records. Keep wages steady and change only the cost of board. Which record measures something else entirely?",
              "items": [
                {
                  "label": "Lowell wage report, 1835",
                  "detail": "Women earned an average of $1.90 a week after board. The mills paid workers at the end of each month."
                },
                {
                  "label": "Harriet’s memoir, 1898",
                  "detail": "Looking back at 1836, Harriet wrote that workers were asked to cover 25 cents a week toward board that companies had been paying."
                },
                {
                  "label": "Mill timetable, 1851",
                  "detail": "One bell rang workers out for dinner at 12:30 p.m. Another called them back at 1:05 p.m."
                }
              ],
              "sourceIds": [
                "source.wh123.ref2",
                "source.wh123.ref3",
                "source.wh123.ref6"
              ],
              "claimIds": [
                "claim.wh123.clue1",
                "claim.wh123.clue2",
                "claim.wh123.clue3",
                "claim.wh123.finding"
              ]
            },
            {
              "id": "module.wh123.finding",
              "type": "prose",
              "body": "You can get $1.65 by taking 25 cents from $1.90. But the starting figure is a group average from the year before the strike. We still don’t know how much Harriet herself kept. The bells measure 35 minutes between signals on a schedule issued fifteen years after the walkout.",
              "sourceIds": [
                "source.wh123.ref2",
                "source.wh123.ref3",
                "source.wh123.ref6"
              ],
              "claimIds": [
                "claim.wh123.clue1",
                "claim.wh123.clue2",
                "claim.wh123.clue3",
                "claim.wh123.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh123.story5",
          "heading": "The cost of protesting",
          "purpose": "Weigh the power of a joint walkout against its cost to one family.",
          "modules": [
            {
              "id": "module.wh123.story5",
              "type": "prose",
              "body": "Harriet walked out. Years later she wrote that she led the workers in her room, proud to see the line behind her. Her story changed over time, so who went first is hard to settle.\n\nTremont fired her mother for failing to keep the workers, including her daughter, from joining the strike.\n\nAcross Lowell, over a thousand workers left their machines just as orders for cloth were booming. Some companies dropped the extra charge. Later, Lowell women organized to win a shorter working day. They wanted that last bell to ring earlier.",
              "claimIds": [
                "claim.wh123.story5"
              ],
              "sourceIds": [
                "source.wh123.ref1",
                "source.wh123.ref3",
                "source.wh123.ref4",
                "source.wh123.ref5",
                "source.wh123.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh123.think",
          "heading": "Your turn",
          "purpose": "She gains money if the raise is larger than the extra rent.",
          "modules": [
            {
              "id": "module.wh123.think1",
              "type": "prompt",
              "promptId": "prompt.wh123.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh123.think2",
              "type": "prompt",
              "promptId": "prompt.wh123.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh123.word1",
          "label": "board",
          "kind": "word",
          "primarySectionId": "section.wh123.story3",
          "definition": "In Lowell, this charge paid for food and a place to live near the mill.",
          "gloss": "meals and a bed",
          "featured": true,
          "claimIds": [
            "claim.wh123.story3"
          ],
          "sourceIds": [
            "source.wh123.ref1",
            "source.wh123.ref2",
            "source.wh123.ref4",
            "source.wh123.ref6"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh123.story1",
        "section.wh123.story2",
        "section.wh123.story3",
        "section.wh123.story4",
        "section.wh123.story5",
        "section.wh123.think"
      ],
      "claimIds": [
        "claim.wh123.story1",
        "claim.wh123.story2",
        "claim.wh123.story3",
        "claim.wh123.story4",
        "claim.wh123.story5",
        "claim.wh123.clue1",
        "claim.wh123.clue2",
        "claim.wh123.clue3",
        "claim.wh123.finding"
      ],
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref5",
        "source.wh123.ref6",
        "source.wh123.ref2",
        "source.wh123.ref3",
        "source.wh123.ref7",
        "source.wh123.ref4"
      ],
      "mediaIds": [
        "media.wh123.hero"
      ],
      "promptIds": [
        "prompt.wh123.read",
        "prompt.wh123.apply"
      ],
      "heroMediaId": "media.wh123.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined moment in Lowell’s October 1836 strike as a young worker steps out to join the walkout."
    }
  ],
  "claims": [
    {
      "id": "claim.wh123.story1",
      "statement": "Eleven-year-old Harriet Hanson joined the October 1836 strike at Lowell’s Tremont Mills.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref5",
        "source.wh123.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.story2",
      "statement": "Harriet recalled that children who changed bobbins had to be on duty for nearly fourteen hours a day.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref2",
        "source.wh123.ref3",
        "source.wh123.ref6",
        "source.wh123.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.story3",
      "statement": "Harriet’s widowed mother earned her living running a Tremont boardinghouse.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref2",
        "source.wh123.ref4",
        "source.wh123.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.story4",
      "statement": "In 1836 Lowell mill managers increased the amount deducted from women’s earnings for board.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref2",
        "source.wh123.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.story5",
      "statement": "Tremont dismissed Harriet’s mother after the walkout.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref3",
        "source.wh123.ref4",
        "source.wh123.ref5",
        "source.wh123.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.clue1",
      "statement": "Lowell wage report, 1835 — Women earned an average of $1.90 a week after board. The mills paid workers at the end of each month.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref2",
        "source.wh123.ref3",
        "source.wh123.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.clue2",
      "statement": "Harriet’s memoir, 1898 — Looking back at 1836, Harriet wrote that workers were asked to cover 25 cents a week toward board that companies had been paying.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref2",
        "source.wh123.ref3",
        "source.wh123.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.clue3",
      "statement": "Mill timetable, 1851 — One bell rang workers out for dinner at 12:30 p.m. Another called them back at 1:05 p.m.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref2",
        "source.wh123.ref3",
        "source.wh123.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.finding",
      "statement": "You can get $1.65 by taking 25 cents from $1.90. But the starting figure is a group average from the year before the strike. We still don’t know how much Harriet herself kept. The bells measure 35 minutes between signals on a schedule issued fifteen years after the walkout.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref2",
        "source.wh123.ref3",
        "source.wh123.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh123.ref1",
      "title": "Harriet Hanson Robinson - Lowell National Historical Park (U.S. National Park Service)",
      "publisher": "US National Park Service",
      "url": "https://www.nps.gov/lowe/learn/historyculture/robinson.htm",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Lowell National Historical Park, “In Lowell”, first two paragraphs, on age, Tremont, her mother’s stake in higher board, dismissal and changing memories of leadership.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh123.ref2",
      "title": "Statistics of Lowell manufactures, January 1, 1835. Compiled from authentic sources.",
      "publisher": "Library of Congress",
      "url": "https://tile.loc.gov/storage-services/service/rbc/rbpe/rbpe05/rbpe056/05601000/05601000.pdf#page=2",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Library of Congress, page 1 table, capital stock, spindles and looms. Page 2 remarks record a female weekly average of $1.90 clear of board, monthly payment and savings deposits.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh123.ref3",
      "title": "Time Table of the Lowell Mills",
      "publisher": "SCORE via ERIC",
      "url": "https://files.eric.ed.gov/fulltext/ED469121.pdf#page=5",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Baker Library facsimile in ERIC ED469121, page 5. Effective October 21, 1851. Dinner Bells lists 12:30 p.m. out and 1:05 p.m. in. Work Commences specifies a further ten minutes before work resumed.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh123.ref4",
      "title": "The Mill Girls - Lowell National Historical Park (U.S. National Park Service)",
      "publisher": "US National Park Service",
      "url": "https://www.nps.gov/lowe/learn/photosmultimedia/mill_girls.htm",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Lowell National Historical Park, opening and final paragraphs on farm recruits, company housing rules and monthly pay. Huldah J. Stone describes the Female Labor Reform Association’s campaign for shorter hours.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh123.ref5",
      "title": "Labor Reform: Early Strikes",
      "publisher": "Labor Reform: Early Strikes",
      "url": "https://www.nps.gov/lowe/learn/historyculture/earlystrikes.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Lowell National Historical Park, “Take Two: The Strike of 1836” covers rising boardinghouse costs, higher deductions, strong demand, the Factory Girls’ Association’s support for board and concessions by mill."
    },
    {
      "id": "source.wh123.ref6",
      "title": "Loom and Spindle, or Life Among the Early Mill Girls",
      "publisher": "Loom and Spindle, or Life Among the Early Mill Girls",
      "url": "https://www.gutenberg.org/files/72757/72757-h/72757-h.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Harriet H. Robinson’s 1898 memoir, pp. 30–31 on doffing, hours and signing for pay, pp. 35–36 on the bell and cutlery, and chapter V, pp. 83–86 on the 25-cent contribution, the order of the walkout and her mother’s dismissal."
    },
    {
      "id": "source.wh123.ref7",
      "title": "Building America’s Industrial Revolution: The Boott Cotton Mills of Lowell, Massachusetts",
      "publisher": "Building America’s Industrial Revolution: The Boott Cotton Mills of Lowell, Massachusetts",
      "url": "https://www.nps.gov/articles/building-america-s-industrial-revolution-the-boott-cotton-mills-of-lowell-massachusetts-teaching-with-historic-places.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. National Park Service, readings 1 and 2 on the Boston investors’ purchases on the Merrimack, power canals, water wheels and integrated cotton manufacture."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh123.read",
      "lessonId": "lesson.industry.factory-labor-and-capital",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did higher charges for board upset the mill workers?",
      "hint": "Look again at “A smaller payday”.",
      "explanation": "The company could leave wages unchanged and still take more back for board.",
      "options": [
        {
          "label": "They had less money left after paying for meals and a bed.",
          "feedback": "The company could leave wages unchanged and still take more back for board.",
          "id": "option.wh123.choice1"
        },
        {
          "label": "They had to work extra hours before earning any pay.",
          "feedback": "Look again at “A smaller payday”. Follow one worker’s money from payday to her room.",
          "id": "option.wh123.choice2"
        },
        {
          "label": "They had to send more of their wages to relatives.",
          "feedback": "Look again at “A smaller payday”. Follow one worker’s money from payday to her room.",
          "id": "option.wh123.choice3"
        }
      ],
      "bestOptionId": "option.wh123.choice1"
    },
    {
      "id": "prompt.wh123.apply",
      "lessonId": "lesson.industry.factory-labor-and-capital",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a mill offers a raise but also raises the rent. How would you decide if a worker came out ahead?",
      "hint": "Look again at “A smaller payday”. Think about what she has left to spend.",
      "explanation": "She gains money if the raise is larger than the extra rent."
    }
  ],
  "cards": [
    {
      "id": "card.wh123.story",
      "title": "Harriet Hanson and the Lowell walkout",
      "category": "event",
      "cardClass": "witness",
      "date": {
        "startYear": 1800,
        "endYear": 1870,
        "display": "c. 1800–1870 CE",
        "approximate": true
      },
      "place": "Lowell, Massachusetts",
      "significance": "One company could control two incomes in the same family. By leaving together, workers could also interrupt the company’s business.",
      "revealTitle": "Harriet Hanson and the Lowell walkout",
      "revealBody": "Harriet took the strikers’ side even though her mother ran a boardinghouse that stood to benefit from higher charges. Tremont blamed her mother for letting workers walk out and fired her.",
      "depictionLabel": "Reconstruction · Harriet Hanson and the Lowell walkout",
      "facts": [
        "Harriet began mill work at ten, changing spools of yarn.",
        "She remembered standing on a box to sign for her pay.",
        "Strikers organized help with boarding costs while wages stopped.",
        "The Boott and Merrimack companies withdrew the increase."
      ],
      "lessonIds": [
        "lesson.industry.factory-labor-and-capital"
      ],
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref5",
        "source.wh123.ref6",
        "source.wh123.ref2",
        "source.wh123.ref3",
        "source.wh123.ref7",
        "source.wh123.ref4"
      ],
      "mediaId": "media.wh123.hero",
      "unlockLessonId": "lesson.industry.factory-labor-and-capital",
      "recallPrompt": "How could walking away from a spinning machine cost someone else a job in a kitchen?"
    }
  ],
  "media": [
    {
      "id": "media.wh123.hero",
      "locator": mediaLocator('media.wh123.hero'),
      "alt": "A girl in blue holds the mill door as a woman in red looks back at her. Other workers walk across the sunlit brick mill yard.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Harriet Hanson and the Lowell walkout",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref5",
        "source.wh123.ref6"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/industry-factory-labor-and-capital.md#image-lifecycle"
    }
  ]
};
