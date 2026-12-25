import type { AuthoredContentModule } from '../assemble';

export const wh64Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.china.tang-cosmopolitan-empire",
      "status": "draft",
      "legacyAliases": [],
      "title": "Tang China and a Cosmopolitan Empire",
      "masthead": "618–907 CE",
      "place": "Chang’an and the frontiers of Tang China",
      "chronology": {
        "startYear": 618,
        "endYear": 907,
        "display": "618–907 CE",
        "approximate": false
      },
      "significance": "How did fashions from far away become the height of style in an imperial capital?",
      "learningOutcome": "Tang rulers brought merchants, envoys, monks and performers into a growing capital. The armies that guarded its routes could also threaten the court.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh64.story1",
          "heading": "A dance from the west",
          "purpose": "A dancer could spin so fast that the watching crowd had trouble following the movement.",
          "modules": [
            {
              "id": "module.wh64.story1",
              "type": "prose",
              "body": "A dancer could spin so fast that the watching crowd had trouble following the movement. In China under the Tang dynasty, a whirling dance from the Sogdian people of Central Asia became wildly fashionable. Even the clothes people chose to wear showed how far the tastes of the capital could travel.",
              "claimIds": [
                "claim.wh64.story1"
              ],
              "sourceIds": [
                "source.wh64.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh64.story2",
          "heading": "Visitors to Chang’an",
          "purpose": "Chang’an was the capital of a vast empire.",
          "modules": [
            {
              "id": "module.wh64.story2",
              "type": "prose",
              "body": "Chang’an was the capital of a vast empire. Merchants brought goods along the roads from Central Asia. Monks came to study and share their teachings. [[Envoys]] arrived with gifts for the emperor. Sometimes rulers even sent performers as gifts. A dancer’s journey to the capital might be someone else’s decision.",
              "claimIds": [
                "claim.wh64.story2"
              ],
              "sourceIds": [
                "source.wh64.ref1",
                "source.wh64.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh64.story3",
          "heading": "Clothes fit for riding",
          "purpose": "People who spent long hours on horseback had good reasons to wear high boots and short tunics.",
          "modules": [
            {
              "id": "module.wh64.story3",
              "type": "prose",
              "body": "People who spent long hours on horseback had good reasons to wear high boots and short tunics. Riding was easier in clothes that let the legs move freely. In Tang China people with money to spend took up these styles too. A traveler might recognize something of home in the clothes of a wealthy stranger.",
              "claimIds": [
                "claim.wh64.story3"
              ],
              "sourceIds": [
                "source.wh64.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh64.story4",
          "heading": "Serving the emperor",
          "purpose": "Some men studied for difficult exams in hopes of winning jobs as officials.",
          "modules": [
            {
              "id": "module.wh64.story4",
              "type": "prose",
              "body": "Some men studied for difficult exams in hopes of winning jobs as officials. Others led the soldiers who protected the roads that brought merchants to the capital. Commanders far from Chang’an had to defend long stretches of the frontier. The emperor depended on them to keep his lands secure. That meant trusting them with large armies of their own.",
              "claimIds": [
                "claim.wh64.story4"
              ],
              "sourceIds": [
                "source.wh64.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh64.story5",
          "heading": "A commander turns rebel",
          "purpose": "In 755 one of those commanders, An Lushan, turned his army against the court.",
          "modules": [
            {
              "id": "module.wh64.story5",
              "type": "prose",
              "body": "In 755 one of those commanders, An Lushan, turned his army against the court. War reached the capital. The poet Du Fu wrote about a world where families were separated and people longed for news of home. The Tang rulers survived the rebellion. Winning back the power they had once held over distant provinces proved much harder.",
              "claimIds": [
                "claim.wh64.story5"
              ],
              "sourceIds": [
                "source.wh64.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh64.think",
          "heading": "Your turn",
          "purpose": "A wealthy person living in Chang’an might simply have liked the fashion.",
          "modules": [
            {
              "id": "module.wh64.think1",
              "type": "prompt",
              "promptId": "prompt.wh64.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh64.think2",
              "type": "prompt",
              "promptId": "prompt.wh64.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh64.word1",
          "label": "Envoys",
          "kind": "word",
          "primarySectionId": "section.wh64.story2",
          "definition": "People sent to speak or deliver gifts on a ruler’s behalf.",
          "gloss": "messengers from other rulers",
          "featured": true,
          "claimIds": [
            "claim.wh64.story2"
          ],
          "sourceIds": [
            "source.wh64.ref1",
            "source.wh64.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh64.story1",
        "section.wh64.story2",
        "section.wh64.story3",
        "section.wh64.story4",
        "section.wh64.story5",
        "section.wh64.think"
      ],
      "claimIds": [
        "claim.wh64.story1",
        "claim.wh64.story2",
        "claim.wh64.story3",
        "claim.wh64.story4",
        "claim.wh64.story5"
      ],
      "sourceIds": [
        "source.wh64.ref1",
        "source.wh64.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh64.read",
        "prompt.wh64.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh64.story1",
      "statement": "A dancer could spin so fast that the watching crowd had trouble following the movement.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh64.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh64.story2",
      "statement": "Chang’an was the capital of a vast empire.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh64.ref1",
        "source.wh64.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh64.story3",
      "statement": "People who spent long hours on horseback had good reasons to wear high boots and short tunics.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh64.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh64.story4",
      "statement": "Some men studied for difficult exams in hopes of winning jobs as officials.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh64.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh64.story5",
      "statement": "In 755 one of those commanders, An Lushan, turned his army against the court.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh64.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh64.ref1",
      "title": "Internationalism in the Tang Dynasty (618–907) - The Metropolitan Museum of Art",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/it/essays/internationalism-in-the-tang-dynasty-618-906",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Tribute, dress and Sogdian dance discussion. Court exchange and fashion. Some entertainers traveled as gifts and had limited choice.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh64.ref2",
      "title": "Tang Dynasty (618–907) - The Metropolitan Museum of Art",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/tang-dynasty-618-906",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Chang’an, examinations and eighth-century poets through An Lushan. Military and literary setting. Related essays from one museum require independent corroboration for precise claims.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh64.read",
      "lessonId": "lesson.china.tang-cosmopolitan-empire",
      "kind": "supported-selection",
      "required": true,
      "question": "Why could An Lushan threaten the emperor who had trusted him?",
      "hint": "Look again at “Serving the emperor”. What did the emperor need a commander to do far from the capital?",
      "explanation": "Defending the frontier put soldiers under a commander who could turn them against the court.",
      "options": [
        {
          "label": "He controlled the exams that officials had to pass.",
          "feedback": "Look again at “Serving the emperor”. What did the emperor need a commander to do far from the capital?",
          "id": "option.wh64.choice2"
        },
        {
          "label": "He chose the gifts that foreign rulers sent.",
          "feedback": "Look again at “Serving the emperor”. What did the emperor need a commander to do far from the capital?",
          "id": "option.wh64.choice3"
        },
        {
          "label": "He already commanded a large army on the frontier.",
          "feedback": "Defending the frontier put soldiers under a commander who could turn them against the court.",
          "id": "option.wh64.choice1"
        }
      ],
      "bestOptionId": "option.wh64.choice1"
    },
    {
      "id": "prompt.wh64.apply",
      "lessonId": "lesson.china.tang-cosmopolitan-empire",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine finding a picture of someone in Chang’an wearing riding boots. Why might it be a mistake to call that person a traveler from Central Asia?",
      "hint": "Look again at “Clothes fit for riding”. Who else liked the boots?",
      "explanation": "A wealthy person living in Chang’an might simply have liked the fashion."
    }
  ]
};
