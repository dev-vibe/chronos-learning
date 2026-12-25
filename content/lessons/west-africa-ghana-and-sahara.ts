import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh66Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.west-africa.ghana-and-sahara",
      "status": "draft",
      "legacyAliases": [],
      "title": "Ghana and Trans-Saharan Exchange",
      "masthead": "c. 700–1100 CE",
      "place": "The western Sahel, in present-day Mauritania and Mali",
      "chronology": {
        "startYear": 700,
        "endYear": 1100,
        "display": "c. 700–1100 CE",
        "approximate": true
      },
      "significance": "How could a king grow rich on salt that somebody else dug up?",
      "learningOutcome": "Soninke rulers gained power by controlling important stops on the roads linking desert salt and West African gold.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh66.story1",
          "heading": "Paying for the same salt twice",
          "purpose": "Al-Bakri reported that Ghana’s king charged one gold dinar per donkey-load of salt entering the kingdom and two more when it left.",
          "modules": [
            {
              "id": "module.wh66.story1",
              "type": "prose",
              "body": "Imagine you’ve just led a donkey loaded with salt into the West African kingdom of Ghana. You’ve paid the king’s entry fee with a gold coin called a dinar. A buyer here offers to take the whole load. Farther down the road, outside Ghana, you could get two dinars more. Do you keep walking?\n\nThere’s a catch. According to the geographer al-Bakri, writing around 1068, the king charged another two dinars for every donkey-load of salt that left his kingdom.",
              "claimIds": [
                "claim.wh66.story1"
              ],
              "sourceIds": [
                "source.wh66.ref1",
                "source.wh66.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh66.story2",
          "heading": "Between desert and grassland",
          "purpose": "Ghana’s Soninke rulers controlled trading stops between Saharan salt sources and West African goldfields.",
          "modules": [
            {
              "id": "module.wh66.story2",
              "type": "prose",
              "body": "Ancient Ghana lay in parts of today’s Mauritania and Mali, far northwest of the modern country called Ghana. Here in the [[Sahel]], a belt of grassland along the Sahara’s southern edge, Soninke rulers controlled busy trading towns.\n\nBy the 700s, groups of merchants called caravans crossed the desert each year with camels. They brought Saharan salt south to sell. Gold from West African mines traveled north, where rulers needed it to make coins.",
              "claimIds": [
                "claim.wh66.story2"
              ],
              "sourceIds": [
                "source.wh66.ref2",
                "source.wh66.ref3",
                "source.wh66.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh66.story3",
          "heading": "The value of a well",
          "purpose": "Access to water influenced which routes merchants could take and where rulers could collect fees.",
          "modules": [
            {
              "id": "module.wh66.story3",
              "type": "prose",
              "body": "Why go through Ghana at all if you could avoid those fees? Think about what else your donkey has to carry. Every extra bag of water leaves less room for salt.\n\nA merchant who knew where to find a good well could plan the journey around it. Even a longer road could be worth taking if it offered water along the way. A ruler who controlled a stop that many traders chose could collect fees on load after load.",
              "claimIds": [
                "claim.wh66.story3"
              ],
              "sourceIds": [
                "source.wh66.ref1",
                "source.wh66.ref2",
                "source.wh66.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh66.story4",
          "heading": "Two towns near each other",
          "purpose": "Al-Bakri’s secondhand description of Ghana’s capital connects wells and gardens with a pair of closely linked towns.",
          "modules": [
            {
              "id": "module.wh66.story4",
              "type": "prose",
              "body": "One detail in al-Bakri’s account tells us how much water people could draw near Ghana’s capital. They had enough to grow vegetables as well as to drink.\n\nHe described two towns six miles apart, with houses all the way between them. Near the wells stood a Muslim town with twelve mosques. The king held court in the other town.\n\nAl-Bakri worked in Spain, piecing together travelers’ reports and older writings. Archaeologists still debate exactly where those towns stood.",
              "claimIds": [
                "claim.wh66.story4"
              ],
              "sourceIds": [
                "source.wh66.ref1",
                "source.wh66.ref3",
                "source.wh66.ref4"
              ]
            },
            {
              "id": "module.wh66.evidence",
              "type": "knowledge",
              "eyebrow": "Evidence",
              "title": "Two donkeys and a nugget",
              "body": "Two loaded donkeys enter Ghana together. One leaves its salt with a local buyer. The other carries its salt out of Ghana. That day a miner in Ghana finds a gold nugget. Under al-Bakri’s rules, what could the king collect? What would he lose if both donkeys went around Ghana instead?",
              "items": [
                {
                  "label": "Salt arriving",
                  "detail": "The king charges one gold dinar for each donkey-load entering Ghana."
                },
                {
                  "label": "Salt leaving",
                  "detail": "Each load carried out costs another two dinars. An empty donkey owes no salt fee."
                },
                {
                  "label": "Gold from a local mine",
                  "detail": "The king claims nuggets found in his lands. People can keep the gold dust."
                }
              ],
              "sourceIds": [
                "source.wh66.ref1"
              ],
              "claimIds": [
                "claim.wh66.clue1",
                "claim.wh66.clue2",
                "claim.wh66.clue3",
                "claim.wh66.finding"
              ]
            },
            {
              "id": "module.wh66.finding",
              "type": "prose",
              "body": "The king could claim four dinars and a nugget. Both loads owe the entry fee, but only one owes the exit fee. The detour costs the king all four dinars. His claim to the nugget still stands because it depends on where the miner found it and what form the gold took.",
              "sourceIds": [
                "source.wh66.ref1"
              ],
              "claimIds": [
                "claim.wh66.clue1",
                "claim.wh66.clue2",
                "claim.wh66.clue3",
                "claim.wh66.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh66.story5",
          "heading": "Gold dust and nuggets",
          "purpose": "The king’s reported claim to gold nuggets worked differently from his fees on passing salt loads.",
          "modules": [
            {
              "id": "module.wh66.story5",
              "type": "prose",
              "body": "For a miner in Ghana, the shape of a find could matter. Al-Bakri wrote that people could trade tiny grains of gold dust. If they dug up a nugget, the king claimed it. We don’t know how often miners handed one over.\n\nAnd your donkey? Sell the salt here. The extra two dinars would go straight to the king, and you’d still have to feed the donkey for the longer trip. Either way, the king has already earned a dinar from salt somebody else dug up.",
              "claimIds": [
                "claim.wh66.story5"
              ],
              "sourceIds": [
                "source.wh66.ref1",
                "source.wh66.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh66.think",
          "heading": "Your turn",
          "purpose": "Merchants might use a different road and avoid the stop where the king collected fees.",
          "modules": [
            {
              "id": "module.wh66.think1",
              "type": "prompt",
              "promptId": "prompt.wh66.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh66.think2",
              "type": "prompt",
              "promptId": "prompt.wh66.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh66.word1",
          "label": "Sahel",
          "kind": "word",
          "primarySectionId": "section.wh66.story2",
          "definition": "A belt of land between the Sahara and wetter lands farther south.",
          "gloss": "grasslands south of the Sahara",
          "featured": true,
          "claimIds": [
            "claim.wh66.story2"
          ],
          "sourceIds": [
            "source.wh66.ref2",
            "source.wh66.ref3",
            "source.wh66.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh66.story1",
        "section.wh66.story2",
        "section.wh66.story3",
        "section.wh66.story4",
        "section.wh66.story5",
        "section.wh66.think"
      ],
      "claimIds": [
        "claim.wh66.story1",
        "claim.wh66.story2",
        "claim.wh66.story3",
        "claim.wh66.story4",
        "claim.wh66.story5",
        "claim.wh66.clue1",
        "claim.wh66.clue2",
        "claim.wh66.clue3",
        "claim.wh66.finding"
      ],
      "sourceIds": [
        "source.wh66.ref1",
        "source.wh66.ref3",
        "source.wh66.ref2",
        "source.wh66.ref4"
      ],
      "mediaIds": [
        "media.wh66.hero"
      ],
      "promptIds": [
        "prompt.wh66.read",
        "prompt.wh66.apply"
      ],
      "heroMediaId": "media.wh66.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined stop in Ghana’s western Sahel around 1068. Al-Bakri reckoned the salt fee by the donkey-load."
    }
  ],
  "claims": [
    {
      "id": "claim.wh66.story1",
      "statement": "Al-Bakri reported that Ghana’s king charged one gold dinar per donkey-load of salt entering the kingdom and two more when it left.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1",
        "source.wh66.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.story2",
      "statement": "Ghana’s Soninke rulers controlled trading stops between Saharan salt sources and West African goldfields.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref2",
        "source.wh66.ref3",
        "source.wh66.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.story3",
      "statement": "Access to water influenced which routes merchants could take and where rulers could collect fees.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1",
        "source.wh66.ref2",
        "source.wh66.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.story4",
      "statement": "Al-Bakri’s secondhand description of Ghana’s capital connects wells and gardens with a pair of closely linked towns.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1",
        "source.wh66.ref3",
        "source.wh66.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.story5",
      "statement": "The king’s reported claim to gold nuggets worked differently from his fees on passing salt loads.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1",
        "source.wh66.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.clue1",
      "statement": "Salt arriving — The king charges one gold dinar for each donkey-load entering Ghana.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.clue2",
      "statement": "Salt leaving — Each load carried out costs another two dinars. An empty donkey owes no salt fee.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.clue3",
      "statement": "Gold from a local mine — The king claims nuggets found in his lands. People can keep the gold dust.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.finding",
      "statement": "The king could claim four dinars and a nugget. Both loads owe the entry fee, but only one owes the exit fee. The detour costs the king all four dinars. His claim to the nugget still stands because it depends on where the miner found it and what form the gold took.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh66.ref1",
      "title": "Al-Bakri on West Africa",
      "publisher": "John Jay College, CUNY, after J. F. P. Hopkins",
      "url": "https://jjcweb.jjay.cuny.edu/history/worldspring09/paperdemo/albakriunderline.html",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. J. F. P. Hopkins translation, edited excerpt from pp. 78–87. The opening paragraphs of “Ghana and the Customs of its Inhabitants” describe wells, vegetable gardens, twelve mosques, the royal court and houses between the towns. The salt and gold paragraphs give the entry and exit rates per load and distinguish royal nuggets from gold dust.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh66.ref2",
      "title": "The Trans-Saharan Gold Trade (7th–14th Century) - The Metropolitan Museum of Art",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/the-trans-saharan-gold-trade-7th-14th-century",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “Gold Trade and the Kingdom of Ancient Ghana” describes annual camel caravans from the eighth century, the Soninke polity, Saharan salt, demand for gold to mint coins and Bambuk gold. “Gold Trade and the Mali Empire” identifies Ghana’s control of Audaghost by 1050 and the later shift in routes.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh66.ref3",
      "title": "David C. Conrad, Empires of Medieval West Africa: Ghana, Mali, and Songhay",
      "publisher": "David C. Conrad, Empires of Medieval West Africa: Ghana, Mali, and Songhay",
      "url": "https://sahistory.org.za/sites/default/files/archive-files3/david_c._conrad_empires_of_medieval_west_africabook4me.org_.pdf#page=68",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Chapter 4, “The Soninke People of the Ghana Empire,” printed p. 67. Places the Soninke in the Sahel, dates al-Bakri’s work to 1067–68 and explains his reliance on traders’ reports and earlier texts while writing in Spain."
    },
    {
      "id": "source.wh66.ref4",
      "title": "Reconnecting the Forest, Savanna, and Sahel in West Africa: The Sociopolitical Implications of a Long-Networked Past",
      "publisher": "Reconnecting the Forest, Savanna, and Sahel in West Africa: The Sociopolitical Implications of a Long-Networked Past",
      "url": "https://link.springer.com/article/10.1007/s10814-024-09201-w",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. “Aspirational Kingdoms of Ghana (Wagadu), Gao, and the Mercantile Cities in the Niger Bend” discusses the competing locations for Ghana’s center, trade through Koumbi Saleh, water on its routes and the Bambuk goldfields."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh66.read",
      "lessonId": "lesson.west-africa.ghana-and-sahara",
      "kind": "supported-selection",
      "required": true,
      "question": "How did Ghana’s rulers earn money from salt dug far away?",
      "hint": "Look again at “Paying for the same salt twice”.",
      "explanation": "A fee on each load let rulers earn money from trade passing through their kingdom.",
      "options": [
        {
          "label": "They sold the salt mines to gold traders.",
          "feedback": "Look again at “Paying for the same salt twice”. Follow one load of salt into Ghana and out again.",
          "id": "option.wh66.choice3"
        },
        {
          "label": "They charged traders for bringing salt through their land.",
          "feedback": "A fee on each load let rulers earn money from trade passing through their kingdom.",
          "id": "option.wh66.choice1"
        },
        {
          "label": "They made traders leave every load at the wells.",
          "feedback": "Look again at “Paying for the same salt twice”. Follow one load of salt into Ghana and out again.",
          "id": "option.wh66.choice2"
        }
      ],
      "bestOptionId": "option.wh66.choice1"
    },
    {
      "id": "prompt.wh66.apply",
      "lessonId": "lesson.west-africa.ghana-and-sahara",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine the main well on a busy road dries up. Why might the king collect less money even if people still want just as much salt?",
      "hint": "Look again at “The value of a well”. Where would traders take thirsty animals instead?",
      "explanation": "Merchants might use a different road and avoid the stop where the king collected fees."
    }
  ],
  "cards": [
    {
      "id": "card.wh66.story",
      "title": "Paying for the same salt twice",
      "category": "event",
      "cardClass": "witness",
      "date": {
        "startYear": 700,
        "endYear": 1100,
        "display": "c. 700–1100 CE",
        "approximate": true
      },
      "place": "The western Sahel, in present-day Mauritania and Mali",
      "significance": "How could Ghana’s king earn gold from salt someone else dug up?",
      "revealTitle": "Paying for the same salt twice",
      "revealBody": "Soninke rulers controlled towns where traders stopped along the routes across the Sahara. According to al-Bakri, a donkey-load of salt could earn the king three gold dinars just by passing through Ghana.",
      "depictionLabel": "Reconstruction · Paying for the same salt twice",
      "facts": [
        "Ancient Ghana lay far northwest of the modern country of Ghana.",
        "Caravans carried Saharan salt south and West African gold north.",
        "Al-Bakri described wells that supplied drinking water and watered vegetable gardens.",
        "The king reportedly claimed gold nuggets while people could trade gold dust."
      ],
      "lessonIds": [
        "lesson.west-africa.ghana-and-sahara"
      ],
      "sourceIds": [
        "source.wh66.ref1",
        "source.wh66.ref3",
        "source.wh66.ref2",
        "source.wh66.ref4"
      ],
      "mediaId": "media.wh66.hero",
      "unlockLessonId": "lesson.west-africa.ghana-and-sahara",
      "recallPrompt": "Imagine the main well on a busy road dries up. Why might the king collect less money even if people still want just as much salt?"
    }
  ],
  "media": [
    {
      "id": "media.wh66.hero",
      "locator": mediaLocator('media.wh66.hero'),
      "alt": "A merchant counts out a fee beside a well while a donkey waits with blocks of salt strapped to its back.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Paying for the same salt twice",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh66.ref1",
        "source.wh66.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/west-africa-ghana-and-sahara.md#image-lifecycle"
    }
  ]
};
