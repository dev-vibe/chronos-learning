import type { AuthoredContentModule } from '../assemble';

export const wh49Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.christianity.jesus-and-early-movement",
      "status": "draft",
      "legacyAliases": [],
      "title": "Jesus and the Early Christian Movement",
      "masthead": "c. 20–200 CE",
      "place": "Galilee, Jerusalem and Corinth",
      "chronology": {
        "startYear": 20,
        "endYear": 200,
        "display": "c. 20–200 CE",
        "approximate": true
      },
      "significance": "How did a Jewish teacher from Galilee end up changing who ate together in a Greek city?",
      "learningOutcome": "After Rome crucified Jesus, followers who believed he had risen carried his teaching to new cities. Welcoming people from different backgrounds proved harder than sending an invitation.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh49.story1",
          "heading": "A supper in Corinth",
          "purpose": "Some diners had already drunk too much wine.",
          "modules": [
            {
              "id": "module.wh49.story1",
              "type": "prose",
              "body": "Some diners had already drunk too much wine. Others at the same gathering were going hungry. News of these suppers in Corinth, a city in Greece, reached a man named Paul. In his letter, Paul scolded them. These people had come together to remember Jesus. How could they humiliate someone who had nothing to bring?",
              "claimIds": [
                "claim.wh49.story1"
              ],
              "sourceIds": [
                "source.wh49.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh49.story2",
          "heading": "Jesus and his followers",
          "purpose": "About twenty years earlier, far across the Mediterranean, Jesus had been teaching in Galilee.",
          "modules": [
            {
              "id": "module.wh49.story2",
              "type": "prose",
              "body": "About twenty years earlier, far across the Mediterranean, Jesus had been teaching in Galilee. He was Jewish, and so were the people who first followed him. He spoke of God’s kingdom and called on people to care for their neighbors. Galilee and the city of Jerusalem both lay under Roman power.",
              "claimIds": [
                "claim.wh49.story2"
              ],
              "sourceIds": [
                "source.wh49.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh49.story3",
          "heading": "An execution in Jerusalem",
          "purpose": "In Jerusalem, Roman authorities had Jesus crucified, a punishment that killed him on a cross.",
          "modules": [
            {
              "id": "module.wh49.story3",
              "type": "prose",
              "body": "In Jerusalem, Roman authorities had Jesus crucified, a punishment that killed him on a cross. His followers came to believe that God had raised him from the dead. They took that belief, called the [[resurrection]], and stories of his teaching far beyond the places where he had lived.",
              "claimIds": [
                "claim.wh49.story3"
              ],
              "sourceIds": [
                "source.wh49.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh49.story4",
          "heading": "Paul travels between cities",
          "purpose": "Paul was a Jew who came to believe in Jesus.",
          "modules": [
            {
              "id": "module.wh49.story4",
              "type": "prose",
              "body": "Paul was a Jew who came to believe in Jesus. He traveled from city to city inviting people to join the movement. He argued that even people who weren’t Jewish could belong. Small groups began meeting in homes around the Roman Empire. Paul kept in touch by letter when he couldn’t be there in person.",
              "claimIds": [
                "claim.wh49.story4"
              ],
              "sourceIds": [
                "source.wh49.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh49.story5",
          "heading": "Waiting for each other",
          "purpose": "In Corinth, each person was going ahead with their own supper.",
          "modules": [
            {
              "id": "module.wh49.story5",
              "type": "prose",
              "body": "In Corinth, each person was going ahead with their own supper. Imagine arriving with empty hands to watch a neighbor eat a feast. Paul reminded the group how Jesus had shared bread before his death. When they met to eat, Paul told them, they should wait for one another. His letter survives. Their answer is missing.",
              "claimIds": [
                "claim.wh49.story5"
              ],
              "sourceIds": [
                "source.wh49.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh49.think",
          "heading": "Your turn",
          "purpose": "Waiting until everyone arrives and sharing the bread would let everyone take part.",
          "modules": [
            {
              "id": "module.wh49.think1",
              "type": "prompt",
              "promptId": "prompt.wh49.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh49.think2",
              "type": "prompt",
              "promptId": "prompt.wh49.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh49.word1",
          "label": "resurrection",
          "kind": "word",
          "primarySectionId": "section.wh49.story3",
          "definition": "Jesus’ followers believed that God had raised him from the dead.",
          "gloss": "rising from the dead",
          "featured": true,
          "claimIds": [
            "claim.wh49.story3"
          ],
          "sourceIds": [
            "source.wh49.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh49.story1",
        "section.wh49.story2",
        "section.wh49.story3",
        "section.wh49.story4",
        "section.wh49.story5",
        "section.wh49.think"
      ],
      "claimIds": [
        "claim.wh49.story1",
        "claim.wh49.story2",
        "claim.wh49.story3",
        "claim.wh49.story4",
        "claim.wh49.story5"
      ],
      "sourceIds": [
        "source.wh49.ref1",
        "source.wh49.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh49.read",
        "prompt.wh49.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh49.story1",
      "statement": "Some diners had already drunk too much wine.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh49.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.story2",
      "statement": "About twenty years earlier, far across the Mediterranean, Jesus had been teaching in Galilee.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh49.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.story3",
      "statement": "In Jerusalem, Roman authorities had Jesus crucified, a punishment that killed him on a cross.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh49.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.story4",
      "statement": "Paul was a Jew who came to believe in Jesus.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh49.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh49.story5",
      "statement": "In Corinth, each person was going ahead with their own supper.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh49.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh49.ref1",
      "title": "1 Corinthians 11:17–34 NRSVUE - Abuses at the Lord’s Supper - Now in - Bible Gateway",
      "publisher": "NRSVUE via Bible Gateway",
      "url": "https://www.biblegateway.com/passage/?search=1+Corinthians+11%3A17%E2%80%9334&version=NRSVUE",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. 1 Corinthians 11:17–22, 33–34. Paul’s report and instruction. No reply from Corinth survives here.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh49.ref2",
      "title": "Early Christianity",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/1205/early-christianity/?arg1=article&arg2=1157&arg3=the-rise-of-christianity&arg4=&arg5=",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Roman rule in Judea and Paul’s mission to Gentiles. Places the movement in Jewish and Roman history. A broad reconstruction of varied experiences.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh49.read",
      "lessonId": "lesson.christianity.jesus-and-early-movement",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did the supper in Corinth upset Paul?",
      "hint": "Look again at “Waiting for each other”. Think about who could bring a feast.",
      "explanation": "Eating separately left people who had little to bring out of a meal meant for everyone.",
      "options": [
        {
          "label": "The diners left some of their own people hungry.",
          "feedback": "Eating separately left people who had little to bring out of a meal meant for everyone.",
          "id": "option.wh49.choice1"
        },
        {
          "label": "The diners invited people who weren’t Jewish.",
          "feedback": "Look again at “Waiting for each other”. Think about who could bring a feast.",
          "id": "option.wh49.choice2"
        },
        {
          "label": "The diners met without waiting for Paul himself.",
          "feedback": "Look again at “Waiting for each other”. Think about who could bring a feast.",
          "id": "option.wh49.choice3"
        }
      ],
      "bestOptionId": "option.wh49.choice1"
    },
    {
      "id": "prompt.wh49.apply",
      "lessonId": "lesson.christianity.jesus-and-early-movement",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you’re hosting the next supper. How could you make sure a guest who brings nothing feels welcome?",
      "hint": "Look again at “Waiting for each other”. Think about when people begin eating and who gets bread.",
      "explanation": "Waiting until everyone arrives and sharing the bread would let everyone take part."
    }
  ]
};
