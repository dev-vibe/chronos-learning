import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh112Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.global.seven-years-war",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Seven Years' War: A Global Imperial Conflict",
      "masthead": "1754–1763 CE",
      "place": "Canada, Guadeloupe, Senegal and Bengal",
      "chronology": {
        "startYear": 1754,
        "endYear": 1763,
        "display": "1754–1763 CE",
        "approximate": false
      },
      "significance": "Why would a winner give up an island it fought to capture?",
      "learningOutcome": "Britain and France bargained over positions around the globe, then faced the cost of the armies and fleets that had made those bargains possible.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh112.story1",
          "heading": "A prize handed back",
          "purpose": "Ask why Britain would surrender a prize that was already shipping sugar to London.",
          "modules": [
            {
              "id": "module.wh112.story1",
              "type": "prose",
              "body": "Picture a barrel of sugar rolling toward a boat in Guadeloupe, a Caribbean island. Above the waterfront at Basse-Terre stands Fort Royal. British troops captured it from France in 1759.\n\nThe island’s French plantation owners kept their land. They bought more enslaved Africans from British traders, forced them to work on the plantations and sold sugar to London.\n\nBy 1763, Britain had the fort and a thriving sugar trade. Why agree to give the island back?",
              "claimIds": [
                "claim.wh112.story1"
              ],
              "sourceIds": [
                "source.wh112.ref2",
                "source.wh112.ref4",
                "source.wh112.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh112.story2",
          "heading": "Britain pays for victory",
          "purpose": "Connect the Caribbean expedition to the fighting in North America and the cost of raising troops.",
          "modules": [
            {
              "id": "module.wh112.story2",
              "type": "prose",
              "body": "The first shots of this conflict came far from any sugar island. In 1754, British and French forces clashed over land in the Ohio River valley, where Indigenous nations had their own claims and alliances. The Seven Years’ War in Europe began two years later.\n\nBritish leader William Pitt pushed for more money to win the war. Young men in the colonies could earn cash just for joining the army. Britain also sent ships and 6,000 troops to attack French islands in the Caribbean.\n\nBritish forces took Quebec in 1759 and Montreal in 1760. Now Britain held both Guadeloupe and French Canada.",
              "claimIds": [
                "claim.wh112.story2"
              ],
              "sourceIds": [
                "source.wh112.ref1",
                "source.wh112.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh112.story3",
          "heading": "Counting the cost of sugar",
          "purpose": "Distinguish money from sugar sales from the cost of defending the island.",
          "modules": [
            {
              "id": "module.wh112.story3",
              "type": "prose",
              "body": "Imagine a choice between keeping Canada and keeping Guadeloupe. Supporters of the island had an impressive number on their side. They predicted Britain could export £300,000 worth of sugar.\n\nIn 1760, a writer who favored keeping Canada asked where that money would go. Follow the barrel. A buyer pays for the sugar. The writer expected French plantation owners to pocket most of the profit. Who pays for the soldiers in the fort and the ships guarding the coast? Britain does.\n\nThat was one argument in a public debate. What did the negotiators actually agree to?",
              "claimIds": [
                "claim.wh112.story3"
              ],
              "sourceIds": [
                "source.wh112.ref3",
                "source.wh112.ref4",
                "source.wh112.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh112.story4",
          "heading": "A treaty from Canada to Bengal",
          "purpose": "Compare the rights to rule, trade and defend places in the peace agreement.",
          "modules": [
            {
              "id": "module.wh112.story4",
              "type": "prose",
              "body": "In February 1763, the Treaty of Paris set the terms of peace across several continents. Britain kept Canada and agreed to return Guadeloupe to France, right down to its forts. In West Africa, France gave up its claim to forts along the Senegal River.\n\nIn Bengal, in South Asia, French merchants could return to their old trading posts. Could France send soldiers to guard them? The treaty barred France from keeping troops there or building [[fortifications]] such as defensive walls. A warehouse could reopen. A new French fort was out of the question.",
              "claimIds": [
                "claim.wh112.story4"
              ],
              "sourceIds": [
                "source.wh112.ref2"
              ]
            },
            {
              "id": "module.wh112.evidence",
              "type": "knowledge",
              "eyebrow": "Which fort is missing?",
              "title": "Which fort is missing?",
              "body": "Build a map key in your head. Use a flag for territory, a tower for a fort and a crate for a trading post. One French merchant wants to add a new tower beside his crate. Where would the treaty forbid it? Which island should get both a French flag and a tower?",
              "items": [
                {
                  "label": "IV · Canada",
                  "detail": "France gave Britain its claim to Canada, including the territory that went with it."
                },
                {
                  "label": "VIII · Guadeloupe",
                  "detail": "Britain had to hand the island and its strongholds back to France in the condition they were in at capture."
                },
                {
                  "label": "X · Senegal River",
                  "detail": "France gave Britain its rights to the forts and trading posts at Saint-Louis, Podor and Galam."
                },
                {
                  "label": "XI · Bengal",
                  "detail": "Britain returned the trading posts France held at the start of 1749. France could station no troops or build defenses there."
                }
              ],
              "sourceIds": [
                "source.wh112.ref2"
              ],
              "claimIds": [
                "claim.wh112.clue1",
                "claim.wh112.clue2",
                "claim.wh112.clue3",
                "claim.wh112.clue4",
                "claim.wh112.finding"
              ]
            },
            {
              "id": "module.wh112.finding",
              "type": "prose",
              "body": "Give Bengal a French crate alone. Building a fort there would violate Article XI. Guadeloupe gets the French flag and tower together. Along the Senegal River, the towers and crates go to Britain. Canada gets a British flag. A flag shows who claimed a place, but you need the other symbols to tell who could trade or build defenses there.",
              "sourceIds": [
                "source.wh112.ref2"
              ],
              "claimIds": [
                "claim.wh112.clue1",
                "claim.wh112.clue2",
                "claim.wh112.clue3",
                "claim.wh112.clue4",
                "claim.wh112.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh112.story5",
          "heading": "A bill still to pay",
          "purpose": "Show how resistance and the cost of defense shaped the argument over taxes.",
          "modules": [
            {
              "id": "module.wh112.story5",
              "type": "prose",
              "body": "European rulers could sign away their claims on paper. Indigenous nations still controlled much of the land. In 1763, the Odawa leader Pontiac and warriors from several nations surrounded the British fort at Detroit.\n\nBritain had handed back the fort on Guadeloupe, yet it still had about 10,000 soldiers to pay in North America and a huge war debt.\n\nSugar soon came up again. In 1764, Parliament tightened tax collection on molasses, a syrup made from sugar cane. Many colonists wanted to know why a Parliament in which they had no representatives could tax them.",
              "claimIds": [
                "claim.wh112.story5"
              ],
              "sourceIds": [
                "source.wh112.ref1",
                "source.wh112.ref2",
                "source.wh112.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh112.think",
          "heading": "Your turn",
          "purpose": "France agreed to keep soldiers out and to build no forts in Bengal, limiting its military strength.",
          "modules": [
            {
              "id": "module.wh112.think1",
              "type": "prompt",
              "promptId": "prompt.wh112.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh112.think2",
              "type": "prompt",
              "promptId": "prompt.wh112.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh112.word1",
          "label": "fortifications",
          "kind": "word",
          "primarySectionId": "section.wh112.story4",
          "definition": "Walls, forts or other structures built to help people defend a place.",
          "gloss": "defenses against attack",
          "featured": true,
          "claimIds": [
            "claim.wh112.story4"
          ],
          "sourceIds": [
            "source.wh112.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh112.story1",
        "section.wh112.story2",
        "section.wh112.story3",
        "section.wh112.story4",
        "section.wh112.story5",
        "section.wh112.think"
      ],
      "claimIds": [
        "claim.wh112.story1",
        "claim.wh112.story2",
        "claim.wh112.story3",
        "claim.wh112.story4",
        "claim.wh112.story5",
        "claim.wh112.clue1",
        "claim.wh112.clue2",
        "claim.wh112.clue3",
        "claim.wh112.clue4",
        "claim.wh112.finding"
      ],
      "sourceIds": [
        "source.wh112.ref2",
        "source.wh112.ref4",
        "source.wh112.ref5",
        "source.wh112.ref1",
        "source.wh112.ref3",
        "source.wh112.ref6"
      ],
      "mediaIds": [
        "media.wh112.hero"
      ],
      "promptIds": [
        "prompt.wh112.read",
        "prompt.wh112.apply"
      ],
      "heroMediaId": "media.wh112.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "Workers move sugar below Fort Royal at Basse-Terre, Guadeloupe. This reconstruction imagines the waterfront during British occupation, 1759–1763."
    }
  ],
  "claims": [
    {
      "id": "claim.wh112.story1",
      "statement": "Britain agreed in 1763 to return Guadeloupe to France four years after capturing it.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref2",
        "source.wh112.ref4",
        "source.wh112.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.story2",
      "statement": "Britain offered cash to recruits in its North American colonies during the Seven Years’ War.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref1",
        "source.wh112.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.story3",
      "statement": "A 1760 pamphlet favoring Canada questioned who would profit from a predicted £300,000 in sugar exports from Guadeloupe.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref3",
        "source.wh112.ref4",
        "source.wh112.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.story4",
      "statement": "Under the Treaty of Paris, France regained trading posts in Bengal but agreed to station no troops and build no forts there.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.story5",
      "statement": "Britain kept about 10,000 troops in North America after the war.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref1",
        "source.wh112.ref2",
        "source.wh112.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.clue1",
      "statement": "IV · Canada — France gave Britain its claim to Canada, including the territory that went with it.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.clue2",
      "statement": "VIII · Guadeloupe — Britain had to hand the island and its strongholds back to France in the condition they were in at capture.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.clue3",
      "statement": "X · Senegal River — France gave Britain its rights to the forts and trading posts at Saint-Louis, Podor and Galam.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.clue4",
      "statement": "XI · Bengal — Britain returned the trading posts France held at the start of 1749. France could station no troops or build defenses there.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.finding",
      "statement": "Give Bengal a French crate alone. Building a fort there would violate Article XI. Guadeloupe gets the French flag and tower together. Along the Senegal River, the towers and crates go to Britain. Canada gets a British flag. A flag shows who claimed a place, but you need the other symbols to tell who could trade or build defenses there.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh112.ref1",
      "title": "4.5 Wars for Empire - U.S. History",
      "publisher": "OpenStax, U.S. History",
      "url": "https://openstax.org/books/us-history/pages/4-5-wars-for-empire",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax, “The French and Indian War,” paragraphs on the Ohio Company, 1754 outbreak, Indigenous alliances, Pitt’s recruitment bounties and the captures of Quebec and Montreal.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh112.ref2",
      "title": "Avalon Project - Treaty of Paris 1763",
      "publisher": "Yale Law School, Avalon Project",
      "url": "https://avalon.law.yale.edu/18th_Century/paris763.asp",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Yale Law School, preamble and Articles IV, VIII, X and XI. Canada, Guadeloupe’s forts and the eighteen-month business provision, Senegal River posts, and the 1749 baseline and military restrictions in Bengal.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh112.ref3",
      "title": "The Canada Pamphlet, 1760",
      "publisher": "Library of Congress, collected works of Benjamin Franklin",
      "url": "https://tile.loc.gov/storage-services/service/rbc/rbc0001/2018/2018toner31550v4/2018toner31550v4.pdf#page=97",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Library of Congress, collected works, volume IV, section 8, printed pp. 79–82. The writer tests an opponent’s £300,000 export forecast, asks who profits, weighs defense costs and favors Canada.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh112.ref4",
      "title": "1759, Britain’s Year of Victories – Case 13, Guadeloupe",
      "publisher": "1759, Britain’s Year of Victories – Case 13, Guadeloupe",
      "url": "https://clements.umich.edu/exhibit/1759-britains-year-of-victories/case-13/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. University of Michigan, Clements Library. Expedition overview and notes on the Basse-Terre bombardment, Fort Royal views and capitulations. Pitt’s bargaining aim, 6,000 troops, the captured fort and British flag."
    },
    {
      "id": "source.wh112.ref5",
      "title": "“Buccaneers Became Ballet Masters” – The Emergence of New Racial Identities in Saint-Domingue, 1763–1777",
      "publisher": "“Buccaneers Became Ballet Masters” – The Emergence of New Racial Identities in Saint-Domingue, 1763–1777",
      "url": "https://www.bu.edu/historic/conference08/Garrigus.pdf#page=4",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. John D. Garrigus, 2008, pp. 3–4, Guadeloupe discussion before note 4. Planters retained estates, bought enslaved Africans from British merchants and exported sugar to London."
    },
    {
      "id": "source.wh112.ref6",
      "title": "5.1 Confronting the National Debt – U.S. History",
      "publisher": "5.1 Confronting the National Debt – U.S. History",
      "url": "https://openstax.org/books/us-history/pages/5-1-confronting-the-national-debt-the-aftermath-of-the-french-and-indian-war",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax, discussion of Indigenous territorial control, Pontiac at Fort Detroit, 10,000 troops, war debt, Sugar Act enforcement and colonial objections about representation."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh112.read",
      "lessonId": "lesson.global.seven-years-war",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did a writer argue that keeping Guadeloupe could be costly for Britain?",
      "hint": "Look again at “Counting the cost of sugar”.",
      "explanation": "A valuable crop did little to reduce the cost of paying soldiers and keeping ships nearby.",
      "options": [
        {
          "label": "Britain would have to give up all trade with Bengal.",
          "feedback": "Look again at “Counting the cost of sugar”. What would still cost money after the fighting ended?",
          "id": "option.wh112.choice2"
        },
        {
          "label": "Britain would have to close every sugar mill on the island.",
          "feedback": "Look again at “Counting the cost of sugar”. What would still cost money after the fighting ended?",
          "id": "option.wh112.choice3"
        },
        {
          "label": "Britain would have to pay to defend another island.",
          "feedback": "A valuable crop did little to reduce the cost of paying soldiers and keeping ships nearby.",
          "id": "option.wh112.choice1"
        }
      ],
      "bestOptionId": "option.wh112.choice1"
    },
    {
      "id": "prompt.wh112.apply",
      "lessonId": "lesson.global.seven-years-war",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "France got trading posts back in Bengal. How did Britain limit what France could do there? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A treaty from Canada to Bengal”. The French could trade, but…",
      "explanation": "France agreed to keep soldiers out and to build no forts in Bengal, limiting its military strength."
    }
  ],
  "cards": [
    {
      "id": "card.wh112.story",
      "title": "The £300,000 question",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1754,
        "endYear": 1763,
        "display": "1754–1763 CE",
        "approximate": false
      },
      "place": "Canada, Guadeloupe, Senegal and Bengal",
      "significance": "A wartime pamphlet asked readers to follow sugar money from the buyer to the plantation owner.",
      "revealTitle": "The £300,000 question",
      "revealBody": "The writer expected French landowners on Guadeloupe to earn much of the profit. The £300,000 figure was a prediction about sugar sales. Britain would still have to find money to defend the island.",
      "depictionLabel": "Reconstruction · The £300,000 question",
      "facts": [
        "The pamphlet appeared in 1760, three years before the peace treaty.",
        "Its writer favored keeping Canada.",
        "The writer allowed that islanders might spend some of the proceeds on British goods.",
        "The treaty gave Britain’s subjects 18 months to settle business on the returned islands."
      ],
      "lessonIds": [
        "lesson.global.seven-years-war"
      ],
      "sourceIds": [
        "source.wh112.ref2",
        "source.wh112.ref4",
        "source.wh112.ref5",
        "source.wh112.ref1",
        "source.wh112.ref3",
        "source.wh112.ref6"
      ],
      "mediaId": "media.wh112.hero",
      "unlockLessonId": "lesson.global.seven-years-war",
      "recallPrompt": "A sugar merchant promises £300,000 in exports. Whose pockets did a pamphlet writer think the profits would fill?"
    }
  ],
  "media": [
    {
      "id": "media.wh112.hero",
      "locator": mediaLocator('media.wh112.hero'),
      "alt": "Two Black dockworkers roll a large barrel toward a wooden boat. A stone fort overlooks the waterfront, and a three-masted ship waits offshore.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The £300,000 question",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh112.ref2",
        "source.wh112.ref4",
        "source.wh112.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/global-seven-years-war.md#image-lifecycle"
    }
  ]
};
