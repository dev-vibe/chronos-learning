import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Discover how Andean families turned a freezing night into a way to save a harvest.",
          "modules": [
            {
              "id": "module.wh89.story1",
              "type": "prose",
              "body": "Imagine tipping a basket of potatoes into a clay jar high in the Andes around 1500. Months could pass before anyone eats them. What keeps the potatoes from rotting?\n\nOne part of the answer is a pair of feet. In one Andean tradition, families left potatoes outside to freeze for several nights. After soaking them, people trod on them to squeeze out water and loosen the skins. Sun and frost finished drying them. The result, called chuño, weighed less on the road and could keep for years.",
              "claimIds": [
                "claim.wh89.story1"
              ],
              "sourceIds": [
                "source.wh89.ref1",
                "source.wh89.ref2",
                "source.wh89.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh89.story2",
          "heading": "Many climates close together",
          "purpose": "Trace how a change in height gave people another harvest to draw on.",
          "modules": [
            {
              "id": "module.wh89.story2",
              "type": "prose",
              "body": "Frost could save potatoes after harvest. While crops were growing, it could ruin a whole field.\n\nIn Peru’s Colca Canyon, farmers had a way to spread that risk. Walk downhill from the cold slopes where they grew potatoes for drying and you could reach terraces warm enough for maize, or corn. A frost up high might leave the maize untouched.\n\nNow imagine the work of getting that maize back up the mountain.",
              "claimIds": [
                "claim.wh89.story2"
              ],
              "sourceIds": [
                "source.wh89.ref3",
                "source.wh89.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh89.story3",
          "heading": "Work owed to the Inca",
          "purpose": "Connect a household’s labor obligation to the movement of food along imperial roads.",
          "modules": [
            {
              "id": "module.wh89.story3",
              "type": "prose",
              "body": "In the 1400s, Inca rulers based in Cusco began conquering vast stretches of the Andes in western South America. They expanded a road system that earlier peoples had begun. Some stretches climbed like staircases. Others crossed deep canyons on rope bridges.\n\nFamilies under Inca rule paid a tax in work. One person might help build a bridge or take food to a storehouse while relatives looked after the fields at home. Caravans of llamas carried potatoes and maize along the roads.",
              "claimIds": [
                "claim.wh89.story3"
              ],
              "sourceIds": [
                "source.wh89.ref2",
                "source.wh89.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh89.story4",
          "heading": "Inside a mountain storehouse",
          "purpose": "See how a roadside supply could outlast the journey of the people who brought it.",
          "modules": [
            {
              "id": "module.wh89.story4",
              "type": "prose",
              "body": "Follow a load of chuño to a roadside storehouse called a [[colca]]. Workers might pour the dried potatoes into a clay jar. After all that work to squeeze out the water, how could anyone keep dampness from creeping back in?\n\nBuilders left openings for air to circulate, helping the food stay cool and dry. Workers could fill a whole row of storehouses and go home. Months later, soldiers arriving on the same road could find a meal waiting for them.",
              "claimIds": [
                "claim.wh89.story4"
              ],
              "sourceIds": [
                "source.wh89.ref1",
                "source.wh89.ref2",
                "source.wh89.ref3",
                "source.wh89.ref6"
              ]
            },
            {
              "id": "module.wh89.evidence",
              "type": "knowledge",
              "eyebrow": "Which doorway for the maize?",
              "title": "Which doorway for the maize?",
              "body": "Imagine taking maize to Huánuco Pampa, high in Peru. Trace a possible route from a field to a storehouse. Would you look for a round building or a rectangular one? Find one clue that helps preserve food but can’t settle the choice.",
              "items": [
                {
                  "label": "Mountain fields",
                  "detail": "Maize grew on warmer terraces. Higher up, farmers grew potatoes for drying."
                },
                {
                  "label": "Air vents",
                  "detail": "The Smithsonian’s model shows how air moved through a storehouse to help keep its contents fresh."
                },
                {
                  "label": "Round buildings",
                  "detail": "At Huánuco Pampa, archaeologists found charred maize in round storehouses. Workers there usually kept the loose kernels in large jars."
                },
                {
                  "label": "Rectangular buildings",
                  "detail": "Archaeologists found remains of crops such as potatoes in these buildings. Workers had wrapped the crops in straw and tied the bundles with rope."
                }
              ],
              "sourceIds": [
                "source.wh89.ref1",
                "source.wh89.ref4",
                "source.wh89.ref8",
                "source.wh89.ref9"
              ],
              "claimIds": [
                "claim.wh89.clue1",
                "claim.wh89.clue2",
                "claim.wh89.clue3",
                "claim.wh89.clue4",
                "claim.wh89.finding"
              ]
            },
            {
              "id": "module.wh89.finding",
              "type": "prose",
              "body": "Take the maize uphill from the warmer terraces and try a round storehouse. The burned kernels are the strongest clue. Moving air could help either crop, and even a jar could hold different foods in different places. The finds tell us what happened at this site.",
              "sourceIds": [
                "source.wh89.ref1",
                "source.wh89.ref4",
                "source.wh89.ref8",
                "source.wh89.ref9"
              ],
              "claimIds": [
                "claim.wh89.clue1",
                "claim.wh89.clue2",
                "claim.wh89.clue3",
                "claim.wh89.clue4",
                "claim.wh89.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh89.story5",
          "heading": "Two claims on the food",
          "purpose": "Weigh what a nearby supply of food meant for the families who helped stock it.",
          "modules": [
            {
              "id": "module.wh89.story5",
              "type": "prose",
              "body": "Suppose the next frost ruins your family’s crop. You helped fill the storehouse last season. Can you count on eating the potatoes inside?\n\nInca officials could send food to villages after a poor harvest. They also had armies to feed. If officials gave the last supplies to passing soldiers, your family could go hungry within sight of the storehouse.\n\nAn empty jar leaves one question unanswered. Who got the food? A record of the shares people received would tell us far more.",
              "claimIds": [
                "claim.wh89.story5"
              ],
              "sourceIds": [
                "source.wh89.ref1",
                "source.wh89.ref2",
                "source.wh89.ref7"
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
            "source.wh89.ref2",
            "source.wh89.ref3",
            "source.wh89.ref6"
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
        "claim.wh89.story5",
        "claim.wh89.clue1",
        "claim.wh89.clue2",
        "claim.wh89.clue3",
        "claim.wh89.clue4",
        "claim.wh89.finding"
      ],
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref2",
        "source.wh89.ref3",
        "source.wh89.ref4",
        "source.wh89.ref5",
        "source.wh89.ref6",
        "source.wh89.ref7",
        "source.wh89.ref8",
        "source.wh89.ref9"
      ],
      "mediaIds": [
        "media.wh89.hero"
      ],
      "promptIds": [
        "prompt.wh89.read",
        "prompt.wh89.apply"
      ],
      "heroMediaId": "media.wh89.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined delivery of chuño to an Inca storehouse in the Peruvian Andes around 1500."
    }
  ],
  "claims": [
    {
      "id": "claim.wh89.story1",
      "statement": "Andean producers used nighttime frost, pressure and outdoor drying to make potatoes that could keep for months.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref2",
        "source.wh89.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.story2",
      "statement": "Farmers in the Andes grew crops at different elevations, reducing the risk that a single frost would ruin every harvest.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref3",
        "source.wh89.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.story3",
      "statement": "Inca subjects owed labor that included building bridges and roads and delivering food to state storehouses.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref2",
        "source.wh89.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.story4",
      "statement": "Inca builders used natural airflow to help preserve goods in state storehouses along the road network.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref2",
        "source.wh89.ref3",
        "source.wh89.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.story5",
      "statement": "Inca authorities drew on food reserves both to supply armies and to relieve shortages after poor harvests.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref2",
        "source.wh89.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.clue1",
      "statement": "Mountain fields — Maize grew on warmer terraces. Higher up, farmers grew potatoes for drying.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref4",
        "source.wh89.ref8",
        "source.wh89.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.clue2",
      "statement": "Air vents — The Smithsonian’s model shows how air moved through a storehouse to help keep its contents fresh.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref4",
        "source.wh89.ref8",
        "source.wh89.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.clue3",
      "statement": "Round buildings — At Huánuco Pampa, archaeologists found charred maize in round storehouses. Workers there usually kept the loose kernels in large jars.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref4",
        "source.wh89.ref8",
        "source.wh89.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.clue4",
      "statement": "Rectangular buildings — Archaeologists found remains of crops such as potatoes in these buildings. Workers had wrapped the crops in straw and tied the bundles with rope.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref4",
        "source.wh89.ref8",
        "source.wh89.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh89.finding",
      "statement": "Take the maize uphill from the warmer terraces and try a round storehouse. The burned kernels are the strongest clue. Moving air could help either crop, and even a jar could hold different foods in different places. The finds tell us what happened at this site.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref4",
        "source.wh89.ref8",
        "source.wh89.ref9"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Smithsonian National Museum of the American Indian, Explore a Colca. Storage illustrates chuño in ceramic vessels. Airflow and Colca Center explain ventilation and clusters of hundreds along the road. The introduction describes relief during poor harvests.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh89.ref2",
      "title": "8.3 The Age of Empires in the Americas",
      "publisher": "OpenStax, World History I",
      "url": "https://openstax.org/books/world-history-volume-1/pages/8-3-the-age-of-empires-in-the-americas",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax, World History, Volume 1. Inca expansion after Figure 8.33, household labor, military provisions and famine relief immediately before Figure 8.35, and roads, mountain stairs, bridges and deliveries before Figure 8.37.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh89.ref3",
      "title": "La papa, tesoro de los Andes. De la agricultura a la cultura",
      "publisher": "La papa, tesoro de los Andes. De la agricultura a la cultura",
      "url": "https://cipotato.org/wp-content/uploads/2014/05/la_papa_tesoro_de_los_andess.pdf#page=56",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. International Potato Center, Luis G. Lumbreras, La conquista de la altura, printed p. 55. Describes a traditional chuño process involving night freezing, soaking, treading, sun and frost, with storage for months or years."
    },
    {
      "id": "source.wh89.ref4",
      "title": "What Grows Where?",
      "publisher": "What Grows Where?",
      "url": "https://americanindian.si.edu/nk360/inka-water/pdf/SQ3-Food-Microclimates-Graphic.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Smithsonian National Museum of the American Indian, Colca Canyon graphic and caption, p. 1. Corn and potatoes for freeze-drying at different heights and the value of a second harvest when frost or drought strikes."
    },
    {
      "id": "source.wh89.ref5",
      "title": "The Chaski: Official Messengers of the Inka Empire",
      "publisher": "The Chaski: Official Messengers of the Inka Empire",
      "url": "https://americanindian.si.edu/nk360/inka/pdf/inka-teachers-guide.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Smithsonian National Museum of the American Indian, Why would the Inka build such a large road system?, printed p. 1. Labor obligations, expansion of older roads and llama caravans carrying potatoes and maize."
    },
    {
      "id": "source.wh89.ref6",
      "title": "How were food and supplies stored for the Inka empire?",
      "publisher": "How were food and supplies stored for the Inka empire?",
      "url": "https://americanindian.si.edu/inkaroad/engineering/question/how-were-food-and-supplies-stored-inka-empire.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Smithsonian National Museum of the American Indian, opening paragraph. Rows of stone storehouses, thatch roofs, varied contents and arrangements to keep stores cool and dry."
    },
    {
      "id": "source.wh89.ref7",
      "title": "How did the Inka Road help feed the empire?",
      "publisher": "How did the Inka Road help feed the empire?",
      "url": "https://americanindian.si.edu/inkaroad/engineering/question/how-did-inka-road-help-feed-empire.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Smithsonian National Museum of the American Indian, opening paragraph. Food moved along roads to the capital or to communities with poor harvests."
    },
    {
      "id": "source.wh89.ref8",
      "title": "Huánuco Viejo: An Inca Administrative Center",
      "publisher": "Huánuco Viejo: An Inca Administrative Center",
      "url": "https://www.latinamericanstudies.org/incas/huanuco.pdf#page=13",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Craig Morris and Donald E. Thompson, American Antiquity 35 (1970), pp. 356–358, figures 10–11. Shelled maize in jars in circular buildings and straw bundles of root crops in rectangular ones. Local village redistribution was likely limited here."
    },
    {
      "id": "source.wh89.ref9",
      "title": "Huánuco Pampa: imágenes y memorias en la planicie del Inca",
      "publisher": "Huánuco Pampa: imágenes y memorias en la planicie del Inca",
      "url": "https://qhapaqnan.cultura.pe/sites/default/files/mi/archivo/HuanucoPampa.pdf#page=17",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Peru’s Ministry of Culture, Qhapaq Ñan project, pp. 30–31, passage from Morris (1981). Charred remains of maize in circular buildings and tubers in rectangular buildings. The section El Proyecto Qhapaq Ñan del Ministerio de Cultura describes the high plateau."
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
  ],
  "cards": [
    {
      "id": "card.wh89.story",
      "title": "The Inca colca",
      "category": "place",
      "cardClass": "witness",
      "date": {
        "startYear": 1400,
        "endYear": 1533,
        "display": "c. 1400–1533 CE",
        "approximate": true
      },
      "place": "The Andes of South America",
      "significance": "A colca let Inca officials decide months after harvest where a crop would go.",
      "revealTitle": "The Inca colca",
      "revealBody": "A jar could hold different foods. Burned kernels left behind in a round storehouse at Huánuco Pampa show that people kept maize there. Even those kernels can’t tell us whose dinner it became.",
      "depictionLabel": "Reconstruction · The Inca colca",
      "facts": [
        "Andean families used freezing nights to help make chuño.",
        "Llamas carried potatoes and maize along Inca roads.",
        "Some provincial centers had hundreds of colcas.",
        "At Huánuco Pampa, workers packed potatoes between layers of straw."
      ],
      "lessonIds": [
        "lesson.andes.inca-road-empire"
      ],
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref2",
        "source.wh89.ref3",
        "source.wh89.ref4",
        "source.wh89.ref5",
        "source.wh89.ref6",
        "source.wh89.ref7",
        "source.wh89.ref8",
        "source.wh89.ref9"
      ],
      "mediaId": "media.wh89.hero",
      "unlockLessonId": "lesson.andes.inca-road-empire",
      "recallPrompt": "Why might a handful of burned corn tell you more about a storehouse than a whole empty jar?"
    }
  ],
  "media": [
    {
      "id": "media.wh89.hero",
      "locator": mediaLocator('media.wh89.hero'),
      "alt": "One worker tips dried potatoes from a basket into a clay jar as another steadies it. Three loaded llamas wait on a mountain road.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Inca colca",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh89.ref1",
        "source.wh89.ref2",
        "source.wh89.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/andes-inca-road-empire.md#image-lifecycle"
    }
  ]
};
