import type { AuthoredContentModule } from '../assemble';

export const wh145Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.ottoman.genocide-and-collapse",
      "status": "draft",
      "legacyAliases": [],
      "title": "Armenian Genocide and Ottoman Collapse",
      "masthead": "1915–1923 CE",
      "place": "Pazamashen and the Ottoman Empire",
      "chronology": {
        "startYear": 1915,
        "endYear": 1923,
        "display": "1915–1923 CE",
        "approximate": false
      },
      "significance": "Why were Armenian families forced from their homes even far from the fighting?",
      "learningOutcome": "Ottoman leaders used wartime power to carry out genocide against Armenians through forced removal, killing and deadly conditions. The empire's later collapse redrew borders but could not reunite the families destroyed.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh145.story1",
          "heading": "A visit to say goodbye",
          "purpose": "Hayastan Maghakian Terzian went to say goodbye to her father.",
          "modules": [
            {
              "id": "module.wh145.story1",
              "type": "prose",
              "body": "Hayastan Maghakian Terzian went to say goodbye to her father. An American official had helped him escape danger and taken him to the American consulate, where the official worked. Now Hayastan was supposed to leave with the other Armenians being forced from their homes. Seeing her father in tears, the official asked her to stay.",
              "claimIds": [
                "claim.wh145.story1"
              ],
              "sourceIds": [
                "source.wh145.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh145.story2",
          "heading": "Orders from the capital",
          "purpose": "In 1915 the Ottoman Empire was fighting in the First World War.",
          "modules": [
            {
              "id": "module.wh145.story2",
              "type": "prose",
              "body": "In 1915 the Ottoman Empire was fighting in the First World War. Its leaders treated Armenians, a largely Christian people who had lived in the region for centuries, as enemies within the empire. From the capital, Constantinople, officials sent orders to remove Armenian families from their towns and villages. Forcing people to leave like this is called [[deportation]].",
              "claimIds": [
                "claim.wh145.story2"
              ],
              "sourceIds": [
                "source.wh145.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh145.story3",
          "heading": "Who was taken away",
          "purpose": "Ottoman leaders claimed they needed to protect the army from danger.",
          "modules": [
            {
              "id": "module.wh145.story3",
              "type": "prose",
              "body": "Ottoman leaders claimed they needed to protect the army from danger. But officials sent away children and older people, even in places far from the fighting. Soldiers and other groups murdered people on the roads. Those forced into the Syrian desert were left without enough food, water or shelter to survive.",
              "claimIds": [
                "claim.wh145.story3"
              ],
              "sourceIds": [
                "source.wh145.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh145.story4",
          "heading": "A warning reaches Washington",
          "purpose": "In July 1915 the American ambassador in Constantinople sent an urgent message home.",
          "modules": [
            {
              "id": "module.wh145.story4",
              "type": "prose",
              "body": "In July 1915 the American ambassador in Constantinople sent an urgent message home. Reports reaching him from different parts of the empire pointed to a deliberate effort to destroy the Armenian people. Today we call that crime genocide. The distance between the towns mattered. Officials were carrying out a common policy across a vast area.",
              "claimIds": [
                "claim.wh145.story4"
              ],
              "sourceIds": [
                "source.wh145.ref2",
                "source.wh145.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh145.story5",
          "heading": "After the war",
          "purpose": "The Ottoman sultan lost his throne in 1922.",
          "modules": [
            {
              "id": "module.wh145.story5",
              "type": "prose",
              "body": "The Ottoman sultan lost his throne in 1922. The next year a peace treaty at Lausanne helped settle the borders of modern Turkey. Hayastan remembered a different ending. Her mother had escaped and joined her at the consulate. Her sisters and aunt had been deported. In 1922 the family members who remained left with a group of Armenian orphans bound for Aleppo.",
              "claimIds": [
                "claim.wh145.story5"
              ],
              "sourceIds": [
                "source.wh145.ref1",
                "source.wh145.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh145.think",
          "heading": "Your turn",
          "purpose": "Her story would show how deportation separated a family that once shared a home.",
          "modules": [
            {
              "id": "module.wh145.think1",
              "type": "prompt",
              "promptId": "prompt.wh145.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh145.think2",
              "type": "prompt",
              "promptId": "prompt.wh145.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh145.word1",
          "label": "deportation",
          "kind": "word",
          "primarySectionId": "section.wh145.story2",
          "definition": "Government authorities force people to move away from the place where they live.",
          "gloss": "forced removal from home",
          "featured": true,
          "claimIds": [
            "claim.wh145.story2"
          ],
          "sourceIds": [
            "source.wh145.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh145.story1",
        "section.wh145.story2",
        "section.wh145.story3",
        "section.wh145.story4",
        "section.wh145.story5",
        "section.wh145.think"
      ],
      "claimIds": [
        "claim.wh145.story1",
        "claim.wh145.story2",
        "claim.wh145.story3",
        "claim.wh145.story4",
        "claim.wh145.story5"
      ],
      "sourceIds": [
        "source.wh145.ref1",
        "source.wh145.ref2",
        "source.wh145.ref3",
        "source.wh145.ref4"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh145.read",
        "prompt.wh145.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh145.story1",
      "statement": "Hayastan Maghakian Terzian went to say goodbye to her father.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh145.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh145.story2",
      "statement": "In 1915 the Ottoman Empire was fighting in the First World War.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh145.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh145.story3",
      "statement": "Ottoman leaders claimed they needed to protect the army from danger.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh145.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh145.story4",
      "statement": "In July 1915 the American ambassador in Constantinople sent an urgent message home.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh145.ref2",
        "source.wh145.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh145.story5",
      "statement": "The Ottoman sultan lost his throne in 1922.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh145.ref1",
        "source.wh145.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh145.ref1",
      "title": "Survivor Accounts - The Genocide Education Project",
      "publisher": "Genocide Education Project, iWitness oral history team",
      "url": "https://genocideeducation.org/resources/survivor_accounts/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Hayastan Maghakian Terzian, Pazamashen, second paragraph. First-person memory of separation, recorded later. Surrounding accounts require screening.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh145.ref2",
      "title": "Report that Ottoman Turkey is seeking to exterminate the Armenian nation, July 16, 1915",
      "publisher": "Henry Morgenthau, Armenian National Institute transcription",
      "url": "https://www.armenian-genocide.org/sampledocs/us-7-16-15-text.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. July 16, 1915, telegram 858, RG59 867.4016/76. Contemporaneous assessment based on reports. Diplomat did not see every event.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh145.ref3",
      "title": "The Armenian Genocide (1915-16): In Depth | Holocaust Encyclopedia",
      "publisher": "United States Holocaust Memorial Museum",
      "url": "https://encyclopedia.ushmm.org/content/en/article/the-armenian-genocide-1915-16-in-depth",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. In Depth, expansion from May 1915 and government orders. Historical synthesis of policy, perpetrators and geographic scope.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh145.ref4",
      "title": "Ottoman Empire/Middle East | International Encyclopedia of the First World War (WW1)",
      "publisher": "1914–1918 Online",
      "url": "https://encyclopedia.1914-1918-online.net/wp-content/uploads/2023/01/ams/959478/pdf/1914-1918-Online-ottoman_empiremiddle_east-2014-12-19.pdf#page=19",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Ottoman Empire/Middle East, abolition of the sultanate and Lausanne. Political chronology. Separate question from individual losses.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh145.read",
      "lessonId": "lesson.ottoman.genocide-and-collapse",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did the American ambassador warn that the government was trying to destroy a people?",
      "hint": "Look again at “Who was taken away”. Think about the ages of the people taken away and where they lived.",
      "explanation": "Children and older people far from any battlefield faced the same organized violence.",
      "options": [
        {
          "label": "Officials were targeting Armenian families far beyond the fighting.",
          "feedback": "Children and older people far from any battlefield faced the same organized violence.",
          "id": "option.wh145.choice1"
        },
        {
          "label": "The fighting had already brought an end to Ottoman rule.",
          "feedback": "Look again at “Who was taken away”. Think about the ages of the people taken away and where they lived.",
          "id": "option.wh145.choice2"
        },
        {
          "label": "Families were leaving together to follow the army to the front.",
          "feedback": "Look again at “Who was taken away”. Think about the ages of the people taken away and where they lived.",
          "id": "option.wh145.choice3"
        }
      ],
      "bestOptionId": "option.wh145.choice1"
    },
    {
      "id": "prompt.wh145.apply",
      "lessonId": "lesson.ottoman.genocide-and-collapse",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A museum has a map of the new borders after the war. What would Hayastan’s story add to that map?",
      "hint": "Look again at “After the war”. Think about who could stay together and who was taken away.",
      "explanation": "Her story would show how deportation separated a family that once shared a home."
    }
  ]
};
