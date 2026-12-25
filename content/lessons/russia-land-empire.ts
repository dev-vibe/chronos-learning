import type { AuthoredContentModule } from '../assemble';

export const wh105Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.russia.land-empire",
      "status": "draft",
      "legacyAliases": [],
      "title": "Russia Becomes a Eurasian Land Empire",
      "masthead": "c. 1550–1800 CE",
      "place": "The Lena River in Siberia",
      "chronology": {
        "startYear": 1550,
        "endYear": 1800,
        "display": "c. 1550–1800 CE",
        "approximate": true
      },
      "significance": "What would a hunter have to do when the tsar demanded furs every year?",
      "learningOutcome": "Russian forces built a chain of river forts across Siberia and used tribute, bargaining and violence to turn hunting grounds into imperial territory.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh105.story1",
          "heading": "The commander's extraordinary list",
          "purpose": "In September 1633 a Russian commander sent the tsar a report from Siberia.",
          "modules": [
            {
              "id": "module.wh105.story1",
              "type": "prose",
              "body": "In September 1633 a Russian commander sent the tsar a report from Siberia. Petr Beketov listed 2,471 sable pelts. He also counted coats and even a fox pup. Then there were the people his men had taken hostage. Why would a report about furs include battles and prisoners?",
              "claimIds": [
                "claim.wh105.story1"
              ],
              "sourceIds": [
                "source.wh105.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh105.story2",
          "heading": "A river into Sakha country",
          "purpose": "In the enormous forests east of the Ural Mountains, rivers gave Russian forces a way to travel and carry supplies.",
          "modules": [
            {
              "id": "module.wh105.story2",
              "type": "prose",
              "body": "In the enormous forests east of the Ural Mountains, rivers gave Russian forces a way to travel and carry supplies. They put up wooden forts as they went. On the Lena River they entered the country of the Sakha. Beketov expected people there to swear loyalty to a ruler living thousands of miles away.",
              "claimIds": [
                "claim.wh105.story2"
              ],
              "sourceIds": [
                "source.wh105.ref1",
                "source.wh105.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh105.story3",
          "heading": "A price for peace",
          "purpose": "The soft dark fur of the sable sold for high prices in distant markets.",
          "modules": [
            {
              "id": "module.wh105.story3",
              "type": "prose",
              "body": "The soft dark fur of the sable sold for high prices in distant markets. A hunter could trade a pelt for something useful. Russian commanders demanded furs every year as a payment called [[yasak]]. The commander could take a relative hostage to make sure a hunter delivered. For families facing that threat, walking away from a bad deal cost far more than lost trade.",
              "claimIds": [
                "claim.wh105.story3"
              ],
              "sourceIds": [
                "source.wh105.ref1",
                "source.wh105.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh105.story4",
          "heading": "What it cost to hunt",
          "purpose": "A sable is a small animal in a very large forest.",
          "modules": [
            {
              "id": "module.wh105.story4",
              "type": "prose",
              "body": "A sable is a small animal in a very large forest. Finding enough animals, catching them and preparing their skins took time. A hunter away from home chasing an extra payment of furs had fewer days to spend getting food for the family. The list never says how much food families had left.",
              "claimIds": [
                "claim.wh105.story4"
              ],
              "sourceIds": [
                "source.wh105.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh105.story5",
          "heading": "An order meets resistance",
          "purpose": "Beketov describes questioning a captured leader about why he had resisted the tsar.",
          "modules": [
            {
              "id": "module.wh105.story5",
              "type": "prose",
              "body": "Some Sakha fought back. Beketov describes questioning a captured leader about why he had resisted the tsar. According to Beketov, the man said his people had never even heard of that ruler. The report was meant for the tsar himself. Yet there in its pages is a reminder of how much work and violence it took to make his orders matter on the Lena.",
              "claimIds": [
                "claim.wh105.story5"
              ],
              "sourceIds": [
                "source.wh105.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh105.think",
          "heading": "Your turn",
          "purpose": "Ask whether the hunter could refuse the deal or had to make a yearly payment under threat.",
          "modules": [
            {
              "id": "module.wh105.think1",
              "type": "prompt",
              "promptId": "prompt.wh105.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh105.think2",
              "type": "prompt",
              "promptId": "prompt.wh105.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh105.word1",
          "label": "yasak",
          "kind": "word",
          "primarySectionId": "section.wh105.story3",
          "definition": "A payment demanded by Russian rulers from Indigenous communities, often collected in furs.",
          "gloss": "tribute owed to the tsar",
          "featured": true,
          "claimIds": [
            "claim.wh105.story3"
          ],
          "sourceIds": [
            "source.wh105.ref1",
            "source.wh105.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh105.story1",
        "section.wh105.story2",
        "section.wh105.story3",
        "section.wh105.story4",
        "section.wh105.story5",
        "section.wh105.think"
      ],
      "claimIds": [
        "claim.wh105.story1",
        "claim.wh105.story2",
        "claim.wh105.story3",
        "claim.wh105.story4",
        "claim.wh105.story5"
      ],
      "sourceIds": [
        "source.wh105.ref1",
        "source.wh105.ref2",
        "source.wh105.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh105.read",
        "prompt.wh105.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh105.story1",
      "statement": "In September 1633 a Russian commander sent the tsar a report from Siberia.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.story2",
      "statement": "In the enormous forests east of the Ural Mountains, rivers gave Russian forces a way to travel and carry supplies.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref1",
        "source.wh105.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.story3",
      "statement": "The soft dark fur of the sable sold for high prices in distant markets.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref1",
        "source.wh105.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.story4",
      "statement": "A sable is a small animal in a very large forest.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.story5",
      "statement": "Beketov describes questioning a captured leader about why he had resisted the tsar.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh105.ref1",
      "title": "Siberian expansion and the Beketov expedition",
      "publisher": "University of California Press",
      "url": "https://content.ucpress.edu/chapters/12780.ch02.pdf#page=16",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Chapter 2, Beketov report of 6 September 1633, notes 13–14. Itemized tribute, battles and hostages. Commander reporting his achievements.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh105.ref2",
      "title": "The Siberian “Soft Gold” Rush",
      "publisher": "University of Texas at Austin",
      "url": "https://laits.utexas.edu/cairo/files/ExplorersTradersImmigrantsFull.pdf#page=72",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Forts, yasak and relatives held hostage. Recurring coercion and resistance. Regional survey uses dated terminology.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh105.ref3",
      "title": "Evolving Language Contact and Multilingualism in Northeastern Russia",
      "publisher": "Jessica Kantarovich, Russia in Asia",
      "url": "https://www.asc.ohio-state.edu/kantarovich.3/russia_in_asia.pdf#page=1",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Chapter 11, opening account of sable hunting. Time diverted from subsistence and language contact. Regional interpretation.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh105.read",
      "lessonId": "lesson.russia.land-empire",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Russian commanders hold some hunters' relatives hostage?",
      "hint": "Look again at “A price for peace”. What did a family risk if a hunter refused to pay?",
      "explanation": "The danger to relatives could force a hunter to deliver furs even without agreeing to a sale.",
      "options": [
        {
          "label": "They needed guides to show buyers the route to Europe.",
          "feedback": "Look again at “A price for peace”. What did a family risk if a hunter refused to pay?",
          "id": "option.wh105.choice2"
        },
        {
          "label": "They offered visiting families a place to store food.",
          "feedback": "Look again at “A price for peace”. What did a family risk if a hunter refused to pay?",
          "id": "option.wh105.choice3"
        },
        {
          "label": "They could pressure hunters to bring furs each year.",
          "feedback": "The danger to relatives could force a hunter to deliver furs even without agreeing to a sale.",
          "id": "option.wh105.choice1"
        }
      ],
      "bestOptionId": "option.wh105.choice1"
    },
    {
      "id": "prompt.wh105.apply",
      "lessonId": "lesson.russia.land-empire",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Two hunters each hand over a sable skin. What would you ask to learn which hunter was paying yasak? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A price for peace”. I would ask whether the hunter…",
      "explanation": "Ask whether the hunter could refuse the deal or had to make a yearly payment under threat."
    }
  ]
};
