import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "A doctor named Hunayn handed his nephew a difficult job.",
          "modules": [
            {
              "id": "module.wh67.story1",
              "type": "prose",
              "body": "A doctor named Hunayn handed his nephew a difficult job. Turn a long work about the human body into Arabic. When his nephew finished, Hunayn went over the pages to make corrections. He knew the book well. He had already translated it once himself, into a different language.",
              "claimIds": [
                "claim.wh67.story1"
              ],
              "sourceIds": [
                "source.wh67.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh67.story2",
          "heading": "Seventeen books about the body",
          "purpose": "Centuries earlier, a Greek-speaking doctor named Galen had written seventeen books on what the parts of the body do.",
          "modules": [
            {
              "id": "module.wh67.story2",
              "type": "prose",
              "body": "Centuries earlier, a Greek-speaking doctor named Galen had written seventeen books on what the parts of the body do. Imagine a medical student in Baghdad in the ninth century who reads Arabic but knows no Greek. Even with all seventeen books on the table, the student would need someone else’s help.",
              "claimIds": [
                "claim.wh67.story2"
              ],
              "sourceIds": [
                "source.wh67.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh67.story3",
          "heading": "Three languages for one work",
          "purpose": "Hunayn knew Greek and Syriac, a language used by many Christian scholars in the region.",
          "modules": [
            {
              "id": "module.wh67.story3",
              "type": "prose",
              "body": "Hunayn knew Greek and Syriac, a language used by many Christian scholars in the region. He turned Galen’s Greek into Syriac. His nephew Hubaysh worked from that version to make the Arabic one. Hunayn’s Syriac translation has since disappeared. The Arabic version still carries the results of the two men’s work.",
              "claimIds": [
                "claim.wh67.story3"
              ],
              "sourceIds": [
                "source.wh67.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh67.story4",
          "heading": "Who paid for the work?",
          "purpose": "Baghdad was the capital of the Abbasid caliphs.",
          "modules": [
            {
              "id": "module.wh67.story4",
              "type": "prose",
              "body": "Baghdad was the capital of the Abbasid caliphs. Wealthy readers there paid scholars to translate works they wanted to study. A [[patron]] interested in philosophy might want to read Greek arguments about how people think. That meant finding someone who understood the ideas well enough to explain them in another language.",
              "claimIds": [
                "claim.wh67.story4"
              ],
              "sourceIds": [
                "source.wh67.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh67.story5",
          "heading": "A reader adds a summary",
          "purpose": "A surviving copy of Galen’s work includes an added summary near the end of book fourteen.",
          "modules": [
            {
              "id": "module.wh67.story5",
              "type": "prose",
              "body": "Look near the end of book fourteen in a surviving copy of Galen’s work. Someone has added a summary. Long after the family finished its translation, a reader had found another way to help people make sense of the book. A person copying those pages could now pass along both Galen’s ideas and a later reader’s help.",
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
            "source.wh67.ref2"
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
        "claim.wh67.story5"
      ],
      "sourceIds": [
        "source.wh67.ref1",
        "source.wh67.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh67.read",
        "prompt.wh67.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh67.story1",
      "statement": "A doctor named Hunayn handed his nephew a difficult job.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.story2",
      "statement": "Centuries earlier, a Greek-speaking doctor named Galen had written seventeen books on what the parts of the body do.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.story3",
      "statement": "Hunayn knew Greek and Syriac, a language used by many Christian scholars in the region.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.story4",
      "statement": "Baghdad was the capital of the Abbasid caliphs.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh67.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh67.story5",
      "statement": "A surviving copy of Galen’s work includes an added summary near the end of book fourteen.",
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Galen, On the Usefulness of the Parts, opening and end of book XIV. Names the translation sequence and later addition. The Syriac version has been lost.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh67.ref2",
      "title": "Greek Sources in Arabic and Islamic Philosophy",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/archives/spr2024/entries/arabic-islamic-greek/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Section 4, Hunayn, his son and associates. Other translation and revision projects. Attribution and survival vary by work.",
      "reviewStatus": "review-required"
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
  ]
};
