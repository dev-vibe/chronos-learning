import type { AuthoredContentModule } from '../assemble';

export const wh178Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.climate.climate-crisis-and-global-response",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Climate Crisis and Global Response",
      "masthead": "1988–2025 CE",
      "place": "Global climate and the Paris Agreement",
      "chronology": {
        "startYear": 1988,
        "endYear": 2025,
        "display": "1988–2025 CE",
        "approximate": false
      },
      "significance": "Could the Sun and volcanoes explain the warming on their own?",
      "learningOutcome": "Human greenhouse gas emissions drove recent global warming. Who suffers most also depends on exposure and resources, and governments can act on both causes and harm.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh178.story1",
          "heading": "Two versions of Earth",
          "purpose": "Scientists studying why Earth has warmed have a problem.",
          "modules": [
            {
              "id": "module.wh178.story1",
              "type": "prose",
              "body": "Scientists studying why Earth has warmed have a problem. They can measure temperatures on our planet, but they don’t have a second Earth where people never burned coal or oil. How could they tell how much warming would have happened anyway?",
              "claimIds": [
                "claim.wh178.story1"
              ],
              "sourceIds": [
                "source.wh178.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh178.story2",
          "heading": "Testing a world without us",
          "purpose": "Models using changes in sunlight and volcanic eruptions alone fell short of explaining the long rise in recorded temperatures.",
          "modules": [
            {
              "id": "module.wh178.story2",
              "type": "prose",
              "body": "They built computer models using what we know about how air, oceans, ice and sunlight work. In one set of tests they included natural changes, such as shifts in the Sun’s energy and volcanic eruptions. The temperature rose and fell, but those changes alone fell short of explaining the long rise that thermometers recorded.",
              "claimIds": [
                "claim.wh178.story2"
              ],
              "sourceIds": [
                "source.wh178.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh178.story3",
          "heading": "Adding human activity",
          "purpose": "When scientists included gases released by people, the models came much closer to the measured warming.",
          "modules": [
            {
              "id": "module.wh178.story3",
              "type": "prose",
              "body": "When scientists included gases released by people, the models came much closer to the measured warming. Burning coal, oil and gas adds carbon dioxide to the air. It slows the escape of heat to space. Scientists compared many models and measurements and found that human activity drove the long-term warming.",
              "claimIds": [
                "claim.wh178.story3"
              ],
              "sourceIds": [
                "source.wh178.ref1",
                "source.wh178.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh178.story4",
          "heading": "Two towns in a drought",
          "purpose": "One has reservoirs with enough water to last until the rains return.",
          "modules": [
            {
              "id": "module.wh178.story4",
              "type": "prose",
              "body": "Imagine two farming towns with the same long spell of dry weather. One has reservoirs with enough water to last until the rains return. The other relies on a stream that has already run dry. A farmer can lose a whole harvest in the second town while a farmer in the first still has water for crops.",
              "claimIds": [
                "claim.wh178.story4"
              ],
              "sourceIds": [
                "source.wh178.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh178.story5",
          "heading": "Two kinds of action",
          "purpose": "Under the Paris Agreement of 2015, countries agreed to bring forward plans to tackle climate change and update them every five years.",
          "modules": [
            {
              "id": "module.wh178.story5",
              "type": "prose",
              "body": "Under the Paris Agreement of 2015, countries agreed to bring forward plans to tackle climate change and update them every five years. Replacing a coal plant with cleaner power can cut the gases that drive warming. Helping a town store water can protect people during the next drought. That second job is called [[adaptation]]. Communities have reasons to do both, even while countries argue over who should pay.",
              "claimIds": [
                "claim.wh178.story5"
              ],
              "sourceIds": [
                "source.wh178.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh178.think",
          "heading": "Your turn",
          "purpose": "A tank filled before the drought could supply crops during it. Replacing the plant helps limit future warming.",
          "modules": [
            {
              "id": "module.wh178.think1",
              "type": "prompt",
              "promptId": "prompt.wh178.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh178.think2",
              "type": "prompt",
              "promptId": "prompt.wh178.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh178.word1",
          "label": "adaptation",
          "kind": "word",
          "primarySectionId": "section.wh178.story5",
          "definition": "Changing how people live or work to reduce harm from climate change, such as storing water for dry periods.",
          "gloss": "preparing for a changing climate",
          "featured": true,
          "claimIds": [
            "claim.wh178.story5"
          ],
          "sourceIds": [
            "source.wh178.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh178.story1",
        "section.wh178.story2",
        "section.wh178.story3",
        "section.wh178.story4",
        "section.wh178.story5",
        "section.wh178.think"
      ],
      "claimIds": [
        "claim.wh178.story1",
        "claim.wh178.story2",
        "claim.wh178.story3",
        "claim.wh178.story4",
        "claim.wh178.story5"
      ],
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref2",
        "source.wh178.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh178.read",
        "prompt.wh178.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh178.story1",
      "statement": "Scientists studying why Earth has warmed have a problem.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.story2",
      "statement": "Models using changes in sunlight and volcanic eruptions alone fell short of explaining the long rise in recorded temperatures.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.story3",
      "statement": "When scientists included gases released by people, the models came much closer to the measured warming.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref1",
        "source.wh178.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.story4",
      "statement": "One has reservoirs with enough water to last until the rains return.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh178.story5",
      "statement": "Under the Paris Agreement of 2015, countries agreed to bring forward plans to tackle climate change and update them every five years.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh178.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh178.ref1",
      "title": "NCA5 Chapter 3: Earth Systems Processes handout",
      "publisher": "toolkit.climate.gov",
      "url": "https://toolkit.climate.gov/sites/default/files/2025-07/NCA5_Ch3_Earth-Systems_Handout.pdf#page=1",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. NCA5 chapter 3, human activities and natural drivers. Assessment of competing drivers, not a local forecast.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh178.ref2",
      "title": "AR6 Synthesis Report · Summary for Policymakers",
      "publisher": "ipcc.ch",
      "url": "https://www.ipcc.ch/site/assets/uploads/2023/03/Doc4_Approved_AR6_SYR_SPM.pdf#page=6",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. AR6 synthesis, A.2 and A.2.4. Assessed impacts on vulnerable populations and food systems.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh178.ref3",
      "title": "The Paris Agreement | UNFCCC",
      "publisher": "unfccc.int",
      "url": "https://unfccc.int/process-and-meetings/the-paris-agreement",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Nationally determined contributions and adaptation. Explains the agreement’s design rather than national success.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh178.read",
      "lessonId": "lesson.climate.climate-crisis-and-global-response",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did scientists include human activity in their tests?",
      "hint": "Look again at “Testing a world without us”.",
      "explanation": "Sunlight and volcanoes alone failed to account for the long temperature rise. Adding human activity brought the results closer.",
      "options": [
        {
          "label": "Natural changes alone fell short of the measured warming.",
          "feedback": "Sunlight and volcanoes alone failed to account for the long temperature rise. Adding human activity brought the results closer.",
          "id": "option.wh178.choice1"
        },
        {
          "label": "Every town had lost exactly the same amount of rain.",
          "feedback": "Look again at “Testing a world without us”. Compare the first set of tests with the thermometer record.",
          "id": "option.wh178.choice2"
        },
        {
          "label": "The first models had left out changes in sunlight.",
          "feedback": "Look again at “Testing a world without us”. Compare the first set of tests with the thermometer record.",
          "id": "option.wh178.choice3"
        }
      ],
      "bestOptionId": "option.wh178.choice1"
    },
    {
      "id": "prompt.wh178.apply",
      "lessonId": "lesson.climate.climate-crisis-and-global-response",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A town can build a water tank or replace a coal plant. Which project would help keep crops alive during the next dry spell, and why?",
      "hint": "Look again at “Two towns in a drought”. What did the better prepared town have when the stream dried up?",
      "explanation": "A tank filled before the drought could supply crops during it. Replacing the plant helps limit future warming."
    }
  ]
};
