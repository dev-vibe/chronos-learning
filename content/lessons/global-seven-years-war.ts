import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "In 1763 Britain handed France an island that British forces had fought to capture.",
          "modules": [
            {
              "id": "module.wh112.story1",
              "type": "prose",
              "body": "In 1763 Britain handed France an island that British forces had fought to capture. Guadeloupe, in the Caribbean, produced sugar that sold for good money in Europe. Enslaved people did the exhausting work of growing and processing it. Why would a government that had spent a fortune on war give up such a valuable prize?",
              "claimIds": [
                "claim.wh112.story1"
              ],
              "sourceIds": [
                "source.wh112.ref2",
                "source.wh112.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh112.story2",
          "heading": "Britain pays for victory",
          "purpose": "Fighting in North America had begun in 1754.",
          "modules": [
            {
              "id": "module.wh112.story2",
              "type": "prose",
              "body": "Fighting in North America had begun in 1754. Britain and France were competing over territory where Indigenous nations pursued interests of their own. British leader William Pitt poured money into the war and encouraged the colonies to raise more troops. British forces took Quebec and then Montreal, putting French Canada in Britain's hands as well.",
              "claimIds": [
                "claim.wh112.story2"
              ],
              "sourceIds": [
                "source.wh112.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh112.story3",
          "heading": "Counting the cost of sugar",
          "purpose": "In 1760 a writer arguing for keeping Canada instead of Guadeloupe asked readers to count more than sugar profits.",
          "modules": [
            {
              "id": "module.wh112.story3",
              "type": "prose",
              "body": "In 1760 a writer arguing for keeping Canada instead of Guadeloupe asked readers to count more than sugar profits. Who would pay for the soldiers and ships to defend another island? The writer had picked a side in a live argument. People were debating what victory should look like while the fighting was still going on.",
              "claimIds": [
                "claim.wh112.story3"
              ],
              "sourceIds": [
                "source.wh112.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh112.story4",
          "heading": "A treaty from Canada to Bengal",
          "purpose": "In the Treaty of Paris, Britain kept Canada and returned Guadeloupe.",
          "modules": [
            {
              "id": "module.wh112.story4",
              "type": "prose",
              "body": "In the Treaty of Paris, Britain kept Canada and returned Guadeloupe. On the coast of West Africa, France gave up claims to forts along the Senegal River. In Bengal, in South Asia, the French got trading posts back but agreed to keep troops and [[fortifications]] out. Merchants could return on terms that sharply limited French military power.",
              "claimIds": [
                "claim.wh112.story4"
              ],
              "sourceIds": [
                "source.wh112.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh112.story5",
          "heading": "A bill still to pay",
          "purpose": "A treaty signed by European rulers could hardly make every nation living on the lands they claimed accept their decisions.",
          "modules": [
            {
              "id": "module.wh112.story5",
              "type": "prose",
              "body": "A treaty signed by European rulers could hardly make every nation living on the lands they claimed accept their decisions. And for Britain, winning new territory brought new expenses on top of an enormous war debt. When British leaders asked colonists in North America to help pay, another argument began over who had the right to collect that money.",
              "claimIds": [
                "claim.wh112.story5"
              ],
              "sourceIds": [
                "source.wh112.ref1",
                "source.wh112.ref2"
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
        "claim.wh112.story5"
      ],
      "sourceIds": [
        "source.wh112.ref1",
        "source.wh112.ref2",
        "source.wh112.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh112.read",
        "prompt.wh112.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh112.story1",
      "statement": "In 1763 Britain handed France an island that British forces had fought to capture.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref2",
        "source.wh112.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.story2",
      "statement": "Fighting in North America had begun in 1754.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.story3",
      "statement": "In 1760 a writer arguing for keeping Canada instead of Guadeloupe asked readers to count more than sugar profits.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.story4",
      "statement": "In the Treaty of Paris, Britain kept Canada and returned Guadeloupe.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh112.story5",
      "statement": "A treaty signed by European rulers could hardly make every nation living on the lands they claimed accept their decisions.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh112.ref1",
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §4.5 Pitt’s funding, Quebec, Montreal and the debt paragraph. Military spending and postwar tensions. North American emphasis.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh112.ref2",
      "title": "Avalon Project - Treaty of Paris 1763",
      "publisher": "Yale Law School, Avalon Project",
      "url": "https://avalon.law.yale.edu/18th_Century/paris763.asp",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Treaty of Paris, 1763, Articles IV, VIII, X and XI. Terms for Canada, islands, Senegal and East Indies. Diplomatic terms alone cannot recover local experiences.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh112.ref3",
      "title": "The Canada Pamphlet, 1760",
      "publisher": "Library of Congress, collected works of Benjamin Franklin",
      "url": "https://tile.loc.gov/storage-services/service/rbc/rbc0001/2018/2018toner31550v4/2018toner31550v4.pdf#page=97",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Section 8, p. 79, on the cost of retaining Guadeloupe. A contemporary argument about sugar and the costs of occupation. The author advocated one choice and did not speak for the negotiating parties.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh112.read",
      "lessonId": "lesson.global.seven-years-war",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did a writer argue that keeping Guadeloupe could be costly for Britain?",
      "hint": "Look again at “Counting the cost of sugar”. What would still cost money after the fighting ended?",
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
  ]
};
