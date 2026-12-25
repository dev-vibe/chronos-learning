import type { AuthoredContentModule } from '../assemble';

export const wh81Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.japan.warrior-rule",
      "status": "draft",
      "legacyAliases": [],
      "title": "Warrior Rule in Medieval Japan",
      "masthead": "1185–1333 CE",
      "place": "Ategawa and Kyoto in Japan",
      "chronology": {
        "startYear": 1185,
        "endYear": 1333,
        "display": "1185–1333 CE",
        "approximate": false
      },
      "significance": "If three groups claimed rights over one farm, who could make a ruling stick?",
      "learningOutcome": "Japan’s new warrior government gained power by hearing disputes over land where older authorities still had rights.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh81.story1",
          "heading": "A fight over farmland",
          "purpose": "In 1275, on a Japanese estate called Ategawa, military officials drove away a man who had come to represent a temple.",
          "modules": [
            {
              "id": "module.wh81.story1",
              "type": "prose",
              "body": "In 1275, on a Japanese estate called Ategawa, military officials drove away a man who had come to represent a temple. That might sound like the end of the dispute. Instead, complaints began to travel in different directions. Even the people who worked the land sent off a complaint of their own.",
              "claimIds": [
                "claim.wh81.story1"
              ],
              "sourceIds": [
                "source.wh81.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh81.story2",
          "heading": "Two centers of power",
          "purpose": "An emperor and his court still lived in Kyoto.",
          "modules": [
            {
              "id": "module.wh81.story2",
              "type": "prose",
              "body": "An emperor and his court still lived in Kyoto. But since the late twelfth century, warrior leaders had built a government of their own based in Kamakura. Its head was called the [[shogun]]. The warrior government also had a court in Kyoto where people could bring disputes involving its officials.",
              "claimIds": [
                "claim.wh81.story2"
              ],
              "sourceIds": [
                "source.wh81.ref1",
                "source.wh81.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh81.story3",
          "heading": "Who controlled the harvest?",
          "purpose": "Ategawa was an estate, a stretch of land where different people held rights to the work and goods it produced.",
          "modules": [
            {
              "id": "module.wh81.story3",
              "type": "prose",
              "body": "Ategawa was an estate, a stretch of land where different people held rights to the work and goods it produced. A temple had a claim on income from the land. Military officials called stewards had duties and powers there too. Then there were the families who put in the work to grow the crops.",
              "claimIds": [
                "claim.wh81.story3"
              ],
              "sourceIds": [
                "source.wh81.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh81.story4",
          "heading": "Two routes for complaints",
          "purpose": "A monk took the temple’s case to the warriors’ court in Kyoto.",
          "modules": [
            {
              "id": "module.wh81.story4",
              "type": "prose",
              "body": "A monk took the temple’s case to the warriors’ court in Kyoto. The farming families sent their complaint elsewhere. They sent their complaint to the person who held senior rights over the estate. Living on the same land and facing the same armed men didn’t mean everyone had to ask the same person for help.",
              "claimIds": [
                "claim.wh81.story4"
              ],
              "sourceIds": [
                "source.wh81.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh81.story5",
          "heading": "The stewards answer back",
          "purpose": "The stewards had enough force to drive away a temple representative.",
          "modules": [
            {
              "id": "module.wh81.story5",
              "type": "prose",
              "body": "The stewards had enough force to drive away a temple representative. Yet they still had to defend their actions in writing. Each side had good reasons to make itself sound right. One change is clear from the paperwork itself. The warrior government could gain power whenever someone asked its court to decide what people could do on an estate.",
              "claimIds": [
                "claim.wh81.story5"
              ],
              "sourceIds": [
                "source.wh81.ref1",
                "source.wh81.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh81.think",
          "heading": "Your turn",
          "purpose": "They had to defend their actions in writing when others challenged them.",
          "modules": [
            {
              "id": "module.wh81.think1",
              "type": "prompt",
              "promptId": "prompt.wh81.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh81.think2",
              "type": "prompt",
              "promptId": "prompt.wh81.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh81.word1",
          "label": "shogun",
          "kind": "word",
          "primarySectionId": "section.wh81.story2",
          "definition": "A military leader who governed alongside the older imperial court in Japan.",
          "gloss": "head of a warrior government",
          "featured": true,
          "claimIds": [
            "claim.wh81.story2"
          ],
          "sourceIds": [
            "source.wh81.ref1",
            "source.wh81.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh81.story1",
        "section.wh81.story2",
        "section.wh81.story3",
        "section.wh81.story4",
        "section.wh81.story5",
        "section.wh81.think"
      ],
      "claimIds": [
        "claim.wh81.story1",
        "claim.wh81.story2",
        "claim.wh81.story3",
        "claim.wh81.story4",
        "claim.wh81.story5"
      ],
      "sourceIds": [
        "source.wh81.ref1",
        "source.wh81.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh81.read",
        "prompt.wh81.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh81.story1",
      "statement": "In 1275, on a Japanese estate called Ategawa, military officials drove away a man who had come to represent a temple.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh81.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh81.story2",
      "statement": "An emperor and his court still lived in Kyoto.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh81.ref1",
        "source.wh81.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh81.story3",
      "statement": "Ategawa was an estate, a stretch of land where different people held rights to the work and goods it produced.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh81.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh81.story4",
      "statement": "A monk took the temple’s case to the warriors’ court in Kyoto.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh81.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh81.story5",
      "statement": "The stewards had enough force to drive away a temple representative.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh81.ref1",
        "source.wh81.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh81.ref1",
      "title": "The History of Law in Japan, Through Historical Sources",
      "publisher": "Murakami and Nishimura, translated by Dan Sherer",
      "url": "https://static1.squarespace.com/static/58124ac8579fb3f8ea46dc1b/t/60653ffdad70b14ed0df8746/1617248255158/edmurakami4.pdf#page=3",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Lecture 4, Ategawa case before Document 1 and second defense. Routes of appeal in 1275. Each party argues its own interest.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh81.ref2",
      "title": "Kamakura and Nanbokucho Periods (1185–1392)",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/es/essays/kamakura-and-nanbokucho-periods-1185-1392",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Kamakura government and religious movements. Gradual transfer of power and changes in Buddhist patronage. Broad period overview.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh81.read",
      "lessonId": "lesson.japan.warrior-rule",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did the monk take his complaint to a warrior court?",
      "hint": "Look again at “Two centers of power”. Which government had power over the stewards?",
      "explanation": "The warriors’ court could hear complaints involving its own officials.",
      "options": [
        {
          "label": "It could hear a case against the military stewards.",
          "feedback": "The warriors’ court could hear complaints involving its own officials.",
          "id": "option.wh81.choice1"
        },
        {
          "label": "It belonged to the temple that sent him.",
          "feedback": "Look again at “Two centers of power”. Which government had power over the stewards?",
          "id": "option.wh81.choice2"
        },
        {
          "label": "It was the only place farmers could send a complaint.",
          "feedback": "Look again at “Two centers of power”. Which government had power over the stewards?",
          "id": "option.wh81.choice3"
        }
      ],
      "bestOptionId": "option.wh81.choice1"
    },
    {
      "id": "prompt.wh81.apply",
      "lessonId": "lesson.japan.warrior-rule",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a steward says having armed men lets him do anything he wants at Ategawa. What part of the dispute would make you doubt him?",
      "hint": "Look again at “The stewards answer back”. Think about what the stewards had to put on paper.",
      "explanation": "They had to defend their actions in writing when others challenged them."
    }
  ]
};
