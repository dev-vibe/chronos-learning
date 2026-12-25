import type { AuthoredContentModule } from '../assemble';

export const wh154Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.world-war-two.global-war",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Second World War as a Global War",
      "masthead": "1939–1945 CE",
      "place": "Burma and northeastern India",
      "chronology": {
        "startYear": 1939,
        "endYear": 1945,
        "display": "1939–1945 CE",
        "approximate": false
      },
      "significance": "How did soldiers from West Africa end up fighting Japan in Asia?",
      "learningOutcome": "Empires drew people from distant colonies into the same war. Who could deliver food and reinforcements helped decide which armies could keep fighting.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh154.story1",
          "heading": "Supplies from the sky",
          "purpose": "A photograph taken in 1944 shows supplies coming down from the sky for soldiers of the 81st West African Division.",
          "modules": [
            {
              "id": "module.wh154.story1",
              "type": "prose",
              "body": "A photograph taken in 1944 shows supplies coming down from the sky for soldiers of the 81st West African Division. Look for the place where it was taken and you have to leave Africa behind. The troops were in the Arakan region of Burma, now called Myanmar, thousands of miles from home.",
              "claimIds": [
                "claim.wh154.story1"
              ],
              "sourceIds": [
                "source.wh154.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh154.story2",
          "heading": "A war across oceans",
          "purpose": "Japan was already fighting in China when Germany invaded Poland in 1939.",
          "modules": [
            {
              "id": "module.wh154.story2",
              "type": "prose",
              "body": "Japan was already fighting in China when Germany invaded Poland in 1939. In 1941 Germany invaded the Soviet Union and Japan attacked the American base at Pearl Harbor. The Soviet Union and the United States joined the Allies. Britain drew on its empire for soldiers, including men from West Africa and India. Some went to fight Japanese forces in Burma.",
              "claimIds": [
                "claim.wh154.story2"
              ],
              "sourceIds": [
                "source.wh154.ref1",
                "source.wh154.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh154.story3",
          "heading": "The road into India",
          "purpose": "In March 1944 Japan’s army pushed from Burma toward Imphal in northeastern India.",
          "modules": [
            {
              "id": "module.wh154.story3",
              "type": "prose",
              "body": "In March 1944 Japan’s army pushed from Burma toward Imphal in northeastern India. By capturing the Allied stores there, the attackers could feed their own troops. They could also threaten the route used to fly supplies to China. The struggle for a town in India mattered to armies fighting on both sides of a mountain frontier.",
              "claimIds": [
                "claim.wh154.story3"
              ],
              "sourceIds": [
                "source.wh154.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh154.story4",
          "heading": "A way around the roadblocks",
          "purpose": "In earlier battles that could force Allied soldiers to pull back.",
          "modules": [
            {
              "id": "module.wh154.story4",
              "type": "prose",
              "body": "Japanese troops cut roads. In earlier battles that could force Allied soldiers to pull back. Now airplanes brought food, equipment and even a whole Indian [[division]] into the fight. They carried wounded people out. The West African troops in the photograph were on a different part of the front, using the same way of getting supplies past obstacles on the ground.",
              "claimIds": [
                "claim.wh154.story4"
              ],
              "sourceIds": [
                "source.wh154.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh154.story5",
          "heading": "An advance runs out of food",
          "purpose": "The Japanese commanders had counted on capturing supplies.",
          "modules": [
            {
              "id": "module.wh154.story5",
              "type": "prose",
              "body": "The Japanese commanders had counted on capturing supplies. Their troops fought hard but failed to seize the stores they needed. Heavy rains came. Soldiers went hungry and the advance broke down. An army could cut every road leading to its opponents and still find itself in greater danger of running out of food.",
              "claimIds": [
                "claim.wh154.story5"
              ],
              "sourceIds": [
                "source.wh154.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh154.think",
          "heading": "Your turn",
          "purpose": "The soldiers might use up the food they brought before they ever reach the stores.",
          "modules": [
            {
              "id": "module.wh154.think1",
              "type": "prompt",
              "promptId": "prompt.wh154.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh154.think2",
              "type": "prompt",
              "promptId": "prompt.wh154.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh154.word1",
          "label": "division",
          "kind": "word",
          "primarySectionId": "section.wh154.story4",
          "definition": "An army unit made up of several smaller units under one command.",
          "gloss": "large group of soldiers",
          "featured": true,
          "claimIds": [
            "claim.wh154.story4"
          ],
          "sourceIds": [
            "source.wh154.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh154.story1",
        "section.wh154.story2",
        "section.wh154.story3",
        "section.wh154.story4",
        "section.wh154.story5",
        "section.wh154.think"
      ],
      "claimIds": [
        "claim.wh154.story1",
        "claim.wh154.story2",
        "claim.wh154.story3",
        "claim.wh154.story4",
        "claim.wh154.story5"
      ],
      "sourceIds": [
        "source.wh154.ref1",
        "source.wh154.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh154.read",
        "prompt.wh154.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh154.story1",
      "statement": "A photograph taken in 1944 shows supplies coming down from the sky for soldiers of the 81st West African Division.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.story2",
      "statement": "Japan was already fighting in China when Germany invaded Poland in 1939.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref1",
        "source.wh154.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.story3",
      "statement": "In March 1944 Japan’s army pushed from Burma toward Imphal in northeastern India.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.story4",
      "statement": "In earlier battles that could force Allied soldiers to pull back.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.story5",
      "statement": "The Japanese commanders had counted on capturing supplies.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh154.ref1",
      "title": "1941: The War Becomes Global - Mémorial de Caen",
      "publisher": "memorial-caen.com",
      "url": "https://www.memorial-caen.com/museum/second-world-war/1941-the-war-becomes-global/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Opening account of 1941. Links two decisions to wider participation, not to the start of all fighting.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh154.ref2",
      "title": "Battles of Imphal and Kohima | National Army Museum",
      "publisher": "nam.ac.uk",
      "url": "https://www.nam.ac.uk/explore/battle-imphal",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Air supply photo, 81st West African Division and siege of Imphal. Identifies place and logistics, with a British command viewpoint.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh154.read",
      "lessonId": "lesson.world-war-two.global-war",
      "kind": "supported-selection",
      "required": true,
      "question": "Why could Allied troops stay at Imphal when Japanese forces cut the roads?",
      "hint": "Look again at “A way around the roadblocks”. What still reached the town after the roads were cut?",
      "explanation": "Planes could carry food and equipment across ground the army couldn’t cross by road.",
      "options": [
        {
          "label": "Japan had to reopen the roads when the rains started.",
          "feedback": "Look again at “A way around the roadblocks”. What still reached the town after the roads were cut?",
          "id": "option.wh154.choice2"
        },
        {
          "label": "The defenders had captured Japanese supplies along the roads.",
          "feedback": "Look again at “A way around the roadblocks”. What still reached the town after the roads were cut?",
          "id": "option.wh154.choice3"
        },
        {
          "label": "Aircraft brought supplies and more soldiers past the roadblocks.",
          "feedback": "Planes could carry food and equipment across ground the army couldn’t cross by road.",
          "id": "option.wh154.choice1"
        }
      ],
      "bestOptionId": "option.wh154.choice1"
    },
    {
      "id": "prompt.wh154.apply",
      "lessonId": "lesson.world-war-two.global-war",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "An army plans to eat food stored in a town ahead. Why could a delay in taking that town be dangerous?",
      "hint": "Look again at “An advance runs out of food”. Think about what happened to the attackers at Imphal.",
      "explanation": "The soldiers might use up the food they brought before they ever reach the stores."
    }
  ]
};
