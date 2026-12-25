import type { AuthoredContentModule } from '../assemble';

export const wh130Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.environment.fossil-energy-and-planetary-change",
      "status": "draft",
      "legacyAliases": [],
      "title": "Fossil Energy and Planetary Change",
      "masthead": "c. 1750–1914 CE",
      "place": "Industrial regions and the atmosphere",
      "chronology": {
        "startYear": 1750,
        "endYear": 1914,
        "display": "c. 1750–1914 CE",
        "approximate": true
      },
      "significance": "How can we tell what happened to the coal after it went up a smokestack?",
      "learningOutcome": "People dug up carbon stored underground for millions of years. Burning fuel returned it to the air, where rising carbon dioxide began changing how much heat Earth retained.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh130.story1",
          "heading": "Air from another century",
          "purpose": "There are places where you can still find a little of the air people breathed before steam engines spread across the world.",
          "modules": [
            {
              "id": "module.wh130.story1",
              "type": "prose",
              "body": "There are places where you can still find a little of the air people breathed before steam engines spread across the world. It sits inside tiny bubbles in old ice. That air helps answer a question about a fuel that seemed to disappear as soon as people used it.",
              "claimIds": [
                "claim.wh130.story1"
              ],
              "sourceIds": [
                "source.wh130.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh130.story2",
          "heading": "A train burns coal",
          "purpose": "Follow a lump of coal from a mine into the fire beneath a locomotive’s boiler.",
          "modules": [
            {
              "id": "module.wh130.story2",
              "type": "prose",
              "body": "Follow a lump of coal from a mine into the fire beneath a locomotive’s boiler. The heat turns water into steam. The steam pushes parts that turn the wheels. Hours later, the train is far down the track. A little ash remains in the firebox. Where did the rest of the coal go?",
              "claimIds": [
                "claim.wh130.story2"
              ],
              "sourceIds": [
                "source.wh130.ref1",
                "source.wh130.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh130.story3",
          "heading": "Carbon leaves the engine",
          "purpose": "Coal contains carbon from plants that grew long ago.",
          "modules": [
            {
              "id": "module.wh130.story3",
              "type": "prose",
              "body": "Coal contains carbon from plants that grew long ago. As coal burns, carbon joins oxygen from the air to form an invisible gas called [[carbon dioxide]]. It escapes along with the smoke. During the 1800s, more and more factories, ships and trains burned coal. People dug up carbon that had been underground for millions of years and returned it to the air.",
              "claimIds": [
                "claim.wh130.story3"
              ],
              "sourceIds": [
                "source.wh130.ref1",
                "source.wh130.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh130.story4",
          "heading": "More than one cause",
          "purpose": "People also cleared forests to make room for fields.",
          "modules": [
            {
              "id": "module.wh130.story4",
              "type": "prose",
              "body": "People also cleared forests to make room for fields. When cut trees burned or rotted, they released carbon too. To work out how much came from each activity, researchers use different records. Estimates of fuel use help with coal. Estimates of how much land people cleared help with forests. The farther back we go, the patchier those records get.",
              "claimIds": [
                "claim.wh130.story4"
              ],
              "sourceIds": [
                "source.wh130.ref2",
                "source.wh130.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh130.story5",
          "heading": "What stayed in the air",
          "purpose": "Snow that slowly packs into ice traps bubbles.",
          "modules": [
            {
              "id": "module.wh130.story5",
              "type": "prose",
              "body": "Snow that slowly packs into ice traps bubbles. By comparing air from layers of different ages, scientists can track a rise in carbon dioxide through the industrial era. Some of the carbon dioxide released each year went into oceans and plants. The bubbles tell us about the share that stayed behind and built up. With more carbon dioxide in the air, less heat escaped to space at the same temperature.",
              "claimIds": [
                "claim.wh130.story5"
              ],
              "sourceIds": [
                "source.wh130.ref2",
                "source.wh130.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh130.think",
          "heading": "Your turn",
          "purpose": "People might clear and burn more forest in the second year.",
          "modules": [
            {
              "id": "module.wh130.think1",
              "type": "prompt",
              "promptId": "prompt.wh130.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh130.think2",
              "type": "prompt",
              "promptId": "prompt.wh130.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh130.word1",
          "label": "carbon dioxide",
          "kind": "word",
          "primarySectionId": "section.wh130.story3",
          "definition": "This gas forms when carbon in fuels such as coal combines with oxygen as it burns.",
          "gloss": "gas containing carbon and oxygen",
          "featured": true,
          "claimIds": [
            "claim.wh130.story3"
          ],
          "sourceIds": [
            "source.wh130.ref1",
            "source.wh130.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh130.story1",
        "section.wh130.story2",
        "section.wh130.story3",
        "section.wh130.story4",
        "section.wh130.story5",
        "section.wh130.think"
      ],
      "claimIds": [
        "claim.wh130.story1",
        "claim.wh130.story2",
        "claim.wh130.story3",
        "claim.wh130.story4",
        "claim.wh130.story5"
      ],
      "sourceIds": [
        "source.wh130.ref1",
        "source.wh130.ref2",
        "source.wh130.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh130.read",
        "prompt.wh130.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh130.story1",
      "statement": "There are places where you can still find a little of the air people breathed before steam engines spread across the world.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.story2",
      "statement": "Follow a lump of coal from a mine into the fire beneath a locomotive’s boiler.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref1",
        "source.wh130.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.story3",
      "statement": "Coal contains carbon from plants that grew long ago.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref1",
        "source.wh130.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.story4",
      "statement": "People also cleared forests to make room for fields.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref2",
        "source.wh130.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh130.story5",
      "statement": "Snow that slowly packs into ice traps bubbles.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh130.ref2",
        "source.wh130.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh130.ref1",
      "title": "Fossil Fuels",
      "publisher": "Our World in Data",
      "url": "https://ourworldindata.org/fossil-fuels?trk=article-ssr-frontend-pulse_little-text-block",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Global fossil fuel consumption since 1800 and source note. Historical fuel mix based on Smil. Reconstructed energy rather than direct air measurements.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh130.ref2",
      "title": "Climate change: atmospheric carbon dioxide | NOAA Climate.gov",
      "publisher": "NOAA Climate.gov",
      "url": "https://www.climate.gov/news-features/understanding-climate/climate-change-atmospheric-carbon-dioxide",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Industrial-era graph and air bubbles in ice cores. Atmospheric record and origin of fossil carbon. No individual factory attribution.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh130.ref3",
      "title": "CO₂ emissions from fossil fuels and land-use change",
      "publisher": "Our World in Data",
      "url": "https://ourworldindata.org/grapher/co2-fossil-plus-land-use?tab=table&time=1850..2025",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Stacked annual emissions from fossil fuels and land-use change. Separate modeled categories. Do not infer early values from chart labels.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh130.read",
      "lessonId": "lesson.environment.fossil-energy-and-planetary-change",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did burning coal add carbon dioxide to the air?",
      "hint": "Look again at “Carbon leaves the engine”. Follow the carbon in a lump of coal as it burns.",
      "explanation": "The engine used the heat while carbon escaped as part of a gas.",
      "options": [
        {
          "label": "Ash pulled carbon dioxide out of the surrounding air.",
          "feedback": "Look again at “Carbon leaves the engine”. Follow the carbon in a lump of coal as it burns.",
          "id": "option.wh130.choice3"
        },
        {
          "label": "Carbon stored underground joined oxygen in the fire.",
          "feedback": "The engine used the heat while carbon escaped as part of a gas.",
          "id": "option.wh130.choice1"
        },
        {
          "label": "Steam from the boiler turned into carbon as it cooled.",
          "feedback": "Look again at “Carbon leaves the engine”. Follow the carbon in a lump of coal as it burns.",
          "id": "option.wh130.choice2"
        }
      ],
      "bestOptionId": "option.wh130.choice1"
    },
    {
      "id": "prompt.wh130.apply",
      "lessonId": "lesson.environment.fossil-energy-and-planetary-change",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine two years when factories burn the same amount of coal. Why might more carbon dioxide enter the air in the second year?",
      "hint": "Look again at “More than one cause”. What else did people burn to make room for fields?",
      "explanation": "People might clear and burn more forest in the second year."
    }
  ]
};
