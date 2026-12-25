import type { AuthoredContentModule } from '../assemble';

export const wh75Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.china.song-neo-confucian-renewal",
      "status": "draft",
      "legacyAliases": [],
      "title": "Song Neo-Confucian Renewal",
      "masthead": "c. 1000–1300 CE",
      "place": "China under the Song and Yuan dynasties",
      "chronology": {
        "startYear": 1000,
        "endYear": 1300,
        "display": "c. 1000–1300 CE",
        "approximate": true
      },
      "significance": "Can an exam tell whether you will be a good official?",
      "learningOutcome": "Zhu Xi made the search for moral understanding into a program of reading, observation and practice. Later rulers made his selection of texts central to official examinations.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh75.story1",
          "heading": "A choice between friends and strangers",
          "purpose": "Your best friend comes to the front of the line.",
          "modules": [
            {
              "id": "module.wh75.story1",
              "type": "prose",
              "body": "Imagine you’re in charge of sharing grain after a flood. Your best friend comes to the front of the line. A stranger behind him has a family that hasn’t eaten in days. You can give out only one more bag today. What sort of education would prepare you to make a choice like that?",
              "claimIds": [
                "claim.wh75.story1"
              ],
              "sourceIds": [
                "source.wh75.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh75.story2",
          "heading": "How to study a choice",
          "purpose": "In twelfth-century China a teacher named Zhu Xi wanted students to become people others could trust to make difficult decisions.",
          "modules": [
            {
              "id": "module.wh75.story2",
              "type": "prose",
              "body": "In twelfth-century China a teacher named Zhu Xi wanted students to become people others could trust to make difficult decisions. He urged them to investigate things closely. That included human relationships. What does a friend owe a friend? What does a person responsible for a whole town owe its people?",
              "claimIds": [
                "claim.wh75.story2"
              ],
              "sourceIds": [
                "source.wh75.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh75.story3",
          "heading": "Training the mind",
          "purpose": "Zhu Xi studied the teachings of Confucius and later Chinese thinkers.",
          "modules": [
            {
              "id": "module.wh75.story3",
              "type": "prose",
              "body": "Zhu Xi studied the teachings of Confucius and later Chinese thinkers. He also wrestled with Buddhist ideas about training the mind. It was possible to know a fine saying by heart and still let a selfish wish decide what you did. Students had to notice their own habits and practice changing them in ordinary life.",
              "claimIds": [
                "claim.wh75.story3"
              ],
              "sourceIds": [
                "source.wh75.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh75.story4",
          "heading": "Four books to begin with",
          "purpose": "Zhu Xi selected four books for study and wrote explanations of difficult passages.",
          "modules": [
            {
              "id": "module.wh75.story4",
              "type": "prose",
              "body": "There was a whole library of older writing to explore. Zhu Xi chose four books as a way into it. Among them were the [[Analects]], with sayings of Confucius and conversations with his followers, and a book of arguments by the teacher Mencius. Zhu Xi wrote notes explaining how he understood difficult passages.",
              "claimIds": [
                "claim.wh75.story4"
              ],
              "sourceIds": [
                "source.wh75.ref1",
                "source.wh75.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh75.story5",
          "heading": "A reading list becomes powerful",
          "purpose": "In the early 1300s, long after Zhu Xi died, rulers of the Yuan dynasty made his Four Books and their explanations central to exams for government jobs.",
          "modules": [
            {
              "id": "module.wh75.story5",
              "type": "prose",
              "body": "In the early 1300s, long after Zhu Xi died, rulers of the Yuan dynasty made his Four Books and their explanations central to exams for government jobs. Students who could afford years of study had a practical reason to learn them closely. A person grading an exam could read what a student wrote about fairness. The hungry family would have to wait to see what that student actually did.",
              "claimIds": [
                "claim.wh75.story5"
              ],
              "sourceIds": [
                "source.wh75.ref1",
                "source.wh75.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh75.think",
          "heading": "Your turn",
          "purpose": "Watching how the student shares scarce food when a friend is waiting would test fairness in practice.",
          "modules": [
            {
              "id": "module.wh75.think1",
              "type": "prompt",
              "promptId": "prompt.wh75.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh75.think2",
              "type": "prompt",
              "promptId": "prompt.wh75.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh75.word1",
          "label": "Analects",
          "kind": "word",
          "primarySectionId": "section.wh75.story4",
          "definition": "A collection of short teachings and conversations preserved by followers of Confucius.",
          "gloss": "sayings and conversations of Confucius",
          "featured": true,
          "claimIds": [
            "claim.wh75.story4"
          ],
          "sourceIds": [
            "source.wh75.ref1",
            "source.wh75.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh75.story1",
        "section.wh75.story2",
        "section.wh75.story3",
        "section.wh75.story4",
        "section.wh75.story5",
        "section.wh75.think"
      ],
      "claimIds": [
        "claim.wh75.story1",
        "claim.wh75.story2",
        "claim.wh75.story3",
        "claim.wh75.story4",
        "claim.wh75.story5"
      ],
      "sourceIds": [
        "source.wh75.ref1",
        "source.wh75.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh75.read",
        "prompt.wh75.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh75.story1",
      "statement": "Your best friend comes to the front of the line.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh75.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh75.story2",
      "statement": "In twelfth-century China a teacher named Zhu Xi wanted students to become people others could trust to make difficult decisions.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh75.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh75.story3",
      "statement": "Zhu Xi studied the teachings of Confucius and later Chinese thinkers.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh75.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh75.story4",
      "statement": "Zhu Xi selected four books for study and wrote explanations of difficult passages.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh75.ref1",
        "source.wh75.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh75.story5",
      "statement": "In the early 1300s, long after Zhu Xi died, rulers of the Yuan dynasty made his Four Books and their explanations central to exams for government jobs.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh75.ref1",
        "source.wh75.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh75.ref1",
      "title": "Zhu Xi",
      "publisher": "Stanford Encyclopedia of Philosophy",
      "url": "https://plato.stanford.edu/entries/zhu-xi/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Opening synthesis, Great Learning and Yuan adoption of the Four Books. Reconstructs teaching and chronology. Buddhist influence is partly interpretive.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh75.ref2",
      "title": "Zhu Xi (Chu Hsi) | Internet Encyclopedia of Philosophy",
      "publisher": "Internet Encyclopedia of Philosophy",
      "url": "https://iep.utm.edu/zhu-xi-chu-hsi-chinese-philosopher/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Opening overview of selection and examinations. Corroborates reading list and later official use. Check shared scholarship before treating as independent evidence.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh75.read",
      "lessonId": "lesson.china.song-neo-confucian-renewal",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did future officials spend so much time on Zhu Xi’s Four Books?",
      "hint": "Look again at “A reading list becomes powerful”.",
      "explanation": "The Yuan rulers made knowledge of these texts important for people seeking office.",
      "options": [
        {
          "label": "The books listed the names of families who needed help.",
          "feedback": "Look again at “A reading list becomes powerful”. What could studying those books help a student become?",
          "id": "option.wh75.choice3"
        },
        {
          "label": "Later rulers used them in exams for government jobs.",
          "feedback": "The Yuan rulers made knowledge of these texts important for people seeking office.",
          "id": "option.wh75.choice1"
        },
        {
          "label": "Zhu Xi made passing an exam a rule for receiving grain.",
          "feedback": "Look again at “A reading list becomes powerful”. What could studying those books help a student become?",
          "id": "option.wh75.choice2"
        }
      ],
      "bestOptionId": "option.wh75.choice1"
    },
    {
      "id": "prompt.wh75.apply",
      "lessonId": "lesson.china.song-neo-confucian-renewal",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a student can recite a whole book about fairness. What could you watch the student do to see whether the lessons have sunk in?",
      "hint": "Look again at “Training the mind”. Think of a choice that could benefit a friend.",
      "explanation": "Watching how the student shares scarce food when a friend is waiting would test fairness in practice."
    }
  ]
};
