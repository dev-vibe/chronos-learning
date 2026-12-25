import type { AuthoredContentModule } from '../assemble';

export const wh93Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.ottomans.imperial-crossroads",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Ottoman Imperial Crossroads",
      "masthead": "1453–c. 1700 CE",
      "place": "Bursa and Istanbul in the Ottoman Empire",
      "chronology": {
        "startYear": 1453,
        "endYear": 1700,
        "display": "1453–c. 1700 CE",
        "approximate": true
      },
      "significance": "How did Ottoman rulers turn the traffic through their cities into lasting power?",
      "learningOutcome": "Ottoman officials linked markets to public institutions and governed diverse communities through a mixture of local authority and imperial demands.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh93.story1",
          "heading": "A night at an inn",
          "purpose": "The inn could give a whole caravan, a company of travelers moving together, a secure place to spend the night.",
          "modules": [
            {
              "id": "module.wh93.story1",
              "type": "prose",
              "body": "Imagine a merchant arriving at a roadside inn with animals to feed and valuable goods to protect. The inn could give a whole [[caravan]], a company of travelers moving together, a secure place to spend the night. In the Ottoman Empire, money earned from an inn could also help pay for a stranger's meal somewhere else.",
              "claimIds": [
                "claim.wh93.story1"
              ],
              "sourceIds": [
                "source.wh93.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh93.story2",
          "heading": "Silk comes to Bursa",
          "purpose": "Take the city of Bursa in what is now Türkiye.",
          "modules": [
            {
              "id": "module.wh93.story2",
              "type": "prose",
              "body": "Take the city of Bursa in what is now Türkiye. Merchants brought raw silk overland from Iran. Some sold it to buyers bound for Europe. Others found customers right there in Bursa, where weavers turned the fine threads into richly patterned cloth. A workshop could lose its supply when fighting interrupted trade across the frontier.",
              "claimIds": [
                "claim.wh93.story2"
              ],
              "sourceIds": [
                "source.wh93.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh93.story3",
          "heading": "Paying for a public kitchen",
          "purpose": "In the 1500s Sultan Süleyman and other wealthy Ottomans paid for great building projects.",
          "modules": [
            {
              "id": "module.wh93.story3",
              "type": "prose",
              "body": "In the 1500s Sultan Süleyman and other wealthy Ottomans paid for great building projects. Schools and kitchens needed money long after the builders went home. A donor could set aside shops and inns to earn it. Rent paid by traders could keep food cooking and teachers at work year after year.",
              "claimIds": [
                "claim.wh93.story3"
              ],
              "sourceIds": [
                "source.wh93.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh93.story4",
          "heading": "Decisions close to home",
          "purpose": "Across the empire, people who used the same markets spoke different languages and prayed in different ways.",
          "modules": [
            {
              "id": "module.wh93.story4",
              "type": "prose",
              "body": "Across the empire, people who used the same markets spoke different languages and prayed in different ways. In some Christian communities religious leaders could settle disputes over family affairs. People could live under a Muslim sultan and still turn to a local church official for important decisions.",
              "claimIds": [
                "claim.wh93.story4"
              ],
              "sourceIds": [
                "source.wh93.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh93.story5",
          "heading": "An order from the sultan",
          "purpose": "Ottoman officials took boys from some Christian villages to train for the sultan’s service.",
          "modules": [
            {
              "id": "module.wh93.story5",
              "type": "prose",
              "body": "There were decisions families could lose altogether. Ottoman officials came to some Christian villages and took boys away to train for the sultan's service. Some became soldiers, others powerful officials. For a family facing the loss of a son, the right to settle local disputes offered little protection against an order from the capital.",
              "claimIds": [
                "claim.wh93.story5"
              ],
              "sourceIds": [
                "source.wh93.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh93.think",
          "heading": "Your turn",
          "purpose": "With less silk to sell, traders could have trouble paying the rent that bought food.",
          "modules": [
            {
              "id": "module.wh93.think1",
              "type": "prompt",
              "promptId": "prompt.wh93.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh93.think2",
              "type": "prompt",
              "promptId": "prompt.wh93.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh93.word1",
          "label": "caravan",
          "kind": "word",
          "primarySectionId": "section.wh93.story1",
          "definition": "A group of travelers, often merchants with animals carrying their goods.",
          "gloss": "travelers moving together",
          "featured": true,
          "claimIds": [
            "claim.wh93.story1"
          ],
          "sourceIds": [
            "source.wh93.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh93.story1",
        "section.wh93.story2",
        "section.wh93.story3",
        "section.wh93.story4",
        "section.wh93.story5",
        "section.wh93.think"
      ],
      "claimIds": [
        "claim.wh93.story1",
        "claim.wh93.story2",
        "claim.wh93.story3",
        "claim.wh93.story4",
        "claim.wh93.story5"
      ],
      "sourceIds": [
        "source.wh93.ref1",
        "source.wh93.ref2",
        "source.wh93.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh93.read",
        "prompt.wh93.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh93.story1",
      "statement": "The inn could give a whole caravan, a company of travelers moving together, a secure place to spend the night.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh93.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh93.story2",
      "statement": "Take the city of Bursa in what is now Türkiye.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh93.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh93.story3",
      "statement": "In the 1500s Sultan Süleyman and other wealthy Ottomans paid for great building projects.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh93.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh93.story4",
      "statement": "Across the empire, people who used the same markets spoke different languages and prayed in different ways.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh93.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh93.story5",
      "statement": "Ottoman officials took boys from some Christian villages to train for the sultan’s service.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh93.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh93.ref1",
      "title": "Silks from Ottoman Turkey",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/fr/essays/silks-from-ottoman-turkey",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Bursa trade and sixteenth-century silk disruptions. Shifting trade and workshops. Luxury textiles favor wealthy consumers.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh93.ref2",
      "title": "The Age of Süleyman “the Magnificent” (r. 1520–1566)",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/the-age-of-suleyman-the-magnificent-r-1520-1566",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Sinan and the endowments supporting public buildings. Commercial revenue and services. No transaction for an individual traveler.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh93.ref3",
      "title": "4.2 The Ottoman Empire",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/4-2-the-ottoman-empire",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §4.2 Christian communities and devshirme. Limited autonomy and forced recruitment. Group categories varied over time.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh93.read",
      "lessonId": "lesson.ottomans.imperial-crossroads",
      "kind": "supported-selection",
      "required": true,
      "question": "How could a trader help pay a teacher in a school he had never visited?",
      "hint": "Look again at “Paying for a public kitchen”.",
      "explanation": "A donor could arrange for rent from shops to pay a school's bills.",
      "options": [
        {
          "label": "He could give every silk buyer a lesson.",
          "feedback": "Look again at “Paying for a public kitchen”. What did the shopkeeper pay each year?",
          "id": "option.wh93.choice2"
        },
        {
          "label": "He could send the teacher to the frontier.",
          "feedback": "Look again at “Paying for a public kitchen”. What did the shopkeeper pay each year?",
          "id": "option.wh93.choice3"
        },
        {
          "label": "Rent from his shop could go to the school.",
          "feedback": "A donor could arrange for rent from shops to pay a school's bills.",
          "id": "option.wh93.choice1"
        }
      ],
      "bestOptionId": "option.wh93.choice1"
    },
    {
      "id": "prompt.wh93.apply",
      "lessonId": "lesson.ottomans.imperial-crossroads",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A war blocks the silk road to Bursa. How could that hurt a kitchen that gets money from shops? Use the story to explain in one or two sentences.",
      "hint": "Look again at “Paying for a public kitchen”. If the shopkeepers lose business…",
      "explanation": "With less silk to sell, traders could have trouble paying the rent that bought food."
    }
  ]
};
