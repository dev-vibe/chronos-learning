import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "A merchant bringing a donkey loaded with salt into the kingdom of Ghana owed the king one gold dinar.",
          "modules": [
            {
              "id": "module.wh66.story1",
              "type": "prose",
              "body": "A merchant bringing a donkey loaded with salt into the kingdom of Ghana owed the king one gold dinar. If the merchant took that salt out again, the king wanted two more. At least, those were the prices a writer named al-Bakri reported nearly a thousand years ago.",
              "claimIds": [
                "claim.wh66.story1"
              ],
              "sourceIds": [
                "source.wh66.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh66.story2",
          "heading": "Between desert and grassland",
          "purpose": "Ancient Ghana lay hundreds of miles northwest of the modern country with that name.",
          "modules": [
            {
              "id": "module.wh66.story2",
              "type": "prose",
              "body": "Ancient Ghana lay hundreds of miles northwest of the modern country with that name. Its Soninke rulers controlled important stops in the [[Sahel]], the belt of grasslands along the southern edge of the Sahara. To the north lay great deposits of salt. To the south lay lands rich in gold.",
              "claimIds": [
                "claim.wh66.story2"
              ],
              "sourceIds": [
                "source.wh66.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh66.story3",
          "heading": "The value of a well",
          "purpose": "A merchant could buy salt in the desert and sell it to people farther south who needed it for food.",
          "modules": [
            {
              "id": "module.wh66.story3",
              "type": "prose",
              "body": "A merchant could buy salt in the desert and sell it to people farther south who needed it for food. But salt was heavy. An animal carrying a valuable load still needed water, and so did the people walking beside it. A dependable stop on the way could draw traders again and again.",
              "claimIds": [
                "claim.wh66.story3"
              ],
              "sourceIds": [
                "source.wh66.ref1",
                "source.wh66.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh66.story4",
          "heading": "Two towns near each other",
          "purpose": "Al-Bakri described the capital as two towns.",
          "modules": [
            {
              "id": "module.wh66.story4",
              "type": "prose",
              "body": "Al-Bakri described the capital as two towns. In one, Muslim traders could find mosques, scholars and wells. In the other, the king held court. Al-Bakri gathered reports from others. Archaeologists are still working out how the towns in his account fit the places they can dig up today.",
              "claimIds": [
                "claim.wh66.story4"
              ],
              "sourceIds": [
                "source.wh66.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh66.story5",
          "heading": "Gold dust and nuggets",
          "purpose": "According to al-Bakri, people traded gold dust while the king claimed the big nuggets for himself.",
          "modules": [
            {
              "id": "module.wh66.story5",
              "type": "prose",
              "body": "According to al-Bakri, people traded gold dust while the king claimed the big nuggets for himself. Then there were the fees. One load of salt coming in and going out could bring the king three dinars. The ruler could make money even when somebody else dug the salt, owned the donkey and found the buyer.",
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
            "source.wh66.ref2"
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
        "claim.wh66.story5"
      ],
      "sourceIds": [
        "source.wh66.ref1",
        "source.wh66.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh66.read",
        "prompt.wh66.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh66.story1",
      "statement": "A merchant bringing a donkey loaded with salt into the kingdom of Ghana owed the king one gold dinar.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.story2",
      "statement": "Ancient Ghana lay hundreds of miles northwest of the modern country with that name.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.story3",
      "statement": "A merchant could buy salt in the desert and sell it to people farther south who needed it for food.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1",
        "source.wh66.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.story4",
      "statement": "Al-Bakri described the capital as two towns.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh66.story5",
      "statement": "According to al-Bakri, people traded gold dust while the king claimed the big nuggets for himself.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh66.ref1",
        "source.wh66.ref2"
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Extract from pp. 78–87, two towns and donkey-load rates. Translated geographical account. Reported prices and royal claims, no audited receipts.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh66.ref2",
      "title": "The Trans-Saharan Gold Trade (7th–14th Century) - The Metropolitan Museum of Art",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/the-trans-saharan-gold-trade-7th-14th-century",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Gold Trade and the Kingdom of Ancient Ghana. Places the Soninke polity in the wider exchange. Uses the same medieval account for court details.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh66.read",
      "lessonId": "lesson.west-africa.ghana-and-sahara",
      "kind": "supported-selection",
      "required": true,
      "question": "How did Ghana’s rulers earn money from salt dug far away?",
      "hint": "Look again at “Paying for the same salt twice”. Follow one load of salt into Ghana and out again.",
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
  ]
};
