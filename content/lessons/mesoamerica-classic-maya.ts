import type { AuthoredContentModule } from '../assemble';

export const wh56Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.mesoamerica.classic-maya",
      "status": "draft",
      "legacyAliases": [],
      "title": "Classic Maya Cities and Knowledge",
      "masthead": "c. 250–800 CE",
      "place": "Tikal and Caracol in the Maya lowlands",
      "chronology": {
        "startYear": 250,
        "endYear": 800,
        "display": "c. 250–800 CE",
        "approximate": true
      },
      "significance": "When kings stop carving dates, what happens to the people who live around them?",
      "learningOutcome": "Maya courts used calendars and writing to claim power over rivals. A gap in kings’ monuments leaves a mystery about life in the rest of the city.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh56.story1",
          "heading": "A break in the dates",
          "purpose": "In the forests of northern Guatemala stand great slabs of stone carved with the faces of Maya rulers.",
          "modules": [
            {
              "id": "module.wh56.story1",
              "type": "prose",
              "body": "In the forests of northern Guatemala stand great slabs of stone carved with the faces of Maya rulers. Arrange the dated royal monuments at the city of Tikal in order and you’ll hit a startling gap. After 562 CE, more than a hundred years go by before the great dated stones return.",
              "claimIds": [
                "claim.wh56.story1"
              ],
              "sourceIds": [
                "source.wh56.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh56.story2",
          "heading": "Recording a king’s deeds",
          "purpose": "Maya scribes could write down a ruler’s name, when he took power and whom he fought.",
          "modules": [
            {
              "id": "module.wh56.story2",
              "type": "prose",
              "body": "Maya [[scribes]] could write down a ruler’s name, when he took power and whom he fought. Their calendar counted days from a starting point thousands of years in the past. If two different cities described a battle and carved its date, a reader could match the stories across the distance between them.",
              "claimIds": [
                "claim.wh56.story2"
              ],
              "sourceIds": [
                "source.wh56.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh56.story3",
          "heading": "A rival claims victory",
          "purpose": "East of Tikal, at Caracol in present-day Belize, a carved altar records a victory over Tikal in 562.",
          "modules": [
            {
              "id": "module.wh56.story3",
              "type": "prose",
              "body": "East of Tikal, at Caracol in present-day Belize, a carved altar records a victory over Tikal in 562. A powerful kingdom based at Calakmul was also involved in the struggle for power in the region. A defeat worth celebrating in one city fell right where the line of monuments broke off in another.",
              "claimIds": [
                "claim.wh56.story3"
              ],
              "sourceIds": [
                "source.wh56.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh56.story4",
          "heading": "Water for the city",
          "purpose": "Dated settlement evidence can help test whether people stayed in Tikal during the gap in the monument record.",
          "modules": [
            {
              "id": "module.wh56.story4",
              "type": "prose",
              "body": "Away from the palaces, families in Tikal had other concerns. They needed to grow food and keep water through the dry season. Gardens helped feed the city. Reservoirs collected rain for people to draw on later. To find out who stayed after the defeat, archaeologists need dates for the places where people lived and worked.",
              "claimIds": [
                "claim.wh56.story4"
              ],
              "sourceIds": [
                "source.wh56.ref3",
                "source.wh56.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh56.story5",
          "heading": "Tikal fights again",
          "purpose": "The rulers of Tikal fought rivals again during those quiet years on the monuments.",
          "modules": [
            {
              "id": "module.wh56.story5",
              "type": "prose",
              "body": "The rulers of Tikal fought rivals again during those quiet years on the monuments. How long other kings held power over them remains a puzzle. The gap looks different once you read what their rivals had to say. A list of dates from Tikal alone would leave out some of the busiest years of fighting.",
              "claimIds": [
                "claim.wh56.story5"
              ],
              "sourceIds": [
                "source.wh56.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh56.think",
          "heading": "Your turn",
          "purpose": "A rival might celebrate beating that king even if the king left no monument about it.",
          "modules": [
            {
              "id": "module.wh56.think1",
              "type": "prompt",
              "promptId": "prompt.wh56.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh56.think2",
              "type": "prompt",
              "promptId": "prompt.wh56.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh56.word1",
          "label": "scribes",
          "kind": "word",
          "primarySectionId": "section.wh56.story2",
          "definition": "Writers who could record events, names and dates.",
          "gloss": "people trained to write",
          "featured": true,
          "claimIds": [
            "claim.wh56.story2"
          ],
          "sourceIds": [
            "source.wh56.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh56.story1",
        "section.wh56.story2",
        "section.wh56.story3",
        "section.wh56.story4",
        "section.wh56.story5",
        "section.wh56.think"
      ],
      "claimIds": [
        "claim.wh56.story1",
        "claim.wh56.story2",
        "claim.wh56.story3",
        "claim.wh56.story4",
        "claim.wh56.story5"
      ],
      "sourceIds": [
        "source.wh56.ref1",
        "source.wh56.ref2",
        "source.wh56.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh56.read",
        "prompt.wh56.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh56.story1",
      "statement": "In the forests of northern Guatemala stand great slabs of stone carved with the faces of Maya rulers.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.story2",
      "statement": "Maya scribes could write down a ruler’s name, when he took power and whom he fought.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.story3",
      "statement": "East of Tikal, at Caracol in present-day Belize, a carved altar records a victory over Tikal in 562.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.story4",
      "statement": "Dated settlement evidence can help test whether people stayed in Tikal during the gap in the monument record.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref3",
        "source.wh56.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh56.story5",
      "statement": "The rulers of Tikal fought rivals again during those quiet years on the monuments.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh56.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh56.ref1",
      "title": "Secrets of the Maya: Deciphering Tikal",
      "publisher": "Smithsonian Magazine",
      "url": "https://www.smithsonianmag.com/history/secrets-of-the-maya-deciphering-tikal-2289808/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Calendar, Hiatus and Caracol altar paragraphs. Explains decipherment and later fighting. Political subjection for the entire gap remains a possibility.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh56.ref2",
      "title": "THE HIATUS AT TIKAL, GUATEMALA",
      "publisher": "Ancient Mesoamerica, Cambridge University Press",
      "url": "https://www.cambridge.org/core/journals/ancient-mesoamerica/article/abs/hiatus-at-tikal-guatemala/668B07D43FCF0F743251B350054EDC44",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Study summary on settlement, caches and burials. Challenge lead only. Inspect excavation tables before asserting population trends.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh56.ref3",
      "title": "Forests, fields, and the edge of sustainability at the ancient Maya city of Tikal",
      "publisher": "PNAS",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4284545/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Land use assessment, reservoir and agricultural evidence. Household gardens and water storage illuminate city life. Broad Late Classic dating cannot resolve individual war years.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh56.read",
      "lessonId": "lesson.mesoamerica.classic-maya",
      "kind": "supported-selection",
      "required": true,
      "question": "Why does the altar at Caracol matter to the story of Tikal?",
      "hint": "Look again at “A rival claims victory”.",
      "explanation": "Caracol’s victory connects the break in Tikal’s monuments to a struggle between cities.",
      "options": [
        {
          "label": "It records when Tikal’s reservoirs ran dry.",
          "feedback": "Look again at “A rival claims victory”. Compare the date on the altar with the start of the gap.",
          "id": "option.wh56.choice3"
        },
        {
          "label": "It records a defeat just as Tikal’s monuments go quiet.",
          "feedback": "Caracol’s victory connects the break in Tikal’s monuments to a struggle between cities.",
          "id": "option.wh56.choice1"
        },
        {
          "label": "It names the people who cared for Tikal’s gardens.",
          "feedback": "Look again at “A rival claims victory”. Compare the date on the altar with the start of the gap.",
          "id": "option.wh56.choice2"
        }
      ],
      "bestOptionId": "option.wh56.choice1"
    },
    {
      "id": "prompt.wh56.apply",
      "lessonId": "lesson.mesoamerica.classic-maya",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine another Maya king stops putting up monuments. Why might you look for his name in a rival city?",
      "hint": "Look again at “A rival claims victory”. Think about who would want to celebrate a battle.",
      "explanation": "A rival might celebrate beating that king even if the king left no monument about it."
    }
  ]
};
