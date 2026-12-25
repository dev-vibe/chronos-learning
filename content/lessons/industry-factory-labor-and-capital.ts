import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "Harriet Hanson was eleven when the women in her cotton mill went on strike.",
          "modules": [
            {
              "id": "module.wh123.story1",
              "type": "prose",
              "body": "Harriet Hanson was eleven when the women in her cotton mill went on strike. She had a decision to make. The older workers were leaving their machines. Would she walk out too? Back home, her mother depended on the very company the women were fighting.",
              "claimIds": [
                "claim.wh123.story1"
              ],
              "sourceIds": [
                "source.wh123.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh123.story2",
          "heading": "Time belongs to the mill",
          "purpose": "In Lowell, Massachusetts, investors had put their money together to build enormous factories.",
          "modules": [
            {
              "id": "module.wh123.story2",
              "type": "prose",
              "body": "In Lowell, Massachusetts, investors had put their money together to build enormous factories. Inside, rows of machines turned cotton into thread and cloth. The owners needed workers there together, ready to start when the machinery did. Bells told people when to come in and how long they had for meals.",
              "claimIds": [
                "claim.wh123.story2"
              ],
              "sourceIds": [
                "source.wh123.ref1",
                "source.wh123.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh123.story3",
          "heading": "What a bed cost",
          "purpose": "Many young women lived in houses belonging to the mill companies.",
          "modules": [
            {
              "id": "module.wh123.story3",
              "type": "prose",
              "body": "Many young women lived in houses belonging to the mill companies. They paid for [[board]], which covered meals and a place to sleep. Harriet’s mother earned her living running one of these houses. The companies had a say in how much money came out of a worker’s pocket as well as how much went in.",
              "claimIds": [
                "claim.wh123.story3"
              ],
              "sourceIds": [
                "source.wh123.ref1",
                "source.wh123.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh123.story4",
          "heading": "A smaller payday",
          "purpose": "In 1835 Lowell manufacturers published their own figures for what workers earned.",
          "modules": [
            {
              "id": "module.wh123.story4",
              "type": "prose",
              "body": "In 1835 Lowell manufacturers published their own figures for what workers earned. They even listed what women had left after paying for board. Now change just one number. Raise the amount a worker must pay for her room, and she has less to send home, even if she earns exactly the same wages.",
              "claimIds": [
                "claim.wh123.story4"
              ],
              "sourceIds": [
                "source.wh123.ref1",
                "source.wh123.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh123.story5",
          "heading": "The cost of protesting",
          "purpose": "In 1836 workers faced higher charges for board.",
          "modules": [
            {
              "id": "module.wh123.story5",
              "type": "prose",
              "body": "In 1836 workers faced higher charges for board. Harriet joined the walkout. Her mother lost her job. Years later Harriet wrote down the story, remembering how it felt to be a girl among all those women. Other Lowell workers went on to organize around a demand that reached right back to the mill bell. They wanted a shorter working day.",
              "claimIds": [
                "claim.wh123.story5"
              ],
              "sourceIds": [
                "source.wh123.ref1",
                "source.wh123.ref4"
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
            "source.wh123.ref2"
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
        "claim.wh123.story5"
      ],
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref2",
        "source.wh123.ref3",
        "source.wh123.ref4"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh123.read",
        "prompt.wh123.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh123.story1",
      "statement": "Harriet Hanson was eleven when the women in her cotton mill went on strike.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.story2",
      "statement": "In Lowell, Massachusetts, investors had put their money together to build enormous factories.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.story3",
      "statement": "Many young women lived in houses belonging to the mill companies.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.story4",
      "statement": "In 1835 Lowell manufacturers published their own figures for what workers earned.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh123.story5",
      "statement": "In 1836 workers faced higher charges for board.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh123.ref1",
        "source.wh123.ref4"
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Childhood at Tremont and the 1836 walkout. Family circumstances and changing recollection.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh123.ref2",
      "title": "Statistics of Lowell manufactures, January 1, 1835. Compiled from authentic sources.",
      "publisher": "Library of Congress",
      "url": "https://tile.loc.gov/storage-services/service/rbc/rbpe/rbpe05/rbpe056/05601000/05601000.pdf#page=2",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. 1835 broadside, average wages clear of board. Manufacturer totals, no individual wage record.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh123.ref3",
      "title": "Time Table of the Lowell Mills",
      "publisher": "SCORE via ERIC",
      "url": "https://files.eric.ed.gov/fulltext/ED469121.pdf#page=5",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. ED469121, timetable effective October 21, 1851, p. 5. Reproduction of the bells. Some labels unclear.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh123.ref4",
      "title": "The Mill Girls - Lowell National Historical Park (U.S. National Park Service)",
      "publisher": "US National Park Service",
      "url": "https://www.nps.gov/lowe/learn/photosmultimedia/mill_girls.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Huldah J. Stone and the Female Labor Reform Association. Later organizing for shorter hours.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh123.read",
      "lessonId": "lesson.industry.factory-labor-and-capital",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did higher charges for board upset the mill workers?",
      "hint": "Look again at “A smaller payday”. Follow one worker’s money from payday to her room.",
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
  ]
};
