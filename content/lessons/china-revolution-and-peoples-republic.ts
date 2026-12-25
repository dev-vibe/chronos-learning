import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh160Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.china.revolution-and-peoples-republic",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Chinese Revolution and the People's Republic",
      "masthead": "1945–1949 CE",
      "place": "Mainland China and Taiwan",
      "chronology": {
        "startYear": 1945,
        "endYear": 1949,
        "display": "1945–1949 CE",
        "approximate": false
      },
      "significance": "How did the government that won the war against Japan lose control of mainland China four years later?",
      "learningOutcome": "Rural support, military victories and collapsing confidence in Nationalist rule helped the Communists win the mainland. The defeated government continued on Taiwan.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh160.story1",
          "heading": "A victory with two armies",
          "purpose": "Use the price of rice in Shanghai to open a question about the years after Japan’s defeat.",
          "modules": [
            {
              "id": "module.wh160.story1",
              "type": "prose",
              "body": "Imagine picking a single grain of rice out of a basket. In Shanghai in May 1949, even a hundred yuan in the government’s paper money could be worth less than that single grain. How had things gone so badly for a government that had helped win a world war?\n\nGo back four years. In 1945 Japan surrendered. China’s Nationalists and Communists had joined forces against the invaders. Before that, they’d fought each other. Now both still had armies.",
              "claimIds": [
                "claim.wh160.story1"
              ],
              "sourceIds": [
                "source.wh160.ref7",
                "source.wh160.ref2",
                "source.wh160.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh160.story2",
          "heading": "Old rivals face each other",
          "purpose": "Show why a wartime alliance proved hard to turn into a shared government.",
          "modules": [
            {
              "id": "module.wh160.story2",
              "type": "prose",
              "body": "Chiang Kai-shek led the Nationalist government of the Republic of China. The United States even flew tens of thousands of his soldiers into places where Japanese troops were waiting to surrender.\n\nIn Chongqing in 1945, Chiang met Mao Zedong, the Communist leader. They agreed that China should have one army. But who would give the orders? Neither side trusted the other enough to share power. By 1946, civil war was raging.",
              "claimIds": [
                "claim.wh160.story2"
              ],
              "sourceIds": [
                "source.wh160.ref7",
                "source.wh160.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh160.story3",
          "heading": "The price of a meal",
          "purpose": "Explain how rising prices could cost a government people’s trust.",
          "modules": [
            {
              "id": "module.wh160.story3",
              "type": "prose",
              "body": "As the war dragged on, prices soared in Nationalist cities. In 1948 the government issued new money called the gold yuan. By May 21, 1949, a hundred liters of rice in Shanghai cost 440 million of those yuan. The Bank of China estimates that much rice held 3.2 million grains. That works out to about 138 yuan per grain.\n\nImagine saving enough for two baskets of rice. If prices doubled, your savings would buy just one. Such severe [[inflation]], along with corruption, cost the Nationalists public support.",
              "claimIds": [
                "claim.wh160.story3"
              ],
              "sourceIds": [
                "source.wh160.ref7",
                "source.wh160.ref2",
                "source.wh160.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh160.story4",
          "heading": "The struggle for villages",
          "purpose": "Trace grain from village fields to soldiers and examine why farmers helped.",
          "modules": [
            {
              "id": "module.wh160.story4",
              "type": "prose",
              "body": "While city families worried about buying grain, the Communists made a promise to the people who grew it. Poor farmers who paid rent to a landlord could get fields of their own. That hope won some farmers over. In some villages the Communists seized land and divided it up. Village groups collected grain and organized teams to carry it. They also pressured reluctant people to join the army.\n\nIn late 1948 the two armies fought around the railway junction of Xuzhou. During this struggle, known as the Huaihai Campaign, Communist attacks damaged tracks that Nationalist troops depended on. Villagers carrying rice on their backs could change paths and keep Communist soldiers fed. Even with American aid, the Nationalists couldn’t run trains over broken tracks.",
              "claimIds": [
                "claim.wh160.story4"
              ],
              "sourceIds": [
                "source.wh160.ref7",
                "source.wh160.ref2",
                "source.wh160.ref4"
              ]
            },
            {
              "id": "module.wh160.evidence",
              "type": "knowledge",
              "eyebrow": "Where should the letter go?",
              "title": "Where should the letter go?",
              "body": "It’s December 1949. You’re sorting mail. An envelope says “Ministry of Foreign Affairs, Republic of China.” The city is missing. Use these clues to choose between Beijing and Taipei. Which single word added to the country’s name would change your answer?",
              "items": [
                {
                  "label": "Wartime allies",
                  "detail": "The Nationalists ran the Republic of China. Mao’s Communists joined them in fighting Japan."
                },
                {
                  "label": "Beijing, October 1",
                  "detail": "A proclamation names Beijing as the capital of the People’s Republic of China. The new government appoints a foreign minister."
                },
                {
                  "label": "Taipei, December 15",
                  "detail": "The ambassador for the Republic of China reports that the foreign ministry has been working in Taipei on Taiwan since December 9."
                }
              ],
              "sourceIds": [
                "source.wh160.ref7",
                "source.wh160.ref2",
                "source.wh160.ref5",
                "source.wh160.ref6"
              ],
              "claimIds": [
                "claim.wh160.clue1",
                "claim.wh160.clue2",
                "claim.wh160.clue3",
                "claim.wh160.finding"
              ]
            },
            {
              "id": "module.wh160.finding",
              "type": "prose",
              "body": "Send it to Taipei. The Republic of China moved its offices and kept its name. Add “People’s” before “Republic” and the letter belongs in Beijing. The two wartime allies now ran rival governments, each with its own officials handling foreign affairs.",
              "sourceIds": [
                "source.wh160.ref7",
                "source.wh160.ref2",
                "source.wh160.ref5",
                "source.wh160.ref6"
              ],
              "claimIds": [
                "claim.wh160.clue1",
                "claim.wh160.clue2",
                "claim.wh160.clue3",
                "claim.wh160.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh160.story5",
          "heading": "Two governments survived",
          "purpose": "Distinguish control of the mainland from the survival of the Republic of China on Taiwan.",
          "modules": [
            {
              "id": "module.wh160.story5",
              "type": "prose",
              "body": "After a string of Communist victories, Mao announced the founding of the People’s Republic of China in Beijing on October 1, 1949. By year’s end the Communists controlled most of mainland China.\n\nChiang and his forces retreated to Taiwan, an island off China’s southeast coast. The Republic of China government carried on its work in Taipei. Each government claimed the right to speak for China.",
              "claimIds": [
                "claim.wh160.story5"
              ],
              "sourceIds": [
                "source.wh160.ref7",
                "source.wh160.ref2",
                "source.wh160.ref5",
                "source.wh160.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh160.think",
          "heading": "Your turn",
          "purpose": "An army needs food and people to carry it. Villagers who back that army can help with both.",
          "modules": [
            {
              "id": "module.wh160.think1",
              "type": "prompt",
              "promptId": "prompt.wh160.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh160.think2",
              "type": "prompt",
              "promptId": "prompt.wh160.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh160.word1",
          "label": "inflation",
          "kind": "word",
          "primarySectionId": "section.wh160.story3",
          "definition": "When prices in general rise, the same money buys less than it used to.",
          "gloss": "rising prices across the economy",
          "featured": true,
          "claimIds": [
            "claim.wh160.story3"
          ],
          "sourceIds": [
            "source.wh160.ref7",
            "source.wh160.ref2",
            "source.wh160.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh160.story1",
        "section.wh160.story2",
        "section.wh160.story3",
        "section.wh160.story4",
        "section.wh160.story5",
        "section.wh160.think"
      ],
      "claimIds": [
        "claim.wh160.story1",
        "claim.wh160.story2",
        "claim.wh160.story3",
        "claim.wh160.story4",
        "claim.wh160.story5",
        "claim.wh160.clue1",
        "claim.wh160.clue2",
        "claim.wh160.clue3",
        "claim.wh160.finding"
      ],
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref3",
        "source.wh160.ref4",
        "source.wh160.ref5",
        "source.wh160.ref6"
      ],
      "mediaIds": [
        "media.wh160.hero"
      ],
      "promptIds": [
        "prompt.wh160.read",
        "prompt.wh160.apply"
      ],
      "heroMediaId": "media.wh160.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined rice shop in Shanghai in May 1949. Soaring prices meant that even a thick stack of paper money could buy very little food."
    }
  ],
  "claims": [
    {
      "id": "claim.wh160.story1",
      "statement": "China’s Nationalists and Communists fought Japan in an uneasy alliance after years of conflict with each other.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.story2",
      "statement": "Chiang Kai-shek and Mao Zedong discussed a unified army in 1945, but full-scale civil war followed in 1946.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.story3",
      "statement": "On May 21, 1949, the reported Shanghai price of 100 liters of rice was 440 million gold yuan.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.story4",
      "statement": "Communist village organizations collected grain and arranged transport teams to supply their army.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.story5",
      "statement": "By December 1949 the People’s Republic of China governed from Beijing and the Republic of China government operated from Taipei.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref5",
        "source.wh160.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.clue1",
      "statement": "Wartime allies — The Nationalists ran the Republic of China. Mao’s Communists joined them in fighting Japan.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref5",
        "source.wh160.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.clue2",
      "statement": "Beijing, October 1 — A proclamation names Beijing as the capital of the People’s Republic of China. The new government appoints a foreign minister.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref5",
        "source.wh160.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.clue3",
      "statement": "Taipei, December 15 — The ambassador for the Republic of China reports that the foreign ministry has been working in Taipei on Taiwan since December 9.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref5",
        "source.wh160.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh160.finding",
      "statement": "Send it to Taipei. The Republic of China moved its offices and kept its name. Add “People’s” before “Republic” and the letter belongs in Beijing. The two wartime allies now ran rival governments, each with its own officials handling foreign affairs.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref5",
        "source.wh160.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh160.ref2",
      "title": "The Chinese Civil War",
      "publisher": "cdn.nationalarchives.gov.uk",
      "url": "https://cdn.nationalarchives.gov.uk/documents/education/the-chinese-civil-war.pdf#page=7",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The National Archives, pp. 2 and 5–7, identifies the Chongqing talks, rural support for land reform, inflation, corruption, the loss of mainland cities and the competing claim from Taiwan.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh160.ref7",
      "title": "The Chinese Revolution of 1949",
      "publisher": "The Chinese Revolution of 1949",
      "url": "https://history.state.gov/milestones/1945-1952/chinese-rev",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The Office of the Historian describes the Second United Front, U.S. airlifts after Japan surrendered, the 1945 talks on a single army, American aid, the Communist victories and the retreat to Taiwan."
    },
    {
      "id": "source.wh160.ref3",
      "title": "“One Hundred Yuan for A Grain” — Grave Impact of Galloping Inflation (1946–1949)",
      "publisher": "“One Hundred Yuan for A Grain” — Grave Impact of Galloping Inflation (1946–1949)",
      "url": "https://www.boc.cn/en/aboutboc/ab7/200809/t20080926_1601861.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Bank of China, opening paragraphs and section I. The May 21 Shanghai price of 440 million gold yuan per 100 liters divided by an estimated 3.2 million grains works out to 137.5 yuan per grain. The new currency appeared in August 1948."
    },
    {
      "id": "source.wh160.ref4",
      "title": "Moving the Enemy: Operational Art in the Chinese PLA’s Huai Hai Campaign",
      "publisher": "Moving the Enemy: Operational Art in the Chinese PLA’s Huai Hai Campaign",
      "url": "https://www.armyupress.army.mil/Portals/7/combat-studies-institute/csi-books/bjorge_huai.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Gary J. Bjorge, pp. 22–24 on rents, land seizures, grain taxes, transport teams and recruitment pressure. Pages 91–99 describe the Xuzhou rail junction, attacks on supply routes and villagers carrying rice or wheeling artillery shells. Table 6 documents the scale of civilian transport."
    },
    {
      "id": "source.wh160.ref5",
      "title": "The Consul General at Peiping (Clubb) to the Secretary of State, October 1, 1949",
      "publisher": "The Consul General at Peiping (Clubb) to the Secretary of State, October 1, 1949",
      "url": "https://history.state.gov/historicaldocuments/frus1949v08/d619",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Foreign Relations of the United States, 1949, vol. VIII, document 619, pp. 544–545. The translated proclamation names Mao, the capital Peking (Beijing), the foreign minister and the government’s claim to sole representation."
    },
    {
      "id": "source.wh160.ref6",
      "title": "The Chinese Ambassador (Koo) to the Secretary of State, December 15, 1949",
      "publisher": "The Chinese Ambassador (Koo) to the Secretary of State, December 15, 1949",
      "url": "https://history.state.gov/historicaldocuments/frus1949v08/d852",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Foreign Relations of the United States, 1949, vol. VIII, document 852, p. 720. The ambassador reports that the Republic of China moved its government to Taipeh (Taipei), where its foreign ministry had operated since December 9."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh160.read",
      "lessonId": "lesson.china.revolution-and-peoples-republic",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did some poor farmers help the Communists?",
      "hint": "Look again at “The struggle for villages”.",
      "explanation": "A promise of land mattered to people who had to pay rent to farm.",
      "options": [
        {
          "label": "They wanted American aid for the Nationalist army.",
          "feedback": "Look again at “The struggle for villages”. Think about what a family paid to use someone else’s fields.",
          "id": "option.wh160.choice2"
        },
        {
          "label": "They hoped to move their farms to Taiwan.",
          "feedback": "Look again at “The struggle for villages”. Think about what a family paid to use someone else’s fields.",
          "id": "option.wh160.choice3"
        },
        {
          "label": "They hoped to get fields of their own.",
          "feedback": "A promise of land mattered to people who had to pay rent to farm.",
          "id": "option.wh160.choice1"
        }
      ],
      "bestOptionId": "option.wh160.choice1"
    },
    {
      "id": "prompt.wh160.apply",
      "lessonId": "lesson.china.revolution-and-peoples-republic",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you’re leading an army far from a city. Why might winning over villagers matter as much as getting money from abroad?",
      "hint": "Look again at “The struggle for villages”. Think about what soldiers need every day.",
      "explanation": "An army needs food and people to carry it. Villagers who back that army can help with both."
    }
  ],
  "cards": [
    {
      "id": "card.wh160.story",
      "title": "The Huaihai Campaign",
      "category": "event",
      "cardClass": "turning-point",
      "date": {
        "startYear": 1945,
        "endYear": 1949,
        "display": "1945–1949 CE",
        "approximate": false
      },
      "place": "Mainland China and Taiwan",
      "significance": "The Communist victory around Xuzhou weakened Nationalist defenses on the mainland.",
      "revealTitle": "The Huaihai Campaign",
      "revealBody": "A train could haul huge loads until damaged track stopped it. Someone on foot could turn down a different path. Thousands of small deliveries helped keep Communist forces supplied as the fighting shifted.",
      "depictionLabel": "Reconstruction · The Huaihai Campaign",
      "facts": [
        "Xuzhou stood at a junction of two railways.",
        "Communist attacks damaged the Nationalists’ supply routes.",
        "Villagers carried rice on their backs and pushed ammunition in wheelbarrows.",
        "Village groups collected grain as a tax to help feed the troops."
      ],
      "lessonIds": [
        "lesson.china.revolution-and-peoples-republic"
      ],
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref3",
        "source.wh160.ref4",
        "source.wh160.ref5",
        "source.wh160.ref6"
      ],
      "mediaId": "media.wh160.hero",
      "unlockLessonId": "lesson.china.revolution-and-peoples-republic",
      "recallPrompt": "How could someone walking with a sack of rice beat a supply train to the front?"
    }
  ],
  "media": [
    {
      "id": "media.wh160.hero",
      "locator": mediaLocator('media.wh160.hero'),
      "alt": "A seller in a dark blue jacket counts a thick stack of banknotes beside a tiny woven basket of rice. A customer waits across the wooden counter.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Huaihai Campaign",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh160.ref7",
        "source.wh160.ref2",
        "source.wh160.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/china-revolution-and-peoples-republic.md#image-lifecycle"
    }
  ]
};
