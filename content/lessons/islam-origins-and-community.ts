import type { AuthoredContentModule } from '../assemble';

export const wh60Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.islam.origins-and-community",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Origins of Islam",
      "masthead": "c. 570–632 CE",
      "place": "Mecca and Medina in western Arabia",
      "chronology": {
        "startYear": 570,
        "endYear": 632,
        "display": "c. 570–632 CE",
        "approximate": true
      },
      "significance": "Why did moving to Medina matter so much?",
      "learningOutcome": "In Islamic tradition Muhammad received revelations calling people to worship one God. In Medina his followers built a community that could make agreements, defend itself and eventually return to Mecca.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh60.story1",
          "heading": "The start of a calendar",
          "purpose": "The calendar Muslims use to mark religious occasions counts its years from a journey.",
          "modules": [
            {
              "id": "module.wh60.story1",
              "type": "prose",
              "body": "The calendar Muslims use to mark religious occasions counts its years from a journey. In 622 CE, a group of people left Mecca in western Arabia for a town farther north. Many were leaving family and possessions behind. The move would give them a chance to build a community together.",
              "claimIds": [
                "claim.wh60.story1"
              ],
              "sourceIds": [
                "source.wh60.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh60.story2",
          "heading": "Muhammad’s message in Mecca",
          "purpose": "Mecca drew worshippers to a sanctuary called the Kaaba.",
          "modules": [
            {
              "id": "module.wh60.story2",
              "type": "prose",
              "body": "Mecca drew worshippers to a sanctuary called the Kaaba. People there worshipped many different gods. According to Islamic tradition, around 610 a man from Mecca named Muhammad began receiving messages from God through the angel Gabriel. These revelations called on people to worship one God and care for those in need.",
              "claimIds": [
                "claim.wh60.story2"
              ],
              "sourceIds": [
                "source.wh60.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh60.story3",
          "heading": "A new home in Medina",
          "purpose": "As Muhammad gained followers, powerful people in Mecca opposed his teaching.",
          "modules": [
            {
              "id": "module.wh60.story3",
              "type": "prose",
              "body": "As Muhammad gained followers, powerful people in Mecca opposed his teaching. Some of his followers faced harsh treatment. The journey to their new home, Medina, is called the [[Hijra]]. In Medina, Muhammad had a new responsibility. People looked to him to settle disputes and make agreements among neighbors who came from different groups.",
              "claimIds": [
                "claim.wh60.story3"
              ],
              "sourceIds": [
                "source.wh60.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh60.story4",
          "heading": "The return to Mecca",
          "purpose": "The move didn’t end the conflict.",
          "modules": [
            {
              "id": "module.wh60.story4",
              "type": "prose",
              "body": "The move didn’t end the conflict. Muhammad’s community fought forces from Mecca and negotiated with its opponents. In 630 Muhammad and his followers returned to Mecca in strength. The Kaaba became a center for the worship of one God. Muslims around the world still turn toward it to pray.",
              "claimIds": [
                "claim.wh60.story4"
              ],
              "sourceIds": [
                "source.wh60.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh60.story5",
          "heading": "Two early pages survive",
          "purpose": "Muslims know the revelations Muhammad received as the Qur’an.",
          "modules": [
            {
              "id": "module.wh60.story5",
              "type": "prose",
              "body": "Muslims know the revelations Muhammad received as the Qur’an. Two early leaves kept in Birmingham, England, carry passages in Arabic. The writing is on parchment made from animal skin. A laboratory dated the skin to between 568 and 645 with high probability. The person who picked up a pen to write on it left us no exact date.",
              "claimIds": [
                "claim.wh60.story5"
              ],
              "sourceIds": [
                "source.wh60.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh60.think",
          "heading": "Your turn",
          "purpose": "In Medina the community could make agreements and organize its own defense years before the return.",
          "modules": [
            {
              "id": "module.wh60.think1",
              "type": "prompt",
              "promptId": "prompt.wh60.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh60.think2",
              "type": "prompt",
              "promptId": "prompt.wh60.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh60.word1",
          "label": "Hijra",
          "kind": "word",
          "primarySectionId": "section.wh60.story3",
          "definition": "The migration of Muhammad and his followers from Mecca to Medina in 622 CE.",
          "gloss": "the move to Medina",
          "featured": true,
          "claimIds": [
            "claim.wh60.story3"
          ],
          "sourceIds": [
            "source.wh60.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh60.story1",
        "section.wh60.story2",
        "section.wh60.story3",
        "section.wh60.story4",
        "section.wh60.story5",
        "section.wh60.think"
      ],
      "claimIds": [
        "claim.wh60.story1",
        "claim.wh60.story2",
        "claim.wh60.story3",
        "claim.wh60.story4",
        "claim.wh60.story5"
      ],
      "sourceIds": [
        "source.wh60.ref1",
        "source.wh60.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh60.read",
        "prompt.wh60.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh60.story1",
      "statement": "The calendar Muslims use to mark religious occasions counts its years from a journey.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh60.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh60.story2",
      "statement": "Mecca drew worshippers to a sanctuary called the Kaaba.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh60.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh60.story3",
      "statement": "As Muhammad gained followers, powerful people in Mecca opposed his teaching.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh60.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh60.story4",
      "statement": "The move didn’t end the conflict.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh60.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh60.story5",
      "statement": "Muslims know the revelations Muhammad received as the Qur’an.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh60.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh60.ref1",
      "title": "The Prophet Muhammad and the Origins of Islam",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/it/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-one/the-prophet-muhammad-and-the-origins-of-islam",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Mecca and The Hijra. Gives the conventional narrative. Report religious experience as tradition.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh60.ref2",
      "title": "Frequently Asked Questions - University of Birmingham",
      "publisher": "University of Birmingham",
      "url": "https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran/faqs",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Mingana Islamic Arabic 1572a, The parchment and ink. Two leaves with passages from surahs 18–20. The 568–645 CE interval dates animal skin.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh60.read",
      "lessonId": "lesson.islam.origins-and-community",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did the Hijra change Muhammad’s work?",
      "hint": "Look again at “A new home in Medina”. Think about what the newcomers and their neighbors needed.",
      "explanation": "In Medina, Muhammad took on public responsibilities as well as teaching about God.",
      "options": [
        {
          "label": "He took charge of the Kaaba as soon as he left Mecca.",
          "feedback": "Look again at “A new home in Medina”. Think about what the newcomers and their neighbors needed.",
          "id": "option.wh60.choice3"
        },
        {
          "label": "People in Medina looked to him to settle disputes.",
          "feedback": "In Medina, Muhammad took on public responsibilities as well as teaching about God.",
          "id": "option.wh60.choice1"
        },
        {
          "label": "He began receiving his first revelations in Medina.",
          "feedback": "Look again at “A new home in Medina”. Think about what the newcomers and their neighbors needed.",
          "id": "option.wh60.choice2"
        }
      ],
      "bestOptionId": "option.wh60.choice1"
    },
    {
      "id": "prompt.wh60.apply",
      "lessonId": "lesson.islam.origins-and-community",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A friend wants to start the Muslim calendar with the return to Mecca. Why might Muslims choose the earlier journey?",
      "hint": "Look again at “A new home in Medina”. Think about what the community could do once it had a new home.",
      "explanation": "In Medina the community could make agreements and organize its own defense years before the return."
    }
  ]
};
