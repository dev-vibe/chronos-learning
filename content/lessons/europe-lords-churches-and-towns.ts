import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "Before the first customer could buy anything at the fair of St Cuthbert, somebody had to put up the stalls.",
          "modules": [
            {
              "id": "module.wh76.story1",
              "type": "prose",
              "body": "Before the first customer could buy anything at the fair of St Cuthbert, somebody had to put up the stalls. In the English village of Boldon in 1183, certain villagers knew exactly whose job that was. Each pair of them owed the bishop one stall. He also had a claim on some of their oats and eggs.",
              "claimIds": [
                "claim.wh76.story1"
              ],
              "sourceIds": [
                "source.wh76.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh76.story2",
          "heading": "The bishop’s records",
          "purpose": "The bishop was a church leader and a great landowner.",
          "modules": [
            {
              "id": "module.wh76.story2",
              "type": "prose",
              "body": "The bishop was a church leader and a great landowner. People who held land from him were his [[tenants]]. An account of his estates lists what went with each holding. Along with goods from the farm, some tenants owed work on particular days. Putting up a stall could count in place of another job.",
              "claimIds": [
                "claim.wh76.story2"
              ],
              "sourceIds": [
                "source.wh76.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh76.story3",
          "heading": "Grain in a French town",
          "purpose": "Across the English Channel, the people of a French town called Lorris had a different set of rules.",
          "modules": [
            {
              "id": "module.wh76.story3",
              "type": "prose",
              "body": "Across the English Channel, the people of a French town called Lorris had a different set of rules. Measuring grain usually cost money. In 1155 the king granted townspeople the right to bring in grain they’d grown by their own labor without paying the measuring fee. A farmer selling a harvest could keep a little more.",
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
          "purpose": "The grant at Lorris still required people to help carry the king’s wine twice a year.",
          "modules": [
            {
              "id": "module.wh76.story4",
              "type": "prose",
              "body": "There was another line in the grant at Lorris. Twice a year people still had to help carry the king’s wine. Keeping a cart and animals ready for that trip might take time away from a family’s own business. The same document that saved them money on grain claimed some of their working time.",
              "claimIds": [
                "claim.wh76.story4"
              ],
              "sourceIds": [
                "source.wh76.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh76.story5",
          "heading": "Who travels for free?",
          "purpose": "In St Omer, merchants could join a group called a guild.",
          "modules": [
            {
              "id": "module.wh76.story5",
              "type": "prose",
              "body": "In St Omer, merchants could join a group called a guild. Some privileges saved its members tolls, the fees people paid to pass through a place. Where a member lived mattered too. A traveler heading for a fair needed to know more than the road. Local rules could change the cost of a trip from town to town.",
              "claimIds": [
                "claim.wh76.story5"
              ],
              "sourceIds": [
                "source.wh76.ref3"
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
            "source.wh76.ref1"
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
        "claim.wh76.story5"
      ],
      "sourceIds": [
        "source.wh76.ref1",
        "source.wh76.ref2",
        "source.wh76.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh76.read",
        "prompt.wh76.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh76.story1",
      "statement": "Before the first customer could buy anything at the fair of St Cuthbert, somebody had to put up the stalls.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.story2",
      "statement": "The bishop was a church leader and a great landowner.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.story3",
      "statement": "Across the English Channel, the people of a French town called Lorris had a different set of rules.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.story4",
      "statement": "The grant at Lorris still required people to help carry the king’s wine twice a year.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh76.story5",
      "statement": "In St Omer, merchants could join a group called a guild.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh76.ref3"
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Chapter section X, Boldon Book, 1183, village entry at p. 69. Translated estate survey with booth duty. Older editorial wording warrants a manuscript check for quotations.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh76.ref2",
      "title": "Charter of Lorris",
      "publisher": "Fordham Medieval Sourcebook",
      "url": "https://sourcebooks.fordham.edu/source/lorris.asp",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Lorris 1155, clauses 1–6 and 15. Grain, tolls and cartage. Royal grant applies to named residents.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh76.ref3",
      "title": "William Clito, Charter for the Town of St Omer",
      "publisher": "Fordham Medieval Sourcebook",
      "url": "https://sourcebooks.fordham.edu/source/1127stomer.asp",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. St Omer 1127, clauses 5–7. Guild and residence qualifications. Some privileges are prospective.",
      "reviewStatus": "review-required"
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
  ]
};
