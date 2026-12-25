import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh103Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.global.silver-and-manila-galleons",
      "status": "draft",
      "legacyAliases": [],
      "title": "Silver, Manila, and the First Global Trade Circuit",
      "masthead": "1565–1815 CE",
      "place": "Cebu, Manila, Acapulco and the Atlantic",
      "chronology": {
        "startYear": 1565,
        "endYear": 1815,
        "display": "1565–1815 CE",
        "approximate": false
      },
      "significance": "Who actually connected the silver mines of the Americas with the workshops of China?",
      "learningOutcome": "Asian intermediaries and regular Pacific sailings joined existing markets to the Atlantic, making a new circuit possible without inventing long-distance trade.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh103.story1",
          "heading": "Cinnamon or silver",
          "purpose": "Discover why a ship full of valuable goods had trouble finding a buyer at Cebu.",
          "modules": [
            {
              "id": "module.wh103.story1",
              "type": "prose",
              "body": "You have a silver coin to spend. Would you buy a fine porcelain dish or a chicken?\n\nIn 1565 a Spanish expedition reached Cebu, an island in the central Philippines. The Spaniards had silver from the Americas. Before long they were so hungry they were eating palm leaves. A boat from the island of Mindoro arrived carrying Chinese cloth and porcelain, iron and tin. The merchants wanted silver, but they had no food to sell.\n\nHow could they turn dishes into dinner?",
              "claimIds": [
                "claim.wh103.story1"
              ],
              "sourceIds": [
                "source.wh103.ref1",
                "source.wh103.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh103.story2",
          "heading": "Before Manila changed hands",
          "purpose": "Follow two ways Philippine merchants obtained silver and see why they valued it.",
          "modules": [
            {
              "id": "module.wh103.story2",
              "type": "prose",
              "body": "People on Cebu took the merchants' goods in exchange for chickens, goats and other food. Now the merchants had something the Spaniards would pay silver for.\n\nA Muslim merchant named Mahomar, from Manila on the island of Luzon, found another way. He sent boats to the island of Panay for rice and traded it to the Spaniards for silver.\n\nMerchants from Mindoro and Luzon already knew Chinese traders who wanted silver. Mahomar took his back to Manila, where he could spend it on Chinese goods.",
              "claimIds": [
                "claim.wh103.story2"
              ],
              "sourceIds": [
                "source.wh103.ref1",
                "source.wh103.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh103.story3",
          "heading": "A regular Pacific crossing",
          "purpose": "Track the transfer of silver and porcelain between ships at Manila.",
          "modules": [
            {
              "id": "module.wh103.story3",
              "type": "prose",
              "body": "In 1569 the Spanish leader, Miguel López de Legazpi, reported that cinnamon was the only local product he could sell at a profit. Yet island merchants had already shown the Spaniards how to use their silver to get goods from China.\n\nIn 1571 Spain took control of Manila with help from local allies. Large sailing ships called [[galleons]] regularly brought silver west across the Pacific from Acapulco, Mexico. Chinese merchants in Manila supplied silk and porcelain for the voyage east. Some even lent money to Spanish traders.",
              "claimIds": [
                "claim.wh103.story3"
              ],
              "sourceIds": [
                "source.wh103.ref1",
                "source.wh103.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh103.story4",
          "heading": "What stayed in Mexico",
          "purpose": "Compare two possible buyers for the same cargo.",
          "modules": [
            {
              "id": "module.wh103.story4",
              "type": "prose",
              "body": "Imagine two matching porcelain dishes made in China. A merchant takes them to Manila and sells them for silver. Packed together on a galleon, they cross the Pacific to Acapulco.\n\nHere the pair could part company. Someone might buy one dish for a home in Mexico. Traders could carry the other overland to Mexico's Atlantic coast and put it aboard another ship bound for Spain.\n\nEnough Chinese porcelain stayed in the Americas to give Mexican potters ideas for their own designs.",
              "claimIds": [
                "claim.wh103.story4"
              ],
              "sourceIds": [
                "source.wh103.ref1",
                "source.wh103.ref2"
              ]
            },
            {
              "id": "module.wh103.evidence",
              "type": "knowledge",
              "eyebrow": "Which way did the birds travel?",
              "title": "Which way did the birds travel?",
              "body": "You're drawing trade routes for a museum. Send a silver peso and a Chinese porcelain dish across the Pacific in opposite directions. Give the dish two possible destinations after Acapulco. Should you draw a blue-and-white chocolate jar aboard the ship carrying the dish?",
              "items": [
                {
                  "label": "Silver peso",
                  "detail": "Ships left Acapulco carrying American silver. In Manila, Chinese merchants accepted it for goods."
                },
                {
                  "label": "Porcelain dish",
                  "detail": "Galleons carried Chinese ceramics from Manila to Mexico. Some buyers lived in the Americas. Other traders shipped goods on to Spain."
                },
                {
                  "label": "Painted birds",
                  "detail": "The chocolate jar has birds that resemble both a Chinese phoenix and a quetzal, a bird of the Americas."
                },
                {
                  "label": "The potter's workshop",
                  "detail": "The museum identifies the jar as glazed earthenware made around 1700 in Puebla, Mexico."
                }
              ],
              "sourceIds": [
                "source.wh103.ref1",
                "source.wh103.ref2",
                "source.wh103.ref4",
                "source.wh103.ref5"
              ],
              "claimIds": [
                "claim.wh103.clue1",
                "claim.wh103.clue2",
                "claim.wh103.clue3",
                "claim.wh103.clue4",
                "claim.wh103.finding"
              ]
            },
            {
              "id": "module.wh103.finding",
              "type": "prose",
              "body": "Send the peso west to Manila and the dish east to Acapulco. The dish could stay in Mexico or continue overland and across the Atlantic to Spain. Start the jar's story in Puebla. A Chinese design could have crossed the Pacific and inspired a Mexican potter. The birds alone can't tell us what the potter intended.",
              "sourceIds": [
                "source.wh103.ref1",
                "source.wh103.ref2",
                "source.wh103.ref4",
                "source.wh103.ref5"
              ],
              "claimIds": [
                "claim.wh103.clue1",
                "claim.wh103.clue2",
                "claim.wh103.clue3",
                "claim.wh103.clue4",
                "claim.wh103.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh103.story5",
          "heading": "When did trade go global",
          "purpose": "Decide what evidence would count as the beginning of a global trade circuit.",
          "modules": [
            {
              "id": "module.wh103.story5",
              "type": "prose",
              "body": "In the 1400s, Chinese, Indian, Persian and Arab merchants already met at Malacca, a port between the Indian Ocean and the South China Sea. Porcelain passed through there too.\n\nSo what made the galleon trade global? The Pacific crossings linked Asian markets to the Americas and, through Mexico, to the Atlantic.\n\nHistorian Ethan Hawkley traces the link to 1565, when merchants began carrying silver from Cebu to Manila. If we count from the rise of Manila as Spain's main trading port in the Philippines, the key year is 1571. The galleon trade lasted until 1815. Either way, there's a place in the story for the people on Cebu who supplied the chickens.",
              "claimIds": [
                "claim.wh103.story5"
              ],
              "sourceIds": [
                "source.wh103.ref1",
                "source.wh103.ref2",
                "source.wh103.ref3",
                "source.wh103.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh103.think",
          "heading": "Your turn",
          "purpose": "A galleon could carry the dish to Acapulco, where someone could buy it for use in Mexico.",
          "modules": [
            {
              "id": "module.wh103.think1",
              "type": "prompt",
              "promptId": "prompt.wh103.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh103.think2",
              "type": "prompt",
              "promptId": "prompt.wh103.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh103.word1",
          "label": "galleons",
          "kind": "word",
          "primarySectionId": "section.wh103.story3",
          "definition": "Ships used to carry valuable cargo across oceans, including the route between Mexico and the Philippines.",
          "gloss": "large sailing ships",
          "featured": true,
          "claimIds": [
            "claim.wh103.story3"
          ],
          "sourceIds": [
            "source.wh103.ref1",
            "source.wh103.ref2"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh103.story1",
        "section.wh103.story2",
        "section.wh103.story3",
        "section.wh103.story4",
        "section.wh103.story5",
        "section.wh103.think"
      ],
      "claimIds": [
        "claim.wh103.story1",
        "claim.wh103.story2",
        "claim.wh103.story3",
        "claim.wh103.story4",
        "claim.wh103.story5",
        "claim.wh103.clue1",
        "claim.wh103.clue2",
        "claim.wh103.clue3",
        "claim.wh103.clue4",
        "claim.wh103.finding"
      ],
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref4",
        "source.wh103.ref2",
        "source.wh103.ref3",
        "source.wh103.ref5"
      ],
      "mediaIds": [
        "media.wh103.hero"
      ],
      "promptIds": [
        "prompt.wh103.read",
        "prompt.wh103.apply"
      ],
      "heroMediaId": "media.wh103.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined exchange at Cebu in the late 1560s. Philippine merchants knew where they could trade American silver for Chinese goods."
    }
  ],
  "claims": [
    {
      "id": "claim.wh103.story1",
      "statement": "At Cebu, merchants from Mindoro exchanged goods with local people for food that they then sold to the Spanish for silver.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.story2",
      "statement": "Mahomar, a merchant from Luzon, carried silver from Cebu to Manila to exchange with Chinese traders.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.story3",
      "statement": "Chinese merchants in Manila supplied goods and credit for the galleon trade with Acapulco.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.story4",
      "statement": "Much of the porcelain shipped to Acapulco stayed in the Americas even as merchants sent other goods across Mexico for shipment to Spain.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.story5",
      "statement": "Merchants carried porcelain through the Straits of Malacca before regular voyages linked Manila and Acapulco.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref2",
        "source.wh103.ref3",
        "source.wh103.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.clue1",
      "statement": "Silver peso — Ships left Acapulco carrying American silver. In Manila, Chinese merchants accepted it for goods.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref2",
        "source.wh103.ref4",
        "source.wh103.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.clue2",
      "statement": "Porcelain dish — Galleons carried Chinese ceramics from Manila to Mexico. Some buyers lived in the Americas. Other traders shipped goods on to Spain.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref2",
        "source.wh103.ref4",
        "source.wh103.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.clue3",
      "statement": "Painted birds — The chocolate jar has birds that resemble both a Chinese phoenix and a quetzal, a bird of the Americas.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref2",
        "source.wh103.ref4",
        "source.wh103.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.clue4",
      "statement": "The potter's workshop — The museum identifies the jar as glazed earthenware made around 1700 in Puebla, Mexico.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref2",
        "source.wh103.ref4",
        "source.wh103.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh103.finding",
      "statement": "Send the peso west to Manila and the dish east to Acapulco. The dish could stay in Mexico or continue overland and across the Atlantic to Spain. Start the jar's story in Puebla. A Chinese design could have crossed the Pacific and inspired a Mexican potter. The birds alone can't tell us what the potter intended.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref2",
        "source.wh103.ref4",
        "source.wh103.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh103.ref1",
      "title": "Negotiating Empire, Part I: From Magellan to the Founding of Manila, 16th-18th Centuries",
      "publisher": "Library of Congress",
      "url": "https://blogs.loc.gov/international-collections/2021/10/negotiating-empire-part-i-from-magellan-to-the-founding-of-manila-16th-18th-centuries/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Joshua Kueh, Library of Congress, paragraphs on Legazpi’s 1569 letter, local alliances and Spanish rule in 1571. The discussion beside the 1734 chart explains Chinese credit, cargoes and directions of travel.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh103.ref2",
      "title": "The Manila Galleon Trade (1565–1815)",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/the-manila-galleon-trade-1565-1815",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Johanna Hecht, Metropolitan Museum of Art, opening two paragraphs. Traces silver and goods, the overland journey through Mexico, porcelain retained in the Americas and its influence on local ceramics.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh103.ref3",
      "title": "2.2 The Malacca Sultanate",
      "publisher": "OpenStax, World History II",
      "url": "https://openstax.org/books/world-history-volume-2/pages/2-2-the-malacca-sultanate",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax, The Rise of the Malacca Sultanate, paragraphs around figure 2.14. Dates the port to around 1400 and identifies its trading communities and traffic in porcelain.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh103.ref4",
      "title": "The Birth of Globalization",
      "publisher": "Northeastern University dissertation repository",
      "url": "https://repository.library.northeastern.edu/files/neu%3A336763/fulltext.pdf#page=24",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Ethan P. Hawkley, Northeastern University, introduction p. 24 note 10 and pp. 134–136, especially notes 163–167. Reconstructs Mahomar’s rice trade and repeated voyages, the Mindoro traders’ food exchange and the case for dating the silver link to 1565.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh103.ref5",
      "title": "Chocolate Jar",
      "publisher": "Chocolate Jar",
      "url": "https://www.metmuseum.org/art/collection/search/4470",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Metropolitan Museum of Art, object 11.87.7, overview and artwork details. Identifies Puebla, circa 1700, glazed earthenware and possible interpretations of the phoenix-like birds."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh103.read",
      "lessonId": "lesson.global.silver-and-manila-galleons",
      "kind": "supported-selection",
      "required": true,
      "question": "How did merchants from the Philippines help the Spaniards trade American silver for Chinese goods?",
      "hint": "Look again at “Before Manila changed hands”.",
      "explanation": "Sailors from Mindoro and Luzon brought established trading partners into a new exchange.",
      "options": [
        {
          "label": "They already knew traders who could bring goods from China.",
          "feedback": "Sailors from Mindoro and Luzon brought established trading partners into a new exchange.",
          "id": "option.wh103.choice1"
        },
        {
          "label": "They opened the first silver mines in Mexico.",
          "feedback": "Look again at “Before Manila changed hands”. What had already happened in Cebu before 1571?",
          "id": "option.wh103.choice2"
        },
        {
          "label": "They sent cinnamon to Spain to pay for the silver.",
          "feedback": "Look again at “Before Manila changed hands”. What had already happened in Cebu before 1571?",
          "id": "option.wh103.choice3"
        }
      ],
      "bestOptionId": "option.wh103.choice1"
    },
    {
      "id": "prompt.wh103.apply",
      "lessonId": "lesson.global.silver-and-manila-galleons",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A Chinese dish turns up in an old house in Mexico. How could it have reached that house through Manila? Use the story to explain in one or two sentences.",
      "hint": "Look again at “What stayed in Mexico”. After crossing the Pacific…",
      "explanation": "A galleon could carry the dish to Acapulco, where someone could buy it for use in Mexico."
    }
  ],
  "cards": [
    {
      "id": "card.wh103.story",
      "title": "Mahomar of Manila",
      "category": "person",
      "cardClass": "witness",
      "date": {
        "startYear": 1565,
        "endYear": 1815,
        "display": "1565–1815 CE",
        "approximate": false
      },
      "place": "Cebu, Manila, Acapulco and the Atlantic",
      "significance": "Mahomar used his knowledge of food supplies and Chinese markets to bring a hungry Spanish expedition into an existing Philippine trade network.",
      "revealTitle": "Mahomar of Manila",
      "revealBody": "Mahomar knew where rice was plentiful and where people would pay silver for it. When he sailed home to Manila, he could use that silver to buy porcelain. He made the trip between Cebu and Manila several times.",
      "depictionLabel": "Reconstruction · Mahomar of Manila",
      "facts": [
        "Mahomar was a Muslim merchant from Luzon.",
        "He sent his boats to Panay to collect rice.",
        "Legazpi's expedition paid for food with American silver.",
        "In Manila, Mahomar traded silver with Chinese merchants."
      ],
      "lessonIds": [
        "lesson.global.silver-and-manila-galleons"
      ],
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref4",
        "source.wh103.ref2",
        "source.wh103.ref3",
        "source.wh103.ref5"
      ],
      "mediaId": "media.wh103.hero",
      "unlockLessonId": "lesson.global.silver-and-manila-galleons",
      "recallPrompt": "Why did a merchant looking for silver send his boats to an island rich in rice?"
    }
  ],
  "media": [
    {
      "id": "media.wh103.hero",
      "locator": mediaLocator('media.wh103.hero'),
      "alt": "A merchant in a red headband holds up a silver coin as another lifts a woven mat from folded red silk. Two ships lie offshore.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Mahomar of Manila",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh103.ref1",
        "source.wh103.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/global-silver-and-manila-galleons.md#image-lifecycle"
    }
  ]
};
