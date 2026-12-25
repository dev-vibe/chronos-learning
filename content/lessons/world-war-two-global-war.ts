import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Start with the cargo under a parachute and the people waiting for it.",
          "modules": [
            {
              "id": "module.wh154.story1",
              "type": "prose",
              "body": "Look at what’s hanging from the parachute. A bundle is drifting toward a clearing. Below it, one soldier watches the sky while another works at the straps of a package in the grass.\n\nThis scene imagines a delivery to the 81st West African Division in 1944. The soldiers were thousands of miles from home in the Arakan region of Burma, now Myanmar. Few roads crossed the forested hills. A plane could deliver a load where a truck could never go.\n\nHow did soldiers from West Africa come to be fighting Japan in Asia?",
              "claimIds": [
                "claim.wh154.story1"
              ],
              "sourceIds": [
                "source.wh154.ref2",
                "source.wh154.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh154.story2",
          "heading": "A war across oceans",
          "purpose": "Connect the widening war to Britain’s use of colonial armies.",
          "modules": [
            {
              "id": "module.wh154.story2",
              "type": "prose",
              "body": "Japan was already fighting in China when Germany invaded Poland in 1939. In 1941 Germany invaded the Soviet Union, and Japan attacked the American naval base at Pearl Harbor. The Soviet Union and the United States joined the Allies.\n\nThen Japanese forces invaded Burma, which Britain ruled. Britain could send soldiers from one part of its empire to defend another. The West African units that fought in Burma came from Nigeria, Sierra Leone, the Gambia and the Gold Coast, now Ghana.",
              "claimIds": [
                "claim.wh154.story2"
              ],
              "sourceIds": [
                "source.wh154.ref1",
                "source.wh154.ref2",
                "source.wh154.ref3",
                "source.wh154.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh154.story3",
          "heading": "The road into India",
          "purpose": "Show why a supply base in India mattered to armies in Burma and China.",
          "modules": [
            {
              "id": "module.wh154.story3",
              "type": "prose",
              "body": "In March 1944 Japanese troops advanced from Burma toward Imphal in northeastern India. The town stood on a plain ringed by hills. Japanese commanders wanted the food and equipment the Allies had stored there. Capturing the base would also give Japan a chance to disrupt flights carrying supplies to China.\n\nIndian soldiers fought on both sides. Some helped defend Imphal under British command. Others fought alongside Japan in the Indian National Army.\n\nOn March 29 Japanese troops cut the road from Kohima to Imphal. With the defenders soon surrounded, which army would run short of food first?",
              "claimIds": [
                "claim.wh154.story3"
              ],
              "sourceIds": [
                "source.wh154.ref2",
                "source.wh154.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh154.story4",
          "heading": "A way around the roadblocks",
          "purpose": "Explain how airfields allowed the defenders to stay at Imphal.",
          "modules": [
            {
              "id": "module.wh154.story4",
              "type": "prose",
              "body": "The defenders still held airfields in the valley. Even with the road blocked, planes could land with food, equipment and more soldiers. On the way out they carried wounded people to safety.\n\nThe two fronts were connected by air. As the battle began, planes flew troops of the 5th Indian [[division]] from the Arakan to Imphal. Supply flights continued through the siege. By the end of June, crews had delivered millions of pounds of food and even 12,000 bags of mail.",
              "claimIds": [
                "claim.wh154.story4"
              ],
              "sourceIds": [
                "source.wh154.ref2",
                "source.wh154.ref5"
              ]
            },
            {
              "id": "module.wh154.evidence",
              "type": "knowledge",
              "eyebrow": "Who reached Milestone 109?",
              "title": "Who reached Milestone 109?",
              "body": "Two pictures tell different parts of the campaign. Which one shows troops from the unit that came along the road from Imphal? Work out which way they traveled to reach Milestone 109.",
              "items": [
                {
                  "label": "A painting of the Arakan",
                  "detail": "Captain Hugh Micklem painted supplies descending by parachute to the 81st West African Division in Burma. He served at its headquarters."
                },
                {
                  "label": "A photograph from March",
                  "detail": "Men of the 5th Indian Division line up beside an American transport plane. The caption gives their destination as Imphal."
                },
                {
                  "label": "The map and the road",
                  "detail": "The map puts Kohima north of Imphal, both in India. The battle account places Milestone 109 on the road between them."
                },
                {
                  "label": "The meeting",
                  "detail": "At Milestone 109 the British 2nd Division met the 5th Indian Division. The British troops had come from Kohima."
                }
              ],
              "sourceIds": [
                "source.wh154.ref2",
                "source.wh154.ref3",
                "source.wh154.ref5"
              ],
              "claimIds": [
                "claim.wh154.clue1",
                "claim.wh154.clue2",
                "claim.wh154.clue3",
                "claim.wh154.clue4",
                "claim.wh154.finding"
              ]
            },
            {
              "id": "module.wh154.finding",
              "type": "prose",
              "body": "Choose the photograph. The British troops came south from Kohima, so the 5th Indian Division came north from Imphal. Men from the unit flown in to defend the town helped reopen its road. The painting shows supplies arriving on another front. Neither picture tells us which individual soldiers reached the milestone.",
              "sourceIds": [
                "source.wh154.ref2",
                "source.wh154.ref3",
                "source.wh154.ref5"
              ],
              "claimIds": [
                "claim.wh154.clue1",
                "claim.wh154.clue2",
                "claim.wh154.clue3",
                "claim.wh154.clue4",
                "claim.wh154.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh154.story5",
          "heading": "An advance runs out of food",
          "purpose": "Trace how the same delay affected the two armies differently.",
          "modules": [
            {
              "id": "module.wh154.story5",
              "type": "prose",
              "body": "The Japanese commander had counted on feeding his soldiers from the Allied stores at Imphal. Every day the defenders held out meant another day the attackers had to eat from their own dwindling supplies.\n\nThe fighting dragged on into the heavy monsoon rains. The attackers failed to break through. On June 22 Allied troops finally reopened the road. The Japanese offensive ended in defeat.\n\nThe soldiers who had cut the road went hungry. The soldiers they had surrounded could still get mail.",
              "claimIds": [
                "claim.wh154.story5"
              ],
              "sourceIds": [
                "source.wh154.ref2",
                "source.wh154.ref5"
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
            "source.wh154.ref2",
            "source.wh154.ref5"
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
        "claim.wh154.story5",
        "claim.wh154.clue1",
        "claim.wh154.clue2",
        "claim.wh154.clue3",
        "claim.wh154.clue4",
        "claim.wh154.finding"
      ],
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref3",
        "source.wh154.ref1",
        "source.wh154.ref4",
        "source.wh154.ref5"
      ],
      "mediaIds": [
        "media.wh154.hero"
      ],
      "promptIds": [
        "prompt.wh154.read",
        "prompt.wh154.apply"
      ],
      "heroMediaId": "media.wh154.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined supply drop to the 81st West African Division in the Arakan hills of Burma, 1944."
    }
  ],
  "claims": [
    {
      "id": "claim.wh154.story1",
      "statement": "In 1944 the 81st West African Division received supplies by air in the Arakan region of Burma.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.story2",
      "statement": "Britain sent troops drawn from its four West African colonies to fight Japanese forces in Burma.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref1",
        "source.wh154.ref2",
        "source.wh154.ref3",
        "source.wh154.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.story3",
      "statement": "Japan’s March 1944 offensive aimed to capture Allied supplies on the Imphal plain and cut the road from Kohima.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.story4",
      "statement": "Allied aircraft delivered food and reinforcements to Imphal while the road from Kohima was blocked.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.story5",
      "statement": "Japanese troops went hungry when they failed to capture the supplies their commander had counted on at Imphal.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.clue1",
      "statement": "A painting of the Arakan — Captain Hugh Micklem painted supplies descending by parachute to the 81st West African Division in Burma. He served at its headquarters.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref3",
        "source.wh154.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.clue2",
      "statement": "A photograph from March — Men of the 5th Indian Division line up beside an American transport plane. The caption gives their destination as Imphal.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref3",
        "source.wh154.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.clue3",
      "statement": "The map and the road — The map puts Kohima north of Imphal, both in India. The battle account places Milestone 109 on the road between them.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref3",
        "source.wh154.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.clue4",
      "statement": "The meeting — At Milestone 109 the British 2nd Division met the 5th Indian Division. The British troops had come from Kohima.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref3",
        "source.wh154.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh154.finding",
      "statement": "Choose the photograph. The British troops came south from Kohima, so the 5th Indian Division came north from Imphal. Men from the unit flown in to defend the town helped reopen its road. The painting shows supplies arriving on another front. Neither picture tells us which individual soldiers reached the milestone.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref3",
        "source.wh154.ref5"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Introduction and “The globalization of the conflict” link the 1941 invasion of the Soviet Union and Pearl Harbor attack to the widening Allied coalition.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh154.ref2",
      "title": "Battles of Imphal and Kohima | National Army Museum",
      "publisher": "nam.ac.uk",
      "url": "https://www.nam.ac.uk/explore/battle-imphal",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “Background” dates Japan’s invasion of British Burma. The map locates Kohima north of Imphal. “Japanese offensive,” “Battle plan” and “Kohima surrounded” cover the China route, supply bases and March 29 road closure. “Relief of Imphal,” “Logistics” and “Casualties” document the Indian airlift, evacuations, June relief and hunger among the attackers.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh154.ref3",
      "title": "Troops of the Royal West African Frontier Force in the Arakan, Burma, 1944 | National Army Museum",
      "publisher": "National Army Museum",
      "url": "https://www.nam.ac.uk/explore/royal-west-african-frontier-force-burma-1944",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “The bigger picture” identifies a painting of the 81st receiving supplies by air in difficult terrain. “True grit” lists four West African colonies and identifies artist Hugh Micklem’s headquarters service."
    },
    {
      "id": "source.wh154.ref4",
      "title": "World War II: Key Dates | United States Holocaust Memorial Museum",
      "publisher": "United States Holocaust Memorial Museum",
      "url": "https://encyclopedia.ushmm.org/content/en/article/world-war-ii-key-dates",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Entries for July 7, 1937 and September 1, 1939 establish that war in China preceded Germany’s invasion of Poland."
    },
    {
      "id": "source.wh154.ref5",
      "title": "Hemant Singh Katoch, The Battle of Imphal: March–July 1944 | Journal of Defence Studies",
      "publisher": "Journal of Defence Studies",
      "url": "https://www.idsa.in/system/files/jds/jds_8_3_2014_HemantKatoch.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “The Imphal–Kohima Road” identifies the two units at Milestone 109. Pages 110–113 cover the road closure, six airfields, food and mail through June 30, and Indian soldiers on both sides. Figure 3 shows men of the 5th Indian Division preparing to fly to Imphal."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh154.read",
      "lessonId": "lesson.world-war-two.global-war",
      "kind": "supported-selection",
      "required": true,
      "question": "Why could Allied troops stay at Imphal when Japanese forces cut the roads?",
      "hint": "Look again at “A way around the roadblocks”.",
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
  ],
  "cards": [
    {
      "id": "card.wh154.story",
      "title": "The Imphal airlift",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1939,
        "endYear": 1945,
        "display": "1939–1945 CE",
        "approximate": false
      },
      "place": "Burma and northeastern India",
      "significance": "Keeping airfields open let the Allies hold Imphal while Japanese forces blocked its main road.",
      "revealTitle": "The Imphal airlift",
      "revealBody": "A plane that landed to unload supplies could take wounded people out on the return flight. The same route worked in both directions.",
      "depictionLabel": "Reconstruction · The Imphal airlift",
      "facts": [
        "Six airfields lay in the Imphal Valley in 1944.",
        "Troops of the 5th Indian Division flew in from the Arakan.",
        "By the end of June, planes had delivered 12,000 bags of mail.",
        "On June 22 troops from Imphal and Kohima met at Milestone 109."
      ],
      "lessonIds": [
        "lesson.world-war-two.global-war"
      ],
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref3",
        "source.wh154.ref1",
        "source.wh154.ref4",
        "source.wh154.ref5"
      ],
      "mediaId": "media.wh154.hero",
      "unlockLessonId": "lesson.world-war-two.global-war",
      "recallPrompt": "What could a transport plane do for wounded soldiers that a parachute drop alone could never do?"
    }
  ],
  "media": [
    {
      "id": "media.wh154.hero",
      "locator": mediaLocator('media.wh154.hero'),
      "alt": "One West African soldier watches a bundle descend under a pale parachute while another loosens the straps of a package in the grass.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Imphal airlift",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh154.ref2",
        "source.wh154.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/world-war-two-global-war.md#image-lifecycle"
    }
  ]
};
