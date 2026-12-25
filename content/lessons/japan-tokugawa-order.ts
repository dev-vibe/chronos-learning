import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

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
          "purpose": "Use the maker and the customer to pose a puzzle about travel.",
          "modules": [
            {
              "id": "module.wh104.story1",
              "type": "prose",
              "body": "Imagine following the tip of a brush across a white porcelain plate in Arita, Japan, around 1660. A large V cuts through an O on one side and a C on the other. Together the letters form the mark of the Dutch East India Company.\n\nBy then, a Japanese painter could face death for secretly trying to leave Japan. Could the plate go overseas legally?",
              "claimIds": [
                "claim.wh104.story1"
              ],
              "sourceIds": [
                "source.wh104.ref1",
                "source.wh104.ref2",
                "source.wh104.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh104.story2",
          "heading": "Keeping lords in sight",
          "purpose": "Connect control over travel to the problem of governing powerful rivals.",
          "modules": [
            {
              "id": "module.wh104.story2",
              "type": "prose",
              "body": "To see why travel mattered, go back to 1600. Tokugawa Ieyasu won the Battle of Sekigahara against rival warriors. Three years later he became [[shogun]], the head of Japan’s military government.\n\nRegional lords still controlled land and commanded warriors. How could the Tokugawa family keep watch over a lord whose castle lay days away? They made him come to them. Many lords had to spend every other year in Edo, the shogun’s city, now called Tokyo. That made it harder to plot a rebellion back home.",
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
          "purpose": "Read the buying rule for evidence of whom officials expected to meet.",
          "modules": [
            {
              "id": "module.wh104.story3",
              "type": "prose",
              "body": "The Tokugawa also feared that rivals might find allies overseas. In 1635 the government sent orders to Nagasaki, a busy port on Kyushu in southwestern Japan. Japanese ships could no longer sail to foreign countries. Japanese people were forbidden to go abroad.\n\nLater in the orders came a curious instruction. Samurai, Japan’s warriors, could not buy goods brought by foreign ships directly from Chinese merchants in Nagasaki. Why bother writing that rule unless officials expected Chinese traders to come ashore?",
              "claimIds": [
                "claim.wh104.story3"
              ],
              "sourceIds": [
                "source.wh104.ref1",
                "source.wh104.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh104.story4",
          "heading": "The view from Deshima",
          "purpose": "Use the island’s two gates to explain how officials supervised trade.",
          "modules": [
            {
              "id": "module.wh104.story4",
              "type": "prose",
              "body": "In 1641 the Dutch trading post moved to Deshima, a small island built in Nagasaki harbor. The Dutch were then the only Europeans allowed to trade with Japan. Officials required them to do business from the island, where they could buy Japanese porcelain.\n\nPicture the two gates. At the end of a wooden bridge from town, guards checked who came and went. At the water’s edge, workers moved cargo through a second gate. Officials could inspect incoming goods there and watch exports go out to Dutch ships.",
              "claimIds": [
                "claim.wh104.story4"
              ],
              "sourceIds": [
                "source.wh104.ref1",
                "source.wh104.ref2",
                "source.wh104.ref5",
                "source.wh104.ref6"
              ]
            },
            {
              "id": "module.wh104.evidence",
              "type": "knowledge",
              "eyebrow": "Which deal can go ahead?",
              "title": "Which deal can go ahead?",
              "body": "You have three proposals to check. A captain wants to sail a Japanese ship full of plates to another country. A samurai wants to buy imported silk straight from a Chinese merchant in Nagasaki. A Japanese supplier wants to sell plates to the Dutch at Deshima. Match each proposal to a clue. Which two must you stop?",
              "items": [
                {
                  "label": "The museum plate, around 1660",
                  "detail": "The VOC mark lies under the glaze on a Japanese dish. Dutch merchants had permission to buy porcelain at Deshima."
                },
                {
                  "label": "Port orders, clause 10",
                  "detail": "Samurai could not buy goods from foreign ships directly from Chinese traders in Nagasaki."
                },
                {
                  "label": "Port orders, clause 1",
                  "detail": "The ban on voyages abroad applied to Japanese ships, whatever they carried."
                }
              ],
              "sourceIds": [
                "source.wh104.ref1",
                "source.wh104.ref2",
                "source.wh104.ref6"
              ],
              "claimIds": [
                "claim.wh104.clue1",
                "claim.wh104.clue2",
                "claim.wh104.clue3",
                "claim.wh104.finding"
              ]
            },
            {
              "id": "module.wh104.finding",
              "type": "prose",
              "body": "Stop the captain under clause 1 and the samurai under clause 10. The supplier can sell. The Dutch have permission to buy, and the plates can leave on a Dutch ship. The letters alone could never tell us whether the sale was legal. The trading post supplies that clue.",
              "sourceIds": [
                "source.wh104.ref1",
                "source.wh104.ref2",
                "source.wh104.ref6"
              ],
              "claimIds": [
                "claim.wh104.clue1",
                "claim.wh104.clue2",
                "claim.wh104.clue3",
                "claim.wh104.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh104.story5",
          "heading": "An order from overseas",
          "purpose": "Follow porcelain through the permitted trade and distinguish a likely route from a proven journey.",
          "modules": [
            {
              "id": "module.wh104.story5",
              "type": "prose",
              "body": "Now follow a shipment. Japanese suppliers took dishes from the kilns at Arita to the nearby port of Imari. The short voyage from Imari to Nagasaki kept the cargo within Japan. A Dutch ship could take the dishes overseas.\n\nThe plate with the blue letters was meant for a very small group of customers. The Dutch company reserved these dishes for its officers. We don’t know who ate from this particular plate or which ship carried it. But we can explain how a painter could fill an overseas order without sailing a mile.",
              "claimIds": [
                "claim.wh104.story5"
              ],
              "sourceIds": [
                "source.wh104.ref1",
                "source.wh104.ref2",
                "source.wh104.ref4",
                "source.wh104.ref6"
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
        "claim.wh104.story5",
        "claim.wh104.clue1",
        "claim.wh104.clue2",
        "claim.wh104.clue3",
        "claim.wh104.finding"
      ],
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref4",
        "source.wh104.ref3",
        "source.wh104.ref5",
        "source.wh104.ref6"
      ],
      "mediaIds": [
        "media.wh104.hero"
      ],
      "promptIds": [
        "prompt.wh104.read",
        "prompt.wh104.apply"
      ],
      "heroMediaId": "media.wh104.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined workshop in Arita, Japan, around 1660. A porcelain painter adds the Dutch East India Company’s mark."
    }
  ],
  "claims": [
    {
      "id": "claim.wh104.story1",
      "statement": "A Japanese porcelain plate from around 1660 bears the Dutch East India Company’s mark in blue beneath the glaze.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.story2",
      "statement": "Tokugawa rulers required regional lords to spend part of their time in Edo.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.story3",
      "statement": "In 1635 the Tokugawa government barred samurai in Nagasaki from buying cargo brought by foreign ships directly from Chinese merchants.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.story4",
      "statement": "At Deshima in Nagasaki harbor, officials monitored visitors at the main gate while Japanese exports passed through a separate gate to Dutch ships.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref5",
        "source.wh104.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.story5",
      "statement": "Japanese suppliers shipped Arita porcelain from Imari to Nagasaki for Dutch or Chinese merchants to carry onward.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref4",
        "source.wh104.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.clue1",
      "statement": "The museum plate, around 1660 — The VOC mark lies under the glaze on a Japanese dish. Dutch merchants had permission to buy porcelain at Deshima.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.clue2",
      "statement": "Port orders, clause 10 — Samurai could not buy goods from foreign ships directly from Chinese traders in Nagasaki.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.clue3",
      "statement": "Port orders, clause 1 — The ban on voyages abroad applied to Japanese ships, whatever they carried.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh104.finding",
      "statement": "Stop the captain under clause 1 and the samurai under clause 10. The supplier can sell. The Dutch have permission to buy, and the plates can leave on a Dutch ship. The letters alone could never tell us whether the sale was legal. The trading post supplies that clue.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref6"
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
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Columbia University, Asia for Educators. Introduction identifies the Nagasaki officials and the Dutch exception. Clauses 1 and 2 cover ships, individual departures and the penalty for a secret attempt. Clause 10 identifies the buyers, sellers and cargo.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh104.ref2",
      "title": "Plate with Monogram of the Dutch East India Company - Japan - Edo period (1615–1868)",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/art/collection/search/49294",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Metropolitan Museum of Art, object 2002.447.40. Description identifies the VOC mark, intended officers, Deshima trade and Chinese-style rim. Artwork Details gives Arita ware, date, underglaze blue and diameter.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh104.ref3",
      "title": "2.3 Exchange in East Asia",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/2-3-exchange-in-east-asia",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax, World History Volume 2, Japan section around figure 2.19 and subsequent paragraphs on regional lords and threats from abroad. Supports the 1600 victory, 1603 appointment, alternate residence in Edo and fears of overseas alliances.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh104.ref4",
      "title": "Edo-Period Japanese Porcelain",
      "publisher": "Edo-Period Japanese Porcelain",
      "url": "https://www.metmuseum.org/essays/edo-period-japanese-porcelain",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Anna Willmann, Metropolitan Museum of Art. Paragraphs on Arita ware and kraak describe the route via Imari to Nagasaki, transfer to Dutch or Chinese carriers and the use of Chinese models for export plates."
    },
    {
      "id": "source.wh104.ref5",
      "title": "Dejima Walking Map",
      "publisher": "Dejima Walking Map",
      "url": "https://nagasakidejima.jp/images/download/english_leaflet_omote.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Nagasaki/Dejima Chronology, entries for 1641 and 1678. The Dutch post relocated from Hirado in 1641 and the wooden bridge was replaced by stone in 1678."
    },
    {
      "id": "source.wh104.ref6",
      "title": "長崎と出島　橋がつなぐもの",
      "publisher": "長崎と出島　橋がつなぐもの",
      "url": "https://nagasakidejima.jp/2716/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Nagasaki City, Dejima Restoration Office, Miyuki Yamaguchi, opening two paragraphs. The main gate controlled access across the bridge. Imports entered for inspection and exports left for Dutch ships through the water gate."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh104.read",
      "lessonId": "lesson.japan.tokugawa-order",
      "kind": "supported-selection",
      "required": true,
      "question": "Why could the Dutch company still buy Japanese dishes?",
      "hint": "Look again at “The view from Deshima”.",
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
  ],
  "cards": [
    {
      "id": "card.wh104.story",
      "title": "The VOC plate",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1600,
        "endYear": 1868,
        "display": "1600–1868 CE",
        "approximate": false
      },
      "place": "Edo and Nagasaki in Japan",
      "significance": "An order for company tableware reveals how foreign customers could shape work inside Japan even as overseas travel was restricted.",
      "revealTitle": "The VOC plate",
      "revealBody": "Read the plate from the rim inward. Japanese potters copied a border style from China at Dutch buyers’ request. In the middle, a painter added the company’s own mark. Both designs could reach Arita through supervised trade.",
      "depictionLabel": "Reconstruction · The VOC plate",
      "facts": [
        "The Metropolitan Museum of Art dates this Arita dish to around 1660.",
        "The plate measures 31.4 centimeters across.",
        "The panels around the rim follow a Chinese porcelain style called kraak.",
        "The VOC dishes were intended for officers of the Dutch East India Company."
      ],
      "lessonIds": [
        "lesson.japan.tokugawa-order"
      ],
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref4",
        "source.wh104.ref3",
        "source.wh104.ref5",
        "source.wh104.ref6"
      ],
      "mediaId": "media.wh104.hero",
      "unlockLessonId": "lesson.japan.tokugawa-order",
      "recallPrompt": "How did a Dutch company, a Chinese design and a Japanese kiln all leave their marks on one dish?"
    }
  ],
  "media": [
    {
      "id": "media.wh104.hero",
      "locator": mediaLocator('media.wh104.hero'),
      "alt": "A painter steadies a white dish and brushes a blue flourish beneath a large V intertwined with an O and a C. Blue leaves ring the rim.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The VOC plate",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh104.ref1",
        "source.wh104.ref2",
        "source.wh104.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/japan-tokugawa-order.md#image-lifecycle"
    }
  ]
};
