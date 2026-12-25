import type { AuthoredContentModule } from '../assemble';

export const wh126Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.china.opium-war-and-treaty-system",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Opium War and the Treaty System",
      "masthead": "1839–1860 CE",
      "place": "Qing China and the coast of India",
      "chronology": {
        "startYear": 1839,
        "endYear": 1860,
        "display": "1839–1860 CE",
        "approximate": false
      },
      "significance": "How did a war over a drug change who could do business in Shanghai?",
      "learningOutcome": "Britain used military victory to force open ports and secure new trading rights. A right to live and trade in a city was different from taking the city itself.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh126.story1",
          "heading": "A place to live",
          "purpose": "A peace treaty signed aboard a British ship in 1842 settled a surprising question.",
          "modules": [
            {
              "id": "module.wh126.story1",
              "type": "prose",
              "body": "A peace [[treaty]] signed aboard a British ship in 1842 settled a surprising question. Where in China could British merchants live with their families? Among the towns named in the agreement was Shanghai. It took a war to put that name on the list.",
              "claimIds": [
                "claim.wh126.story1"
              ],
              "sourceIds": [
                "source.wh126.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh126.story2",
          "heading": "The trade China tried to stop",
          "purpose": "British traders bought tea and other goods from China.",
          "modules": [
            {
              "id": "module.wh126.story2",
              "type": "prose",
              "body": "British traders bought tea and other goods from China. They also carried a drug in the opposite direction. Opium grown in British-controlled India found buyers in China, even though Chinese law forbade the trade. Sellers could make fortunes. People who depended on the drug could spend everything they had to get it.",
              "claimIds": [
                "claim.wh126.story2"
              ],
              "sourceIds": [
                "source.wh126.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh126.story3",
          "heading": "Chests of opium seized",
          "purpose": "In 1839 an official serving China’s Qing rulers ordered foreign merchants in the south to hand over their supplies of opium.",
          "modules": [
            {
              "id": "module.wh126.story3",
              "type": "prose",
              "body": "In 1839 an official serving China’s Qing rulers ordered foreign merchants in the south to hand over their supplies of opium. The stocks were destroyed. British leaders decided to use force. Ships and troops from Britain and India attacked defenses along the coast and pushed inland along the Yangtze River.",
              "claimIds": [
                "claim.wh126.story3"
              ],
              "sourceIds": [
                "source.wh126.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh126.story4",
          "heading": "What Britain demanded",
          "purpose": "By the time British forces threatened Nanjing, their negotiators wanted much more than payment for the lost cargo.",
          "modules": [
            {
              "id": "module.wh126.story4",
              "type": "prose",
              "body": "By the time British forces threatened Nanjing, their negotiators wanted much more than payment for the lost cargo. They wanted merchants to be able to do business in more places. In the Treaty of Nanjing, Qing officials agreed to open five ports to British merchants. Article II gave them the right to settle there with their families and trade.",
              "claimIds": [
                "claim.wh126.story4"
              ],
              "sourceIds": [
                "source.wh126.ref1",
                "source.wh126.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh126.story5",
          "heading": "Two kinds of control",
          "purpose": "Article III gave Britain control of Hong Kong Island itself.",
          "modules": [
            {
              "id": "module.wh126.story5",
              "type": "prose",
              "body": "Read one article farther and the bargain changes. Article III gave Britain control of Hong Kong Island itself. Shanghai remained a Chinese city where British merchants had won new rights. Hong Kong Island came under British rule. The war had begun over a forbidden cargo. The settlement changed who could make decisions about China’s coast.",
              "claimIds": [
                "claim.wh126.story5"
              ],
              "sourceIds": [
                "source.wh126.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh126.think",
          "heading": "Your turn",
          "purpose": "Give Shanghai a trading symbol and keep the color for British rule on Hong Kong Island.",
          "modules": [
            {
              "id": "module.wh126.think1",
              "type": "prompt",
              "promptId": "prompt.wh126.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh126.think2",
              "type": "prompt",
              "promptId": "prompt.wh126.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh126.word1",
          "label": "treaty",
          "kind": "word",
          "primarySectionId": "section.wh126.story1",
          "definition": "A written agreement that sets out what governments promise to do.",
          "gloss": "formal agreement between governments",
          "featured": true,
          "claimIds": [
            "claim.wh126.story1"
          ],
          "sourceIds": [
            "source.wh126.ref1"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh126.story1",
        "section.wh126.story2",
        "section.wh126.story3",
        "section.wh126.story4",
        "section.wh126.story5",
        "section.wh126.think"
      ],
      "claimIds": [
        "claim.wh126.story1",
        "claim.wh126.story2",
        "claim.wh126.story3",
        "claim.wh126.story4",
        "claim.wh126.story5"
      ],
      "sourceIds": [
        "source.wh126.ref1",
        "source.wh126.ref2"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh126.read",
        "prompt.wh126.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh126.story1",
      "statement": "A peace treaty signed aboard a British ship in 1842 settled a surprising question.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh126.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh126.story2",
      "statement": "British traders bought tea and other goods from China.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh126.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh126.story3",
      "statement": "In 1839 an official serving China’s Qing rulers ordered foreign merchants in the south to hand over their supplies of opium.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh126.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh126.story4",
      "statement": "By the time British forces threatened Nanjing, their negotiators wanted much more than payment for the lost cargo.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh126.ref1",
        "source.wh126.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh126.story5",
      "statement": "Article III gave Britain control of Hong Kong Island itself.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh126.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh126.ref1",
      "title": "Excerpts from the Treaty of Nanjing, August 1842",
      "publisher": "Columbia University, Asia for Educators",
      "url": "https://afe.easia.columbia.edu/main_pop/ps/ps_china-nanjing.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Treaty of Nanjing, August 1842, Articles II and III. Translated treaty provisions. Implementation needs port records.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh126.ref2",
      "title": "First China War | National Army Museum",
      "publisher": "National Army Museum",
      "url": "https://www.nam.ac.uk/explore/first-china-war-1839-1842?trk=article-ssr-frontend-pulse_little-text-block",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Origins and Pottinger's demands after the truce. Indian opium, armed force and terms. British military viewpoint.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh126.read",
      "lessonId": "lesson.china.opium-war-and-treaty-system",
      "kind": "supported-selection",
      "required": true,
      "question": "What did Britain gain in Shanghai in 1842?",
      "hint": "Look again at “What Britain demanded”. Look for what merchants and their families could do.",
      "explanation": "Shanghai opened to British trade while remaining under Chinese rule.",
      "options": [
        {
          "label": "The right to choose who ran all five Chinese ports.",
          "feedback": "Look again at “What Britain demanded”. Look for what merchants and their families could do.",
          "id": "option.wh126.choice3"
        },
        {
          "label": "The right for British merchants to live and trade there.",
          "feedback": "Shanghai opened to British trade while remaining under Chinese rule.",
          "id": "option.wh126.choice1"
        },
        {
          "label": "The right to govern the entire city as British territory.",
          "feedback": "Look again at “What Britain demanded”. Look for what merchants and their families could do.",
          "id": "option.wh126.choice2"
        }
      ],
      "bestOptionId": "option.wh126.choice1"
    },
    {
      "id": "prompt.wh126.apply",
      "lessonId": "lesson.china.opium-war-and-treaty-system",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A mapmaker colors Shanghai and Hong Kong Island alike to show places Britain ruled in 1842. How would you fix the map?",
      "hint": "Look again at “Two kinds of control”. What changed when the treaty moved from one article to the next?",
      "explanation": "Give Shanghai a trading symbol and keep the color for British rule on Hong Kong Island."
    }
  ]
};
