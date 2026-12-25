import type { AuthoredContentModule } from '../assemble';

export const wh89Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.andes.inca-road-empire",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Inca Road Empire",
      "masthead": "c. 1400–1533 CE",
      "place": "The Andes of South America",
      "chronology": {
        "startYear": 1400,
        "endYear": 1533,
        "display": "c. 1400–1533 CE",
        "approximate": true
      },
      "significance": "How could potatoes grown in one mountain valley feed people far away months later?",
      "learningOutcome": "Inca rulers collected work as well as food, tying different growing regions together through roads, storage and redistribution.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh89.story1",
          "heading": "Potatoes for a long journey",
          "purpose": "High in the Andes, the Inca kept potatoes in pots inside buildings designed to let air move through them.",
          "modules": [
            {
              "id": "module.wh89.story1",
              "type": "prose",
              "body": "High in the Andes, the Inca kept potatoes in pots inside buildings designed to let air move through them. These potatoes had already gone through a remarkable change. People had dried them until much of their weight was gone. That made a harvest easier to carry and much less likely to rot.",
              "claimIds": [
                "claim.wh89.story1"
              ],
              "sourceIds": [
                "source.wh89.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh89.story2",
          "heading": "Many climates close together",
          "purpose": "In the 1400s Inca rulers built an empire along the mountains of western South America.",
          "modules": [
            {
              "id": "module.wh89.story2",
              "type": "prose",
              "body": "In the 1400s Inca rulers built an empire along the mountains of western South America. A walk down into a valley could take a traveler from cold potato fields to land warm enough for maize. A ruler who could move food between those places could draw on several harvests at once.",
              "claimIds": [
                "claim.wh89.story2"
              ],
              "sourceIds": [
                "source.wh89.ref1",
                "source.wh89.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh89.story3",
          "heading": "Work owed to the Inca",
          "purpose": "Inca authorities drew on labor owed by communities for road work and storage.",
          "modules": [
            {
              "id": "module.wh89.story3",
              "type": "prose",
              "body": "Moving all that food took roads. A village under Inca rule owed the state a share of its people's working time. Some workers cut paths through steep slopes or repaired bridges. Others helped fill the storehouses. Every day spent on that work was a day someone had to spare from home.",
              "claimIds": [
                "claim.wh89.story3"
              ],
              "sourceIds": [
                "source.wh89.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh89.story4",
          "heading": "Inside a mountain storehouse",
          "purpose": "Air circulating through an Inca storehouse helped keep stored food dry.",
          "modules": [
            {
              "id": "module.wh89.story4",
              "type": "prose",
              "body": "Follow one possible load of potatoes. After a journey along the road, workers could pack the dried food into vessels in a storehouse called a [[colca]]. Air moving through the building helped keep the food dry. The people who carried the load there could be long gone by the time anyone opened the pot.",
              "claimIds": [
                "claim.wh89.story4"
              ],
              "sourceIds": [
                "source.wh89.ref1",
                "source.wh89.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh89.story5",
          "heading": "Two claims on the food",
          "purpose": "If a nearby harvest failed, officials could send stored food to hungry families.",
          "modules": [
            {
              "id": "module.wh89.story5",
              "type": "prose",
              "body": "If a nearby harvest failed, officials could send stored food to hungry families. If an army marched through, officials could feed soldiers far from their fields. Both uses helped the Inca hold an enormous empire together. To know who actually ate a particular harvest we would need more than the pot. We would need a record of who received the food.",
              "claimIds": [
                "claim.wh89.story5"
              ],
              "sourceIds": [
                "source.wh89.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh89.think",
          "heading": "Your turn",
          "purpose": "Officials could give the stored harvest to the soldiers even though local families needed it too.",
          "modules": [
            {
              "id": "module.wh89.think1",
              "type": "prompt",
              "promptId": "prompt.wh89.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh89.think2",
              "type": "prompt",
              "promptId": "prompt.wh89.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh89.word1",
          "label": "colca",
          "kind": "word",
          "primarySectionId": "section.wh89.story4",
          "definition": "A building where supplies could be kept for later use.",
          "gloss": "an Inca storehouse",
          "featured": true,
          "claimIds": [
            "claim.wh89.story4"
          ],
          "sourceIds": [
            "source.wh89.ref1",
            "source.wh89.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh89.story1",
        "section.wh89.story2",
        "section.wh89.story3",
        "section.wh89.story4",
        "section.wh89.story5",
        "section.wh89.think"
      ],
      "claimIds": [
        "claim.wh89.story1",
        "claim.wh89.story2",
        "claim.wh89.story3",
        "claim.wh89.story4",
        "claim.wh89.story5"
      ],
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh89.read",
        "prompt.wh89.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh89.story1",
      "statement": "High in the Andes, the Inca kept potatoes in pots inside buildings designed to let air move through them.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.story2",
      "statement": "In the 1400s Inca rulers built an empire along the mountains of western South America.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.story3",
      "statement": "Inca authorities drew on labor owed by communities for road work and storage.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.story4",
      "statement": "Air circulating through an Inca storehouse helped keep stored food dry.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.story5",
      "statement": "If a nearby harvest failed, officials could send stored food to hungry families.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh89.ref1",
      "title": "Preservation and Storage",
      "publisher": "Smithsonian National Museum of the American Indian",
      "url": "https://americanindian.si.edu/nk360/inka-water/preservation/preservation",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Colcas, Storage and Airflow panels. Dried potatoes, vessels and storage design. Teaching model, not a shipment log.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh89.ref2",
      "title": "8.3 The Age of Empires in the Americas",
      "publisher": "OpenStax, World History I",
      "url": "https://openstax.org/books/world-history-volume-1/pages/8-3-the-age-of-empires-in-the-americas",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §8.3 Inca provinces and Figure 8.35. Labor, roads, army provisioning and famine relief. Empire-wide overview.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh89.read",
      "lessonId": "lesson.andes.inca-road-empire",
      "kind": "supported-selection",
      "required": true,
      "question": "How could the Inca feed an army far from home?",
      "hint": "Look again at “Inside a mountain storehouse”.",
      "explanation": "Food could stay dry in a colca until an army needed it.",
      "options": [
        {
          "label": "Soldiers waited for a new crop to grow at every stop.",
          "feedback": "Look again at “Inside a mountain storehouse”. How long could food wait after the carriers went home?",
          "id": "option.wh89.choice2"
        },
        {
          "label": "Farmers in every valley grew the same crops at the same time.",
          "feedback": "Look again at “Inside a mountain storehouse”. How long could food wait after the carriers went home?",
          "id": "option.wh89.choice3"
        },
        {
          "label": "Workers stocked storehouses along roads before the soldiers arrived.",
          "feedback": "Food could stay dry in a colca until an army needed it.",
          "id": "option.wh89.choice1"
        }
      ],
      "bestOptionId": "option.wh89.choice1"
    },
    {
      "id": "prompt.wh89.apply",
      "lessonId": "lesson.andes.inca-road-empire",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A village has a poor harvest just as an army arrives. Why might families still go hungry near a full storehouse? Use the story to explain in one or two sentences.",
      "hint": "Look again at “Two claims on the food”. The officials might decide…",
      "explanation": "Officials could give the stored harvest to the soldiers even though local families needed it too."
    }
  ]
};
