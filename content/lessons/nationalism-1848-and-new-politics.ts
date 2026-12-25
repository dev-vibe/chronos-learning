import type { AuthoredContentModule } from '../assemble';

export const wh125Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.nationalism.1848-and-new-politics",
      "status": "draft",
      "legacyAliases": [],
      "title": "1848 and New National Politics",
      "masthead": "1815–1871 CE",
      "place": "Paris, Frankfurt and Berlin",
      "chronology": {
        "startYear": 1815,
        "endYear": 1871,
        "display": "1815–1871 CE",
        "approximate": false
      },
      "significance": "Why would a king refuse to become emperor?",
      "learningOutcome": "Revolutionaries wanted different things from political change. A vote in an assembly meant little if the people with armies could ignore it.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh125.story1",
          "heading": "An unwanted crown",
          "purpose": "In April 1849 a group of visitors came to Berlin with an offer for the king of Prussia.",
          "modules": [
            {
              "id": "module.wh125.story1",
              "type": "prose",
              "body": "In April 1849 a group of visitors came to Berlin with an offer for the king of Prussia. He could become emperor of a united Germany. A picture of the meeting shows the visitors gathered before the king. What happened next is harder to guess. He turned them down.",
              "claimIds": [
                "claim.wh125.story1"
              ],
              "sourceIds": [
                "source.wh125.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh125.story2",
          "heading": "Paris promises work",
          "purpose": "A year earlier, uprisings had swept across Europe.",
          "modules": [
            {
              "id": "module.wh125.story2",
              "type": "prose",
              "body": "A year earlier, uprisings had swept across Europe. In Paris crowds helped force the French king from power. France became a republic. For someone with no money to buy bread, a new government mattered most if it could help put food on the table. The republic opened national workshops to give people paid work.",
              "claimIds": [
                "claim.wh125.story2"
              ],
              "sourceIds": [
                "source.wh125.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh125.story3",
          "heading": "The workshops close",
          "purpose": "The number of people needing jobs grew.",
          "modules": [
            {
              "id": "module.wh125.story3",
              "type": "prose",
              "body": "The number of people needing jobs grew. Who would pay their wages? Many newly elected representatives opposed spending so much on the workshops. When the government moved to close them in June 1848, people took to the streets. Soldiers put down the uprising. A republic that workers had helped create had turned its guns on them.",
              "claimIds": [
                "claim.wh125.story3"
              ],
              "sourceIds": [
                "source.wh125.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh125.story4",
          "heading": "A parliament in Frankfurt",
          "purpose": "In Paris, workers had learned how little power they had over the new government.",
          "modules": [
            {
              "id": "module.wh125.story4",
              "type": "prose",
              "body": "In Paris, workers had learned how little power they had over the new government. In Frankfurt, elected representatives were about to test how much power they had over a king. People who spoke German lived under many different rulers. Representatives gathered in Frankfurt to draw up a [[constitution]], a set of rules for a united country. They wanted a powerful ruler at its head. They also wanted the right to decide what powers that ruler would have.",
              "claimIds": [
                "claim.wh125.story4"
              ],
              "sourceIds": [
                "source.wh125.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh125.story5",
          "heading": "Who could make an emperor",
          "purpose": "The king of Prussia challenged the right of the elected Frankfurt assembly to offer him a crown.",
          "modules": [
            {
              "id": "module.wh125.story5",
              "type": "prose",
              "body": "That was the offer the visitors brought to Berlin. Accepting it meant accepting a crown that elected representatives claimed the power to give. The king disputed the assembly’s right to offer him a crown. He could refuse, and the assembly lacked the strength to make its plan stick. German unification would come later under Prussian leadership, on terms very different from the ones proposed in Frankfurt.",
              "claimIds": [
                "claim.wh125.story5"
              ],
              "sourceIds": [
                "source.wh125.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh125.think",
          "heading": "Your turn",
          "purpose": "The assembly could stop a tax even if the king wanted it.",
          "modules": [
            {
              "id": "module.wh125.think1",
              "type": "prompt",
              "promptId": "prompt.wh125.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh125.think2",
              "type": "prompt",
              "promptId": "prompt.wh125.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh125.word1",
          "label": "constitution",
          "kind": "word",
          "primarySectionId": "section.wh125.story4",
          "definition": "A set of basic rules that describes who can govern and what powers they have.",
          "gloss": "rules for governing a country",
          "featured": true,
          "claimIds": [
            "claim.wh125.story4"
          ],
          "sourceIds": [
            "source.wh125.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh125.story1",
        "section.wh125.story2",
        "section.wh125.story3",
        "section.wh125.story4",
        "section.wh125.story5",
        "section.wh125.think"
      ],
      "claimIds": [
        "claim.wh125.story1",
        "claim.wh125.story2",
        "claim.wh125.story3",
        "claim.wh125.story4",
        "claim.wh125.story5"
      ],
      "sourceIds": [
        "source.wh125.ref1",
        "source.wh125.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh125.read",
        "prompt.wh125.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh125.story1",
      "statement": "In April 1849 a group of visitors came to Berlin with an offer for the king of Prussia.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh125.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh125.story2",
      "statement": "A year earlier, uprisings had swept across Europe.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh125.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh125.story3",
      "statement": "The number of people needing jobs grew.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh125.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh125.story4",
      "statement": "In Paris, workers had learned how little power they had over the new government.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh125.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh125.story5",
      "statement": "The king of Prussia challenged the right of the elected Frankfurt assembly to offer him a crown.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh125.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh125.ref1",
      "title": "The Crown of a German Kaiser is presented to Friedrich Wilhelm IV (1849) | German History in Documents and Images",
      "publisher": "German History in Documents and Images",
      "url": "https://germanhistorydocs.org/en/from-vormaerz-to-prussian-dominance-1815-1866/ghdi%3Aimage-318",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. April 3, 1849, wood engraving and caption. Offer, refusal and changing power. The scene cannot disclose private motives.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh125.ref2",
      "title": "Les Ateliers nationaux - Histoire analysée en images et œuvres d’art | http://histoire-image.org/",
      "publisher": "L’Histoire par l’image",
      "url": "https://histoire-image.org/etudes/ateliers-nationaux",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Historical context, February to June 21–26, 1848. Jobs, elections and repression. Avoid contested counts.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh125.read",
      "lessonId": "lesson.nationalism.1848-and-new-politics",
      "kind": "supported-selection",
      "required": true,
      "question": "What made the crown from Frankfurt unusual?",
      "hint": "Look again at “Who could make an emperor”.",
      "explanation": "The assembly claimed a power that kings and princes guarded closely.",
      "options": [
        {
          "label": "The rulers of Europe had agreed to share it.",
          "feedback": "Look again at “Who could make an emperor”. Who believed they had the right to offer the crown?",
          "id": "option.wh125.choice3"
        },
        {
          "label": "Elected representatives had decided who could wear it.",
          "feedback": "The assembly claimed a power that kings and princes guarded closely.",
          "id": "option.wh125.choice1"
        },
        {
          "label": "It came with the power to rule over France.",
          "feedback": "Look again at “Who could make an emperor”. Who believed they had the right to offer the crown?",
          "id": "option.wh125.choice2"
        }
      ],
      "bestOptionId": "option.wh125.choice1"
    },
    {
      "id": "prompt.wh125.apply",
      "lessonId": "lesson.nationalism.1848-and-new-politics",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine the king had to ask the Frankfurt assembly before raising taxes. Who would gain power from that rule, and why?",
      "hint": "Look again at “Who could make an emperor”. Think about who could now say no.",
      "explanation": "The assembly could stop a tax even if the king wanted it."
    }
  ]
};
