import type { AuthoredContentModule } from '../assemble';

export const wh73Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.north-america.mississippian-cities",
      "status": "draft",
      "legacyAliases": [],
      "title": "Mississippian Cities and Cahokia",
      "masthead": "c. 900–1350 CE",
      "place": "Cahokia in the Mississippi valley",
      "chronology": {
        "startYear": 900,
        "endYear": 1350,
        "display": "c. 900–1350 CE",
        "approximate": true
      },
      "significance": "Who fed the people building a city this big?",
      "learningOutcome": "In the Mississippi valley, maize became a major food as communities grew. The city depended on work spread across fields, homes and neighboring settlements.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh73.story1",
          "heading": "A hill built by hand",
          "purpose": "Monks Mound at Cahokia rises about thirty meters above the broad Mississippi River plain.",
          "modules": [
            {
              "id": "module.wh73.story1",
              "type": "prose",
              "body": "Monks Mound at Cahokia rises about thirty meters above the broad Mississippi River plain. People built that hill one load of earth at a time. Think of the hours spent digging soil, carrying it uphill and packing it into place. On a day of hard work like that, who made sure the builders ate?",
              "claimIds": [
                "claim.wh73.story1"
              ],
              "sourceIds": [
                "source.wh73.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh73.story2",
          "heading": "The city around the mound",
          "purpose": "Around a thousand years ago, Cahokia grew into a great city near present-day St. Louis.",
          "modules": [
            {
              "id": "module.wh73.story2",
              "type": "prose",
              "body": "Around a thousand years ago, Cahokia grew into a great city near present-day St. Louis. Other mounds stood around open plazas large enough for crowds to gather. Beyond the plazas were homes, fields and smaller settlements. The people living in those outlying places had a big part in keeping the city alive.",
              "claimIds": [
                "claim.wh73.story2"
              ],
              "sourceIds": [
                "source.wh73.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh73.story3",
          "heading": "A kernel survives a fire",
          "purpose": "One way to follow the food is to look for maize, the grain we also call corn.",
          "modules": [
            {
              "id": "module.wh73.story3",
              "type": "prose",
              "body": "One way to follow the food is to look for [[maize]], the grain we also call corn. A kernel that gets scorched can survive in the ground for centuries. Researchers in Illinois dated ancient kernels directly. They wanted to know when people in the region began relying on maize for a large share of their food.",
              "claimIds": [
                "claim.wh73.story3"
              ],
              "sourceIds": [
                "source.wh73.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh73.story4",
          "heading": "From crop to daily meal",
          "purpose": "Researchers comparing dates for maize kernels with chemical traces in human remains identified a sharp rise in maize consumption around 900–1000 CE.",
          "modules": [
            {
              "id": "module.wh73.story4",
              "type": "prose",
              "body": "Finding a kernel tells you that somebody had corn. Eating corn often also leaves a chemical trace in a person’s bones. Comparing those traces with the dates of the kernels, the team found a sharp rise in maize eating around 900 to 1000 CE. People kept using other foods they had long gathered and grown.",
              "claimIds": [
                "claim.wh73.story4"
              ],
              "sourceIds": [
                "source.wh73.ref2",
                "source.wh73.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh73.story5",
          "heading": "Feeding the mound builders",
          "purpose": "When people turned out to build a mound, crops still needed care.",
          "modules": [
            {
              "id": "module.wh73.story5",
              "type": "prose",
              "body": "Now go back to the slope. When people turned out to build a mound, crops still needed care. Food from earlier harvests had to be kept dry, carried to the right place and prepared. Families might have shared food, traded it or owed some to leaders. However the meals arrived, the work began far from the mound.",
              "claimIds": [
                "claim.wh73.story5"
              ],
              "sourceIds": [
                "source.wh73.ref1",
                "source.wh73.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh73.think",
          "heading": "Your turn",
          "purpose": "Families might have to look for more food instead of carrying earth, and workers would need other meals.",
          "modules": [
            {
              "id": "module.wh73.think1",
              "type": "prompt",
              "promptId": "prompt.wh73.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh73.think2",
              "type": "prompt",
              "promptId": "prompt.wh73.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh73.word1",
          "label": "maize",
          "kind": "word",
          "primarySectionId": "section.wh73.story3",
          "definition": "A grain grown in the Americas long before Europeans arrived.",
          "gloss": "another name for corn",
          "featured": true,
          "claimIds": [
            "claim.wh73.story3"
          ],
          "sourceIds": [
            "source.wh73.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh73.story1",
        "section.wh73.story2",
        "section.wh73.story3",
        "section.wh73.story4",
        "section.wh73.story5",
        "section.wh73.think"
      ],
      "claimIds": [
        "claim.wh73.story1",
        "claim.wh73.story2",
        "claim.wh73.story3",
        "claim.wh73.story4",
        "claim.wh73.story5"
      ],
      "sourceIds": [
        "source.wh73.ref1",
        "source.wh73.ref2",
        "source.wh73.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh73.read",
        "prompt.wh73.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh73.story1",
      "statement": "Monks Mound at Cahokia rises about thirty meters above the broad Mississippi River plain.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.story2",
      "statement": "Around a thousand years ago, Cahokia grew into a great city near present-day St. Louis.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.story3",
      "statement": "One way to follow the food is to look for maize, the grain we also call corn.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.story4",
      "statement": "Researchers comparing dates for maize kernels with chemical traces in human remains identified a sharp rise in maize consumption around 900–1000 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref2",
        "source.wh73.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.story5",
      "statement": "When people turned out to build a mound, crops still needed care.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref1",
        "source.wh73.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh73.ref1",
      "title": "Cahokia Mounds State Historic Site - UNESCO World Heritage Centre",
      "publisher": "UNESCO World Heritage Centre",
      "url": "https://whc.unesco.org/en/list/198/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Site description, Monks Mound and satellite communities. Scale and settlement pattern. A maximum footprint gives no exact number of workers.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh73.ref2",
      "title": "News - New Thoughts on Corn Cultivation at Cahokia - Archaeology Magazine",
      "publisher": "Archaeology, Archaeological Institute of America",
      "url": "https://archaeology.org/news/2020/05/19/200519-illinois-cahokia-maize/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Report on directly dated kernels and dietary analysis. Summarizes the Illinois team’s study. No independent replication.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh73.ref3",
      "title": "Isotopic Confirmation of the Timing and Intensity of Maize Consumption in Greater Cahokia | American Antiquity | Cambridge Core",
      "publisher": "American Antiquity, Cambridge University Press",
      "url": "https://www.cambridge.org/core/journals/american-antiquity/article/abs/isotopic-confirmation-of-the-timing-and-intensity-of-maize-consumption-in-greater-cahokia/18D70835505B14A03E28D7FAB039B665",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Timing and intensity study overview. Underlying study lead for the revised chronology. Verify full regional tables before narrowing dates.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh73.read",
      "lessonId": "lesson.north-america.mississippian-cities",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did researchers study bones as well as old corn kernels?",
      "hint": "Look again at “From crop to daily meal”.",
      "explanation": "The chemical traces help distinguish having corn around from eating a lot of it.",
      "options": [
        {
          "label": "They wanted to know how often people ate corn.",
          "feedback": "The chemical traces help distinguish having corn around from eating a lot of it.",
          "id": "option.wh73.choice1"
        },
        {
          "label": "They wanted to know how tall the mound once stood.",
          "feedback": "Look again at “From crop to daily meal”. What could bones tell you that a burnt kernel could never show?",
          "id": "option.wh73.choice2"
        },
        {
          "label": "They wanted to know how much corn a leader collected.",
          "feedback": "Look again at “From crop to daily meal”. What could bones tell you that a burnt kernel could never show?",
          "id": "option.wh73.choice3"
        }
      ],
      "bestOptionId": "option.wh73.choice1"
    },
    {
      "id": "prompt.wh73.apply",
      "lessonId": "lesson.north-america.mississippian-cities",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a flood ruins grain stored in the villages. Why might work on a mound slow down even if the mound stays dry?",
      "hint": "Look again at “Feeding the mound builders”. Think about where the builders’ meals came from.",
      "explanation": "Families might have to look for more food instead of carrying earth, and workers would need other meals."
    }
  ]
};
