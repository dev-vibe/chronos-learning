import type { AuthoredContentModule } from '../assemble';

export const wh119Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.france.revolution",
      "status": "draft",
      "legacyAliases": [],
      "title": "The French Revolution",
      "masthead": "1789–1799 CE",
      "place": "Versailles and Paris in France",
      "chronology": {
        "startYear": 1789,
        "endYear": 1799,
        "display": "1789–1799 CE",
        "approximate": false
      },
      "significance": "How did a king's money problem become a fight over who spoke for France?",
      "learningOutcome": "Debt forced the king to call together representatives. The struggle over who could make law brought ordinary people into politics and eventually toppled the monarchy.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh119.story1",
          "heading": "A meeting on a tennis court",
          "purpose": "On June 20, 1789, a crowd of men looking for somewhere to meet squeezed into an indoor tennis court at Versailles.",
          "modules": [
            {
              "id": "module.wh119.story1",
              "type": "prose",
              "body": "On June 20, 1789, a crowd of men looking for somewhere to meet squeezed into an indoor tennis court at Versailles. They had found the door to their usual hall locked. Now they swore to keep meeting wherever they could until France had a [[constitution]], a set of rules for governing the country. The king had called them together to discuss money.",
              "claimIds": [
                "claim.wh119.story1"
              ],
              "sourceIds": [
                "source.wh119.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh119.story2",
          "heading": "Three groups come to Versailles",
          "purpose": "France owed enormous debts.",
          "modules": [
            {
              "id": "module.wh119.story2",
              "type": "prose",
              "body": "France owed enormous debts. To get help raising money, King Louis XVI had summoned representatives of three groups called estates. The clergy formed one group and nobles another. The third included almost everybody else, from poor farmers to wealthy lawyers. If each group had one vote, the two smallest groups could outvote the people who spoke for millions.",
              "claimIds": [
                "claim.wh119.story2"
              ],
              "sourceIds": [
                "source.wh119.ref1",
                "source.wh119.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh119.story3",
          "heading": "Who spoke for France",
          "purpose": "On June 17 representatives of the Third Estate took a daring step.",
          "modules": [
            {
              "id": "module.wh119.story3",
              "type": "prose",
              "body": "On June 17 representatives of the Third Estate took a daring step. They declared themselves the National Assembly. They claimed the right to speak for France as a whole. Their oath on the tennis court three days later made it clear that even the loss of their meeting place would hardly stop them.",
              "claimIds": [
                "claim.wh119.story3"
              ],
              "sourceIds": [
                "source.wh119.ref1",
                "source.wh119.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh119.story4",
          "heading": "The fight in the streets",
          "purpose": "Royal soldiers gathered near Paris.",
          "modules": [
            {
              "id": "module.wh119.story4",
              "type": "prose",
              "body": "Royal soldiers gathered near Paris. On July 14 a crowd stormed the Bastille, a prison and fortress where gunpowder was stored. In the countryside, peasants attacked the records of payments they owed to lords. In August the Assembly moved against old privileges and declared that people were born free and equal in rights.",
              "claimIds": [
                "claim.wh119.story4"
              ],
              "sourceIds": [
                "source.wh119.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh119.story5",
          "heading": "The fall of the king",
          "purpose": "Only in 1792, amid war and growing distrust of Louis, did revolutionaries end the monarchy and declare a republic.",
          "modules": [
            {
              "id": "module.wh119.story5",
              "type": "prose",
              "body": "France still had a king. Only in 1792, amid war and growing distrust of Louis, did revolutionaries end the monarchy and declare a republic. They executed Louis the next year. During the Terror of 1793 and 1794, revolutionary leaders sent suspected enemies to their deaths, even former allies. The tennis court oath had left open who would get to write the rules and who could safely disagree.",
              "claimIds": [
                "claim.wh119.story5"
              ],
              "sourceIds": [
                "source.wh119.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh119.think",
          "heading": "Your turn",
          "purpose": "The oath demanded rules for government. They could have kept a king under those rules, yet France became a republic.",
          "modules": [
            {
              "id": "module.wh119.think1",
              "type": "prompt",
              "promptId": "prompt.wh119.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh119.think2",
              "type": "prompt",
              "promptId": "prompt.wh119.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh119.word1",
          "label": "constitution",
          "kind": "word",
          "primarySectionId": "section.wh119.story1",
          "definition": "A set of rules about who can govern, what powers they have and what limits they must respect.",
          "gloss": "basic rules of government",
          "featured": true,
          "claimIds": [
            "claim.wh119.story1"
          ],
          "sourceIds": [
            "source.wh119.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh119.story1",
        "section.wh119.story2",
        "section.wh119.story3",
        "section.wh119.story4",
        "section.wh119.story5",
        "section.wh119.think"
      ],
      "claimIds": [
        "claim.wh119.story1",
        "claim.wh119.story2",
        "claim.wh119.story3",
        "claim.wh119.story4",
        "claim.wh119.story5"
      ],
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh119.read",
        "prompt.wh119.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh119.story1",
      "statement": "On June 20, 1789, a crowd of men looking for somewhere to meet squeezed into an indoor tennis court at Versailles.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.story2",
      "statement": "France owed enormous debts.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.story3",
      "statement": "On June 17 representatives of the Third Estate took a daring step.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref1",
        "source.wh119.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.story4",
      "statement": "Royal soldiers gathered near Paris.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh119.story5",
      "statement": "Only in 1792, amid war and growing distrust of Louis, did revolutionaries end the monarchy and declare a republic.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh119.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh119.ref1",
      "title": "Jeu de Paume Oath, 1789 | Château de Versailles",
      "publisher": "Château de Versailles",
      "url": "https://en.chateauversailles.fr/discover/history/key-dates/jeu-paume-oath-1789",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Oath of the Real Tennis Room, June 20. Venue, financial crisis and pledge. Commemorative interpretation.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh119.ref2",
      "title": "French Revolution",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/French_Revolution/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. State debt, June 17–20, August 4 and the Terror. Broader sequence and rights. Narrative synthesis, no single motive for the crowd.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh119.read",
      "lessonId": "lesson.france.revolution",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did a dispute over taxes become a fight about who spoke for France?",
      "hint": "Look again at “Three groups come to Versailles”. How many votes could the clergy and nobles cast together?",
      "explanation": "If each estate had a vote, nobles and clergy together could beat the much larger Third Estate.",
      "options": [
        {
          "label": "The three estates each spoke for the same number of people.",
          "feedback": "Look again at “Three groups come to Versailles”. How many votes could the clergy and nobles cast together?",
          "id": "option.wh119.choice3"
        },
        {
          "label": "The way votes were counted could let two small groups decide for millions.",
          "feedback": "If each estate had a vote, nobles and clergy together could beat the much larger Third Estate.",
          "id": "option.wh119.choice1"
        },
        {
          "label": "The king let only the largest estate vote on taxes.",
          "feedback": "Look again at “Three groups come to Versailles”. How many votes could the clergy and nobles cast together?",
          "id": "option.wh119.choice2"
        }
      ],
      "bestOptionId": "option.wh119.choice1"
    },
    {
      "id": "prompt.wh119.apply",
      "lessonId": "lesson.france.revolution",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A visitor leaves France after the tennis court oath. Why might the news from France in 1792 surprise him? Use the story to explain in one or two sentences.",
      "hint": "Look again at “The fall of the king”. The deputies had promised to…",
      "explanation": "The oath demanded rules for government. They could have kept a king under those rules, yet France became a republic."
    }
  ]
};
