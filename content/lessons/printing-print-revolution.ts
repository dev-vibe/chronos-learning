import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Introduce the puzzle of two ways to print the same teachings.",
          "modules": [
            {
              "id": "module.wh92.story1",
              "type": "prose",
              "body": "Imagine finishing a page of Buddhist teachings, then taking it apart piece by piece. At Heungdeok Temple in Cheongju, Korea, printers could do just that. In 1377 they used tiny pieces of metal to print a book called Jikji.\n\nOnly the second volume of that edition survives. It makes Jikji the oldest surviving book we know of printed with movable metal type.\n\nHere’s a surprise. Just a year later, printers at another Korean temple made the same book using blocks of wood. Why?",
              "claimIds": [
                "claim.wh92.story1"
              ],
              "sourceIds": [
                "source.wh92.ref1",
                "source.wh92.ref4",
                "source.wh92.ref9"
              ]
            }
          ]
        },
        {
          "id": "section.wh92.story2",
          "heading": "Letters you could use again",
          "purpose": "Show what a printer could reuse with each method.",
          "modules": [
            {
              "id": "module.wh92.story2",
              "type": "prose",
              "body": "With [[movable type]], each metal piece carried a single character. A printer arranged the pieces in rows, inked them and printed as many copies of the page as needed. Then the printer could take the rows apart and put the same pieces in a new order for the next page.\n\nBut what if a student wanted another copy a year later? With a whole page carved into a woodblock, you could take the block off the shelf, ink it and print again. Every character was still in place.",
              "claimIds": [
                "claim.wh92.story2"
              ],
              "sourceIds": [
                "source.wh92.ref4",
                "source.wh92.ref5",
                "source.wh92.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh92.story3",
          "heading": "A Bible in Mainz",
          "purpose": "Explain how setting a page once could serve many buyers.",
          "modules": [
            {
              "id": "module.wh92.story3",
              "type": "prose",
              "body": "How many copies would you print before you took the page apart? Around 1455, Johannes Gutenberg’s workshop printed about 180 copies of a Latin Bible in Mainz, a city in present-day Germany.\n\nWorkers could set a page of metal letters once and use it for two kinds of books. For most copies they printed on paper. For about 35 they printed on vellum, a smooth material made from calfskin.\n\nThat was a lot of material to pay for. Who would buy all those books?",
              "claimIds": [
                "claim.wh92.story3"
              ],
              "sourceIds": [
                "source.wh92.ref1",
                "source.wh92.ref2",
                "source.wh92.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh92.story4",
          "heading": "An old book sells again",
          "purpose": "Connect the cost of a print run to a familiar book’s existing readers.",
          "modules": [
            {
              "id": "module.wh92.story4",
              "type": "prose",
              "body": "Suppose your money was tied up in stacks of freshly printed pages. Would you take a chance on a book nobody had heard of?\n\nIn 1494 a printer named Johann Froben published the Decretals in Basel, now in Switzerland. This collection of church laws was already 260 years old. Teachers used it in law classes. Each new group of students offered a printer a chance to sell enough copies to cover his costs.\n\nAcross Europe, most books printed before 1500 had already circulated as handwritten copies.",
              "claimIds": [
                "claim.wh92.story4"
              ],
              "sourceIds": [
                "source.wh92.ref3",
                "source.wh92.ref7"
              ]
            },
            {
              "id": "module.wh92.evidence",
              "type": "knowledge",
              "eyebrow": "The case of the 49 Bibles",
              "title": "The case of the 49 Bibles",
              "body": "A count made centuries after Gutenberg’s death turns up 49 Bibles. How many copies are missing from the original print run? Before you subtract, check whether every surviving copy is complete. Then work out roughly how many years before Gutenberg the Korean printers made Jikji.",
              "items": [
                {
                  "label": "Cheongju, 1377",
                  "detail": "The surviving second volume of Jikji comes from the metal type edition."
                },
                {
                  "label": "Mainz, about 1455",
                  "detail": "The Library of Congress estimates that the workshop made 145 Bibles on paper and 35 on vellum."
                },
                {
                  "label": "The count centuries later",
                  "detail": "The library counts 49 copies that survived into the 1900s. Of those, 21 were complete."
                }
              ],
              "sourceIds": [
                "source.wh92.ref1",
                "source.wh92.ref2",
                "source.wh92.ref4"
              ],
              "claimIds": [
                "claim.wh92.clue1",
                "claim.wh92.clue2",
                "claim.wh92.clue3",
                "claim.wh92.finding"
              ]
            },
            {
              "id": "module.wh92.finding",
              "type": "prose",
              "body": "The workshop printed about 180 Bibles. Add the 145 paper copies and the 35 vellum copies. The number 49 tells us how many survived into the 1900s. That leaves about 131 copies unaccounted for. Of the 49 survivors, 28 were incomplete. Jikji came about 78 years earlier. Its one surviving volume can tell us the date even though it can’t tell us how many copies the printers made.",
              "sourceIds": [
                "source.wh92.ref1",
                "source.wh92.ref2",
                "source.wh92.ref4"
              ],
              "claimIds": [
                "claim.wh92.clue1",
                "claim.wh92.clue2",
                "claim.wh92.clue3",
                "claim.wh92.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh92.story5",
          "heading": "Who learned from whom",
          "purpose": "Separate the date of a surviving book from evidence that a technique traveled.",
          "modules": [
            {
              "id": "module.wh92.story5",
              "type": "prose",
              "body": "Researchers have scanned pages of Korean books and Gutenberg’s Bible with X-rays. They can even map tiny traces of metal on the paper.\n\nCould a match tell us who taught whom? Two printers might use similar materials without ever hearing of each other. To trace a printing technique from Korea to Mainz, we’d want a clue like a letter describing how the method reached Gutenberg’s workshop.\n\nThe surviving pages tell us when printers used metal type. How far their knowledge traveled remains an open question.",
              "claimIds": [
                "claim.wh92.story5"
              ],
              "sourceIds": [
                "source.wh92.ref1",
                "source.wh92.ref8"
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
            "source.wh92.ref4",
            "source.wh92.ref5",
            "source.wh92.ref6"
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
        "claim.wh92.story5",
        "claim.wh92.clue1",
        "claim.wh92.clue2",
        "claim.wh92.clue3",
        "claim.wh92.finding"
      ],
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref4",
        "source.wh92.ref9",
        "source.wh92.ref5",
        "source.wh92.ref6",
        "source.wh92.ref2",
        "source.wh92.ref3",
        "source.wh92.ref7",
        "source.wh92.ref8"
      ],
      "mediaIds": [
        "media.wh92.hero"
      ],
      "promptIds": [
        "prompt.wh92.read",
        "prompt.wh92.apply"
      ],
      "heroMediaId": "media.wh92.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined moment at Heungdeok Temple in Cheongju, Korea, as a printer sets a page of Jikji in 1377."
    }
  ],
  "claims": [
    {
      "id": "claim.wh92.story1",
      "statement": "In 1377, printers at Heungdeok Temple in Cheongju, Korea, printed Jikji with movable metal type.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref4",
        "source.wh92.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.story2",
      "statement": "Korean printers made a woodblock edition of Jikji in 1378 that allowed small batches of copies to be printed as needed.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref4",
        "source.wh92.ref5",
        "source.wh92.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.story3",
      "statement": "Around 1455, Johannes Gutenberg’s workshop in Mainz produced an estimated 180 copies of a Latin Bible on paper and vellum.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref2",
        "source.wh92.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.story4",
      "statement": "In 1494 Johann Froben published the Decretals, a medieval collection of church law, in Basel.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref3",
        "source.wh92.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.story5",
      "statement": "Researchers have compared pages from Korean books and Gutenberg’s Bible without establishing whether Gutenberg knew about Korean printing.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.clue1",
      "statement": "Cheongju, 1377 — The surviving second volume of Jikji comes from the metal type edition.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref2",
        "source.wh92.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.clue2",
      "statement": "Mainz, about 1455 — The Library of Congress estimates that the workshop made 145 Bibles on paper and 35 on vellum.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref2",
        "source.wh92.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.clue3",
      "statement": "The count centuries later — The library counts 49 copies that survived into the 1900s. Of those, 21 were complete.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref2",
        "source.wh92.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh92.finding",
      "statement": "The workshop printed about 180 Bibles. Add the 145 paper copies and the 35 vellum copies. The number 49 tells us how many survived into the 1900s. That leaves about 131 copies unaccounted for. Of the 49 survivors, 28 were incomplete. Jikji came about 78 years earlier. Its one surviving volume can tell us the date even though it can’t tell us how many copies the printers made.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref2",
        "source.wh92.ref4"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening paragraph compares the Cheongju and Mainz books, the 78-year interval and the oldest surviving metal-type book. The first image caption identifies the Korean and European samples used for comparison.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh92.ref2",
      "title": "The Gutenberg Bible - Library of Congress Bible Collection",
      "publisher": "Library of Congress",
      "url": "https://www.loc.gov/exhibits/bibles/interactives/gutenberg/index.html",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Overview, first paragraph and Biblia latina caption. The estimate of 180 copies around 1455 comprises 145 on paper and 35 on vellum. Of 49 surviving into the twentieth century, 21 were complete.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh92.ref3",
      "title": "Before the Reformation",
      "publisher": "University of Oregon Libraries",
      "url": "https://expo.uoregon.edu/spotlight/reformation-exhibit/feature/before-the-reformation",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening two paragraphs on printed books previously circulated in manuscript and Johann Froben’s Basel publication of the Decretals in 1494.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh92.ref4",
      "title": "Research – From Jikji to Gutenberg",
      "publisher": "Research – From Jikji to Gutenberg",
      "url": "https://jikji.utah.edu/research/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The entries on the 1377 metal edition and 1378 woodblock edition give the temples, Baegun’s two volumes, the surviving second volume and the advantage of printing more copies in small batches."
    },
    {
      "id": "source.wh92.ref5",
      "title": "From Jikji to Gutenberg",
      "publisher": "From Jikji to Gutenberg",
      "url": "https://jikji.utah.edu/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Historical overview of East Asian woodblock printing describes carving reversed text, applying ink, pressing paper against the block and storing blocks for later printing."
    },
    {
      "id": "source.wh92.ref6",
      "title": "Art & Architecture Thesaurus – movable type",
      "publisher": "Art & Architecture Thesaurus – movable type",
      "url": "https://www.getty.edu/research/vocabularies/aat/300195862",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Getty Research Institute, concept 300195862, scope note on individual character units that can be combined into text and redistributed after printing."
    },
    {
      "id": "source.wh92.ref7",
      "title": "An Official Version of the Decretals Issued by Gregory IX to the University of Paris",
      "publisher": "An Official Version of the Decretals Issued by Gregory IX to the University of Paris",
      "url": "https://medieval.ucdavis.edu/120B/Decretals.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The dated heading and UC Davis introductory note identify the 1234 collection and its role in lectures on church law. The span to 1494 is 260 years."
    },
    {
      "id": "source.wh92.ref8",
      "title": "X(ray) marks the spot in elemental analysis of 15th century printing press methods",
      "publisher": "X(ray) marks the spot in elemental analysis of 15th century printing press methods",
      "url": "https://news.wisc.edu/xray-marks-the-spot-in-elemental-analysis-of-15th-century-printing-press-methods/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. UW–Madison’s account of X-ray fluorescence scans describes elemental maps of fifteenth-century Korean texts and Gutenberg Bible pages. The final paragraph identifies the unresolved question of what Gutenberg knew."
    },
    {
      "id": "source.wh92.ref9",
      "title": "“Jikji”, a treasure of the world of printing",
      "publisher": "“Jikji”, a treasure of the world of printing",
      "url": "https://www.bnf.fr/en/jikji-treasure-world-printing",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The opening and “What is Jikji?” identify the 1377 Cheongju printing, the second volume in France, the complete 1378 woodblock text in Korea and its use for teaching."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh92.read",
      "lessonId": "lesson.printing.print-revolution",
      "kind": "supported-selection",
      "required": true,
      "question": "Why might a Basel printer spend money printing centuries-old laws?",
      "hint": "Look again at “An old book sells again”.",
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
  ],
  "cards": [
    {
      "id": "card.wh92.story",
      "title": "Two ways to print Jikji",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1450,
        "endYear": 1600,
        "display": "c. 1450–1600 CE",
        "approximate": true
      },
      "place": "Cheongju, Mainz and Basel",
      "significance": "Two editions of one book show how printers could save work by choosing what to keep for next time.",
      "revealTitle": "Two ways to print Jikji",
      "revealBody": "Metal pieces could go straight into the next page. A carved block kept an entire page ready for the next student who needed a copy.",
      "depictionLabel": "Reconstruction · Two ways to print Jikji",
      "facts": [
        "The monk Baegun gathered Buddhist teachings into two volumes.",
        "Printers at Heungdeok Temple used metal type for Jikji in 1377.",
        "Only the second volume of that edition survives, now in Paris.",
        "The 1378 woodblock edition preserves the complete text in Korea."
      ],
      "lessonIds": [
        "lesson.printing.print-revolution"
      ],
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref4",
        "source.wh92.ref9",
        "source.wh92.ref5",
        "source.wh92.ref6",
        "source.wh92.ref2",
        "source.wh92.ref3",
        "source.wh92.ref7",
        "source.wh92.ref8"
      ],
      "mediaId": "media.wh92.hero",
      "unlockLessonId": "lesson.printing.print-revolution",
      "recallPrompt": "Why might a printer who knew how to use metal type still want a shelf full of carved woodblocks?"
    }
  ],
  "media": [
    {
      "id": "media.wh92.hero",
      "locator": mediaLocator('media.wh92.hero'),
      "alt": "A monk lowers a small piece of metal type into a tray of neat rows beside a bowl of black ink and sheets of paper.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Two ways to print Jikji",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh92.ref1",
        "source.wh92.ref4",
        "source.wh92.ref9"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/printing-print-revolution.md#image-lifecycle"
    }
  ]
};
