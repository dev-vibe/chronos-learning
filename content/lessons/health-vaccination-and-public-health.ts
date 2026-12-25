import type { AuthoredContentModule } from '../assemble';

export const wh121Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.health.vaccination-and-public-health",
      "status": "draft",
      "legacyAliases": [],
      "title": "Vaccination and Public Health",
      "masthead": "c. 1796–1900 CE",
      "place": "Gloucestershire and Sunderland in England",
      "chronology": {
        "startYear": 1796,
        "endYear": 1900,
        "display": "c. 1796–1900 CE",
        "approximate": true
      },
      "significance": "What would convince a family to trust a new way of stopping disease?",
      "learningOutcome": "Vaccination relied on evidence that one infection could protect against another. Clean water required whole towns to agree on how to pay for shared pipes and drains.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh121.story1",
          "heading": "A boy named James",
          "purpose": "James Phipps was eight years old when an English doctor put an idea to a dangerous test in 1796.",
          "modules": [
            {
              "id": "module.wh121.story1",
              "type": "prose",
              "body": "James Phipps was eight years old when an English doctor put an idea to a dangerous test in 1796. Edward Jenner had heard that people who caught cowpox, an illness they could pick up from cattle, seemed to escape a much more dangerous disease called smallpox. A milkmaid had just caught cowpox. James became the child on whom Jenner tested the idea.",
              "claimIds": [
                "claim.wh121.story1"
              ],
              "sourceIds": [
                "source.wh121.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh121.story2",
          "heading": "An older way to seek protection",
          "purpose": "Smallpox could leave deep scars or kill.",
          "modules": [
            {
              "id": "module.wh121.story2",
              "type": "prose",
              "body": "Smallpox could leave deep scars or kill. Long before Jenner, people in parts of Asia and Africa had tried to protect themselves by deliberately risking a case of the disease in the hope of avoiding a worse one later. That practice carried real danger. Jenner wondered whether a different and usually much milder illness could give protection too.",
              "claimIds": [
                "claim.wh121.story2"
              ],
              "sourceIds": [
                "source.wh121.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh121.story3",
          "heading": "What happened to James",
          "purpose": "After James recovered from cowpox, Jenner deliberately exposed him to smallpox.",
          "modules": [
            {
              "id": "module.wh121.story3",
              "type": "prose",
              "body": "After James recovered from cowpox, Jenner deliberately exposed him to smallpox. James stayed well. The boy had faced a risk that the adults chose for him. His experience helped launch the practice of [[vaccination]]. But how much should another family trust the result? A single child might have stayed well by chance. The next question was what happened across many families.",
              "claimIds": [
                "claim.wh121.story3"
              ],
              "sourceIds": [
                "source.wh121.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh121.story4",
          "heading": "Water beyond the front door",
          "purpose": "Other threats to health called for a different kind of decision.",
          "modules": [
            {
              "id": "module.wh121.story4",
              "type": "prose",
              "body": "Other threats to health called for a different kind of decision. A family in a crowded town might need clean water and a way to carry waste away. Who would dig up the street, lay the pipes and pay for them? One household could hardly build a whole town's drains.",
              "claimIds": [
                "claim.wh121.story4"
              ],
              "sourceIds": [
                "source.wh121.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh121.story5",
          "heading": "Who paid for the pipes",
          "purpose": "Britain's Public Health Act of 1848 gave towns such as Sunderland powers to improve water supplies and drains.",
          "modules": [
            {
              "id": "module.wh121.story5",
              "type": "prose",
              "body": "Britain's Public Health Act of 1848 gave towns such as Sunderland powers to improve water supplies and drains. Local leaders could borrow money and repay it from taxes on property. The law opened a way to pay for the work. To see whether a particular street got safer, we would need to follow the money all the way to the pipes and the health of the families living there.",
              "claimIds": [
                "claim.wh121.story5"
              ],
              "sourceIds": [
                "source.wh121.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh121.think",
          "heading": "Your turn",
          "purpose": "A bill for finished drains or a street plan showing new pipes would help show that the town did the work.",
          "modules": [
            {
              "id": "module.wh121.think1",
              "type": "prompt",
              "promptId": "prompt.wh121.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh121.think2",
              "type": "prompt",
              "promptId": "prompt.wh121.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh121.word1",
          "label": "vaccination",
          "kind": "word",
          "primarySectionId": "section.wh121.story3",
          "definition": "A way to help the body learn to defend itself against a particular disease.",
          "gloss": "protection against disease",
          "featured": true,
          "claimIds": [
            "claim.wh121.story3"
          ],
          "sourceIds": [
            "source.wh121.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh121.story1",
        "section.wh121.story2",
        "section.wh121.story3",
        "section.wh121.story4",
        "section.wh121.story5",
        "section.wh121.think"
      ],
      "claimIds": [
        "claim.wh121.story1",
        "claim.wh121.story2",
        "claim.wh121.story3",
        "claim.wh121.story4",
        "claim.wh121.story5"
      ],
      "sourceIds": [
        "source.wh121.ref1",
        "source.wh121.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh121.read",
        "prompt.wh121.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh121.story1",
      "statement": "James Phipps was eight years old when an English doctor put an idea to a dangerous test in 1796.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.story2",
      "statement": "Smallpox could leave deep scars or kill.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.story3",
      "statement": "After James recovered from cowpox, Jenner deliberately exposed him to smallpox.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.story4",
      "statement": "Other threats to health called for a different kind of decision.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh121.story5",
      "statement": "Britain's Public Health Act of 1848 gave towns such as Sunderland powers to improve water supplies and drains.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh121.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh121.ref1",
      "title": "History of smallpox vaccination",
      "publisher": "World Health Organization",
      "url": "https://www.who.int/news-room/spotlight/history-of-vaccination/history-of-smallpox-vaccination",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Variolation and the May–July 1796 account. Earlier practices and a single case. Cannot establish effectiveness by itself.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh121.ref2",
      "title": "The 1848 Public Health Act - UK Parliament",
      "publisher": "UK Parliament",
      "url": "https://www.parliament.uk/about/living-heritage/transformingsociety/towncountry/towns/tyne-and-wear-case-study/about-the-group/public-administration/the-1848-public-health-act/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Local boards, loans and the Sunderland example. Legal powers and funding limits. No mortality comparison.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh121.read",
      "lessonId": "lesson.health.vaccination-and-public-health",
      "kind": "supported-selection",
      "required": true,
      "question": "Why would families want to know what happened to other children besides James?",
      "hint": "Look again at “What happened to James”. How many children did the report about James describe?",
      "explanation": "Results from many children could tell families whether the same thing kept happening.",
      "options": [
        {
          "label": "They needed to see whether the result held up in other families.",
          "feedback": "Results from many children could tell families whether the same thing kept happening.",
          "id": "option.wh121.choice1"
        },
        {
          "label": "Only a town council could tell whether James had been ill.",
          "feedback": "Look again at “What happened to James”. How many children did the report about James describe?",
          "id": "option.wh121.choice2"
        },
        {
          "label": "Doctors had already tested every child in town.",
          "feedback": "Look again at “What happened to James”. How many children did the report about James describe?",
          "id": "option.wh121.choice3"
        }
      ],
      "bestOptionId": "option.wh121.choice1"
    },
    {
      "id": "prompt.wh121.apply",
      "lessonId": "lesson.health.vaccination-and-public-health",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "What would you look for to check whether a town used its new powers to improve a street's drains? Use the story to explain in one or two sentences.",
      "hint": "Look again at “Who paid for the pipes”. I would look for a record of…",
      "explanation": "A bill for finished drains or a street plan showing new pipes would help show that the town did the work."
    }
  ]
};
