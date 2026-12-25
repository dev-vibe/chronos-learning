import type { AuthoredContentModule } from '../assemble';

export const wh57Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.christianity.imperial-church",
      "status": "draft",
      "legacyAliases": [],
      "title": "Christianity and Imperial Power",
      "masthead": "c. 300–500 CE",
      "place": "The Roman Empire, from Milan to Nicaea",
      "chronology": {
        "startYear": 300,
        "endYear": 500,
        "display": "c. 300–500 CE",
        "approximate": true
      },
      "significance": "How did emperors go from taking meeting places away to calling bishops together?",
      "learningOutcome": "Christian communities gained legal protection and imperial backing. An emperor could bring bishops into one room while leaving them deeply divided about belief.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh57.story1",
          "heading": "Who owns the meeting house?",
          "purpose": "In 313 CE, people across the Roman Empire faced just that possibility.",
          "modules": [
            {
              "id": "module.wh57.story1",
              "type": "prose",
              "body": "Imagine paying for a building and then hearing that the emperor wants you to give it back, free of charge. In 313 CE, people across the Roman Empire faced just that possibility. The buildings in question had once belonged to groups of Christians. Roman officials had taken them away during an attack on their religion.",
              "claimIds": [
                "claim.wh57.story1"
              ],
              "sourceIds": [
                "source.wh57.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh57.story2",
          "heading": "An order to return property",
          "purpose": "The emperors Constantine and Licinius agreed that people should be free to follow the religion they chose.",
          "modules": [
            {
              "id": "module.wh57.story2",
              "type": "prose",
              "body": "The emperors Constantine and Licinius agreed that people should be free to follow the religion they chose. Their orders gave Christians a way to reclaim the places where they had gathered. Anyone who had bought one of those places could ask an imperial official for help getting money back.",
              "claimIds": [
                "claim.wh57.story2"
              ],
              "sourceIds": [
                "source.wh57.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh57.story3",
          "heading": "An emperor calls a meeting",
          "purpose": "He wanted Christians to agree about what they believed, and he could do something few people in the empire could manage.",
          "modules": [
            {
              "id": "module.wh57.story3",
              "type": "prose",
              "body": "Constantine went further. He wanted Christians to agree about what they believed, and he could do something few people in the empire could manage. In 325 he summoned bishops, leaders of Christian communities, from widely scattered cities to meet in Nicaea in what is now Türkiye.",
              "claimIds": [
                "claim.wh57.story3"
              ],
              "sourceIds": [
                "source.wh57.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh57.story4",
          "heading": "A dispute about Jesus",
          "purpose": "The bishops faced a question about Jesus, whom Christians called the Son of God.",
          "modules": [
            {
              "id": "module.wh57.story4",
              "type": "prose",
              "body": "The bishops faced a question about Jesus, whom Christians called the Son of God. Had the Son always existed? Some Christians believed there had been a time before the Son existed. Others believed that saying so would mean the Son could never be fully God.",
              "claimIds": [
                "claim.wh57.story4"
              ],
              "sourceIds": [
                "source.wh57.ref2",
                "source.wh57.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh57.story5",
          "heading": "The bishops write a creed",
          "purpose": "The meeting produced a creed, a statement of belief.",
          "modules": [
            {
              "id": "module.wh57.story5",
              "type": "prose",
              "body": "The meeting produced a [[creed]], a statement of belief. The bishops who backed it rejected the idea that there had ever been a time without the Son. The argument continued after they went home. An emperor could tell an official to return a building. Getting people to agree about God was a very different job.",
              "claimIds": [
                "claim.wh57.story5"
              ],
              "sourceIds": [
                "source.wh57.ref1",
                "source.wh57.ref2",
                "source.wh57.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh57.think",
          "heading": "Your turn",
          "purpose": "The order let people choose a religion, so neighbors could continue worshipping in different ways.",
          "modules": [
            {
              "id": "module.wh57.think1",
              "type": "prompt",
              "promptId": "prompt.wh57.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh57.think2",
              "type": "prompt",
              "promptId": "prompt.wh57.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh57.word1",
          "label": "creed",
          "kind": "word",
          "primarySectionId": "section.wh57.story5",
          "definition": "A short account of beliefs a religious community holds together.",
          "gloss": "statement of belief",
          "featured": true,
          "claimIds": [
            "claim.wh57.story5"
          ],
          "sourceIds": [
            "source.wh57.ref1",
            "source.wh57.ref2",
            "source.wh57.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh57.story1",
        "section.wh57.story2",
        "section.wh57.story3",
        "section.wh57.story4",
        "section.wh57.story5",
        "section.wh57.think"
      ],
      "claimIds": [
        "claim.wh57.story1",
        "claim.wh57.story2",
        "claim.wh57.story3",
        "claim.wh57.story4",
        "claim.wh57.story5"
      ],
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref2",
        "source.wh57.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh57.read",
        "prompt.wh57.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh57.story1",
      "statement": "In 313 CE, people across the Roman Empire faced just that possibility.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.story2",
      "statement": "The emperors Constantine and Licinius agreed that people should be free to follow the religion they chose.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.story3",
      "statement": "He wanted Christians to agree about what they believed, and he could do something few people in the empire could manage.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.story4",
      "statement": "The bishops faced a question about Jesus, whom Christians called the Son of God.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref2",
        "source.wh57.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh57.story5",
      "statement": "The meeting produced a creed, a statement of belief.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh57.ref1",
        "source.wh57.ref2",
        "source.wh57.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh57.ref1",
      "title": "Fourth Century Christianity » Edict of Milan (A.D. 313)",
      "publisher": "Fourth Century Christianity, Wisconsin Lutheran College",
      "url": "https://www.fourthcentury.com/edict-of-milan-a-d-313/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Edict of Milan, restoration clauses and request to vicars. Official instructions reach Christians and buyers. Enforcement varied.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh57.ref2",
      "title": "Fourth Century Christianity » Council of Nicaea (AD 325)",
      "publisher": "Fourth Century Christianity",
      "url": "https://www.fourthcentury.com/council-of-nicaea-ad-325/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Council of Nicaea, summons and document list. Identifies Constantine’s role in convening the council.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh57.ref3",
      "title": "Fourth Century Christianity » Creed of the Council of Nicaea",
      "publisher": "Fourth Century Christianity",
      "url": "https://www.fourthcentury.com/urkunde-24/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Creed of 325, second article and final condemnations. Council text sets doctrinal boundaries. It cannot measure acceptance.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh57.read",
      "lessonId": "lesson.christianity.imperial-church",
      "kind": "supported-selection",
      "required": true,
      "question": "How did Constantine try to settle the disagreement about Jesus?",
      "hint": "Look again at “An emperor calls a meeting”. Think about who traveled to Nicaea.",
      "explanation": "Constantine could gather church leaders to argue over their beliefs and write a creed.",
      "options": [
        {
          "label": "He gave buyers their meeting houses back.",
          "feedback": "Look again at “An emperor calls a meeting”. Think about who traveled to Nicaea.",
          "id": "option.wh57.choice2"
        },
        {
          "label": "He let the officials who sold the buildings decide.",
          "feedback": "Look again at “An emperor calls a meeting”. Think about who traveled to Nicaea.",
          "id": "option.wh57.choice3"
        },
        {
          "label": "He brought bishops from many cities together.",
          "feedback": "Constantine could gather church leaders to argue over their beliefs and write a creed.",
          "id": "option.wh57.choice1"
        }
      ],
      "bestOptionId": "option.wh57.choice1"
    },
    {
      "id": "prompt.wh57.apply",
      "lessonId": "lesson.christianity.imperial-church",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a Christian in 313 hears that the emperors have made everyone a Christian. What part of the new order would surprise her?",
      "hint": "Look again at “An order to return property”. Think about people who followed other religions.",
      "explanation": "The order let people choose a religion, so neighbors could continue worshipping in different ways."
    }
  ]
};
