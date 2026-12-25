import type { AuthoredContentModule } from '../assemble';

export const wh78Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.medieval.faith-reason-and-schools",
      "status": "draft",
      "legacyAliases": [],
      "title": "Faith, Reason, and the Medieval Schools",
      "masthead": "c. 1088–1300 CE",
      "place": "Muslim Spain, Egypt and the schools of Paris",
      "chronology": {
        "startYear": 1088,
        "endYear": 1300,
        "display": "c. 1088–1300 CE",
        "approximate": true
      },
      "significance": "Is believing something the same as being able to prove it?",
      "learningOutcome": "Arguments about whether time had a beginning moved across Greek, Arabic, Hebrew and Latin scholarship. Jewish and Christian thinkers could share a limit on proof while drawing on different religious traditions.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh78.story1",
          "heading": "An argument in Paris",
          "purpose": "In 1270 the bishop of Paris condemned an idea students and teachers had been debating.",
          "modules": [
            {
              "id": "module.wh78.story1",
              "type": "prose",
              "body": "In 1270 the bishop of Paris condemned an idea students and teachers had been debating. It was the claim that the world had always existed. A Christian teacher who agreed with the bishop that the world had a beginning still thought there was a problem. Could anyone actually prove there had been a first day?",
              "claimIds": [
                "claim.wh78.story1"
              ],
              "sourceIds": [
                "source.wh78.ref1",
                "source.wh78.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh78.story2",
          "heading": "A world without a beginning",
          "purpose": "The ancient Greek philosopher Aristotle had pictured a world with no first morning.",
          "modules": [
            {
              "id": "module.wh78.story2",
              "type": "prose",
              "body": "The ancient Greek philosopher Aristotle had pictured a world with no first morning. In the twelfth century a Muslim thinker in Spain called Ibn Rushd defended the idea of an [[eternal]] world. He also believed that everything moving in that world ultimately depended on a divine power.",
              "claimIds": [
                "claim.wh78.story2"
              ],
              "sourceIds": [
                "source.wh78.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh78.story3",
          "heading": "Maimonides weighs the arguments",
          "purpose": "A Jewish scholar living in Egypt, Maimonides, studied rival accounts of how the world came to be.",
          "modules": [
            {
              "id": "module.wh78.story3",
              "type": "prose",
              "body": "A Jewish scholar living in Egypt, Maimonides, studied rival accounts of how the world came to be. Writing in Arabic for Jewish readers, he took Aristotle’s arguments seriously. But did those arguments force a reader to give up the biblical account of creation? Maimonides argued that Aristotle had failed to prove the world was eternal.",
              "claimIds": [
                "claim.wh78.story3"
              ],
              "sourceIds": [
                "source.wh78.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh78.story4",
          "heading": "A cause and a beginning",
          "purpose": "Translations brought these debates to readers of Hebrew and Latin.",
          "modules": [
            {
              "id": "module.wh78.story4",
              "type": "prose",
              "body": "Translations brought these debates to readers of Hebrew and Latin. Thomas Aquinas, a Christian teacher, asked his students to separate two questions. Does the world depend on God for its existence? Has there ever been a time when the world didn’t exist? He believed God created the world and accepted its beginning on faith.",
              "claimIds": [
                "claim.wh78.story4"
              ],
              "sourceIds": [
                "source.wh78.ref1",
                "source.wh78.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh78.story5",
          "heading": "What a bishop could settle",
          "purpose": "For Aquinas, proving the world needed a creator would still leave open how long the creator had been giving it existence.",
          "modules": [
            {
              "id": "module.wh78.story5",
              "type": "prose",
              "body": "For Aquinas, proving the world needed a creator would still leave open how long the creator had been giving it existence. In 1277 the bishop of Paris condemned another long list of teachings. Rulings could tell teachers which ideas would get them into trouble. Students still had a puzzle to think through.",
              "claimIds": [
                "claim.wh78.story5"
              ],
              "sourceIds": [
                "source.wh78.ref1",
                "source.wh78.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh78.think",
          "heading": "Your turn",
          "purpose": "He studied Aristotle’s reasons closely enough to challenge them. Studying the argument helped him work out where he disagreed.",
          "modules": [
            {
              "id": "module.wh78.think1",
              "type": "prompt",
              "promptId": "prompt.wh78.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh78.think2",
              "type": "prompt",
              "promptId": "prompt.wh78.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh78.word1",
          "label": "eternal",
          "kind": "word",
          "primarySectionId": "section.wh78.story2",
          "definition": "Here, having no beginning or end in time.",
          "gloss": "lasting forever",
          "featured": true,
          "claimIds": [
            "claim.wh78.story2"
          ],
          "sourceIds": [
            "source.wh78.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh78.story1",
        "section.wh78.story2",
        "section.wh78.story3",
        "section.wh78.story4",
        "section.wh78.story5",
        "section.wh78.think"
      ],
      "claimIds": [
        "claim.wh78.story1",
        "claim.wh78.story2",
        "claim.wh78.story3",
        "claim.wh78.story4",
        "claim.wh78.story5"
      ],
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref2",
        "source.wh78.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh78.read",
        "prompt.wh78.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh78.story1",
      "statement": "In 1270 the bishop of Paris condemned an idea students and teachers had been debating.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.story2",
      "statement": "The ancient Greek philosopher Aristotle had pictured a world with no first morning.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.story3",
      "statement": "A Jewish scholar living in Egypt, Maimonides, studied rival accounts of how the world came to be.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.story4",
      "statement": "Translations brought these debates to readers of Hebrew and Latin.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh78.story5",
      "statement": "For Aquinas, proving the world needed a creator would still leave open how long the creator had been giving it existence.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh78.ref1",
        "source.wh78.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh78.ref1",
      "title": "Influence of Arabic and Islamic Philosophy on the Latin West",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/archives/spr2022/entries/arabic-islamic-influence/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Section 4.1, Eternity of the World. Averroes, Latin reception and Paris condemnations. Critics’ reports are partisan.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh78.ref2",
      "title": "Maimonides",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/maimonides/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Section 5, Creation, Guide II. Maimonides on competing accounts. The stronger interpretation of his beliefs is disputed.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh78.ref3",
      "title": "Thomas Aquinas",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/aquinas/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Discussion of On the Eternity of the World. Aquinas on creation and proof. Distinguished from the bishop’s ruling.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh78.read",
      "lessonId": "lesson.medieval.faith-reason-and-schools",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Aquinas separate the need for a creator from the question of a first day?",
      "hint": "Look again at “A cause and a beginning”. Look at the two different things Aquinas wanted to know.",
      "explanation": "Dependence on God could last for any length of time, so it wouldn’t give a starting date.",
      "options": [
        {
          "label": "Knowing who caused something leaves open how long it has existed.",
          "feedback": "Dependence on God could last for any length of time, so it wouldn’t give a starting date.",
          "id": "option.wh78.choice1"
        },
        {
          "label": "He thought the Greek teacher knew the date of creation.",
          "feedback": "Look again at “A cause and a beginning”. Look at the two different things Aquinas wanted to know.",
          "id": "option.wh78.choice2"
        },
        {
          "label": "He thought a bishop could work out the age of the world.",
          "feedback": "Look again at “A cause and a beginning”. Look at the two different things Aquinas wanted to know.",
          "id": "option.wh78.choice3"
        }
      ],
      "bestOptionId": "option.wh78.choice1"
    },
    {
      "id": "prompt.wh78.apply",
      "lessonId": "lesson.medieval.faith-reason-and-schools",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A friend says you have to agree with a thinker to learn from them. How might Maimonides answer?",
      "hint": "Look again at “Maimonides weighs the arguments”. Think about the care he took with rival arguments.",
      "explanation": "He studied Aristotle’s reasons closely enough to challenge them. Studying the argument helped him work out where he disagreed."
    }
  ]
};
