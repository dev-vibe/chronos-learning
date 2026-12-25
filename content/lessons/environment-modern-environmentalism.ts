import type { AuthoredContentModule } from '../assemble';

export const wh170Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.environment.modern-environmentalism",
      "status": "draft",
      "legacyAliases": [],
      "title": "Modern Environmentalism and Climate Evidence",
      "masthead": "c. 1950–1992 CE",
      "place": "Hawaii and North Carolina",
      "chronology": {
        "startYear": 1950,
        "endYear": 1992,
        "display": "c. 1950–1992 CE",
        "approximate": true
      },
      "significance": "How do you spot a lasting change in a line that keeps going up and down?",
      "learningOutcome": "Long records can reveal an environmental change. People living with pollution also ask who gets to decide where the risks fall.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh170.story1",
          "heading": "A falling line in Hawaii",
          "purpose": "In 1958 Charles Keeling began measuring carbon dioxide in the air high on Mauna Loa, a volcano in Hawaii.",
          "modules": [
            {
              "id": "module.wh170.story1",
              "type": "prose",
              "body": "In 1958 Charles Keeling began measuring carbon dioxide in the air high on Mauna Loa, a volcano in Hawaii. His readings went up. Then they fell. If you had visited near the end of summer, you might have thought the air was losing carbon dioxide. You would have been right for a few months.",
              "claimIds": [
                "claim.wh170.story1"
              ],
              "sourceIds": [
                "source.wh170.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh170.story2",
          "heading": "Where the gas went",
          "purpose": "Leaves take carbon dioxide out of the air as plants grow.",
          "modules": [
            {
              "id": "module.wh170.story2",
              "type": "prose",
              "body": "Leaves take carbon dioxide out of the air as plants grow. Much of Earth’s land lies north of the equator. When spring and summer bring new growth there, billions of leaves together draw down enough gas for instruments far away to notice. As growth slows and dead plants decay, the amount rises again.",
              "claimIds": [
                "claim.wh170.story2"
              ],
              "sourceIds": [
                "source.wh170.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh170.story3",
          "heading": "One spring against another",
          "purpose": "Compare a spring reading with one from the following autumn and the line might fall.",
          "modules": [
            {
              "id": "module.wh170.story3",
              "type": "prose",
              "body": "Keeling kept measuring. Compare a spring reading with one from the following autumn and the line might fall. Compare spring with spring over many years and the peaks climb higher. The low points climb too. A slow rise was hiding in plain sight inside the yearly swings.",
              "claimIds": [
                "claim.wh170.story3"
              ],
              "sourceIds": [
                "source.wh170.ref1",
                "source.wh170.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh170.story4",
          "heading": "A different environmental question",
          "purpose": "In 1982, across the United States in Warren County, North Carolina, people were asking where polluted soil would go.",
          "modules": [
            {
              "id": "module.wh170.story4",
              "type": "prose",
              "body": "In 1982, across the United States in Warren County, North Carolina, people were asking where polluted soil would go. Someone had illegally dumped chemicals along roads. The state planned to move the contaminated soil into a landfill in a small, mostly Black community. Removing a danger from one place meant asking another community to live beside it.",
              "claimIds": [
                "claim.wh170.story4"
              ],
              "sourceIds": [
                "source.wh170.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh170.story5",
          "heading": "Who bears the risk",
          "purpose": "Residents and their allies protested.",
          "modules": [
            {
              "id": "module.wh170.story5",
              "type": "prose",
              "body": "Residents and their allies protested. Their campaign helped draw attention to [[environmental justice]], the demand that communities have a fair say in decisions about pollution and who faces it. A chart like Keeling’s could tell people how the air was changing. To see who had to live closest to a dump, they needed a map and the voices of neighbors.",
              "claimIds": [
                "claim.wh170.story5"
              ],
              "sourceIds": [
                "source.wh170.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh170.think",
          "heading": "Your turn",
          "purpose": "Ask where the waste will go and whether the people who live there had a say in that decision.",
          "modules": [
            {
              "id": "module.wh170.think1",
              "type": "prompt",
              "promptId": "prompt.wh170.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh170.think2",
              "type": "prompt",
              "promptId": "prompt.wh170.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh170.word1",
          "label": "environmental justice",
          "kind": "word",
          "primarySectionId": "section.wh170.story5",
          "definition": "The idea that all communities deserve protection from environmental harm and a say in decisions that affect them.",
          "gloss": "fairness in environmental decisions",
          "featured": true,
          "claimIds": [
            "claim.wh170.story5"
          ],
          "sourceIds": [
            "source.wh170.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh170.story1",
        "section.wh170.story2",
        "section.wh170.story3",
        "section.wh170.story4",
        "section.wh170.story5",
        "section.wh170.think"
      ],
      "claimIds": [
        "claim.wh170.story1",
        "claim.wh170.story2",
        "claim.wh170.story3",
        "claim.wh170.story4",
        "claim.wh170.story5"
      ],
      "sourceIds": [
        "source.wh170.ref1",
        "source.wh170.ref2",
        "source.wh170.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh170.read",
        "prompt.wh170.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh170.story1",
      "statement": "In 1958 Charles Keeling began measuring carbon dioxide in the air high on Mauna Loa, a volcano in Hawaii.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.story2",
      "statement": "Leaves take carbon dioxide out of the air as plants grow.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.story3",
      "statement": "Compare a spring reading with one from the following autumn and the line might fall.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref1",
        "source.wh170.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.story4",
      "statement": "In 1982, across the United States in Warren County, North Carolina, people were asking where polluted soil would go.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh170.story5",
      "statement": "Residents and their allies protested.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh170.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh170.ref1",
      "title": "Keeling Curve",
      "publisher": "acs.org",
      "url": "https://www.acs.org/education/whatischemistry/landmarks/keeling-curve.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Keeling’s 1959 cycle and 1960 findings. History of the instrument record and seasonal explanation.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh170.ref2",
      "title": "Environment: understanding atmospheric and ocean flows: 3.7 The Keeling Curve | OpenLearn - Open University",
      "publisher": "open.edu",
      "url": "https://www.open.edu/openlearn/mod/oucontent/view.php?id=82636&section=3.7",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Figure 17 and seasonally adjusted graph. Alternative display of the same measurements, not independent observations.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh170.ref3",
      "title": "Considering Environmental Justice in Greenway Planning: Background Reading",
      "publisher": "epa.gov",
      "url": "https://www.epa.gov/system/files/documents/2022-01/ejgreenwaycasestudy_background_0.pdf#page=4",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Warren County protest photograph and site selection. EPA account of local siting and protest.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh170.read",
      "lessonId": "lesson.environment.modern-environmentalism",
      "kind": "supported-selection",
      "required": true,
      "question": "Which readings would help you spot a rise lasting many years?",
      "hint": "Look again at “Where the gas went”. What happens to the readings as leaves grow? Read on to see how Keeling compared years.",
      "explanation": "Comparing the same month each year helps keep the seasonal swing from hiding a long rise.",
      "options": [
        {
          "label": "Readings taken each week during one summer.",
          "feedback": "Look again at “Where the gas went”. What happens to the readings as leaves grow? Read on to see how Keeling compared years.",
          "id": "option.wh170.choice2"
        },
        {
          "label": "Readings taken at sunrise and sunset today.",
          "feedback": "Look again at “Where the gas went”. What happens to the readings as leaves grow? Read on to see how Keeling compared years.",
          "id": "option.wh170.choice3"
        },
        {
          "label": "Readings taken each May for thirty years.",
          "feedback": "Comparing the same month each year helps keep the seasonal swing from hiding a long rise.",
          "id": "option.wh170.choice1"
        }
      ],
      "bestOptionId": "option.wh170.choice1"
    },
    {
      "id": "prompt.wh170.apply",
      "lessonId": "lesson.environment.modern-environmentalism",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A town cleans up a polluted street by moving the waste. What would you ask before calling the plan fair?",
      "hint": "Look again at “Who bears the risk”. Think about the neighbors at the other end of the trip.",
      "explanation": "Ask where the waste will go and whether the people who live there had a say in that decision."
    }
  ]
};
