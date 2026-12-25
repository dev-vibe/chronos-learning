import type { AuthoredContentModule } from '../assemble';

export const wh83Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.mongols.conquest-and-exchange",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Mongol Empire: Conquest and Exchange",
      "masthead": "1206–1368 CE",
      "place": "The Mongol Empire, from East Asia to Baghdad and Iran",
      "chronology": {
        "startYear": 1206,
        "endYear": 1368,
        "display": "1206–1368 CE",
        "approximate": false
      },
      "significance": "How did an army that wrecked cities make it easier for some people to travel?",
      "learningOutcome": "Mongol rulers used violence to build an empire and organized routes that carried orders, goods and skilled people over immense distances.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh83.story1",
          "heading": "An order changes horses",
          "purpose": "The next town is days away, and your horse is tiring.",
          "modules": [
            {
              "id": "module.wh83.story1",
              "type": "prose",
              "body": "Imagine riding across the grasslands with an urgent order from a Mongol ruler. The next town is days away, and your horse is tiring. Then you see a station where another horse is waiting. You can leave the exhausted animal behind, take the fresh one and keep going.",
              "claimIds": [
                "claim.wh83.story1"
              ],
              "sourceIds": [
                "source.wh83.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh83.story2",
          "heading": "Building an empire by force",
          "purpose": "In the early 1200s Genghis Khan brought the Mongols together under his rule.",
          "modules": [
            {
              "id": "module.wh83.story2",
              "type": "prose",
              "body": "In the early 1200s Genghis Khan brought the Mongols together under his rule. He and his successors sent armies far beyond the grasslands of their homeland. In 1258 his grandson Hülegü led the force that took Baghdad. The conquerors killed many inhabitants and ended the rule of the Abbasid caliphs in the city.",
              "claimIds": [
                "claim.wh83.story2"
              ],
              "sourceIds": [
                "source.wh83.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh83.story3",
          "heading": "Keeping distant rulers in touch",
          "purpose": "An empire reaching from East Asia into lands around Baghdad needed more than fast horses.",
          "modules": [
            {
              "id": "module.wh83.story3",
              "type": "prose",
              "body": "An empire reaching from East Asia into lands around Baghdad needed more than fast horses. It needed people to feed them and keep them ready. The Mongols organized a [[relay]], a chain of stations spaced along important routes. Official messengers could find food and shelter as well as fresh mounts.",
              "claimIds": [
                "claim.wh83.story3"
              ],
              "sourceIds": [
                "source.wh83.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh83.story4",
          "heading": "Merchants use the stations",
          "purpose": "Mongol rulers wanted goods from places far apart.",
          "modules": [
            {
              "id": "module.wh83.story4",
              "type": "prose",
              "body": "Mongol rulers wanted goods from places far apart. Some merchants gained access to the same network. A trader who could count on a meal and a place to sleep along the road had fewer supplies to carry from the start. A good route could bring customers within reach who once seemed impossibly far away.",
              "claimIds": [
                "claim.wh83.story4"
              ],
              "sourceIds": [
                "source.wh83.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh83.story5",
          "heading": "Patterns travel to Iran",
          "purpose": "Artists in Mongol Iran began using designs familiar in China.",
          "modules": [
            {
              "id": "module.wh83.story5",
              "type": "prose",
              "body": "Artists in Mongol Iran began using designs familiar in China. Ideas could travel on the objects merchants carried. Skilled people traveled too, sometimes because conquerors ordered them to work far from home. A beautiful object could be the result of a meeting between craftspeople who had very little choice about where they met.",
              "claimIds": [
                "claim.wh83.story5"
              ],
              "sourceIds": [
                "source.wh83.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh83.think",
          "heading": "Your turn",
          "purpose": "Carrying extra food and supplies for the journey could take space away from goods.",
          "modules": [
            {
              "id": "module.wh83.think1",
              "type": "prompt",
              "promptId": "prompt.wh83.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh83.think2",
              "type": "prompt",
              "promptId": "prompt.wh83.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh83.word1",
          "label": "relay",
          "kind": "word",
          "primarySectionId": "section.wh83.story3",
          "definition": "A network where messengers could get supplies or change horses during a journey.",
          "gloss": "chain of stops for messengers",
          "featured": true,
          "claimIds": [
            "claim.wh83.story3"
          ],
          "sourceIds": [
            "source.wh83.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh83.story1",
        "section.wh83.story2",
        "section.wh83.story3",
        "section.wh83.story4",
        "section.wh83.story5",
        "section.wh83.think"
      ],
      "claimIds": [
        "claim.wh83.story1",
        "claim.wh83.story2",
        "claim.wh83.story3",
        "claim.wh83.story4",
        "claim.wh83.story5"
      ],
      "sourceIds": [
        "source.wh83.ref1",
        "source.wh83.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh83.read",
        "prompt.wh83.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh83.story1",
      "statement": "The next town is days away, and your horse is tiring.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh83.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh83.story2",
      "statement": "In the early 1200s Genghis Khan brought the Mongols together under his rule.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh83.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh83.story3",
      "statement": "An empire reaching from East Asia into lands around Baghdad needed more than fast horses.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh83.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh83.story4",
      "statement": "Mongol rulers wanted goods from places far apart.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh83.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh83.story5",
      "statement": "Artists in Mongol Iran began using designs familiar in China.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh83.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh83.ref1",
      "title": "The Legacy of Genghis Khan",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/the-legacy-of-genghis-khan",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Hülegü’s conquests and transfer of craftsmen. Baghdad and artistic exchange. Objects alone cannot give an artisan’s route.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh83.ref2",
      "title": "Mongols in World History",
      "publisher": "Columbia University, Asia for Educators",
      "url": "https://afe.easia.columbia.edu/mongols/history/history4_a.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Merchants and postal stations. Supplies and original purpose of relays. General account, not an access register.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh83.read",
      "lessonId": "lesson.mongols.conquest-and-exchange",
      "kind": "supported-selection",
      "required": true,
      "question": "How did relay stations help rulers send orders across the empire?",
      "hint": "Look again at “Keeping distant rulers in touch”. What had to be ready when a rider arrived?",
      "explanation": "A chain of stations let messengers keep moving while their earlier horses rested.",
      "options": [
        {
          "label": "Riders could trade tired horses for rested ones.",
          "feedback": "A chain of stations let messengers keep moving while their earlier horses rested.",
          "id": "option.wh83.choice1"
        },
        {
          "label": "Merchants took every order to the nearest market.",
          "feedback": "Look again at “Keeping distant rulers in touch”. What had to be ready when a rider arrived?",
          "id": "option.wh83.choice2"
        },
        {
          "label": "Riders could finish a trip without stopping anywhere.",
          "feedback": "Look again at “Keeping distant rulers in touch”. What had to be ready when a rider arrived?",
          "id": "option.wh83.choice3"
        }
      ],
      "bestOptionId": "option.wh83.choice1"
    },
    {
      "id": "prompt.wh83.apply",
      "lessonId": "lesson.mongols.conquest-and-exchange",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a merchant has to use a road with no stations. What might leave less room for goods to sell?",
      "hint": "Look again at “Merchants use the stations”. Think about what a station could supply on the way.",
      "explanation": "Carrying extra food and supplies for the journey could take space away from goods."
    }
  ]
};
