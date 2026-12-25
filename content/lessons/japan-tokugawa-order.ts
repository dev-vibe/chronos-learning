import type { AuthoredContentModule } from '../assemble';

export const wh104Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.japan.tokugawa-order",
      "status": "draft",
      "legacyAliases": [],
      "title": "Tokugawa Order and Controlled Connections",
      "masthead": "1600–1868 CE",
      "place": "Edo and Nagasaki in Japan",
      "chronology": {
        "startYear": 1600,
        "endYear": 1868,
        "display": "1600–1868 CE",
        "approximate": false
      },
      "significance": "How did a foreign company get its name onto a Japanese plate?",
      "learningOutcome": "Tokugawa leaders consolidated power by deciding who could travel, where merchants could meet and which contacts officials could supervise.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh104.story1",
          "heading": "Three letters on a plate",
          "purpose": "In Japan around 1660, someone painted three letters in the middle of a porcelain plate.",
          "modules": [
            {
              "id": "module.wh104.story1",
              "type": "prose",
              "body": "In Japan around 1660, someone painted three letters in the middle of a porcelain plate. The letters V, O and C twist together to form the mark of the Dutch East India Company. By then Japan's rulers had forbidden Japanese ships to sail overseas. How did a company from Europe get its name onto a Japanese plate?",
              "claimIds": [
                "claim.wh104.story1"
              ],
              "sourceIds": [
                "source.wh104.ref1",
                "source.wh104.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh104.story2",
          "heading": "Keeping lords in sight",
          "purpose": "The Tokugawa family ruled through a military government headed by a shogun.",
          "modules": [
            {
              "id": "module.wh104.story2",
              "type": "prose",
              "body": "The Tokugawa family ruled through a military government headed by a [[shogun]]. Powerful lords still held lands and commanded warriors across Japan. The shogun required lords to spend part of their time in Edo, his own city. He could keep watch over them there. Their households also needed food, lodging and goods, helping Edo grow.",
              "claimIds": [
                "claim.wh104.story2"
              ],
              "sourceIds": [
                "source.wh104.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh104.story3",
          "heading": "Rules at the port",
          "purpose": "In 1635 officials at the port of Nagasaki received strict orders.",
          "modules": [
            {
              "id": "module.wh104.story3",
              "type": "prose",
              "body": "In 1635 officials at the port of Nagasaki received strict orders. Japanese ships were forbidden to go abroad. The orders also dealt with something that could happen right there on the waterfront. Samurai, members of Japan's warrior class, faced restrictions on buying goods directly from Chinese merchants. Officials expected foreign traders to be present.",
              "claimIds": [
                "claim.wh104.story3"
              ],
              "sourceIds": [
                "source.wh104.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh104.story4",
          "heading": "The view from Deshima",
          "purpose": "Dutch merchants eventually had to conduct their business from Deshima, a small island in Nagasaki harbor.",
          "modules": [
            {
              "id": "module.wh104.story4",
              "type": "prose",
              "body": "Dutch merchants eventually had to conduct their business from Deshima, a small island in Nagasaki harbor. They could still obtain Japanese porcelain for overseas customers. By concentrating the Dutch traders in one place, the government made it easier to watch who came and went and what goods changed hands.",
              "claimIds": [
                "claim.wh104.story4"
              ],
              "sourceIds": [
                "source.wh104.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh104.story5",
          "heading": "An order from overseas",
          "purpose": "A single plate with Dutch lettering might have been smuggled out.",
          "modules": [
            {
              "id": "module.wh104.story5",
              "type": "prose",
              "body": "A single plate with Dutch lettering might have been smuggled out. The trading post gives us a better explanation. Dutch traders had permission to do business under strict rules. A Japanese ship could be barred from leaving the harbor while a Japanese dish traveled thousands of miles aboard a foreign vessel.",
              "claimIds": [
                "claim.wh104.story5"
              ],
              "sourceIds": [
                "source.wh104.ref1",
                "source.wh104.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh104.think",
          "heading": "Your turn",
          "purpose": "A rule about samurai buying from Chinese merchants makes sense if those merchants could come to port.",
          "modules": [
            {
              "id": "module.wh104.think1",
              "type": "prompt",
              "promptId": "prompt.wh104.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh104.think2",
              "type": "prompt",
              "promptId": "prompt.wh104.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh104.word1",
          "label": "shogun",
          "kind": "word",
          "primarySectionId": "section.wh104.story2",
          "definition": "The head of Japan's military government, with power over regional lords.",
          "gloss": "a military ruler",
          "featured": true,
          "claimIds": [
            "claim.wh104.story2"
          ],
          "sourceIds": [
            "source.wh104.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh104.story1",
        "section.wh104.story2",
        "section.wh104.story3",
        "section.wh104.story4",
        "section.wh104.story5",
        "section.wh104.think"
      ],
      "claimIds": [
        "claim.wh104.story1",
        "claim.wh104.story2",
        "claim.wh104.story3",
        "claim.wh104.story4",
        "claim.wh104.story5"
      ],
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh104.read",
        "prompt.wh104.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh104.story1",
      "statement": "In Japan around 1660, someone painted three letters in the middle of a porcelain plate.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.story2",
      "statement": "The Tokugawa family ruled through a military government headed by a shogun.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.story3",
      "statement": "In 1635 officials at the port of Nagasaki received strict orders.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.story4",
      "statement": "Dutch merchants eventually had to conduct their business from Deshima, a small island in Nagasaki harbor.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.story5",
      "statement": "A single plate with Dutch lettering might have been smuggled out.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh104.ref1",
      "title": "The Edict of 1635 Ordering the Closing of Japan",
      "publisher": "Columbia University, Asia for Educators",
      "url": "https://afe.easia.columbia.edu/main_pop/ps/ps_japan-tokugawa-edicts-foreigners.htm",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. 1635 edict, clauses 1 and 10. Departure and purchase restrictions. Orders describe policy, not compliance.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh104.ref2",
      "title": "Plate with Monogram of the Dutch East India Company - Japan - Edo period (1615–1868)",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/art/collection/search/49294",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. VOC plate, ca. 1660, object description. Company monogram, porcelain and Deshima. No biography of the specific purchaser.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh104.ref3",
      "title": "2.3 Exchange in East Asia",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/2-3-exchange-in-east-asia",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. §2.3 Tokugawa lords, Edo and schools. Domestic control and urban life. Keep the timing of successive regulations distinct.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh104.read",
      "lessonId": "lesson.japan.tokugawa-order",
      "kind": "supported-selection",
      "required": true,
      "question": "Why could the Dutch company still buy Japanese dishes?",
      "hint": "Look again at “The view from Deshima”. What could officials keep an eye on at Deshima?",
      "explanation": "Keeping traders at Deshima gave officials a way to supervise foreign business.",
      "options": [
        {
          "label": "Japanese ships could sail abroad whenever they carried porcelain.",
          "feedback": "Look again at “The view from Deshima”. What could officials keep an eye on at Deshima?",
          "id": "option.wh104.choice2"
        },
        {
          "label": "The travel rules ended before anyone made the plate.",
          "feedback": "Look again at “The view from Deshima”. What could officials keep an eye on at Deshima?",
          "id": "option.wh104.choice3"
        },
        {
          "label": "Officials allowed Dutch merchants to trade from a particular island.",
          "feedback": "Keeping traders at Deshima gave officials a way to supervise foreign business.",
          "id": "option.wh104.choice1"
        }
      ],
      "bestOptionId": "option.wh104.choice1"
    },
    {
      "id": "prompt.wh104.apply",
      "lessonId": "lesson.japan.tokugawa-order",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "An old account lists Chinese merchants in Nagasaki in 1635. Why would that fit the port orders? Use the story to explain in one or two sentences.",
      "hint": "Look again at “Rules at the port”. One rule about buying goods…",
      "explanation": "A rule about samurai buying from Chinese merchants makes sense if those merchants could come to port."
    }
  ]
};
