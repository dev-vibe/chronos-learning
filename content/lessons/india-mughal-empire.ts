import type { AuthoredContentModule } from '../assemble';

export const wh102Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.india.mughal-empire",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Mughal Empire and Akbar's Court",
      "masthead": "1526–1707 CE",
      "place": "The Mughal Empire in South Asia",
      "chronology": {
        "startYear": 1526,
        "endYear": 1707,
        "display": "1526–1707 CE",
        "approximate": false
      },
      "significance": "How did a harvest in a distant village help pay for an emperor’s armies and court?",
      "learningOutcome": "Akbar’s officials turned crops and prices into tax demands, but governing a large and varied empire depended on cooperation and bargaining with local power holders.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh102.story1",
          "heading": "A field in the accounts",
          "purpose": "To a family farming in northern India in the late 1500s, a field of grain meant food for the coming year.",
          "modules": [
            {
              "id": "module.wh102.story1",
              "type": "prose",
              "body": "To a family farming in northern India in the late 1500s, a field of grain meant food for the coming year. To officials working for the Mughal emperor Akbar, it also meant money for soldiers and the court. They needed a way to turn a patch of earth into a number the emperor could use.",
              "claimIds": [
                "claim.wh102.story1"
              ],
              "sourceIds": [
                "source.wh102.ref1",
                "source.wh102.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh102.story2",
          "heading": "Measuring a harvest",
          "purpose": "But two fields of the same size might produce very different harvests.",
          "modules": [
            {
              "id": "module.wh102.story2",
              "type": "prose",
              "body": "Officials measured fields. But two fields of the same size might produce very different harvests. Under Akbar, the official Todar Mal helped organize surveys of how much different crops usually yielded and what people paid for them. With those figures officials could work out a tax demand in money, even before the farmer sold any grain.",
              "claimIds": [
                "claim.wh102.story2"
              ],
              "sourceIds": [
                "source.wh102.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh102.story3",
          "heading": "Collecting what was owed",
          "purpose": "A number in a register still had to travel back to the village as a demand for payment.",
          "modules": [
            {
              "id": "module.wh102.story3",
              "type": "prose",
              "body": "A number in a register still had to travel back to the village as a demand for payment. Powerful local landholders known as [[zamindars]] helped collect taxes. They knew the people and the land. Some had armed followers of their own. An emperor who needed their help had to reckon with their power too.",
              "claimIds": [
                "claim.wh102.story3"
              ],
              "sourceIds": [
                "source.wh102.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh102.story4",
          "heading": "An emperor seeks allies",
          "purpose": "Many of the people whose crops supported his court were Hindu.",
          "modules": [
            {
              "id": "module.wh102.story4",
              "type": "prose",
              "body": "Akbar was Muslim. Many of the people whose crops supported his court were Hindu. He brought Hindu nobles into his service and invited people of different faiths to discuss religion. Making room for different beliefs helped him win allies among families that already held power in the lands he ruled.",
              "claimIds": [
                "claim.wh102.story4"
              ],
              "sourceIds": [
                "source.wh102.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh102.story5",
          "heading": "A family after a bad harvest",
          "purpose": "A great book compiled at Akbar's court sets out figures for district after district.",
          "modules": [
            {
              "id": "module.wh102.story5",
              "type": "prose",
              "body": "A great book compiled at Akbar's court sets out figures for district after district. Look closely, though, and some provinces give details that others leave out. Even a full row of figures can describe what officials expected to collect. To learn what a family had left to eat after a bad harvest, we would need to know what the tax collector actually took.",
              "claimIds": [
                "claim.wh102.story5"
              ],
              "sourceIds": [
                "source.wh102.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh102.think",
          "heading": "Your turn",
          "purpose": "The tax was based on a usual harvest. This year farmers had less grain to sell.",
          "modules": [
            {
              "id": "module.wh102.think1",
              "type": "prompt",
              "promptId": "prompt.wh102.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh102.think2",
              "type": "prompt",
              "promptId": "prompt.wh102.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh102.word1",
          "label": "zamindars",
          "kind": "word",
          "primarySectionId": "section.wh102.story3",
          "definition": "People with local rights over land and revenue who often helped the Mughal state collect taxes.",
          "gloss": "powerful local landholders",
          "featured": true,
          "claimIds": [
            "claim.wh102.story3"
          ],
          "sourceIds": [
            "source.wh102.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh102.story1",
        "section.wh102.story2",
        "section.wh102.story3",
        "section.wh102.story4",
        "section.wh102.story5",
        "section.wh102.think"
      ],
      "claimIds": [
        "claim.wh102.story1",
        "claim.wh102.story2",
        "claim.wh102.story3",
        "claim.wh102.story4",
        "claim.wh102.story5"
      ],
      "sourceIds": [
        "source.wh102.ref1",
        "source.wh102.ref2",
        "source.wh102.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh102.read",
        "prompt.wh102.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh102.story1",
      "statement": "To a family farming in northern India in the late 1500s, a field of grain meant food for the coming year.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref1",
        "source.wh102.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.story2",
      "statement": "But two fields of the same size might produce very different harvests.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.story3",
      "statement": "A number in a register still had to travel back to the village as a demand for payment.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.story4",
      "statement": "Many of the people whose crops supported his court were Hindu.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh102.story5",
      "statement": "A great book compiled at Akbar's court sets out figures for district after district.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh102.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh102.ref1",
      "title": "Peasants, Zamindars and the State",
      "publisher": "NCERT, Themes in Indian History",
      "url": "https://www.ncert.nic.in/textbook/pdf/lehs204.pdf#page=2",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Chapter on rural society, opening, zamindars and Ain data discussion pp. 219–221. Collection roles, assessment fields and uneven provincial reporting. State records dominate.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh102.ref2",
      "title": "Akbar’s administration and Todar Mal",
      "publisher": "NCERT, India",
      "url": "https://www.ncert.nic.in/textbook/pdf/hees102.pdf#page=35",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Todar Mal, surveys of prices and yields. How measurements informed the demand. Check its sweeping coverage claim against regional gaps.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh102.ref3",
      "title": "2.1 India and International Connections",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/2-1-india-and-international-connections",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §2.1 Akbar and religious policy. Religious accommodation and political reach. Leave details of individual tax dates aside.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh102.read",
      "lessonId": "lesson.india.mughal-empire",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Akbar's officials check crop prices as well as the size of a field?",
      "hint": "Look again at “Measuring a harvest”. In what form did officials write the tax demand?",
      "explanation": "The size and usual harvest gave an amount of grain. Prices helped turn it into money.",
      "options": [
        {
          "label": "They needed to count how many people lived on the farm.",
          "feedback": "Look again at “Measuring a harvest”. In what form did officials write the tax demand?",
          "id": "option.wh102.choice3"
        },
        {
          "label": "They needed to turn the expected harvest into a sum of money.",
          "feedback": "The size and usual harvest gave an amount of grain. Prices helped turn it into money.",
          "id": "option.wh102.choice1"
        },
        {
          "label": "They needed to decide which nobles could enter the court.",
          "feedback": "Look again at “Measuring a harvest”. In what form did officials write the tax demand?",
          "id": "option.wh102.choice2"
        }
      ],
      "bestOptionId": "option.wh102.choice1"
    },
    {
      "id": "prompt.wh102.apply",
      "lessonId": "lesson.india.mughal-empire",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A flood ruins half a village's crop. Why might the old tax figure be hard for farmers to pay? Use the story to explain in one or two sentences.",
      "hint": "Look again at “Measuring a harvest”. The old figure was worked out using…",
      "explanation": "The tax was based on a usual harvest. This year farmers had less grain to sell."
    }
  ]
};
