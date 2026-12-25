import type { AuthoredContentModule } from '../assemble';

export const wh106Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.science.experimental-networks",
      "status": "draft",
      "legacyAliases": [],
      "title": "Experimental Science and Knowledge Networks",
      "masthead": "c. 1600–1750 CE",
      "place": "Delft and London",
      "chronology": {
        "startYear": 1600,
        "endYear": 1750,
        "display": "c. 1600–1750 CE",
        "approximate": true
      },
      "significance": "How could anyone tell whether a remarkable sight depended on one man’s eyes or his special lens?",
      "learningOutcome": "Observations traveled by letter, but they became more persuasive when other people could make and inspect the observation themselves.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh106.story1",
          "heading": "A letter about pepper",
          "purpose": "In 1677 Robert Hooke took out some microscopes he had left sitting unused in London.",
          "modules": [
            {
              "id": "module.wh106.story1",
              "type": "prose",
              "body": "In 1677 Robert Hooke took out some [[microscopes]] he had left sitting unused in London. A remarkable report had reached England from Delft in the Dutch Republic. A man called Antoni van Leeuwenhoek had looked closely at water in which pepper had soaked. He said he could see tiny living creatures moving about in it.",
              "claimIds": [
                "claim.wh106.story1"
              ],
              "sourceIds": [
                "source.wh106.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh106.story2",
          "heading": "How the pepper got there",
          "purpose": "Pepper came to northern Europe over long trade routes from Asia.",
          "modules": [
            {
              "id": "module.wh106.story2",
              "type": "prose",
              "body": "Pepper came to northern Europe over long trade routes from Asia. Dutch merchants had joined the competition to bring it home by ship. We have no record of the voyage of those particular peppercorns. But a spice familiar enough to turn up in another city made the report from Delft especially interesting. Someone in London could try the same test.",
              "claimIds": [
                "claim.wh106.story2"
              ],
              "sourceIds": [
                "source.wh106.ref1",
                "source.wh106.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh106.story3",
          "heading": "A second look in London",
          "purpose": "Leeuwenhoek was unusually skilled at making tiny lenses.",
          "modules": [
            {
              "id": "module.wh106.story3",
              "type": "prose",
              "body": "Leeuwenhoek was unusually skilled at making tiny lenses. Could a quirk of his glass have produced the shapes he saw? Hooke could read the Dutchman's report a dozen times and still face the same puzzle. Instead, he examined pepper water for himself. He too saw tiny creatures in motion.",
              "claimIds": [
                "claim.wh106.story3"
              ],
              "sourceIds": [
                "source.wh106.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh106.story4",
          "heading": "A roomful of witnesses",
          "purpose": "In December Hooke showed members of London's Royal Society what they could see through two different microscopes.",
          "modules": [
            {
              "id": "module.wh106.story4",
              "type": "prose",
              "body": "In December Hooke showed members of London's Royal Society what they could see through two different microscopes. One used several lenses working together. The other used a single lens. With the second, even visitors unused to looking through magnifying glasses could make out the shapes moving back and forth.",
              "claimIds": [
                "claim.wh106.story4"
              ],
              "sourceIds": [
                "source.wh106.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh106.story5",
          "heading": "Who could check the story",
          "purpose": "In a letter to Leeuwenhoek, Hooke described his own work.",
          "modules": [
            {
              "id": "module.wh106.story5",
              "type": "prose",
              "body": "In a letter to Leeuwenhoek, Hooke described his own work. Now the story had traveled in both directions. Most people who could buy pepper still lacked the instruments or an invitation to the meeting in London. Yet anyone who questioned one man's eyesight now had to explain how other people, using other glass, had seen movement in the water too.",
              "claimIds": [
                "claim.wh106.story5"
              ],
              "sourceIds": [
                "source.wh106.ref1",
                "source.wh106.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh106.think",
          "heading": "Your turn",
          "purpose": "The copies repeat one person's report. Another observer could check whether the creatures appeared again.",
          "modules": [
            {
              "id": "module.wh106.think1",
              "type": "prompt",
              "promptId": "prompt.wh106.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh106.think2",
              "type": "prompt",
              "promptId": "prompt.wh106.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh106.word1",
          "label": "microscopes",
          "kind": "word",
          "primarySectionId": "section.wh106.story1",
          "definition": "Instruments that make very small things look large enough to study.",
          "gloss": "tools for seeing tiny things",
          "featured": true,
          "claimIds": [
            "claim.wh106.story1"
          ],
          "sourceIds": [
            "source.wh106.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh106.story1",
        "section.wh106.story2",
        "section.wh106.story3",
        "section.wh106.story4",
        "section.wh106.story5",
        "section.wh106.think"
      ],
      "claimIds": [
        "claim.wh106.story1",
        "claim.wh106.story2",
        "claim.wh106.story3",
        "claim.wh106.story4",
        "claim.wh106.story5"
      ],
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref2",
        "source.wh106.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh106.read",
        "prompt.wh106.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh106.story1",
      "statement": "In 1677 Robert Hooke took out some microscopes he had left sitting unused in London.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.story2",
      "statement": "Pepper came to northern Europe over long trade routes from Asia.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.story3",
      "statement": "Leeuwenhoek was unusually skilled at making tiny lenses.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.story4",
      "statement": "In December Hooke showed members of London's Royal Society what they could see through two different microscopes.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.story5",
      "statement": "In a letter to Leeuwenhoek, Hooke described his own work.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh106.ref1",
      "title": "Hooke to Leeuwenhoek on pepper water",
      "publisher": "Lens on Leeuwenhoek, Royal Society correspondence",
      "url": "https://www.lensonleeuwenhoek.net/content/hooke-wrote-letter-68-how-he-verified-l-observations-little-animals-in-pepper",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Letter L-068, 1 December 1677, Early Letters H3.54. Hooke’s own account of checking the report. One correspondent’s view.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh106.ref2",
      "title": "Hooke’s microscope demonstration",
      "publisher": "Lens on Leeuwenhoek",
      "url": "https://www.lensonleeuwenhoek.net/content/hooke-demonstrated-superiority-of-single-lens-over-double-lens",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Birch, History of the Royal Society III, p. 348, comparison of two microscopes. Recorded demonstration and witnesses. Use the month only because the page gives conflicting dates.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh106.ref3",
      "title": "The Spice Trade & the Age of Exploration",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/1777/the-spice-trade--the-age-of-exploration/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Pepper imports and Dutch entry into the spice trade. Trade context. No chain of custody for these specimens.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh106.read",
      "lessonId": "lesson.science.experimental-networks",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Hooke look at pepper water through different microscopes?",
      "hint": "Look again at “A second look in London”. What if something about one piece of glass made the shapes appear?",
      "explanation": "Seeing movement through different instruments made a fault in one lens a weaker explanation.",
      "options": [
        {
          "label": "He could check whether every lens made the shapes equally large.",
          "feedback": "Look again at “A second look in London”. What if something about one piece of glass made the shapes appear?",
          "id": "option.wh106.choice3"
        },
        {
          "label": "He could check whether the moving shapes appeared through other lenses.",
          "feedback": "Seeing movement through different instruments made a fault in one lens a weaker explanation.",
          "id": "option.wh106.choice1"
        },
        {
          "label": "He could compare the size of creatures in London and Delft.",
          "feedback": "Look again at “A second look in London”. What if something about one piece of glass made the shapes appear?",
          "id": "option.wh106.choice2"
        }
      ],
      "bestOptionId": "option.wh106.choice1"
    },
    {
      "id": "prompt.wh106.apply",
      "lessonId": "lesson.science.experimental-networks",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A newspaper prints ten copies of Leeuwenhoek's story. Why would one new look through a microscope add more? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A roomful of witnesses”. Ten copies would still…",
      "explanation": "The copies repeat one person's report. Another observer could check whether the creatures appeared again."
    }
  ]
};
