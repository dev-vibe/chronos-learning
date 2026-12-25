import type { AuthoredContentModule } from '../assemble';

export const wh55Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.rome.crisis-and-reconfiguration",
      "status": "draft",
      "legacyAliases": [],
      "title": "Roman Crisis and Regional Reconfiguration",
      "masthead": "235–476 CE",
      "place": "Italy and Constantinople",
      "chronology": {
        "startYear": 235,
        "endYear": 476,
        "display": "235–476 CE",
        "approximate": false
      },
      "significance": "What exactly fell when Rome fell?",
      "learningOutcome": "Western imperial power broke apart as armies, revenues and territory slipped from its rulers. In the east Roman government continued for centuries.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh55.story1",
          "heading": "The emperor loses his throne",
          "purpose": "In 476 CE an army commander in Italy removed a young Roman emperor from power.",
          "modules": [
            {
              "id": "module.wh55.story1",
              "type": "prose",
              "body": "In 476 CE an army commander in Italy removed a young Roman emperor from power. The emperor had a splendid name, Romulus Augustulus. The man who took his place, Odoacer, settled for the title of king. It’s a famous date for the fall of Rome. Yet the next day the Roman Empire still had an emperor.",
              "claimIds": [
                "claim.wh55.story1"
              ],
              "sourceIds": [
                "source.wh55.ref1",
                "source.wh55.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh55.story2",
          "heading": "Too many borders to defend",
          "purpose": "A Roman ruler might have to stop an invasion on one frontier while a general on another had his own troops declare him emperor.",
          "modules": [
            {
              "id": "module.wh55.story2",
              "type": "prose",
              "body": "Go back about two hundred years. A Roman ruler might have to stop an invasion on one [[frontier]] while a general on another had his own troops declare him emperor. Marching halfway across the empire to fight a rival left fewer soldiers behind to guard the border.",
              "claimIds": [
                "claim.wh55.story2"
              ],
              "sourceIds": [
                "source.wh55.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh55.story3",
          "heading": "Sharing the job",
          "purpose": "The emperor Diocletian tried sharing command.",
          "modules": [
            {
              "id": "module.wh55.story3",
              "type": "prose",
              "body": "The emperor Diocletian tried sharing command. Several rulers took responsibility for different parts of the empire. Each could stay near the armies he needed. The plan depended on the rulers cooperating. When they turned against one another, they already had armies at hand.",
              "claimIds": [
                "claim.wh55.story3"
              ],
              "sourceIds": [
                "source.wh55.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh55.story4",
          "heading": "Two Roman courts",
          "purpose": "In the east a great capital grew up at Constantinople, where ships passed between the Mediterranean and the Black Sea.",
          "modules": [
            {
              "id": "module.wh55.story4",
              "type": "prose",
              "body": "In the east a great capital grew up at Constantinople, where ships passed between the Mediterranean and the Black Sea. Its rulers drew taxes from wealthy provinces. In the west, as kings took control of Roman land, less tax money reached the imperial court. That made paying the armies to hold what remained even harder.",
              "claimIds": [
                "claim.wh55.story4"
              ],
              "sourceIds": [
                "source.wh55.ref1",
                "source.wh55.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh55.story5",
          "heading": "A king in Italy",
          "purpose": "Odoacer won the support of soldiers in Italy and took power there.",
          "modules": [
            {
              "id": "module.wh55.story5",
              "type": "prose",
              "body": "In Italy, soldiers wanted land. Odoacer won their support and took power. The Senate in Rome found a way to work with him. Senators could still meet, even with a king running the country. Across the sea, the emperor in Constantinople went on ruling. People there would call themselves Roman for centuries to come.",
              "claimIds": [
                "claim.wh55.story5"
              ],
              "sourceIds": [
                "source.wh55.ref1",
                "source.wh55.ref2",
                "source.wh55.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh55.think",
          "heading": "Your turn",
          "purpose": "Italy had a king, yet a Roman emperor was still ruling from Constantinople.",
          "modules": [
            {
              "id": "module.wh55.think1",
              "type": "prompt",
              "promptId": "prompt.wh55.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh55.think2",
              "type": "prompt",
              "promptId": "prompt.wh55.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh55.word1",
          "label": "frontier",
          "kind": "word",
          "primarySectionId": "section.wh55.story2",
          "definition": "A zone where the lands controlled by different powers meet.",
          "gloss": "edge of a territory",
          "featured": true,
          "claimIds": [
            "claim.wh55.story2"
          ],
          "sourceIds": [
            "source.wh55.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh55.story1",
        "section.wh55.story2",
        "section.wh55.story3",
        "section.wh55.story4",
        "section.wh55.story5",
        "section.wh55.think"
      ],
      "claimIds": [
        "claim.wh55.story1",
        "claim.wh55.story2",
        "claim.wh55.story3",
        "claim.wh55.story4",
        "claim.wh55.story5"
      ],
      "sourceIds": [
        "source.wh55.ref1",
        "source.wh55.ref2",
        "source.wh55.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh55.read",
        "prompt.wh55.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh55.story1",
      "statement": "In 476 CE an army commander in Italy removed a young Roman emperor from power.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh55.ref1",
        "source.wh55.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh55.story2",
      "statement": "A Roman ruler might have to stop an invasion on one frontier while a general on another had his own troops declare him emperor.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh55.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh55.story3",
      "statement": "The emperor Diocletian tried sharing command.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh55.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh55.story4",
      "statement": "In the east a great capital grew up at Constantinople, where ships passed between the Mediterranean and the Black Sea.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh55.ref1",
        "source.wh55.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh55.story5",
      "statement": "Odoacer won the support of soldiers in Italy and took power there.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh55.ref1",
        "source.wh55.ref2",
        "source.wh55.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh55.ref1",
      "title": "Italian Peninsula, 1–500 A.D. | Chronology | Heilbrunn Timeline of Art History | The Metropolitan Museum of Art",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://82nd-and-fifth.metmuseum.org/toah/ht/05/eust.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Italian Peninsula, chronology entries for the capital and 476. Anchors the deposition in Italy. Regional chronology simplifies continuities.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh55.ref2",
      "title": "Odoacer",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/timeline/Odoacer/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Odoacer, introductory account of soldiers’ land demands and Senate response. Military leadership and continued institutions. Avoid its sweeping verdict on Rome.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh55.ref3",
      "title": "Western Roman Empire",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/Western_Roman_Empire/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Diocletian and eastern and western trajectories. Comparative political outline. Interpretations of relative prosperity require regional evidence.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh55.read",
      "lessonId": "lesson.rome.crisis-and-reconfiguration",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did losing land make it harder for western emperors to keep their armies?",
      "hint": "Look again at “Two Roman courts”.",
      "explanation": "Kings who took over land could collect money the emperor once used to pay soldiers.",
      "options": [
        {
          "label": "Less money from taxes reached their court.",
          "feedback": "Kings who took over land could collect money the emperor once used to pay soldiers.",
          "id": "option.wh55.choice1"
        },
        {
          "label": "Their soldiers had to sail to Constantinople.",
          "feedback": "Look again at “Two Roman courts”. Think about what paid for an army.",
          "id": "option.wh55.choice2"
        },
        {
          "label": "Their senators stopped meeting in Rome.",
          "feedback": "Look again at “Two Roman courts”. Think about what paid for an army.",
          "id": "option.wh55.choice3"
        }
      ],
      "bestOptionId": "option.wh55.choice1"
    },
    {
      "id": "prompt.wh55.apply",
      "lessonId": "lesson.rome.crisis-and-reconfiguration",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a merchant visits Italy and Constantinople in 477. Why might she be surprised to hear that the whole Roman Empire had fallen?",
      "hint": "Look again at “A king in Italy”. Compare who ruled in the two places.",
      "explanation": "Italy had a king, yet a Roman emperor was still ruling from Constantinople."
    }
  ]
};
