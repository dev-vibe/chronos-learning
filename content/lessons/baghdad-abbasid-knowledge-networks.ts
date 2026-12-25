import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh67Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.baghdad.abbasid-knowledge-networks",
      "status": "draft",
      "legacyAliases": [],
      "title": "Baghdad and Abbasid Knowledge Networks",
      "masthead": "c. 750–1000 CE",
      "place": "Baghdad under the Abbasid caliphs",
      "chronology": {
        "startYear": 750,
        "endYear": 1000,
        "display": "c. 750–1000 CE",
        "approximate": true
      },
      "significance": "How many people does it take to rescue one book?",
      "learningOutcome": "In Abbasid Baghdad, patrons and teams of multilingual scholars made older knowledge useful to new readers through translation, revision and copying.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh67.story1",
          "heading": "A doctor checks a translation",
          "purpose": "A name on a page raises a puzzle about who deserves credit.",
          "modules": [
            {
              "id": "module.wh67.story1",
              "type": "prose",
              "body": "Whose name belongs on a translation? In Baghdad in the 800s, a doctor named Hunayn ibn Ishaq checked and revised a long Arabic work about the human body. His nephew Hubaysh had translated it.\n\nNow jump ahead about eight centuries. In a handwritten copy of that work, a line gives the Arabic translator’s name. It says Hunayn.\n\nWhere did his nephew go?",
              "claimIds": [
                "claim.wh67.story1"
              ],
              "sourceIds": [
                "source.wh67.ref1",
                "source.wh67.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh67.story2",
          "heading": "Seventeen books about the body",
          "purpose": "A medical student faces a language barrier that more copies alone cannot solve.",
          "modules": [
            {
              "id": "module.wh67.story2",
              "type": "prose",
              "body": "More than six hundred years before Hunayn, a doctor named Galen wrote On the Usefulness of the Parts in Greek. It took him seventeen books to explain what the different parts of the body do. He devoted book sixteen alone to nerves, veins and arteries.\n\nImagine studying medicine in Baghdad, in what is now Iraq. Knowing Galen’s ideas could help you earn a living as a doctor. But you read only Arabic. What good is a whole shelf of Greek books to you?",
              "claimIds": [
                "claim.wh67.story2"
              ],
              "sourceIds": [
                "source.wh67.ref1",
                "source.wh67.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh67.story3",
          "heading": "Three languages for one work",
          "purpose": "Follow the work from Galen to Hunayn to Hubaysh and back to Hunayn.",
          "modules": [
            {
              "id": "module.wh67.story3",
              "type": "prose",
              "body": "Hunayn was a Christian doctor who knew Greek and translated medical books for other doctors. Many of them spoke Syriac as their first language. So there was already an audience for Galen’s ideas in Syriac.\n\nHunayn translated the seventeen books from Greek into Syriac. Hubaysh used his uncle’s Syriac version to make the Arabic translation. Then the work came back to Hunayn for corrections.\n\nEach man had a hand in the Arabic words a student would read.",
              "claimIds": [
                "claim.wh67.story3"
              ],
              "sourceIds": [
                "source.wh67.ref1",
                "source.wh67.ref2",
                "source.wh67.ref3"
              ]
            },
            {
              "id": "module.wh67.evidence",
              "type": "knowledge",
              "eyebrow": "Evidence",
              "title": "A missing book and a missing name",
              "body": "Use these clues from the US National Library of Medicine to put the three languages in order. Give each a blue mark if its text survives and a gold mark if we know it only from an account. Whose work would you miss if you went by the name on the Arabic page alone?",
              "items": [
                {
                  "label": "Arabic · Leaf 209, front, line 8",
                  "detail": "In a copy written in black ink with red headings, this line credits Hunayn as the Arabic translator."
                },
                {
                  "label": "Greek · A printed edition",
                  "detail": "Scholars published Galen’s Greek text in two volumes in 1907–09."
                },
                {
                  "label": "Syriac · The catalogue’s account",
                  "detail": "The catalogue says Hubaysh worked from a version his uncle had made. That version is now lost."
                }
              ],
              "sourceIds": [
                "source.wh67.ref1"
              ],
              "claimIds": [
                "claim.wh67.clue1",
                "claim.wh67.clue2",
                "claim.wh67.clue3",
                "claim.wh67.finding"
              ]
            },
            {
              "id": "module.wh67.finding",
              "type": "prose",
              "body": "Greek gets blue, Syriac gets gold and Arabic gets blue. The name on leaf 209 leaves out Hubaysh’s step from Syriac to Arabic. Hunayn translated the Greek into Syriac and later revised his nephew’s Arabic.",
              "sourceIds": [
                "source.wh67.ref1"
              ],
              "claimIds": [
                "claim.wh67.clue1",
                "claim.wh67.clue2",
                "claim.wh67.clue3",
                "claim.wh67.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh67.story4",
          "heading": "Who paid for the work?",
          "purpose": "Connect the people paying for translations with the skills needed to check one.",
          "modules": [
            {
              "id": "module.wh67.story4",
              "type": "prose",
              "body": "In 762 an Abbasid caliph founded Baghdad as his capital. Over the next two centuries, rulers, officials and wealthy readers paid scholars to translate books on everything from medicine to philosophy.\n\nThe person who paid for a translation, the [[patron]], could ask for changes. In a letter, Hunayn recalled how one such request led him to rewrite another book by Galen in simpler language.\n\nHow simple could you go? Imagine calling both a vein and an artery a tube. A doctor who knew both languages could check the earlier version and tell you which kind of blood vessel the writer meant.",
              "claimIds": [
                "claim.wh67.story4"
              ],
              "sourceIds": [
                "source.wh67.ref1",
                "source.wh67.ref2",
                "source.wh67.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh67.story5",
          "heading": "A reader adds a summary",
          "purpose": "Return to the page that credits Hunayn and discover another contribution.",
          "modules": [
            {
              "id": "module.wh67.story5",
              "type": "prose",
              "body": "The very page that names Hunayn holds another surprise. Just after book fourteen ends, someone added a passage from a summary of Galen’s work. A copy in Paris includes it too. Each time a copyist wrote out those pages, a new reader could get both Galen’s long explanation and someone else’s short one.\n\nWe don’t know why that line names only Hunayn. But try fitting everyone’s work into one name. Where would you put the nephew, the person who wrote the summary or the copyist who saved it for us?",
              "claimIds": [
                "claim.wh67.story5"
              ],
              "sourceIds": [
                "source.wh67.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh67.think",
          "heading": "Your turn",
          "purpose": "A doctor might catch a word that sounds right but describes the wrong part of the body.",
          "modules": [
            {
              "id": "module.wh67.think1",
              "type": "prompt",
              "promptId": "prompt.wh67.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh67.think2",
              "type": "prompt",
              "promptId": "prompt.wh67.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh67.word1",
          "label": "patron",
          "kind": "word",
          "primarySectionId": "section.wh67.story4",
          "definition": "Someone who supports a scholar or artist by paying for a project.",
          "gloss": "person who pays for work",
          "featured": true,
          "claimIds": [
            "claim.wh67.story4"
          ],
          "sourceIds": [
            "source.wh67.ref1",
            "source.wh67.ref2",
            "source.wh67.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh67.story1",
        "section.wh67.story2",
        "section.wh67.story3",
        "section.wh67.story4",
        "section.wh67.story5",
        "section.wh67.think"
      ],
      "claimIds": [
        "claim.wh67.story1",
        "claim.wh67.story2",
        "claim.wh67.story3",
        "claim.wh67.story4",
        "claim.wh67.story5",
        "claim.wh67.clue1",
        "claim.wh67.clue2",
        "claim.wh67.clue3",
        "claim.wh67.finding"
      ],
      "sourceIds": [
        "source.wh67.ref1",
        "source.wh67.ref3",
        "source.wh67.ref2"
      ],
      "mediaIds": [
        "media.wh67.hero"
      ],
      "promptIds": [
        "prompt.wh67.read",
        "prompt.wh67.apply"
      ],
      "heroMediaId": "media.wh67.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined moment in ninth-century Baghdad as Hunayn and Hubaysh compare versions of Galen’s work."
    }
  ],
  "claims": [
    {
      "id": "claim.wh67.story1",
      "statement": "A name on a page raises a puzzle about who deserves credit.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1",
        "source.wh67.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.story2",
      "statement": "A medical student faces a language barrier that more copies alone cannot solve.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1",
        "source.wh67.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.story3",
      "statement": "Follow the work from Galen to Hunayn to Hubaysh and back to Hunayn.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1",
        "source.wh67.ref2",
        "source.wh67.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.story4",
      "statement": "Connect the people paying for translations with the skills needed to check one.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1",
        "source.wh67.ref2",
        "source.wh67.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.story5",
      "statement": "Return to the page that credits Hunayn and discover another contribution.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.clue1",
      "statement": "Arabic · Leaf 209, front, line 8 — In a copy written in black ink with red headings, this line credits Hunayn as the Arabic translator.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.clue2",
      "statement": "Greek · A printed edition — Scholars published Galen’s Greek text in two volumes in 1907–09.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.clue3",
      "statement": "Syriac · The catalogue’s account — The catalogue says Hubaysh worked from a version his uncle had made. That version is now lost.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.finding",
      "statement": "Greek gets blue, Syriac gets gold and Arabic gets blue. The name on leaf 209 leaves out Hubaysh’s step from Syriac to Arabic. Hunayn translated the Greek into Syriac and later revised his nephew’s Arabic.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh67.ref1",
      "title": "Islamic Medical Manuscripts: Catalogue - Galen",
      "publisher": "US National Library of Medicine",
      "url": "https://www.nlm.nih.gov/hmd/arabic/galen.html",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. MS A 30.1, opening entry for On the Usefulness of the Parts, describes seventeen books, the Greek edition, book XVI, the lost Syriac intermediary, Hubaysh’s translation and Hunayn’s revision. Illustrations and Physical Description identify the summary excerpt and the credit on fol. 209a, line 8, black and red ink, and a probable seventeenth-century date. The opening entry also identifies the Paris parallel.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh67.ref2",
      "title": "Greek Sources in Arabic and Islamic Philosophy",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/archives/spr2024/entries/arabic-islamic-greek/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Sections 1–2 describe Abbasid Baghdad, its foundation in 762 and translation for caliphs. Section 4 describes Hunayn, his son and associates translating Greek philosophy into Syriac and Arabic.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh67.ref3",
      "title": "The user-friendly Galen",
      "publisher": "The user-friendly Galen",
      "url": "https://www.ncbi.nlm.nih.gov/books/NBK519309/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Uwe Vagelpohl, chapter 6, Background and Ḥunayn’s translation ethos. Covers paid translation in ninth-century Baghdad, Christian physicians, Syriac-speaking clients, professional incentives to read Galen and the request for simpler phrasing in the separate work On Plethora."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh67.read",
      "lessonId": "lesson.baghdad.abbasid-knowledge-networks",
      "kind": "supported-selection",
      "required": true,
      "question": "How did Hubaysh turn Galen’s work into Arabic?",
      "hint": "Look again at “Three languages for one work”.",
      "explanation": "The Syriac translation connected Galen’s Greek to his nephew’s Arabic version.",
      "options": [
        {
          "label": "He used the Syriac version his uncle had made.",
          "feedback": "The Syriac translation connected Galen’s Greek to his nephew’s Arabic version.",
          "id": "option.wh67.choice1"
        },
        {
          "label": "He used just the summary of book fourteen.",
          "feedback": "Look again at “Three languages for one work”. Which language did Hunayn translate the Greek into first?",
          "id": "option.wh67.choice2"
        },
        {
          "label": "He wrote down what Galen told him in person.",
          "feedback": "Look again at “Three languages for one work”. Which language did Hunayn translate the Greek into first?",
          "id": "option.wh67.choice3"
        }
      ],
      "bestOptionId": "option.wh67.choice1"
    },
    {
      "id": "prompt.wh67.apply",
      "lessonId": "lesson.baghdad.abbasid-knowledge-networks",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you can pay for one more person to help translate a medical book. Why might you choose a doctor who knows both languages?",
      "hint": "Look again at “Who paid for the work?” Think about what a word for a body part has to mean.",
      "explanation": "A doctor might catch a word that sounds right but describes the wrong part of the body."
    }
  ],
  "cards": [
    {
      "id": "card.wh67.story",
      "title": "Whose name belongs on the page?",
      "category": "event",
      "cardClass": "witness",
      "date": {
        "startYear": 750,
        "endYear": 1000,
        "display": "c. 750–1000 CE",
        "approximate": true
      },
      "place": "Baghdad under the Abbasid caliphs",
      "significance": "A single line credits Hunayn. Following the book across three languages brings his nephew Hubaysh back into the story.",
      "revealTitle": "Whose name belongs on the page?",
      "revealBody": "Hunayn translated Galen’s work into Syriac, Hubaysh turned that version into Arabic, and Hunayn checked the result. A lost translation made the surviving Arabic one possible.",
      "depictionLabel": "Reconstruction · Whose name belongs on the page?",
      "facts": [
        "Galen devoted book sixteen to nerves, veins and arteries.",
        "Many of Hunayn’s clients were doctors whose first language was Syriac.",
        "One patron asked Hunayn to rewrite a different translation in simpler language.",
        "Two Arabic copies preserve a passage from the same summary of Galen’s work."
      ],
      "lessonIds": [
        "lesson.baghdad.abbasid-knowledge-networks"
      ],
      "sourceIds": [
        "source.wh67.ref1",
        "source.wh67.ref3",
        "source.wh67.ref2"
      ],
      "mediaId": "media.wh67.hero",
      "unlockLessonId": "lesson.baghdad.abbasid-knowledge-networks",
      "recallPrompt": "Imagine you can pay for one more person to help translate a medical book. Why might you choose a doctor who knows both languages?"
    }
  ],
  "media": [
    {
      "id": "media.wh67.hero",
      "locator": mediaLocator('media.wh67.hero'),
      "alt": "A physician and his nephew lean over pages in two scripts, a pen poised between them.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Whose name belongs on the page?",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh67.ref1",
        "source.wh67.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/baghdad-abbasid-knowledge-networks.md#image-lifecycle"
    }
  ]
};
