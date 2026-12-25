import type { AuthoredContentModule } from '../assemble';

export const wh159Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.digital.computers-networks-and-web",
      "status": "draft",
      "legacyAliases": [],
      "title": "Computers, Networks, and the World Wide Web",
      "masthead": "c. 1940–1995 CE",
      "place": "California and CERN in Switzerland",
      "chronology": {
        "startYear": 1940,
        "endYear": 1995,
        "display": "c. 1940–1995 CE",
        "approximate": true
      },
      "significance": "How could a computer send a message twenty years before anyone invented the Web?",
      "learningOutcome": "Computers could already do work and exchange data. The Web gave people a common way to link and read information across machines.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh159.story1",
          "heading": "A message of two letters",
          "purpose": "On October 29, 1969, a student in California tried to send the word LOGIN to a computer hundreds of miles away.",
          "modules": [
            {
              "id": "module.wh159.story1",
              "type": "prose",
              "body": "On October 29, 1969, a student in California tried to send the word LOGIN to a computer hundreds of miles away. Charley Kline got as far as LO. Then the system crashed. For an attempt that ended so badly, those first two letters made quite a splash.",
              "claimIds": [
                "claim.wh159.story1"
              ],
              "sourceIds": [
                "source.wh159.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh159.story2",
          "heading": "Giving one computer a job",
          "purpose": "A photograph of an early electronic computer called ENIAC shows two mathematicians, Frances Bilas and Betty Jean Jennings, at its controls.",
          "modules": [
            {
              "id": "module.wh159.story2",
              "type": "prose",
              "body": "Go back to the 1940s. A photograph of an early electronic computer called ENIAC shows two mathematicians, Frances Bilas and Betty Jean Jennings, at its controls. To give the machine a new job, programmers had to work out where wires should go and which switches to set. Getting ready for a single problem could take days.",
              "claimIds": [
                "claim.wh159.story2"
              ],
              "sourceIds": [
                "source.wh159.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh159.story3",
          "heading": "Getting two computers talking",
          "purpose": "ARPANET linked the computer at UCLA to the distant computer that Kline tried to use.",
          "modules": [
            {
              "id": "module.wh159.story3",
              "type": "prose",
              "body": "Kline faced a different challenge. He wanted to use a distant machine from a keyboard at UCLA. An experimental [[network]] called ARPANET linked the computers. A network gives separate machines a way to pass information back and forth. Even the two letters that got through meant the machine at the other end had heard from his.",
              "claimIds": [
                "claim.wh159.story3"
              ],
              "sourceIds": [
                "source.wh159.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh159.story4",
          "heading": "A problem for scientists",
          "purpose": "Twenty years later, scientists working together around the world had another headache.",
          "modules": [
            {
              "id": "module.wh159.story4",
              "type": "prose",
              "body": "Twenty years later, scientists working together around the world had another headache. Their computers could exchange information, but useful documents were scattered across many machines. At CERN, a research center near Geneva, Tim Berners-Lee proposed a way for one document to lead its reader straight to another.",
              "claimIds": [
                "claim.wh159.story4"
              ],
              "sourceIds": [
                "source.wh159.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh159.story5",
          "heading": "A web of links",
          "purpose": "A reader could follow a link from one page to a page stored on a different computer.",
          "modules": [
            {
              "id": "module.wh159.story5",
              "type": "prose",
              "body": "A reader could follow a link from one page to a page stored on a different computer. The World Wide Web grew from that idea. In 1993 CERN made its Web software free for others to use. Every time you follow a link, a network underneath still has to carry your request and bring the page back.",
              "claimIds": [
                "claim.wh159.story5"
              ],
              "sourceIds": [
                "source.wh159.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh159.think",
          "heading": "Your turn",
          "purpose": "The network carried letters in 1969. The Web later made it possible to follow links between pages on that network.",
          "modules": [
            {
              "id": "module.wh159.think1",
              "type": "prompt",
              "promptId": "prompt.wh159.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh159.think2",
              "type": "prompt",
              "promptId": "prompt.wh159.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh159.word1",
          "label": "network",
          "kind": "word",
          "primarySectionId": "section.wh159.story3",
          "definition": "A group of computers that can pass information to one another.",
          "gloss": "machines linked to share information",
          "featured": true,
          "claimIds": [
            "claim.wh159.story3"
          ],
          "sourceIds": [
            "source.wh159.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh159.story1",
        "section.wh159.story2",
        "section.wh159.story3",
        "section.wh159.story4",
        "section.wh159.story5",
        "section.wh159.think"
      ],
      "claimIds": [
        "claim.wh159.story1",
        "claim.wh159.story2",
        "claim.wh159.story3",
        "claim.wh159.story4",
        "claim.wh159.story5"
      ],
      "sourceIds": [
        "source.wh159.ref1",
        "source.wh159.ref2",
        "source.wh159.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh159.read",
        "prompt.wh159.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh159.story1",
      "statement": "On October 29, 1969, a student in California tried to send the word LOGIN to a computer hundreds of miles away.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.story2",
      "statement": "A photograph of an early electronic computer called ENIAC shows two mathematicians, Frances Bilas and Betty Jean Jennings, at its controls.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.story3",
      "statement": "ARPANET linked the computer at UCLA to the distant computer that Kline tried to use.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.story4",
      "statement": "Twenty years later, scientists working together around the world had another headache.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh159.story5",
      "statement": "A reader could follow a link from one page to a page stored on a different computer.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh159.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh159.ref1",
      "title": "Lo and behold: The internet | University of California",
      "publisher": "universityofcalifornia.edu",
      "url": "https://www.universityofcalifornia.edu/news/lo-and-behold-internet",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Charley Kline and the login attempt. Retrospective campus account of a particular network milestone.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh159.ref2",
      "title": "The birth of the Web – Home | CERN",
      "publisher": "home.cern",
      "url": "https://home.cern/science/computing/the-birth-of-the-web/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Berners-Lee proposal and 30 April 1993 release. Institutional history of the Web, distinct from the history of computers.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh159.ref3",
      "title": "ENIAC · Programmers at the controls",
      "publisher": "www.computerhistory.org",
      "url": "https://www.computerhistory.org/revolution/birth-of-computer/4/78",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Bilas and Jennings photograph and configuration notes. Names two programmers and explains the work of setting a new problem.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh159.read",
      "lessonId": "lesson.digital.computers-networks-and-web",
      "kind": "supported-selection",
      "required": true,
      "question": "How could Kline send letters before web pages existed?",
      "hint": "Look again at “Getting two computers talking”.",
      "explanation": "The distant computer received them over a network decades before the Web.",
      "options": [
        {
          "label": "His computer had an early copy of CERN’s Web software.",
          "feedback": "Look again at “Getting two computers talking”. Where did the letters LO end up?",
          "id": "option.wh159.choice2"
        },
        {
          "label": "The two letters stayed inside a single machine.",
          "feedback": "Look again at “Getting two computers talking”. Where did the letters LO end up?",
          "id": "option.wh159.choice3"
        },
        {
          "label": "A network already let two computers exchange information.",
          "feedback": "The distant computer received them over a network decades before the Web.",
          "id": "option.wh159.choice1"
        }
      ],
      "bestOptionId": "option.wh159.choice1"
    },
    {
      "id": "prompt.wh159.apply",
      "lessonId": "lesson.digital.computers-networks-and-web",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Your friend says a network and the Web are the same. How would you explain the difference using Kline’s story?",
      "hint": "Look again at “A web of links”. Think about what a link lets a reader do.",
      "explanation": "The network carried letters in 1969. The Web later made it possible to follow links between pages on that network."
    }
  ]
};
