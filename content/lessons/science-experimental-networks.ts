import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh106Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.science.experimental-networks",
      "status": "draft",
      "legacyAliases": [],
      "title": "Experimental Science and Knowledge Networks",
      "masthead": "c. 1600–1750 CE",
      "place": "Delft and London",
      "chronology": {
        "startYear": 1600,
        "endYear": 1750,
        "display": "c. 1600–1750 CE",
        "approximate": true
      },
      "significance": "How could anyone tell whether a remarkable sight depended on one man’s eyes or his special lens?",
      "learningOutcome": "Observations traveled by letter, but they became more persuasive when other people could make and inspect the observation themselves.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh106.story1",
          "heading": "A letter about pepper",
          "purpose": "Introduce the puzzle of an observation that another skilled observer could miss.",
          "modules": [
            {
              "id": "module.wh106.story1",
              "type": "prose",
              "body": "Imagine being asked to show a roomful of people something so small that the last person who tried couldn’t find it.\n\nThat was Robert Hooke’s job in London in 1677. Across the North Sea in Delft, in the Dutch Republic, Antoni van Leeuwenhoek had spotted tiny creatures swimming in water in which peppercorns had soaked. His letters reached the Royal Society, a group that met to discuss discoveries and watch experiments.\n\nOne member, Nehemiah Grew, had tried and failed. Now Hooke got out his long-neglected [[microscopes]].",
              "claimIds": [
                "claim.wh106.story1"
              ],
              "sourceIds": [
                "source.wh106.ref1",
                "source.wh106.ref4",
                "source.wh106.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh106.story2",
          "heading": "How the pepper got there",
          "purpose": "Connect a long-distance trade in spices to the possibility of repeating the observation in London.",
          "modules": [
            {
              "id": "module.wh106.story2",
              "type": "prose",
              "body": "A peppercorn could travel much farther than a letter from Delft. Black pepper grew in India, and ships carried Asian spices around the southern tip of Africa to Europe. Dutch merchants competed with the Portuguese for this trade, even seizing ports by force.\n\nWe can’t trace the journey of the peppercorns in either experiment. What mattered to Hooke was that he could get pepper in London and make his own sample.",
              "claimIds": [
                "claim.wh106.story2"
              ],
              "sourceIds": [
                "source.wh106.ref1",
                "source.wh106.ref3",
                "source.wh106.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh106.story3",
          "heading": "A second look in London",
          "purpose": "Show why an empty view left several explanations open and how changing the glass could help.",
          "modules": [
            {
              "id": "module.wh106.story3",
              "type": "prose",
              "body": "In November, Hooke brought pepper water to a meeting. The pepper had soaked for two or three days. Nobody could see any swimmers.\n\nWas a flaw in Leeuwenhoek’s lens playing tricks on him? Seeing the same movement through other lenses would make that harder to believe. But Hooke also wondered whether his own microscope was too weak, or whether November in England was the wrong season.\n\nA week later, he showed the Society pepper water nine or ten days old. This time, tiny clear ovals swam across the view, broad end first.",
              "claimIds": [
                "claim.wh106.story3"
              ],
              "sourceIds": [
                "source.wh106.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh106.story4",
          "heading": "A roomful of witnesses",
          "purpose": "Explain what each person looking through the instrument could add to the evidence.",
          "modules": [
            {
              "id": "module.wh106.story4",
              "type": "prose",
              "body": "The meeting record names nine men who saw the swimmers and says others saw them too. Each could follow a tiny oval with his own eye and check which way it went.\n\nIn December, Hooke gave the members two views to compare. First came a compound microscope, with several lenses working together. Then he offered a microscope with just one lens. Which gave the clearer view? The single lens won. Even beginners could pick out the shapes and watch them swim back and forth.",
              "claimIds": [
                "claim.wh106.story4"
              ],
              "sourceIds": [
                "source.wh106.ref2",
                "source.wh106.ref4"
              ]
            },
            {
              "id": "module.wh106.evidence",
              "type": "knowledge",
              "eyebrow": "What did the beginners see?",
              "title": "What did the beginners see?",
              "body": "You have two records to compare. Could you use them to say that beginners saw the swimmers stop and speed up? Find the change in the instrument, then decide which movements the records say more than one person saw.",
              "items": [
                {
                  "label": "Hooke’s letter to Delft",
                  "detail": "Hooke described swimmers that turned, stopped, sped up and slowed down."
                },
                {
                  "label": "December meeting · first view",
                  "detail": "Several members looked through an improved compound microscope. The creatures appeared larger and clearer than before."
                },
                {
                  "label": "December meeting · second view",
                  "detail": "With a single lens, even people new to microscopes could see the creatures’ shapes, sizes and movement back and forth."
                }
              ],
              "sourceIds": [
                "source.wh106.ref1",
                "source.wh106.ref2",
                "source.wh106.ref5"
              ],
              "claimIds": [
                "claim.wh106.clue1",
                "claim.wh106.clue2",
                "claim.wh106.clue3",
                "claim.wh106.finding"
              ]
            },
            {
              "id": "module.wh106.finding",
              "type": "prose",
              "body": "The switch from several lenses to one gave even beginners a clear view of the swimmers moving back and forth. Hooke’s letter adds stops, turns and changes of speed. The meeting record doesn’t tell us whether the beginners picked out those details too.",
              "sourceIds": [
                "source.wh106.ref1",
                "source.wh106.ref2",
                "source.wh106.ref5"
              ],
              "claimIds": [
                "claim.wh106.clue1",
                "claim.wh106.clue2",
                "claim.wh106.clue3",
                "claim.wh106.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh106.story5",
          "heading": "Who could check the story",
          "purpose": "Trace the reply to Delft and distinguish a repeated observation from an identification.",
          "modules": [
            {
              "id": "module.wh106.story5",
              "type": "prose",
              "body": "Hooke wrote back to Delft with news of other tests. He had seen tiny swimmers in water where wheat, oats or peas had soaked, and even in plain rainwater. The pepper water was the most crowded of all. In it, he saw creatures so small that the first ones looked like giants beside them.\n\nThe two men could now compare what they had seen. Anyone with a suitable microscope could try again. Which of the swimmers in London matched the ones in Delft? Their descriptions leave that question open.",
              "claimIds": [
                "claim.wh106.story5"
              ],
              "sourceIds": [
                "source.wh106.ref1",
                "source.wh106.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh106.think",
          "heading": "Your turn",
          "purpose": "The copies repeat one person's report. Another observer could check whether the creatures appeared again.",
          "modules": [
            {
              "id": "module.wh106.think1",
              "type": "prompt",
              "promptId": "prompt.wh106.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh106.think2",
              "type": "prompt",
              "promptId": "prompt.wh106.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh106.word1",
          "label": "microscopes",
          "kind": "word",
          "primarySectionId": "section.wh106.story1",
          "definition": "Instruments that make very small things look large enough to study.",
          "gloss": "tools for seeing tiny things",
          "featured": true,
          "claimIds": [
            "claim.wh106.story1"
          ],
          "sourceIds": [
            "source.wh106.ref1",
            "source.wh106.ref4",
            "source.wh106.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh106.story1",
        "section.wh106.story2",
        "section.wh106.story3",
        "section.wh106.story4",
        "section.wh106.story5",
        "section.wh106.think"
      ],
      "claimIds": [
        "claim.wh106.story1",
        "claim.wh106.story2",
        "claim.wh106.story3",
        "claim.wh106.story4",
        "claim.wh106.story5",
        "claim.wh106.clue1",
        "claim.wh106.clue2",
        "claim.wh106.clue3",
        "claim.wh106.finding"
      ],
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref4",
        "source.wh106.ref5",
        "source.wh106.ref3",
        "source.wh106.ref2"
      ],
      "mediaIds": [
        "media.wh106.hero"
      ],
      "promptIds": [
        "prompt.wh106.read",
        "prompt.wh106.apply"
      ],
      "heroMediaId": "media.wh106.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view of Robert Hooke sharing his microscope at a Royal Society meeting in London, December 1677."
    }
  ],
  "claims": [
    {
      "id": "claim.wh106.story1",
      "statement": "In 1677 the Royal Society asked Robert Hooke to repeat Antoni van Leeuwenhoek’s observations after Nehemiah Grew had failed to show the tiny creatures.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref4",
        "source.wh106.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.story2",
      "statement": "By the seventeenth century Dutch merchants were bringing Asian spices to Europe by sea.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref3",
        "source.wh106.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.story3",
      "statement": "At a November 1677 meeting Hooke showed no creatures in pepper water, but at the following meeting witnesses saw many in a sample that had stood longer.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.story4",
      "statement": "In December 1677 Royal Society members examined pepper water with a compound microscope and a single-lens microscope and judged the single-lens view clearer.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref2",
        "source.wh106.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.story5",
      "statement": "Hooke reported to Leeuwenhoek that the pepper water held more tiny swimmers than any of the other samples he had examined.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.clue1",
      "statement": "Hooke’s letter to Delft — Hooke described swimmers that turned, stopped, sped up and slowed down.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref2",
        "source.wh106.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.clue2",
      "statement": "December meeting · first view — Several members looked through an improved compound microscope. The creatures appeared larger and clearer than before.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref2",
        "source.wh106.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.clue3",
      "statement": "December meeting · second view — With a single lens, even people new to microscopes could see the creatures’ shapes, sizes and movement back and forth.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref2",
        "source.wh106.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh106.finding",
      "statement": "The switch from several lenses to one gave even beginners a clear view of the swimmers moving back and forth. Hooke’s letter adds stops, turns and changes of speed. The meeting record doesn’t tell us whether the beginners picked out those details too.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref2",
        "source.wh106.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh106.ref1",
      "title": "Hooke to Leeuwenhoek on pepper water",
      "publisher": "Lens on Leeuwenhoek, Royal Society correspondence",
      "url": "https://www.lensonleeuwenhoek.net/content/hooke-wrote-letter-68-how-he-verified-l-observations-little-animals-in-pepper",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Letter L-068, Royal Society Early Letters H3.54, paragraphs beginning “The papers” and “Having steeped”. Hooke describes restoring his instruments, comparing samples and observing changes in speed and direction. The date note differs from the transcription. See ref. 5.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh106.ref2",
      "title": "Hooke’s microscope demonstration",
      "publisher": "Lens on Leeuwenhoek",
      "url": "https://www.lensonleeuwenhoek.net/content/hooke-demonstrated-superiority-of-single-lens-over-double-lens",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Birch, History of the Royal Society, vol. III, December 1677 entry beginning “Mr. HOOKE then shewed two microscopical experiments”. The first and second experiments distinguish the compound and single microscopes and describe the experience of novice observers.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh106.ref3",
      "title": "The Spice Trade & the Age of Exploration",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/1777/the-spice-trade--the-age-of-exploration/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Mark Cartwright, World History Encyclopedia. “The Search for Spices” and “A Maritime Route to Asia” cover Indian pepper and shipping around the Cape. The closing discussion describes Dutch attacks on Portuguese ports and spice imports into Europe.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh106.ref4",
      "title": "Hooke’s Three Tries",
      "publisher": "Hooke’s Three Tries",
      "url": "https://www.lensonleeuwenhoek.net/content/hookes-three-tries",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Lens on Leeuwenhoek. Opening account of Grew and Hooke, then the meeting records of 1, 8 and 15 November 1677 (Old Style) for the water samples, waiting times, shapes and witnesses. Hooke’s Microscopium, pp. 82–84, quoted below them, gives his doubts about instrument, season and place."
    },
    {
      "id": "source.wh106.ref5",
      "title": "The Collected Letters of Antoni van Leeuwenhoek, volume 20, L-068",
      "publisher": "The Collected Letters of Antoni van Leeuwenhoek, volume 20, L-068",
      "url": "https://pure.knaw.nl/portal/files/1786699160/2024-Leeuwenhoek_Collected_Letters-Vol._20-Def.pdf#page=48",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Royal Netherlands Academy of Arts and Sciences, pp. 22–24, manuscript description, remarks, text and note 12. The editors head the letter 11 February 1678 and report a manuscript date of 1 December 1677. Hooke compares motions, abundance and relative size."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh106.read",
      "lessonId": "lesson.science.experimental-networks",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Hooke look at pepper water through different microscopes?",
      "hint": "Look again at “A second look in London”.",
      "explanation": "Seeing movement through different instruments made a fault in one lens a weaker explanation.",
      "options": [
        {
          "label": "He could check whether every lens made the shapes equally large.",
          "feedback": "Look again at “A second look in London”. What if something about one piece of glass made the shapes appear?",
          "id": "option.wh106.choice3"
        },
        {
          "label": "He could check whether the moving shapes appeared through other lenses.",
          "feedback": "Seeing movement through different instruments made a fault in one lens a weaker explanation.",
          "id": "option.wh106.choice1"
        },
        {
          "label": "He could compare the size of creatures in London and Delft.",
          "feedback": "Look again at “A second look in London”. What if something about one piece of glass made the shapes appear?",
          "id": "option.wh106.choice2"
        }
      ],
      "bestOptionId": "option.wh106.choice1"
    },
    {
      "id": "prompt.wh106.apply",
      "lessonId": "lesson.science.experimental-networks",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A newspaper prints ten copies of Leeuwenhoek's story. Why would one new look through a microscope add more? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A roomful of witnesses”. Ten copies would still…",
      "explanation": "The copies repeat one person's report. Another observer could check whether the creatures appeared again."
    }
  ],
  "cards": [
    {
      "id": "card.wh106.story",
      "title": "The swimmers in pepper water",
      "category": "event",
      "cardClass": "witness",
      "date": {
        "startYear": 1600,
        "endYear": 1750,
        "display": "c. 1600–1750 CE",
        "approximate": true
      },
      "place": "Delft and London",
      "significance": "A letter from Delft gave observers in London a discovery they could test with their own instruments.",
      "revealTitle": "The swimmers in pepper water",
      "revealBody": "Hooke spotted a second crowd so tiny that the first swimmers looked enormous beside them. The hardest part of the London demonstration had once been finding even one.",
      "depictionLabel": "Reconstruction · The swimmers in pepper water",
      "facts": [
        "An early London test used plain pump water and revealed no swimmers.",
        "At a later meeting the pepper had soaked for nine or ten days.",
        "Witnesses described clear ovals swimming broad end first.",
        "Beginners could follow the swimmers through a single lens."
      ],
      "lessonIds": [
        "lesson.science.experimental-networks"
      ],
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref4",
        "source.wh106.ref5",
        "source.wh106.ref3",
        "source.wh106.ref2"
      ],
      "mediaId": "media.wh106.hero",
      "unlockLessonId": "lesson.science.experimental-networks",
      "recallPrompt": "What made the tiny swimmers Hooke first saw look like giants?"
    }
  ],
  "media": [
    {
      "id": "media.wh106.hero",
      "locator": mediaLocator('media.wh106.hero'),
      "alt": "Hooke gestures toward a brass-trimmed microscope as a man in blue bends to look. Two men lean in behind them. A dish of peppercorns sits on the table.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The swimmers in pepper water",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh106.ref1",
        "source.wh106.ref4",
        "source.wh106.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/science-experimental-networks.md#image-lifecycle"
    }
  ]
};
