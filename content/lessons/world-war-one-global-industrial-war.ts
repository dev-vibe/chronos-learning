import type { AuthoredContentModule } from '../assemble';

export const wh144Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.world-war-one.global-industrial-war",
      "status": "draft",
      "legacyAliases": [],
      "title": "The First World War as Global Industrial War",
      "masthead": "1914–1918 CE",
      "place": "India, France and Britain",
      "chronology": {
        "startYear": 1914,
        "endYear": 1918,
        "display": "1914–1918 CE",
        "approximate": false
      },
      "significance": "What had to travel halfway around the world to keep a line of trenches supplied?",
      "learningOutcome": "The front depended on soldiers, factories and transport from across empires. The same systems that moved people and weapons also carried and inspected their letters.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh144.story1",
          "heading": "Pepper in a soldier’s letter",
          "purpose": "An Indian soldier writing home from the First World War had something to say about pepper.",
          "modules": [
            {
              "id": "module.wh144.story1",
              "type": "prose",
              "body": "An Indian soldier writing home from the First World War had something to say about pepper. The black pepper, he thought, was much stronger than the red. A British official reading the letter had good reason to suspect that the soldier was talking about the fighting.",
              "claimIds": [
                "claim.wh144.story1"
              ],
              "sourceIds": [
                "source.wh144.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh144.story2",
          "heading": "Across the ocean to France",
          "purpose": "Britain ruled India when war broke out in Europe in 1914.",
          "modules": [
            {
              "id": "module.wh144.story2",
              "type": "prose",
              "body": "Britain ruled India when war broke out in Europe in 1914. Indian troops sailed west through the Suez Canal in Egypt and on to France. Other Indian soldiers fought in East Africa and in Mesopotamia, in what is now Iraq. The British Empire could call on people far from Europe to fight on several fronts at once.",
              "claimIds": [
                "claim.wh144.story2"
              ],
              "sourceIds": [
                "source.wh144.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh144.story3",
          "heading": "Life in the trenches",
          "purpose": "In France soldiers dug long ditches called trenches to shelter from gunfire.",
          "modules": [
            {
              "id": "module.wh144.story3",
              "type": "prose",
              "body": "In France soldiers dug long ditches called trenches to shelter from gunfire. Water soaked through their clothes and pooled around their feet. An attack across the ground between the armies could cost many lives and win very little land. Keeping men there meant bringing food, fresh troops and ammunition up to the trenches again and again.",
              "claimIds": [
                "claim.wh144.story3"
              ],
              "sourceIds": [
                "source.wh144.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh144.story4",
          "heading": "Heat in a London factory",
          "purpose": "Far behind the fighting, workers shaped hot metal into shells for big guns.",
          "modules": [
            {
              "id": "module.wh144.story4",
              "type": "prose",
              "body": "Far behind the fighting, workers shaped hot metal into shells for big guns. In 1918 artist Anna Airy watched them at a London factory. The metal changed color so quickly as it cooled that she struggled to paint it in time. Her picture shows one part of the enormous effort it took to supply the guns.",
              "claimIds": [
                "claim.wh144.story4"
              ],
              "sourceIds": [
                "source.wh144.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh144.story5",
          "heading": "Who read the mail",
          "purpose": "Letters carried news back in the other direction.",
          "modules": [
            {
              "id": "module.wh144.story5",
              "type": "prose",
              "body": "Letters carried news back in the other direction. A [[censor]] could read a letter and stop it from reaching home. Some soldiers tried writing in code. Black pepper stood for Indian troops and red for British troops. The censor thought the writer meant that Indian troops fought more fiercely than British troops. We know his secret today because the people watching his mail kept records.",
              "claimIds": [
                "claim.wh144.story5"
              ],
              "sourceIds": [
                "source.wh144.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh144.think",
          "heading": "Your turn",
          "purpose": "Without regular food and ammunition the soldiers could go hungry or run out of ways to defend the trench.",
          "modules": [
            {
              "id": "module.wh144.think1",
              "type": "prompt",
              "promptId": "prompt.wh144.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh144.think2",
              "type": "prompt",
              "promptId": "prompt.wh144.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh144.word1",
          "label": "censor",
          "kind": "word",
          "primarySectionId": "section.wh144.story5",
          "definition": "Someone with the power to read and block letters before they reach their intended readers.",
          "gloss": "official who checks messages",
          "featured": true,
          "claimIds": [
            "claim.wh144.story5"
          ],
          "sourceIds": [
            "source.wh144.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh144.story1",
        "section.wh144.story2",
        "section.wh144.story3",
        "section.wh144.story4",
        "section.wh144.story5",
        "section.wh144.think"
      ],
      "claimIds": [
        "claim.wh144.story1",
        "claim.wh144.story2",
        "claim.wh144.story3",
        "claim.wh144.story4",
        "claim.wh144.story5"
      ],
      "sourceIds": [
        "source.wh144.ref1",
        "source.wh144.ref2",
        "source.wh144.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh144.read",
        "prompt.wh144.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh144.story1",
      "statement": "An Indian soldier writing home from the First World War had something to say about pepper.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.story2",
      "statement": "Britain ruled India when war broke out in Europe in 1914.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.story3",
      "statement": "In France soldiers dug long ditches called trenches to shelter from gunfire.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.story4",
      "statement": "Far behind the fighting, workers shaped hot metal into shells for big guns.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh144.story5",
      "statement": "Letters carried news back in the other direction.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh144.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh144.ref1",
      "title": "CONTEXT OF THE INDIAN ARMY IN WWI",
      "publisher": "Tara Arts, hosted by Imperial War Museums",
      "url": "https://www.iwm.org.uk/sites/default/files/fwwc/2021-02/Tara%20Arts%27%20Education%20Resource%20Pack%20Subterranean%20Sepoys%281%29.pdf#page=11",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Subterranean Sepoys resource pack, deployment map and theaters. Routes and fronts. Schematic map rather than an individual itinerary.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh144.ref2",
      "title": "Sepoy Letters (India) | International Encyclopedia of the First World War (WW1)",
      "publisher": "1914–1918 Online",
      "url": "https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/960295/pdf/1914-1918-Online-sepoy_letters_india-2016-01-11.pdf#page=3",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Sepoy Letters, censorship, pepper references and trench conditions. Edited correspondence and archival selection. Omit graphic passages.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh144.ref3",
      "title": "Blavatnik Art, Film and Photography Galleries guide",
      "publisher": "Imperial War Museums",
      "url": "https://www.iwm.org.uk/sites/default/files/files/2024-04/blavatnik_art_film_and_photography_galleries_large_print_guide.pdf#page=93",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Anna Airy, A Shell Forge at a National Projectile Factory, 1918, label and artist recollection. Observations from a commissioned artist. No output totals.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh144.read",
      "lessonId": "lesson.world-war-one.global-industrial-war",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did soldiers use words like black pepper in letters home?",
      "hint": "Look again at “Who read the mail”. Who might read the letter before the family did?",
      "explanation": "Writing in code gave soldiers a way to try to get news past a censor.",
      "options": [
        {
          "label": "They wanted to describe the food they were eating in camp.",
          "feedback": "Look again at “Who read the mail”. Who might read the letter before the family did?",
          "id": "option.wh144.choice3"
        },
        {
          "label": "They wanted to talk about troops without writing their names openly.",
          "feedback": "Writing in code gave soldiers a way to try to get news past a censor.",
          "id": "option.wh144.choice1"
        },
        {
          "label": "They were ordering food from the factories that supplied their guns.",
          "feedback": "Look again at “Who read the mail”. Who might read the letter before the family did?",
          "id": "option.wh144.choice2"
        }
      ],
      "bestOptionId": "option.wh144.choice1"
    },
    {
      "id": "prompt.wh144.apply",
      "lessonId": "lesson.world-war-one.global-industrial-war",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine an army has plenty of soldiers but ships stop bringing supplies. Why might even holding a trench become difficult?",
      "hint": "Look again at “Life in the trenches”. Think of what the soldiers used up each day.",
      "explanation": "Without regular food and ammunition the soldiers could go hungry or run out of ways to defend the trench."
    }
  ]
};
