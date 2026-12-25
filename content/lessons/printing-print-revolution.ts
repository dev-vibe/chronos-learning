import type { AuthoredContentModule } from '../assemble';

export const wh92Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.printing.print-revolution",
      "status": "draft",
      "legacyAliases": [],
      "title": "Printing and a New Information Scale",
      "masthead": "c. 1450–1600 CE",
      "place": "Cheongju, Mainz and Basel",
      "chronology": {
        "startYear": 1450,
        "endYear": 1600,
        "display": "c. 1450–1600 CE",
        "approximate": true
      },
      "significance": "If people already knew how to print with metal type, what changed in Europe?",
      "learningOutcome": "Earlier East Asian printers had proved what movable type could do. European workshops found new ways to produce and sell many copies of familiar books.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh92.story1",
          "heading": "A book printed in Korea",
          "purpose": "In 1377 printers in Cheongju, Korea, made a book of Buddhist teachings called Jikji.",
          "modules": [
            {
              "id": "module.wh92.story1",
              "type": "prose",
              "body": "In 1377 printers in Cheongju, Korea, made a book of Buddhist teachings called Jikji. Part of a copy still survives. It holds a remarkable place in the history of books. It's the oldest surviving book we know of printed with movable metal type. That word surviving matters. Earlier copies of other books could have disappeared.",
              "claimIds": [
                "claim.wh92.story1"
              ],
              "sourceIds": [
                "source.wh92.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh92.story2",
          "heading": "Letters you could use again",
          "purpose": "One way to print a page was to carve all its writing into a block of wood.",
          "modules": [
            {
              "id": "module.wh92.story2",
              "type": "prose",
              "body": "One way to print a page was to carve all its writing into a block of wood. To print the next page you needed a different block. With [[movable type]], each character could sit on a separate piece of metal. Once the printer had made enough copies, the pieces could come apart and go into another page.",
              "claimIds": [
                "claim.wh92.story2"
              ],
              "sourceIds": [
                "source.wh92.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh92.story3",
          "heading": "A Bible in Mainz",
          "purpose": "Decades later in Mainz, in what is now Germany, Johannes Gutenberg's workshop printed a huge Bible with movable type.",
          "modules": [
            {
              "id": "module.wh92.story3",
              "type": "prose",
              "body": "Decades later in Mainz, in what is now Germany, Johannes Gutenberg's workshop printed a huge Bible with movable type. Some customers received pages of paper. Others got the same words on prepared calfskin, a more expensive material. A printer could sell different versions of a book from the same work of setting the letters.",
              "claimIds": [
                "claim.wh92.story3"
              ],
              "sourceIds": [
                "source.wh92.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh92.story4",
          "heading": "An old book sells again",
          "purpose": "In Basel in 1494, a printer backed a collection of church laws written down centuries earlier.",
          "modules": [
            {
              "id": "module.wh92.story4",
              "type": "prose",
              "body": "What would sell well enough to pay for metal and paper and a shop full of workers? In Basel in 1494, a printer backed a collection of church laws written down centuries earlier. People already needed those laws. A new way of making books could put more copies of old ideas into circulation.",
              "claimIds": [
                "claim.wh92.story4"
              ],
              "sourceIds": [
                "source.wh92.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh92.story5",
          "heading": "Who learned from whom",
          "purpose": "Jikji gives us a firm date for metal type in Korea.",
          "modules": [
            {
              "id": "module.wh92.story5",
              "type": "prose",
              "body": "Jikji gives us a firm date for metal type in Korea. To follow an idea all the way to Mainz, we would need a path between workshops, perhaps a traveler who described the method and people who put it to work. So far, the books give us a clearer picture of what printers made than of how their skills traveled.",
              "claimIds": [
                "claim.wh92.story5"
              ],
              "sourceIds": [
                "source.wh92.ref1",
                "source.wh92.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh92.think",
          "heading": "Your turn",
          "purpose": "The printer could take the letters apart and put them in a new order for the songs.",
          "modules": [
            {
              "id": "module.wh92.think1",
              "type": "prompt",
              "promptId": "prompt.wh92.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh92.think2",
              "type": "prompt",
              "promptId": "prompt.wh92.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh92.word1",
          "label": "movable type",
          "kind": "word",
          "primarySectionId": "section.wh92.story2",
          "definition": "Separate pieces holding letters or other characters that printers can rearrange to make a new page.",
          "gloss": "reusable pieces for printing",
          "featured": true,
          "claimIds": [
            "claim.wh92.story2"
          ],
          "sourceIds": [
            "source.wh92.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh92.story1",
        "section.wh92.story2",
        "section.wh92.story3",
        "section.wh92.story4",
        "section.wh92.story5",
        "section.wh92.think"
      ],
      "claimIds": [
        "claim.wh92.story1",
        "claim.wh92.story2",
        "claim.wh92.story3",
        "claim.wh92.story4",
        "claim.wh92.story5"
      ],
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref2",
        "source.wh92.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh92.read",
        "prompt.wh92.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh92.story1",
      "statement": "In 1377 printers in Cheongju, Korea, made a book of Buddhist teachings called Jikji.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.story2",
      "statement": "One way to print a page was to carve all its writing into a block of wood.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.story3",
      "statement": "Decades later in Mainz, in what is now Germany, Johannes Gutenberg's workshop printed a huge Bible with movable type.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.story4",
      "statement": "In Basel in 1494, a printer backed a collection of church laws written down centuries earlier.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.story5",
      "statement": "Jikji gives us a firm date for metal type in Korea.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh92.ref1",
      "title": "From Jikji to Gutenberg – @theU",
      "publisher": "University of Utah",
      "url": "https://attheu.utah.edu/facultystaff/ancient-korean-book-trumps-gutenberg-bible-as-oldest-surviving-book/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Opening chronology and multispectral comparison. Jikji’s date and technical comparison. A research project does not settle transmission.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh92.ref2",
      "title": "The Gutenberg Bible - Library of Congress Bible Collection",
      "publisher": "Library of Congress",
      "url": "https://www.loc.gov/exhibits/bibles/interactives/gutenberg/index.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Print run, material and surviving copies. Approximate size of the Mainz edition. Survival is selective.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh92.ref3",
      "title": "Before the Reformation",
      "publisher": "University of Oregon Libraries",
      "url": "https://expo.uoregon.edu/spotlight/reformation-exhibit/feature/before-the-reformation",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Opening discussion and 1494 Decretals. New market and older texts. One example cannot establish literacy rates.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh92.read",
      "lessonId": "lesson.printing.print-revolution",
      "kind": "supported-selection",
      "required": true,
      "question": "Why might a Basel printer spend money printing centuries-old laws?",
      "hint": "Look again at “An old book sells again”. Who might buy another copy of church laws?",
      "explanation": "An existing group of readers made it easier to sell enough copies to pay for printing.",
      "options": [
        {
          "label": "Church laws cost less to print than other texts.",
          "feedback": "Look again at “An old book sells again”. Who might buy another copy of church laws?",
          "id": "option.wh92.choice3"
        },
        {
          "label": "People who used the laws already needed copies.",
          "feedback": "An existing group of readers made it easier to sell enough copies to pay for printing.",
          "id": "option.wh92.choice1"
        },
        {
          "label": "The laws were the first words that fit metal type.",
          "feedback": "Look again at “An old book sells again”. Who might buy another copy of church laws?",
          "id": "option.wh92.choice2"
        }
      ],
      "bestOptionId": "option.wh92.choice1"
    },
    {
      "id": "prompt.wh92.apply",
      "lessonId": "lesson.printing.print-revolution",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A printer has finished making a calendar. How could the same metal pieces help make a book of songs? Use the story to explain in one or two sentences.",
      "hint": "Look again at “Letters you could use again”. The printer could take…",
      "explanation": "The printer could take the letters apart and put them in a new order for the songs."
    }
  ]
};
