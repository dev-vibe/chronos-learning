import type { AuthoredContentModule } from '../assemble';

export const wh85Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.ottomans.frontier-to-empire",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Ottoman Rise",
      "masthead": "c. 1299–1453 CE",
      "place": "Northwestern Anatolia, the Balkans and Constantinople",
      "chronology": {
        "startYear": 1299,
        "endYear": 1453,
        "display": "c. 1299–1453 CE",
        "approximate": true
      },
      "significance": "How did a small frontier ruling family gain the means to besiege such a well-defended city?",
      "learningOutcome": "Ottoman rulers gained bases on both sides of the straits, drew troops from conquered lands and combined ships, engineering and artillery to take Constantinople.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh85.story1",
          "heading": "Ships on a hillside",
          "purpose": "In the spring of 1453, defenders of Constantinople had a good reason to feel safe along one stretch of their walls.",
          "modules": [
            {
              "id": "module.wh85.story1",
              "type": "prose",
              "body": "In the spring of 1453, defenders of Constantinople had a good reason to feel safe along one stretch of their walls. A heavy barrier blocked the entrance to their harbor, the Golden Horn. Enemy ships would have to get through it first. Then the Ottoman army started moving ships over the hills.",
              "claimIds": [
                "claim.wh85.story1"
              ],
              "sourceIds": [
                "source.wh85.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh85.story2",
          "heading": "Crossing into Europe",
          "purpose": "A century and a half earlier, the Ottoman ruling family had controlled a small territory in northwestern Anatolia.",
          "modules": [
            {
              "id": "module.wh85.story2",
              "type": "prose",
              "body": "A century and a half earlier, the Ottoman ruling family had controlled a small territory in northwestern Anatolia. In 1354 the Ottomans gained a [[foothold]] at Gallipoli, on the European side of a narrow waterway. Now they had a base for moving soldiers across the water and threatening ships sailing toward Constantinople.",
              "claimIds": [
                "claim.wh85.story2"
              ],
              "sourceIds": [
                "source.wh85.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh85.story3",
          "heading": "Troops from conquered lands",
          "purpose": "As Ottoman rulers advanced through the Balkans, they sometimes let local rulers keep their positions in exchange for service.",
          "modules": [
            {
              "id": "module.wh85.story3",
              "type": "prose",
              "body": "As Ottoman rulers advanced through the Balkans, they sometimes let local rulers keep their positions in exchange for service. At the battle of Nicopolis in 1396, Serbian troops helped the Ottomans defeat an army of European crusaders. A ruler who wanted to keep his lands could find himself fighting for a more powerful neighbor.",
              "claimIds": [
                "claim.wh85.story3"
              ],
              "sourceIds": [
                "source.wh85.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh85.story4",
          "heading": "The city holds out",
          "purpose": "Even a force that could win a great battle in the open had trouble taking Constantinople.",
          "modules": [
            {
              "id": "module.wh85.story4",
              "type": "prose",
              "body": "Even a force that could win a great battle in the open had trouble taking Constantinople. Thick walls protected the city on land. Ships could bring supplies by sea. An earlier Ottoman attempt to cut the city off had failed. In 1453 Sultan Mehmed brought cannon to batter the walls and ships to close the sea routes.",
              "claimIds": [
                "claim.wh85.story4"
              ],
              "sourceIds": [
                "source.wh85.ref1",
                "source.wh85.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh85.story5",
          "heading": "A second front opens",
          "purpose": "Mehmed’s men hauled vessels over land and launched them inside the Golden Horn, beyond the barrier.",
          "modules": [
            {
              "id": "module.wh85.story5",
              "type": "prose",
              "body": "Mehmed’s men hauled vessels over land and launched them inside the Golden Horn, beyond the barrier. The defenders now had another stretch of wall to guard while cannon continued pounding the land defenses. In May Ottoman troops broke into the city. Constantinople, the capital of the eastern Roman Empire for centuries, became an Ottoman capital.",
              "claimIds": [
                "claim.wh85.story5"
              ],
              "sourceIds": [
                "source.wh85.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh85.think",
          "heading": "Your turn",
          "purpose": "Moving guards to the harbor would leave fewer people to defend the walls under cannon fire.",
          "modules": [
            {
              "id": "module.wh85.think1",
              "type": "prompt",
              "promptId": "prompt.wh85.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh85.think2",
              "type": "prompt",
              "promptId": "prompt.wh85.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh85.word1",
          "label": "foothold",
          "kind": "word",
          "primarySectionId": "section.wh85.story2",
          "definition": "A secure place from which a group can reach farther into a new area.",
          "gloss": "small but useful base",
          "featured": true,
          "claimIds": [
            "claim.wh85.story2"
          ],
          "sourceIds": [
            "source.wh85.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh85.story1",
        "section.wh85.story2",
        "section.wh85.story3",
        "section.wh85.story4",
        "section.wh85.story5",
        "section.wh85.think"
      ],
      "claimIds": [
        "claim.wh85.story1",
        "claim.wh85.story2",
        "claim.wh85.story3",
        "claim.wh85.story4",
        "claim.wh85.story5"
      ],
      "sourceIds": [
        "source.wh85.ref1",
        "source.wh85.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh85.read",
        "prompt.wh85.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh85.story1",
      "statement": "In the spring of 1453, defenders of Constantinople had a good reason to feel safe along one stretch of their walls.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.story2",
      "statement": "A century and a half earlier, the Ottoman ruling family had controlled a small territory in northwestern Anatolia.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.story3",
      "statement": "As Ottoman rulers advanced through the Balkans, they sometimes let local rulers keep their positions in exchange for service.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.story4",
      "statement": "Even a force that could win a great battle in the open had trouble taking Constantinople.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref1",
        "source.wh85.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.story5",
      "statement": "Mehmed’s men hauled vessels over land and launched them inside the Golden Horn, beyond the barrier.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh85.ref1",
      "title": "17.1 The Ottomans and the Mongols",
      "publisher": "OpenStax, World History I",
      "url": "https://openstax.org/books/world-history-volume-1/pages/17-1-the-ottomans-and-the-mongols",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §17.1 Gallipoli, Nicopolis and failed blockade. Bases, vassal troops and reversals. Later battle art offers a retrospective view.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh85.ref2",
      "title": "1453: The Fall of Constantinople",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/1180/1453-the-fall-of-constantinople/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. City defenses and harbor boom maneuver. Siege geography and portage. Narrative details and numbers require caution.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh85.read",
      "lessonId": "lesson.ottomans.frontier-to-empire",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Mehmed send ships over land?",
      "hint": "Look again at “Ships on a hillside”. What kept the ships from entering by water?",
      "explanation": "Going around the barrier opened a new place for Ottoman ships to threaten the city.",
      "options": [
        {
          "label": "To escape the defenders’ ships inside the city.",
          "feedback": "Look again at “Ships on a hillside”. What kept the ships from entering by water?",
          "id": "option.wh85.choice3"
        },
        {
          "label": "To get into the harbor behind its barrier.",
          "feedback": "Going around the barrier opened a new place for Ottoman ships to threaten the city.",
          "id": "option.wh85.choice1"
        },
        {
          "label": "To carry cannon all the way to Gallipoli.",
          "feedback": "Look again at “Ships on a hillside”. What kept the ships from entering by water?",
          "id": "option.wh85.choice2"
        }
      ],
      "bestOptionId": "option.wh85.choice1"
    },
    {
      "id": "prompt.wh85.apply",
      "lessonId": "lesson.ottomans.frontier-to-empire",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you command the city guards when enemy ships appear inside the harbor. Why would moving soldiers there be a difficult choice?",
      "hint": "Look again at “A second front opens”. What was happening at the walls facing land?",
      "explanation": "Moving guards to the harbor would leave fewer people to defend the walls under cannon fire."
    }
  ]
};
