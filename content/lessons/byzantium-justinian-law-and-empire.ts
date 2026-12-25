import type { AuthoredContentModule } from '../assemble';

export const wh58Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.byzantium.justinian-law-and-empire",
      "status": "draft",
      "legacyAliases": [],
      "title": "Justinian's Byzantium: Law, Building, and War",
      "masthead": "527–565 CE",
      "place": "Constantinople, North Africa and Italy",
      "chronology": {
        "startYear": 527,
        "endYear": 565,
        "display": "527–565 CE",
        "approximate": false
      },
      "significance": "How much of an empire could Justinian put back together?",
      "learningOutcome": "Justinian gathered Roman law into books, rebuilt a capital landmark and sent armies west. Holding distant territory stretched the people and resources behind those achievements.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh58.story1",
          "heading": "A church rises from ashes",
          "purpose": "In 532 CE crowds rioting in Constantinople burned the city’s great church.",
          "modules": [
            {
              "id": "module.wh58.story1",
              "type": "prose",
              "body": "In 532 CE crowds rioting in Constantinople burned the city’s great church. Within five years, people could walk into its replacement and look up at a dome more than thirty meters across. The emperor Justinian had ordered a building that still towers over the city, now called Istanbul.",
              "claimIds": [
                "claim.wh58.story1"
              ],
              "sourceIds": [
                "source.wh58.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh58.story2",
          "heading": "Holding up the dome",
          "purpose": "The church was called Hagia Sophia, meaning Holy Wisdom.",
          "modules": [
            {
              "id": "module.wh58.story2",
              "type": "prose",
              "body": "The church was called Hagia Sophia, meaning Holy Wisdom. A round dome had to rise above a space with four corners. The builders used curved triangles to carry its weight down into four huge arches. That left a great open space beneath. Even so, parts of the dome would have to be rebuilt.",
              "claimIds": [
                "claim.wh58.story2"
              ],
              "sourceIds": [
                "source.wh58.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh58.story3",
          "heading": "Fifty books of law",
          "purpose": "Elsewhere in the capital, Justinian’s experts were wrestling with another Roman inheritance.",
          "modules": [
            {
              "id": "module.wh58.story3",
              "type": "prose",
              "body": "Elsewhere in the capital, Justinian’s experts were wrestling with another Roman inheritance. Centuries of legal advice had piled up. Two respected writers could give different answers to the same question. A team sorted through their opinions, cut out repetitions and worked to settle disagreements. Judges could consult the result, called the [[Digest]], in fifty books.",
              "claimIds": [
                "claim.wh58.story3"
              ],
              "sourceIds": [
                "source.wh58.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh58.story4",
          "heading": "The armies move west",
          "purpose": "Justinian ruled the eastern Roman Empire.",
          "modules": [
            {
              "id": "module.wh58.story4",
              "type": "prose",
              "body": "Justinian ruled the eastern Roman Empire. He wanted Roman lands in the west back too. His armies retook part of North Africa and crossed into Italy to fight the Goths who ruled there. In Italy the war dragged on. The city of Rome changed hands again and again.",
              "claimIds": [
                "claim.wh58.story4"
              ],
              "sourceIds": [
                "source.wh58.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh58.story5",
          "heading": "Holding what he won",
          "purpose": "While soldiers fought in Italy, war broke out again in the east with Sasanian Iran.",
          "modules": [
            {
              "id": "module.wh58.story5",
              "type": "prose",
              "body": "While soldiers fought in Italy, war broke out again in the east with Sasanian Iran. Men and supplies sent to one front would be hard to move quickly to the other. A judge could open the Digest years after the experts finished their work. Every stretch of land Justinian won needed soldiers to defend it all over again.",
              "claimIds": [
                "claim.wh58.story5"
              ],
              "sourceIds": [
                "source.wh58.ref2",
                "source.wh58.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh58.think",
          "heading": "Your turn",
          "purpose": "The editors compared older advice and worked out which rules judges should follow.",
          "modules": [
            {
              "id": "module.wh58.think1",
              "type": "prompt",
              "promptId": "prompt.wh58.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh58.think2",
              "type": "prompt",
              "promptId": "prompt.wh58.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh58.word1",
          "label": "Digest",
          "kind": "word",
          "primarySectionId": "section.wh58.story3",
          "definition": "The fifty books of Roman legal advice compiled under Justinian.",
          "gloss": "collection of Roman legal opinions",
          "featured": true,
          "claimIds": [
            "claim.wh58.story3"
          ],
          "sourceIds": [
            "source.wh58.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh58.story1",
        "section.wh58.story2",
        "section.wh58.story3",
        "section.wh58.story4",
        "section.wh58.story5",
        "section.wh58.think"
      ],
      "claimIds": [
        "claim.wh58.story1",
        "claim.wh58.story2",
        "claim.wh58.story3",
        "claim.wh58.story4",
        "claim.wh58.story5"
      ],
      "sourceIds": [
        "source.wh58.ref1",
        "source.wh58.ref2",
        "source.wh58.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh58.read",
        "prompt.wh58.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh58.story1",
      "statement": "In 532 CE crowds rioting in Constantinople burned the city’s great church.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.story2",
      "statement": "The church was called Hagia Sophia, meaning Holy Wisdom.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.story3",
      "statement": "Elsewhere in the capital, Justinian’s experts were wrestling with another Roman inheritance.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.story4",
      "statement": "Justinian ruled the eastern Roman Empire.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh58.story5",
      "statement": "While soldiers fought in Italy, war broke out again in the east with Sasanian Iran.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh58.ref2",
        "source.wh58.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh58.ref1",
      "title": "Hagia Sophia, 532–37 - The Metropolitan Museum of Art",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/hagia-sophia-532-37",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Hagia Sophia, rebuilding and dome supports. Dates and structure. Distinguish the original dome from later repairs.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh58.ref2",
      "title": "Corpus Juris Civilis: The Justinian Law Code",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/Corpus_Juris_Civilis/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Digestum, legal opinions in fifty books. Purpose and editing of the Digest. No proof of routine access for every subject.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh58.ref3",
      "title": "Justinian I",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/Justinian_I/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Italian wars and return of hostilities in the east. Shows competing demands and reversals. No empire-wide balance sheet.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh58.read",
      "lessonId": "lesson.byzantium.justinian-law-and-empire",
      "kind": "supported-selection",
      "required": true,
      "question": "What made it hard to hold the land Justinian won in Italy?",
      "hint": "Look again at “Holding what he won”. What happens to the defense of Italy when soldiers leave?",
      "explanation": "Soldiers sent east could hardly defend an Italian city at the same time.",
      "options": [
        {
          "label": "The lawyers needed soldiers to sort Roman laws.",
          "feedback": "Look again at “Holding what he won”. What happens to the defense of Italy when soldiers leave?",
          "id": "option.wh58.choice2"
        },
        {
          "label": "The Goths had already taken Constantinople.",
          "feedback": "Look again at “Holding what he won”. What happens to the defense of Italy when soldiers leave?",
          "id": "option.wh58.choice3"
        },
        {
          "label": "Another war in the east needed soldiers too.",
          "feedback": "Soldiers sent east could hardly defend an Italian city at the same time.",
          "id": "option.wh58.choice1"
        }
      ],
      "bestOptionId": "option.wh58.choice1"
    },
    {
      "id": "prompt.wh58.apply",
      "lessonId": "lesson.byzantium.justinian-law-and-empire",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A judge reads two Roman writers who disagree about a debt. Why might she reach for the Digest?",
      "hint": "Look again at “Fifty books of law”. What did Justinian’s team do when writers disagreed?",
      "explanation": "The editors compared older advice and worked out which rules judges should follow."
    }
  ]
};
