import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Individual loads of earth are still visible inside Cahokia’s largest mound.",
          "modules": [
            {
              "id": "module.wh73.story1",
              "type": "prose",
              "body": "Imagine tipping a basket of earth onto a hillside. How long before your pile disappears into all the others?\n\nAt Cahokia, in what is now Illinois, archaeologists could still make out separate basketloads in a cut through the side of a mound centuries later. Indigenous builders raised this hill, now called Monks Mound, about 30 meters above the Mississippi River plain.\n\nIf you spent the day hauling earth, who would put a meal in your bowl?",
              "claimIds": [
                "claim.wh73.story1"
              ],
              "sourceIds": [
                "source.wh73.ref1",
                "source.wh73.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh73.story2",
          "heading": "The city around the mound",
          "purpose": "Cahokia grew rapidly around 1050 CE within a network of farming settlements.",
          "modules": [
            {
              "id": "module.wh73.story2",
              "type": "prose",
              "body": "Around 1050 CE, a village across the Mississippi from present-day St. Louis began growing into a city of thousands. Mississippian builders laid out a broad plaza, an open space where people could gather. Neighborhoods of houses spread beyond the mounds.\n\nTo find out who fed the builders, look beyond those neighborhoods. In the remains of nearby farms and villages, archaeologists have found stone hoes for breaking up soil and pieces of clay pots. What went into those pots?",
              "claimIds": [
                "claim.wh73.story2"
              ],
              "sourceIds": [
                "source.wh73.ref1",
                "source.wh73.ref2",
                "source.wh73.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh73.story3",
          "heading": "A kernel survives a fire",
          "purpose": "Dating charred kernels directly helps distinguish the age of the corn from the age of the place where it was found.",
          "modules": [
            {
              "id": "module.wh73.story3",
              "type": "prose",
              "body": "One clue comes from [[maize]], another name for corn. Sometimes a kernel chars in a fire and survives underground for centuries. Archaeologists found blackened kernels in the remains of homes and shrines around Cahokia.\n\nA younger seed can slip into older soil. So researchers used radiocarbon dating to measure the age of the kernels themselves. Even a perfectly dated kernel leaves a puzzle. Was corn a rare treat or something people ate often?",
              "claimIds": [
                "claim.wh73.story3"
              ],
              "sourceIds": [
                "source.wh73.ref2",
                "source.wh73.ref6",
                "source.wh73.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh73.story4",
          "heading": "From crop to daily meal",
          "purpose": "Chemical evidence of diet and dated kernels point to a sharp rise in corn consumption in the region around 900–1000 CE.",
          "modules": [
            {
              "id": "module.wh73.story4",
              "type": "prose",
              "body": "As your bones grow and change, they take in carbon from your food. One form of carbon, called carbon-13, makes up a slightly larger share of the carbon in corn than in most other crops around Cahokia. That difference gives researchers a way to estimate how much corn people ate over time.\n\nResearchers compared traces in human bones and teeth with the kernel dates. They found that corn was becoming a regular part of meals in the region around 900–1000 CE. Farmers kept growing older crops too, including squash and sunflowers.",
              "claimIds": [
                "claim.wh73.story4"
              ],
              "sourceIds": [
                "source.wh73.ref3",
                "source.wh73.ref6",
                "source.wh73.ref8"
              ]
            },
            {
              "id": "module.wh73.evidence",
              "type": "knowledge",
              "eyebrow": "Fix the museum label",
              "title": "Fix the museum label",
              "body": "Imagine a museum label that reads, “Six pieces of corn prove people here ate it often before Cahokia grew into a city.” Check the count. Then choose the two clues that tell you whether the timing is right.",
              "items": [
                {
                  "label": "Six finds at the Holding site",
                  "detail": "In this part of Illinois, six plant fragments looked like corn. Chemical tests ruled out three. The two kernels and one piece of cob that passed the test all dated to after 900 CE."
                },
                {
                  "label": "Meals over time",
                  "detail": "In a study of 108 people from the Cahokia area, the chemical sign of corn in the diet rose sharply around 950–1000 CE."
                },
                {
                  "label": "A growing city",
                  "detail": "Cahokia’s rapid growth from village to city began around 1050 CE."
                }
              ],
              "sourceIds": [
                "source.wh73.ref2",
                "source.wh73.ref3",
                "source.wh73.ref6",
                "source.wh73.ref7"
              ],
              "claimIds": [
                "claim.wh73.clue1",
                "claim.wh73.clue2",
                "claim.wh73.clue3",
                "claim.wh73.finding"
              ]
            },
            {
              "id": "module.wh73.finding",
              "type": "prose",
              "body": "Only three pieces were corn. “After 900” alone leaves you guessing whether they came before or after 1050. The diet study puts the jump in corn eating around 950–1000, roughly 50 to 100 years before the city’s growth spurt. The label got the order right.",
              "sourceIds": [
                "source.wh73.ref2",
                "source.wh73.ref3",
                "source.wh73.ref6",
                "source.wh73.ref7"
              ],
              "claimIds": [
                "claim.wh73.clue1",
                "claim.wh73.clue2",
                "claim.wh73.clue3",
                "claim.wh73.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh73.story5",
          "heading": "Feeding the mound builders",
          "purpose": "Stored food and the work of farming households helped support builders, though the terms of exchange remain uncertain.",
          "modules": [
            {
              "id": "module.wh73.story5",
              "type": "prose",
              "body": "Back on the mound, suppose you set down your basket for a meal in spring. The corn you planted won’t be ripe for months. What could fill your bowl?\n\nSome answers lay right under people’s feet. Farming families dug storage pits in their floors and yards. They could draw on last year’s harvest. They also gathered a grain called maygrass that ripened in spring.\n\nA family might share food, trade for it or owe grain to a leader. The kernels can’t tell us which. But if the stores ran low, builders might have to put down their baskets of earth and go looking for food.",
              "claimIds": [
                "claim.wh73.story5"
              ],
              "sourceIds": [
                "source.wh73.ref5",
                "source.wh73.ref8"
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
            "source.wh73.ref2",
            "source.wh73.ref6",
            "source.wh73.ref7"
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
        "claim.wh73.story5",
        "claim.wh73.clue1",
        "claim.wh73.clue2",
        "claim.wh73.clue3",
        "claim.wh73.finding"
      ],
      "sourceIds": [
        "source.wh73.ref1",
        "source.wh73.ref4",
        "source.wh73.ref2",
        "source.wh73.ref5",
        "source.wh73.ref6",
        "source.wh73.ref7",
        "source.wh73.ref3",
        "source.wh73.ref8"
      ],
      "mediaIds": [
        "media.wh73.hero"
      ],
      "promptIds": [
        "prompt.wh73.read",
        "prompt.wh73.apply"
      ],
      "heroMediaId": "media.wh73.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view from Monks Mound at Cahokia. Builders carried earth up the slope one basket at a time."
    }
  ],
  "claims": [
    {
      "id": "claim.wh73.story1",
      "statement": "Individual loads of earth are still visible inside Cahokia’s largest mound.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref1",
        "source.wh73.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.story2",
      "statement": "Cahokia grew rapidly around 1050 CE within a network of farming settlements.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref1",
        "source.wh73.ref2",
        "source.wh73.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.story3",
      "statement": "Dating charred kernels directly helps distinguish the age of the corn from the age of the place where it was found.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref2",
        "source.wh73.ref6",
        "source.wh73.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.story4",
      "statement": "Chemical evidence of diet and dated kernels point to a sharp rise in corn consumption in the region around 900–1000 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref3",
        "source.wh73.ref6",
        "source.wh73.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.story5",
      "statement": "Stored food and the work of farming households helped support builders, though the terms of exchange remain uncertain.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref5",
        "source.wh73.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.clue1",
      "statement": "Six finds at the Holding site — In this part of Illinois, six plant fragments looked like corn. Chemical tests ruled out three. The two kernels and one piece of cob that passed the test all dated to after 900 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref2",
        "source.wh73.ref3",
        "source.wh73.ref6",
        "source.wh73.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.clue2",
      "statement": "Meals over time — In a study of 108 people from the Cahokia area, the chemical sign of corn in the diet rose sharply around 950–1000 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref2",
        "source.wh73.ref3",
        "source.wh73.ref6",
        "source.wh73.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.clue3",
      "statement": "A growing city — Cahokia’s rapid growth from village to city began around 1050 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref2",
        "source.wh73.ref3",
        "source.wh73.ref6",
        "source.wh73.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh73.finding",
      "statement": "Only three pieces were corn. “After 900” alone leaves you guessing whether they came before or after 1050. The diet study puts the jump in corn eating around 950–1000, roughly 50 to 100 years before the city’s growth spurt. The label got the order right.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh73.ref2",
        "source.wh73.ref3",
        "source.wh73.ref6",
        "source.wh73.ref7"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening English description, paragraphs 1–2, gives the location near St. Louis, surrounding villages, peak population estimate and 30-meter height of Monks Mound.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh73.ref2",
      "title": "News - New Thoughts on Corn Cultivation at Cahokia - Archaeology Magazine",
      "publisher": "Archaeology, Archaeological Institute of America",
      "url": "https://archaeology.org/news/2020/05/19/200519-illinois-cahokia-maize/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Second paragraph reports direct radiocarbon dating of charred kernels from homes and shrines and rapid urban expansion beginning around 1050 CE. Summarizes the same research as refs 3 and 6.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh73.ref3",
      "title": "Isotopic Confirmation of the Timing and Intensity of Maize Consumption in Greater Cahokia | American Antiquity | Cambridge Core",
      "publisher": "American Antiquity, Cambridge University Press",
      "url": "https://www.cambridge.org/core/journals/american-antiquity/article/abs/isotopic-confirmation-of-the-timing-and-intensity-of-maize-consumption-in-greater-cahokia/18D70835505B14A03E28D7FAB039B665",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Emerson and colleagues, abstract, sentences 3–7, link directly dated plants and dietary isotope evidence to a rapid increase in maize use beginning around 900 CE and propose that cultivation helped sustain urban growth alongside other changes.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh73.ref4",
      "title": "Illinois State Museum, RiverWeb Technology Archives – Monks Mound, Trench 1",
      "publisher": "Illinois State Museum, RiverWeb Technology Archives – Monks Mound, Trench 1",
      "url": "https://www.museum.state.il.us/RiverWeb/landings/Ambot/prehistory/archives/images/technology/pages/pttech60clr2.jpg.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. M. Wiant’s photograph caption identifies distinct basketloads of sediment in the east face trench profile. See also McGimsey and Wiant, 1984, figure 8, page 13."
    },
    {
      "id": "source.wh73.ref5",
      "title": "Discover Illinois Archaeology – Cahokia Lifeways",
      "publisher": "Discover Illinois Archaeology – Cahokia Lifeways",
      "url": "https://iladvancearchaeo.org/wp-content/uploads/2025/07/Discover-Illinois-Archaeology-2009.pdf#page=10",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Page 10, description of the central plaza and surrounding neighborhoods, followed by Cahokia Lifeways on rural farm households, stone hoes, pottery and storage pits in house floors and yards."
    },
    {
      "id": "source.wh73.ref6",
      "title": "Cahokia’s rise parallels onset of corn agriculture – University of Illinois News Bureau",
      "publisher": "Cahokia’s rise parallels onset of corn agriculture – University of Illinois News Bureau",
      "url": "https://news.illinois.edu/cahokias-rise-parallels-onset-of-corn-agriculture/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening methods paragraphs explain carbon ratios in food, bones and teeth. Kristin Hedman reports a sharp change around 950–1000 CE in the sample of 108 people. Thomas Emerson places rapid urban growth around 1050 CE."
    },
    {
      "id": "source.wh73.ref7",
      "title": "Reevaluating the Evidence for Middle Woodland Maize from the Holding Site – American Antiquity",
      "publisher": "Reevaluating the Evidence for Middle Woodland Maize from the Holding Site – American Antiquity",
      "url": "https://www.cambridge.org/core/journals/american-antiquity/article/reevaluating-the-evidence-for-middle-woodland-maize-from-the-holding-site/4B6927141786E14A3A2520304E48A8F5",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Mary L. Simon, results immediately before Table 2, identifies two kernels and one cupule among six additional samples, all three after 900 CE. Considerations for Evaluating Maize Macroremains explains how later plants can enter older deposits."
    },
    {
      "id": "source.wh73.ref8",
      "title": "Women shaped cuisine, culture of ancient Cahokia – Washington University in St. Louis",
      "publisher": "Women shaped cuisine, culture of ancient Cahokia – Washington University in St. Louis",
      "url": "https://source.washu.edu/2019/03/feedingcahokia/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening discussion of competing views on tribute, the crop list under Fritz is not convinced, and the flotation results and maygrass caption under Seeing the cornucopia beyond the corn support dietary diversity and early spring grain harvests."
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
  ],
  "cards": [
    {
      "id": "card.wh73.story",
      "title": "Mississippian Cities and Cahokia",
      "category": "place",
      "cardClass": "witness",
      "date": {
        "startYear": 900,
        "endYear": 1350,
        "display": "c. 900–1350 CE",
        "approximate": true
      },
      "place": "Cahokia in the Mississippi valley",
      "significance": "Who fed the people who built Monks Mound?",
      "revealTitle": "Mississippian Cities and Cahokia",
      "revealBody": "Farmers in surrounding villages helped feed the builders with grain they stored from earlier harvests. Corn became a regular part of local meals before Cahokia’s great surge in growth.",
      "depictionLabel": "Reconstruction · Mississippian Cities and Cahokia",
      "facts": [
        "Archaeologists could still see separate basketloads of earth inside Monks Mound.",
        "Cahokia grew from a village into a city of thousands beginning around 1050 CE.",
        "Of six suspected corn fragments tested at the Holding site, only three were corn.",
        "Maygrass offered grain in spring while other crops were still months from harvest."
      ],
      "lessonIds": [
        "lesson.north-america.mississippian-cities"
      ],
      "sourceIds": [
        "source.wh73.ref1",
        "source.wh73.ref4",
        "source.wh73.ref2",
        "source.wh73.ref5",
        "source.wh73.ref6",
        "source.wh73.ref7",
        "source.wh73.ref3",
        "source.wh73.ref8"
      ],
      "mediaId": "media.wh73.hero",
      "unlockLessonId": "lesson.north-america.mississippian-cities",
      "recallPrompt": "What would you date to find out when people here began eating more corn?"
    }
  ],
  "media": [
    {
      "id": "media.wh73.hero",
      "locator": mediaLocator('media.wh73.hero'),
      "alt": "A basket of earth rests on the slope of Monks Mound above a broad plaza and houses on the plain.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Mississippian Cities and Cahokia",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh73.ref1",
        "source.wh73.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/north-america-mississippian-cities.md#image-lifecycle"
    }
  ]
};
