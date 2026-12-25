import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh76Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.europe.lords-churches-and-towns",
      "status": "draft",
      "legacyAliases": [],
      "title": "Lords, Churches, and Growing Towns",
      "masthead": "c. 1000–1250 CE",
      "place": "Boldon in England and Lorris and St Omer in France",
      "chronology": {
        "startYear": 1000,
        "endYear": 1250,
        "display": "c. 1000–1250 CE",
        "approximate": true
      },
      "significance": "Who paid for market day before a single item had been sold?",
      "learningOutcome": "Farm work and town trade depended on each other. Lords, churches and towns set local rules that decided who worked, who paid and who could pass through for free.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh76.story1",
          "heading": "Before the fair opens",
          "purpose": "Count the stalls that farm workers owed before anyone could start trading.",
          "modules": [
            {
              "id": "module.wh76.story1",
              "type": "prose",
              "body": "Imagine lifting one end of a wooden frame while your neighbor steadies the other. It’s dawn at St Cuthbert’s fair in northeast England. You could spend the whole morning getting a stall ready and never sell a thing.\n\nIn 1183, a record lists 22 people from the village of Boldon who owed this work. Every pair had to put up one booth. That makes eleven stalls before a single customer spends a penny. Who could claim so much of the villagers’ time?",
              "claimIds": [
                "claim.wh76.story1"
              ],
              "sourceIds": [
                "source.wh76.ref1",
                "source.wh76.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh76.story2",
          "heading": "The bishop’s records",
          "purpose": "Explain how the bishop’s role as a landowner gave him a claim on villagers’ work.",
          "modules": [
            {
              "id": "module.wh76.story2",
              "type": "prose",
              "body": "The Bishop of Durham led the local church. He was also a lord who owned land across the region. The families who held land from him were his [[tenants]]. What they owed him depended on the land they held.\n\nLook at the list for those 22 stall builders. Each held 30 acres and owed the bishop oats, ten eggs and, most weeks, three days of work. Raising a booth was one of the jobs they owed for their land. That’s how a farmer’s rent could help a trader set up shop.",
              "claimIds": [
                "claim.wh76.story2"
              ],
              "sourceIds": [
                "source.wh76.ref1",
                "source.wh76.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh76.story3",
          "heading": "Grain in a French town",
          "purpose": "Use two sacks of grain to test the limits of a market privilege.",
          "modules": [
            {
              "id": "module.wh76.story3",
              "type": "prose",
              "body": "Across the English Channel in France, imagine taking two sacks of grain to market in Lorris. You grew one sackful yourself and bought the other from a neighbor. Does it matter which is which?\n\nIn 1155 King Louis VII granted Lorris a charter, a written set of rights and rules. Residents of the parish, the area served by the local church, could have grain they grew themselves measured for free. Only the first sack clearly qualifies. Keeping the two lots separate could save you money.",
              "claimIds": [
                "claim.wh76.story3"
              ],
              "sourceIds": [
                "source.wh76.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh76.story4",
          "heading": "A job for the king",
          "purpose": "Show how the charter limited the king’s demands while keeping one hauling duty.",
          "modules": [
            {
              "id": "module.wh76.story4",
              "type": "prose",
              "body": "After market, you might want your cart for another load of grain. Could the king make you haul something for him instead?\n\nThe answer depended on the load and even the destination. The charter freed the people of Lorris from work the king could demand, with one exception. Twice a year they still had to help carry his wine to Orléans. If the king wanted the wine taken to another town, the people of Lorris could point to that line and refuse.",
              "claimIds": [
                "claim.wh76.story4"
              ],
              "sourceIds": [
                "source.wh76.ref2"
              ]
            },
            {
              "id": "module.wh76.evidence",
              "type": "knowledge",
              "eyebrow": "Which two demands can you challenge?",
              "title": "Which two demands can you challenge?",
              "body": "Which two demands below break a written rule? Find the words that protect each person.\n\n1. A Boldon booth builder must help put up a stall.\n2. A Lorris resident must pay to measure grain she grew.\n3. A Lorris family must take the king’s wine to a city other than Orléans.\n4. A member of St Omer’s guild who lives outside town must pay a toll at Gravelines.",
              "items": [
                {
                  "label": "Boldon · Fair duty",
                  "detail": "Each pair of tenants in the 30-acre group owes one booth. The record excuses them from other work while building lodges and hauling wood."
                },
                {
                  "label": "Lorris · Clause 2",
                  "detail": "Residents of the parish can skip the measuring fee on grain they raised by their own labor."
                },
                {
                  "label": "Lorris · Clause 15",
                  "detail": "The king can require residents to carry wine twice a year, only to Orléans."
                },
                {
                  "label": "St Omer · Clause 5",
                  "detail": "To pass toll-free at Gravelines or Dixmude under this rule, merchants must belong to the guild, or trade group, and live within the town."
                }
              ],
              "sourceIds": [
                "source.wh76.ref1",
                "source.wh76.ref2",
                "source.wh76.ref3",
                "source.wh76.ref4"
              ],
              "claimIds": [
                "claim.wh76.clue1",
                "claim.wh76.clue2",
                "claim.wh76.clue3",
                "claim.wh76.clue4",
                "claim.wh76.finding"
              ]
            },
            {
              "id": "module.wh76.finding",
              "type": "prose",
              "body": "Challenge 2 and 3. The grower lives in Lorris and raised the grain herself. The wine duty names just one destination, Orléans. At Boldon the pair owes a booth. At Gravelines, guild membership alone won’t do. The merchant would also have to live in St Omer to use clause 5.",
              "sourceIds": [
                "source.wh76.ref1",
                "source.wh76.ref2",
                "source.wh76.ref3",
                "source.wh76.ref4"
              ],
              "claimIds": [
                "claim.wh76.clue1",
                "claim.wh76.clue2",
                "claim.wh76.clue3",
                "claim.wh76.clue4",
                "claim.wh76.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh76.story5",
          "heading": "Who travels for free?",
          "purpose": "Distinguish a merchant’s right to pass free of toll from proof of what happened at the port.",
          "modules": [
            {
              "id": "module.wh76.story5",
              "type": "prose",
              "body": "Farther north, St Omer’s merchants had formed a group called a guild. In 1127 the Count of Flanders granted guild members who lived in town a way to save money at two ports. They could pass through Dixmude and Gravelines without paying a fee called a toll.\n\nDid every collector let them through for free? We’d need evidence such as a complaint from a merchant who got charged. Back at Boldon, we can count eleven stalls owed. To find out how many actually went up, we’d need more than the bishop’s list.",
              "claimIds": [
                "claim.wh76.story5"
              ],
              "sourceIds": [
                "source.wh76.ref1",
                "source.wh76.ref3",
                "source.wh76.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh76.think",
          "heading": "Your turn",
          "purpose": "The family would need another way to help carry the king’s wine.",
          "modules": [
            {
              "id": "module.wh76.think1",
              "type": "prompt",
              "promptId": "prompt.wh76.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh76.think2",
              "type": "prompt",
              "promptId": "prompt.wh76.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh76.word1",
          "label": "tenants",
          "kind": "word",
          "primarySectionId": "section.wh76.story2",
          "definition": "People who hold property from someone else in return for payment or work.",
          "gloss": "people renting land or buildings",
          "featured": true,
          "claimIds": [
            "claim.wh76.story2"
          ],
          "sourceIds": [
            "source.wh76.ref1",
            "source.wh76.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh76.story1",
        "section.wh76.story2",
        "section.wh76.story3",
        "section.wh76.story4",
        "section.wh76.story5",
        "section.wh76.think"
      ],
      "claimIds": [
        "claim.wh76.story1",
        "claim.wh76.story2",
        "claim.wh76.story3",
        "claim.wh76.story4",
        "claim.wh76.story5",
        "claim.wh76.clue1",
        "claim.wh76.clue2",
        "claim.wh76.clue3",
        "claim.wh76.clue4",
        "claim.wh76.finding"
      ],
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref4",
        "source.wh76.ref2",
        "source.wh76.ref3"
      ],
      "mediaIds": [
        "media.wh76.hero"
      ],
      "promptIds": [
        "prompt.wh76.read",
        "prompt.wh76.apply"
      ],
      "heroMediaId": "media.wh76.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined morning at St Cuthbert’s fair. The 1183 survey assigns one booth to each pair of Boldon’s 30-acre tenants."
    }
  ],
  "claims": [
    {
      "id": "claim.wh76.story1",
      "statement": "The 1183 Boldon survey required each pair of the village’s 22 villeins to put up one booth for St Cuthbert’s fair.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.story2",
      "statement": "The Bishop of Durham’s survey lists farm produce and regular labor among the duties of Boldon’s 30-acre tenants.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.story3",
      "statement": "The 1155 charter excused residents of the parish of Lorris from the measuring fee on grain they grew themselves.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.story4",
      "statement": "The Lorris charter limited compulsory labor for the king to carrying his wine to Orléans twice a year.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.story5",
      "statement": "In 1127 the Count of Flanders granted toll exemptions at Dixmude and Gravelines to guild members living within St Omer.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref3",
        "source.wh76.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.clue1",
      "statement": "Boldon · Fair duty — Each pair of tenants in the 30-acre group owes one booth. The record excuses them from other work while building lodges and hauling wood.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref2",
        "source.wh76.ref3",
        "source.wh76.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.clue2",
      "statement": "Lorris · Clause 2 — Residents of the parish can skip the measuring fee on grain they raised by their own labor.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref2",
        "source.wh76.ref3",
        "source.wh76.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.clue3",
      "statement": "Lorris · Clause 15 — The king can require residents to carry wine twice a year, only to Orléans.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref2",
        "source.wh76.ref3",
        "source.wh76.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.clue4",
      "statement": "St Omer · Clause 5 — To pass toll-free at Gravelines or Dixmude under this rule, merchants must belong to the guild, or trade group, and live within the town.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref2",
        "source.wh76.ref3",
        "source.wh76.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.finding",
      "statement": "Challenge 2 and 3. The grower lives in Lorris and raised the grain herself. The wine duty names just one destination, Orléans. At Boldon the pair owes a booth. At Gravelines, guild membership alone won’t do. The merchant would also have to live in St Omer to use clause 5.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref2",
        "source.wh76.ref3",
        "source.wh76.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh76.ref1",
      "title": "The English Village Community, The Boldon Book",
      "publisher": "Frederic Seebohm, via Project Gutenberg",
      "url": "https://www.gutenberg.org/files/46354/46354-h/46354-h.htm",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Frederic Seebohm, section X, pp. 68–69, Survey of Boldon. The 1183 survey of the Bishop of Durham’s estates lists 22 villeins, 30 acres each, oats, ten eggs, weekly work, paired booth duty and separate terms for smaller holdings.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh76.ref2",
      "title": "Charter of Lorris",
      "publisher": "Fordham Medieval Sourcebook",
      "url": "https://sourcebooks.fordham.edu/source/lorris.asp",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Fordham Medieval Sourcebook, introduction and clauses 2, 6 and 15. Louis VII’s 1155 charter mentions Lorris markets, protects parish residents’ own grain from measuring fees and restricts compulsory royal work to carrying wine to Orléans twice yearly.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh76.ref3",
      "title": "William Clito, Charter for the Town of St Omer",
      "publisher": "Fordham Medieval Sourcebook",
      "url": "https://sourcebooks.fordham.edu/source/1127stomer.asp",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Fordham Medieval Sourcebook, introduction, preamble and clause 5. In 1127 the Count of Flanders linked toll relief at Dixmude and Gravelines to both guild membership and residence in town. Clause 7 makes wider benefits conditional.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh76.ref4",
      "title": "Boldon Book: Northumberland and Durham",
      "publisher": "Boldon Book: Northumberland and Durham",
      "url": "https://www.mgh-bibliothek.de/dokumente/b/b039895.pdf#page=13",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. David Austin, ed. (1982), Boldon entry, pp. 12–13. The translation distinguishes the paired booth duty from relief during lodge building and wood hauling. It lists twelve cottagers separately, each with twelve acres and two usual workdays per week."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh76.read",
      "lessonId": "lesson.europe.lords-churches-and-towns",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did some families at Boldon put up stalls for the bishop?",
      "hint": "Look again at “The bishop’s records”.",
      "explanation": "The bishop accepted certain jobs as part of what tenants owed him.",
      "options": [
        {
          "label": "The king paid them with grain for each stall.",
          "feedback": "Look again at “The bishop’s records”. Look at the list of duties on the estate. Why were stalls on it?",
          "id": "option.wh76.choice3"
        },
        {
          "label": "They owed him work for the land they held.",
          "feedback": "The bishop accepted certain jobs as part of what tenants owed him.",
          "id": "option.wh76.choice1"
        },
        {
          "label": "They needed to join a guild before selling eggs.",
          "feedback": "Look again at “The bishop’s records”. Look at the list of duties on the estate. Why were stalls on it?",
          "id": "option.wh76.choice2"
        }
      ],
      "bestOptionId": "option.wh76.choice1"
    },
    {
      "id": "prompt.wh76.apply",
      "lessonId": "lesson.europe.lords-churches-and-towns",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a family in Lorris plans to sell its horse and cart after harvest. Which promise to the king could make that awkward?",
      "hint": "Look again at “A job for the king”. What still had to be carried twice a year?",
      "explanation": "The family would need another way to help carry the king’s wine."
    }
  ],
  "cards": [
    {
      "id": "card.wh76.story",
      "title": "The Boldon Book",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1000,
        "endYear": 1250,
        "display": "c. 1000–1250 CE",
        "approximate": true
      },
      "place": "Boldon in England and Lorris and St Omer in France",
      "significance": "The Boldon Book lets us count how much work one group of farm families owed to make a fair possible.",
      "revealTitle": "The Boldon Book",
      "revealBody": "Check the duties listed for each kind of holding. The rule of one stall per pair appears under the 30-acre tenants. The survey gives a separate list for twelve villagers with smaller plots. It says nothing there about booths.",
      "depictionLabel": "Reconstruction · The Boldon Book",
      "facts": [
        "The Bishop of Durham’s estate survey dates to 1183.",
        "It lists 22 tenants at Boldon with 30 acres each.",
        "One booth per pair adds up to eleven booths owed by that group.",
        "Twelve cottagers with 12 acres each owed two days of work in most weeks."
      ],
      "lessonIds": [
        "lesson.europe.lords-churches-and-towns"
      ],
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref4",
        "source.wh76.ref2",
        "source.wh76.ref3"
      ],
      "mediaId": "media.wh76.hero",
      "unlockLessonId": "lesson.europe.lords-churches-and-towns",
      "recallPrompt": "Boldon had twelve cottagers too. Could you count on six more stalls for the fair? What would you check first?"
    }
  ],
  "media": [
    {
      "id": "media.wh76.hero",
      "locator": mediaLocator('media.wh76.hero'),
      "alt": "Two workers in blue and rust-colored tunics tilt a wooden booth frame upright in the dawn light. Empty stalls and a cart stand behind them.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Boldon Book",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/europe-lords-churches-and-towns.md#image-lifecycle"
    }
  ]
};
