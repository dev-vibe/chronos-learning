import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh63Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.japan.buddhism-and-court-state",
      "status": "draft",
      "legacyAliases": [],
      "title": "Buddhism and the Japanese Court State",
      "masthead": "c. 600–900 CE",
      "place": "Nara and the provinces of Japan",
      "chronology": {
        "startYear": 600,
        "endYear": 900,
        "display": "c. 600–900 CE",
        "approximate": true
      },
      "significance": "What did one enormous statue have to do with governing distant towns?",
      "learningOutcome": "Japanese rulers drew on writing, temple building and ideas that traveled through Korea and China. They reshaped them to tie provincial institutions to a court in Nara.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh63.story1",
          "heading": "A great bronze Buddha",
          "purpose": "Gyōki gathered donations for the Great Buddha but missed its dedication.",
          "modules": [
            {
              "id": "module.wh63.story1",
              "type": "prose",
              "body": "Imagine standing among the monks at Tōdai-ji temple in Nara, Japan’s capital, in 752 CE. You tip your head back to see the face of a seated bronze Buddha. It took three years and eight separate stages of pouring metal to make a figure that big.\n\nOne person missing from the dedication ceremony was Gyōki, a monk who had gathered donations for the statue. How could someone so important to the project have missed its big day?",
              "claimIds": [
                "claim.wh63.story1"
              ],
              "sourceIds": [
                "source.wh63.ref1",
                "source.wh63.ref2",
                "source.wh63.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh63.story2",
          "heading": "Gifts from across the sea",
          "purpose": "An account of royal gifts preserves one of several routes by which people in Japan learned about Buddhism.",
          "modules": [
            {
              "id": "module.wh63.story2",
              "type": "prose",
              "body": "A story about another Buddha image takes us back about two centuries, across the sea to Korea. According to an old Japanese account, the king of Baekje on the Korean peninsula sent Japan’s rulers a Buddha image, flags, umbrellas and books of Buddhist teachings.\n\nIt’s a wonderful packing list. Can it tell us when someone in Japan first heard about Buddhism? Traders and families arriving from Korea and China may already have shared those teachings.",
              "claimIds": [
                "claim.wh63.story2"
              ],
              "sourceIds": [
                "source.wh63.ref2",
                "source.wh63.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh63.story3",
          "heading": "Planning a new capital",
          "purpose": "Nara’s planners borrowed a street grid from Tang China and made their own choices at the city limits.",
          "modules": [
            {
              "id": "module.wh63.story3",
              "type": "prose",
              "body": "When Japan’s rulers made Nara their capital in 710, they took ideas from Chang’an, the capital of Tang China. Trace a street on either city plan and you’ll cross a grid of straight roads. Follow it all the way to the edge. A great wall enclosed Chang’an. Nara had no such outer wall.\n\nInside Nara’s palace grounds, another idea from China was hard at work. To win a job copying Buddhist books for temples, a scribe had to pass a test in writing Chinese characters.",
              "claimIds": [
                "claim.wh63.story3"
              ],
              "sourceIds": [
                "source.wh63.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh63.story4",
          "heading": "Temples in the provinces",
          "purpose": "Shōmu gave religious communities across Japan a shared task after years of disease and rebellion.",
          "modules": [
            {
              "id": "module.wh63.story4",
              "type": "prose",
              "body": "Outbreaks of smallpox and armed rebellions had shaken Japan. Emperor Shōmu wanted Buddhist monks to pray for peace and for the people in every province, even those far from the palace.\n\nIn 741 he ordered a network of [[monasteries]] across the provinces. Monks could live, study and pray together close to the people they prayed for. Tōdai-ji in Nara became the head temple of the network. A monk could spend his days far from Nara and still carry out the emperor’s plan.",
              "claimIds": [
                "claim.wh63.story4"
              ],
              "sourceIds": [
                "source.wh63.ref1",
                "source.wh63.ref3"
              ]
            },
            {
              "id": "module.wh63.evidence",
              "type": "knowledge",
              "eyebrow": "Three dates for one Buddha",
              "title": "Three dates for one Buddha",
              "body": "A museum label says the Great Buddha was cast in 752. Check it against Tōdai-ji’s history. Match 743, 749 and 752 to the three events below. Which date belongs on the label?",
              "items": [
                {
                  "label": "The dedication",
                  "detail": "The ceremony took place the year after builders finished the hall in 751."
                },
                {
                  "label": "The order",
                  "detail": "Shōmu announced the statue two years after his order for provincial monasteries."
                },
                {
                  "label": "The last casting",
                  "detail": "The bronze figure was complete two years before its hall was ready."
                }
              ],
              "sourceIds": [
                "source.wh63.ref1",
                "source.wh63.ref3"
              ],
              "claimIds": [
                "claim.wh63.clue1",
                "claim.wh63.clue2",
                "claim.wh63.clue3",
                "claim.wh63.finding"
              ]
            },
            {
              "id": "module.wh63.finding",
              "type": "prose",
              "body": "Shōmu ordered the statue in 743. The metalworkers finished casting it in 749. The dedication followed in 752. You could keep 752 on the label if you changed “cast” to “dedicated.”",
              "sourceIds": [
                "source.wh63.ref1",
                "source.wh63.ref3"
              ],
              "claimIds": [
                "claim.wh63.clue1",
                "claim.wh63.clue2",
                "claim.wh63.clue3",
                "claim.wh63.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh63.story5",
          "heading": "The work behind the ceremony",
          "purpose": "The years between the bronze casting and the ceremony explain Gyōki’s absence.",
          "modules": [
            {
              "id": "module.wh63.story5",
              "type": "prose",
              "body": "When Shōmu ordered the Great Buddha in 743, he hoped the peace it would bring might reach even animals and plants. To make that enormous wish take shape in bronze, he needed people willing to help. Gyōki went out to ask for donations.\n\nGyōki died in 749, the year the metalworkers finished the statue. The builders still had two years of work left on the hall. By the time the crowd gathered in 752, three years had passed since the monk’s death.",
              "claimIds": [
                "claim.wh63.story5"
              ],
              "sourceIds": [
                "source.wh63.ref1",
                "source.wh63.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh63.think",
          "heading": "Your turn",
          "purpose": "The cities shared a street grid, but Nara lacked the great wall around Chang’an.",
          "modules": [
            {
              "id": "module.wh63.think1",
              "type": "prompt",
              "promptId": "prompt.wh63.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh63.think2",
              "type": "prompt",
              "promptId": "prompt.wh63.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh63.word1",
          "label": "monasteries",
          "kind": "word",
          "primarySectionId": "section.wh63.story4",
          "definition": "Places where monks or nuns live, study and practice their religion together.",
          "gloss": "homes for religious communities",
          "featured": true,
          "claimIds": [
            "claim.wh63.story4"
          ],
          "sourceIds": [
            "source.wh63.ref1",
            "source.wh63.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh63.story1",
        "section.wh63.story2",
        "section.wh63.story3",
        "section.wh63.story4",
        "section.wh63.story5",
        "section.wh63.think"
      ],
      "claimIds": [
        "claim.wh63.story1",
        "claim.wh63.story2",
        "claim.wh63.story3",
        "claim.wh63.story4",
        "claim.wh63.story5",
        "claim.wh63.clue1",
        "claim.wh63.clue2",
        "claim.wh63.clue3",
        "claim.wh63.finding"
      ],
      "sourceIds": [
        "source.wh63.ref1",
        "source.wh63.ref2",
        "source.wh63.ref3",
        "source.wh63.ref4"
      ],
      "mediaIds": [
        "media.wh63.hero"
      ],
      "promptIds": [
        "prompt.wh63.read",
        "prompt.wh63.apply"
      ],
      "heroMediaId": "media.wh63.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view among the monks at the dedication of the Great Buddha in Nara in 752 CE."
    }
  ],
  "claims": [
    {
      "id": "claim.wh63.story1",
      "statement": "Gyōki gathered donations for the Great Buddha but missed its dedication.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh63.ref1",
        "source.wh63.ref2",
        "source.wh63.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh63.story2",
      "statement": "An account of royal gifts preserves one of several routes by which people in Japan learned about Buddhism.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh63.ref2",
        "source.wh63.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh63.story3",
      "statement": "Nara’s planners borrowed a street grid from Tang China and made their own choices at the city limits.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh63.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh63.story4",
      "statement": "Shōmu gave religious communities across Japan a shared task after years of disease and rebellion.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh63.ref1",
        "source.wh63.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh63.story5",
      "statement": "The years between the bronze casting and the ceremony explain Gyōki’s absence.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh63.ref1",
        "source.wh63.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh63.clue1",
      "statement": "The dedication — The ceremony took place the year after builders finished the hall in 751.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh63.ref1",
        "source.wh63.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh63.clue2",
      "statement": "The order — Shōmu announced the statue two years after his order for provincial monasteries.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh63.ref1",
        "source.wh63.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh63.clue3",
      "statement": "The last casting — The bronze figure was complete two years before its hall was ready.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh63.ref1",
        "source.wh63.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh63.finding",
      "statement": "Shōmu ordered the statue in 743. The metalworkers finished casting it in 749. The dedication followed in 752. You could keep 752 on the label if you changed “cast” to “dedicated.”",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh63.ref1",
        "source.wh63.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh63.ref1",
      "title": "History - 東大寺",
      "publisher": "Tōdai-ji",
      "url": "https://www.todaiji.or.jp/en/history/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening four paragraphs describe the 741 and 743 orders, the 749 completion and 752 dedication, and Tōdai-ji’s role as chief temple and training center. Later paragraphs document restorations.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh63.ref2",
      "title": "Japan, 500–1000 A.D. | Chronology | Heilbrunn Timeline of Art History | The Metropolitan Museum of Art",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/ja/toah/ht/06/eaj.html",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Key Events for 538, 710, ca. 728 and 743 discuss the Baekje tradition, earlier contacts, Nara’s grid and open edges, the scribe exam and the seated bronze figure.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh63.ref3",
      "title": "8th century | Tōdai-ji",
      "publisher": "Tōdai-ji",
      "url": "https://www.todaiji.or.jp/en/history/narajidai/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The paragraphs on Shōmu’s orders explain the outbreaks and rebellions, prayers for the provinces and his hope for living things. Closing paragraphs give eight casting stages over three years, the hall date of 751, the dedication and Gyōki’s fundraising and lifespan."
    },
    {
      "id": "source.wh63.ref4",
      "title": "Statuette of Buddha Sitting on Engraved Throne | The Metropolitan Museum of Art",
      "publisher": "The Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/art/collection/search/57573",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The introductory commentary quotes the Nihon Shoki gift list and explains its uncertain historicity. The tenth-century object on the page is separate from the traditional gift."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh63.read",
      "lessonId": "lesson.japan.buddhism-and-court-state",
      "kind": "supported-selection",
      "required": true,
      "question": "How did Shōmu involve people who lived far from Nara in his plans?",
      "hint": "Look again at “Temples in the provinces”.",
      "explanation": "Monasteries brought the court’s project into communities across Japan.",
      "options": [
        {
          "label": "He ordered each province to build a new capital.",
          "feedback": "Look again at “Temples in the provinces”. Where would a monk far from the capital live and pray?",
          "id": "option.wh63.choice2"
        },
        {
          "label": "He moved the court to a temple in Baekje.",
          "feedback": "Look again at “Temples in the provinces”. Where would a monk far from the capital live and pray?",
          "id": "option.wh63.choice3"
        },
        {
          "label": "He called for monasteries across the provinces.",
          "feedback": "Monasteries brought the court’s project into communities across Japan.",
          "id": "option.wh63.choice1"
        }
      ],
      "bestOptionId": "option.wh63.choice1"
    },
    {
      "id": "prompt.wh63.apply",
      "lessonId": "lesson.japan.buddhism-and-court-state",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a visitor says Nara’s builders copied every detail of Chang’an. What would you point out on the two city plans?",
      "hint": "Look again at “Planning a new capital”. Follow the streets out to the edges.",
      "explanation": "The cities shared a street grid, but Nara lacked the great wall around Chang’an."
    }
  ],
  "cards": [
    {
      "id": "card.wh63.story",
      "title": "The Great Buddha of Nara",
      "category": "artifact",
      "cardClass": "masterwork",
      "date": {
        "startYear": 600,
        "endYear": 900,
        "display": "c. 600–900 CE",
        "approximate": true
      },
      "place": "Nara and the provinces of Japan",
      "significance": "A monk far from the capital could take part in Shōmu’s plans without ever seeing the Great Buddha.",
      "revealTitle": "The Great Buddha of Nara",
      "revealBody": "Tōdai-ji headed a network of monasteries across Japan. Prayers in distant provinces and the great ceremony at Nara shared a hope for peace after years of illness and rebellion.",
      "depictionLabel": "Reconstruction · The Great Buddha of Nara",
      "facts": [
        "Nara borrowed Chang’an’s street grid and left out its outer wall.",
        "Palace scribes had to pass a test in Chinese characters.",
        "Shōmu ordered provincial monasteries in 741 and the Great Buddha in 743.",
        "Gyōki died in 749, three years before the dedication."
      ],
      "lessonIds": [
        "lesson.japan.buddhism-and-court-state"
      ],
      "sourceIds": [
        "source.wh63.ref1",
        "source.wh63.ref2",
        "source.wh63.ref3",
        "source.wh63.ref4"
      ],
      "mediaId": "media.wh63.hero",
      "unlockLessonId": "lesson.japan.buddhism-and-court-state",
      "recallPrompt": "Why would the guest list at the dedication leave out someone who helped make the statue possible?"
    }
  ],
  "media": [
    {
      "id": "media.wh63.hero",
      "locator": mediaLocator('media.wh63.hero'),
      "alt": "Monks look up at the enormous bronze hand of the Great Buddha amid wooden scaffolding and curling incense smoke.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Great Buddha of Nara",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh63.ref1",
        "source.wh63.ref2",
        "source.wh63.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/japan-buddhism-and-court-state.md#image-lifecycle"
    }
  ]
};
