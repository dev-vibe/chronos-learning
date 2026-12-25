import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh62Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.indian-ocean.monsoon-network",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Monsoon Indian Ocean",
      "masthead": "c. 600–1000 CE",
      "place": "Belitung and the Indian Ocean",
      "chronology": {
        "startYear": 600,
        "endYear": 1000,
        "display": "c. 600–1000 CE",
        "approximate": true
      },
      "significance": "Why might a sailor who made excellent time still have to wait months to go home?",
      "learningOutcome": "Seasonal winds gave Indian Ocean traders a timetable. Waiting for the return wind helped turn harbors into neighborhoods where people from far away lived and worked together.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh62.story1",
          "heading": "A date on a bowl",
          "purpose": "Use a mark on a bowl to work out the earliest possible year of a shipwreck.",
          "modules": [
            {
              "id": "module.wh62.story1",
              "type": "prose",
              "body": "Look inside one small bowl from China and you’ll see a painted landscape. Turn it over and there’s a much rarer find near the foot. Someone scratched a date into the clay. The marks are hard to read, but they seem to give a day in 826 CE.\n\nDivers found this bowl among tens of thousands on a sunken ship off Belitung, an island in Indonesia. If the reading is right, the ship could have sunk that year or later. How far were all those bowls meant to go?",
              "claimIds": [
                "claim.wh62.story1"
              ],
              "sourceIds": [
                "source.wh62.ref1",
                "source.wh62.ref4",
                "source.wh62.ref5",
                "source.wh62.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh62.story2",
          "heading": "A ship held by stitches",
          "purpose": "Read the traces of how people packed the cargo and built the ship.",
          "modules": [
            {
              "id": "module.wh62.story2",
              "type": "prose",
              "body": "How do you pack that many bowls? Some went into big green-glazed jars. Arranged in a spiral, as many as 130 bowls could fit in one jar.\n\nThe wood beneath the cargo held another surprise. Along the edges of the planks, holes ran in rows about five or six centimeters apart. Shipbuilders had threaded rope through them to sew the hull together. The stitches point to a shipbuilding tradition from the western Indian Ocean. They can’t tell us where each sailor came from.",
              "claimIds": [
                "claim.wh62.story2"
              ],
              "sourceIds": [
                "source.wh62.ref1",
                "source.wh62.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh62.story3",
          "heading": "Routes between two empires",
          "purpose": "Follow Chinese pottery west while keeping the wreck’s destination open.",
          "modules": [
            {
              "id": "module.wh62.story3",
              "type": "prose",
              "body": "In the days of China’s Tang dynasty, ships could sail through the narrow Strait of Malacca in Southeast Asia and out into the Indian Ocean. Our bowl came from workshops in Changsha, China. Archaeologists have found pottery from those workshops as far away as Samarra in today’s Iraq. Samarra was once the capital of the Abbasid Empire.\n\nThe Belitung ship might have been bound for the Persian Gulf, where merchants could move goods onto smaller ships. No record survives naming its next port.",
              "claimIds": [
                "claim.wh62.story3"
              ],
              "sourceIds": [
                "source.wh62.ref2",
                "source.wh62.ref5",
                "source.wh62.ref7",
                "source.wh62.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh62.story4",
          "heading": "A wind that turns",
          "purpose": "Explain how a swift crossing could lead to a long wait.",
          "modules": [
            {
              "id": "module.wh62.story4",
              "type": "prose",
              "body": "Now try a different voyage, far to the west of Belitung. In summer, winds across the Arabian Sea could speed a crew from East Africa toward India. Suppose the crew sold every last bowl the day they arrived. What would happen if they turned the ship around?\n\nThose same winds would work against them. In winter the winds usually reversed. This seasonal change, called the [[monsoon]], gave sailors a powerful reason to wait.",
              "claimIds": [
                "claim.wh62.story4"
              ],
              "sourceIds": [
                "source.wh62.ref3"
              ]
            },
            {
              "id": "module.wh62.evidence",
              "type": "knowledge",
              "eyebrow": "Which crew waits longer?",
              "title": "Which crew waits longer?",
              "body": "Trace the two wind arrows with your finger. Two imaginary crews have sold their goods in India. Pick the wind that helps them get home to East Africa. If both set sail on January 1, count how many months each crew waits.",
              "items": [
                {
                  "label": "Summer winds",
                  "detail": "East Africa → western India"
                },
                {
                  "label": "Winter winds",
                  "detail": "East Africa ← western India"
                },
                {
                  "label": "Ready to leave India",
                  "detail": "The first crew finishes trading on July 1. The second finishes on September 1."
                },
                {
                  "label": "Actual wreck site",
                  "detail": "Belitung, Indonesia, far east of this crossing. Here divers found the Chinese bowl and the stitched hull together."
                }
              ],
              "sourceIds": [
                "source.wh62.ref1",
                "source.wh62.ref3",
                "source.wh62.ref5",
                "source.wh62.ref6"
              ],
              "claimIds": [
                "claim.wh62.clue1",
                "claim.wh62.clue2",
                "claim.wh62.clue3",
                "claim.wh62.clue4",
                "claim.wh62.finding"
              ]
            },
            {
              "id": "module.wh62.finding",
              "type": "prose",
              "body": "The winter wind helps both crews. The first waits six months and the second waits four. Finishing two months earlier buys the first crew two extra months in port. We chose January 1 for the puzzle. Real winds varied, and the finds at Belitung can’t put that ship on this route.",
              "sourceIds": [
                "source.wh62.ref1",
                "source.wh62.ref3",
                "source.wh62.ref5",
                "source.wh62.ref6"
              ],
              "claimIds": [
                "claim.wh62.clue1",
                "claim.wh62.clue2",
                "claim.wh62.clue3",
                "claim.wh62.clue4",
                "claim.wh62.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh62.story5",
          "heading": "A season in port",
          "purpose": "Connect the wait for a return wind with the people who made a living together in Indian ports.",
          "modules": [
            {
              "id": "module.wh62.story5",
              "type": "prose",
              "body": "A crew waiting months in an Indian harbor would need meals every day and a dry place to store goods. Traders who returned the next season could do business with people they already knew. Some settled down.\n\nIn 849 CE a ruler at Kollam, on India’s southwest coast, granted land and trading rights to a merchant representing two groups of traders. The agreement survives on copper plates. Among the witnesses’ names you can find both Arabic and Hebrew lettering. People who wrote in different scripts had a stake in the same harbor.",
              "claimIds": [
                "claim.wh62.story5"
              ],
              "sourceIds": [
                "source.wh62.ref3",
                "source.wh62.ref9"
              ]
            }
          ]
        },
        {
          "id": "section.wh62.think",
          "heading": "Your turn",
          "purpose": "A cook could sell meals for months to sailors who had no kitchen ashore.",
          "modules": [
            {
              "id": "module.wh62.think1",
              "type": "prompt",
              "promptId": "prompt.wh62.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh62.think2",
              "type": "prompt",
              "promptId": "prompt.wh62.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh62.word1",
          "label": "monsoon",
          "kind": "word",
          "primarySectionId": "section.wh62.story4",
          "definition": "A wind system that changes direction with the seasons and can bring heavy rains.",
          "gloss": "seasonal change in winds",
          "featured": true,
          "claimIds": [
            "claim.wh62.story4"
          ],
          "sourceIds": [
            "source.wh62.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh62.story1",
        "section.wh62.story2",
        "section.wh62.story3",
        "section.wh62.story4",
        "section.wh62.story5",
        "section.wh62.think"
      ],
      "claimIds": [
        "claim.wh62.story1",
        "claim.wh62.story2",
        "claim.wh62.story3",
        "claim.wh62.story4",
        "claim.wh62.story5",
        "claim.wh62.clue1",
        "claim.wh62.clue2",
        "claim.wh62.clue3",
        "claim.wh62.clue4",
        "claim.wh62.finding"
      ],
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref4",
        "source.wh62.ref5",
        "source.wh62.ref7",
        "source.wh62.ref6",
        "source.wh62.ref2",
        "source.wh62.ref8",
        "source.wh62.ref3",
        "source.wh62.ref9"
      ],
      "mediaIds": [
        "media.wh62.hero"
      ],
      "promptIds": [
        "prompt.wh62.read",
        "prompt.wh62.apply"
      ],
      "heroMediaId": "media.wh62.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "Divers found stacks of Chinese bowls on the Belitung wreck, some packed inside large jars. The underwater view is imagined."
    }
  ],
  "claims": [
    {
      "id": "claim.wh62.story1",
      "statement": "An inscription on a Changsha bowl recovered off Belitung appears to record a date in 826 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref4",
        "source.wh62.ref5",
        "source.wh62.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.story2",
      "statement": "The builders stitched the hull planks together with rope threaded through holes about five to six centimeters apart.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.story3",
      "statement": "Archaeologists found pottery from Changsha at Samarra, a ninth-century capital of the Abbasid Empire.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref2",
        "source.wh62.ref5",
        "source.wh62.ref7",
        "source.wh62.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.story4",
      "statement": "Summer monsoon winds favored sailing from East Africa toward western India, while winter winds favored the return.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.story5",
      "statement": "Copper plates from Kollam record a grant of land and trading rights in 849 CE with witnesses’ names in several scripts.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref3",
        "source.wh62.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.clue1",
      "statement": "Summer winds — East Africa → western India",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref3",
        "source.wh62.ref5",
        "source.wh62.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.clue2",
      "statement": "Winter winds — East Africa ← western India",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref3",
        "source.wh62.ref5",
        "source.wh62.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.clue3",
      "statement": "Ready to leave India — The first crew finishes trading on July 1. The second finishes on September 1.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref3",
        "source.wh62.ref5",
        "source.wh62.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.clue4",
      "statement": "Actual wreck site — Belitung, Indonesia, far east of this crossing. Here divers found the Chinese bowl and the stitched hull together.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref3",
        "source.wh62.ref5",
        "source.wh62.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh62.finding",
      "statement": "The winter wind helps both crews. The first waits six months and the second waits four. Finishing two months earlier buys the first crew two extra months in port. We chose January 1 for the puzzle. Real winds varied, and the finds at Belitung can’t put that ship on this route.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref3",
        "source.wh62.ref5",
        "source.wh62.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh62.ref1",
      "title": "Kan Shuyi, Sunken Treasure, A Ninth Century Shipwreck",
      "publisher": "National Heritage Board, Singapore",
      "url": "https://www.nhb.gov.sg/~/media/nhb/files/resources/publications/muse%20sg/bemuse_v5_issue2-vol5_issue2_cheongsam.pdf#page=14",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Kan Shuyi, National Heritage Board of Singapore, article beginning on PDF p. 14, discovery, ship construction and caption for the incised bowl. Belitung location, sewn planks and tentative 826 reading.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh62.ref2",
      "title": "Asian Empires | Shipwrecked: Tang Treasures and Monsoon Winds",
      "publisher": "Smithsonian",
      "url": "https://archive.asia.si.edu/Shipwrecked/empires.asp",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Smithsonian, Asian Empires, opening paragraph and comparison of the Iraqi bowl and Chinese dish. Tang and Abbasid trade through Southeast Asia. Similar decoration cannot identify a destination.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh62.ref3",
      "title": "2.1 India and International Connections - World History Volume 2, from 1400 | OpenStax",
      "publisher": "OpenStax",
      "url": "https://openstax.org/books/world-history-volume-2/pages/2-1-india-and-international-connections",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax, §2.1, The Sultanate of Gujarat, first two paragraphs and discussion after Fig. 2.8. Seasonal direction on the East Africa–western India crossing, waits and settlement. Later setting used as regional background.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh62.ref4",
      "title": "Bowl with incised inscription and underglaze decoration",
      "publisher": "Bowl with incised inscription and underglaze decoration",
      "url": "https://www.iseas.edu.sg/wp-content/uploads/2016/05/19_liu_kat_b_504to567.pdf#page=1",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. ISEAS, Changsha Ceramics catalogue, no. 171, p. 504. Hunan kilns, rim diameter, landscape, drawing of the exterior inscription and its reading as a date in 826."
    },
    {
      "id": "source.wh62.ref5",
      "title": "Dating the Belitung Shipwreck",
      "publisher": "Dating the Belitung Shipwreck",
      "url": "https://archive.asia.si.edu/Shipwrecked/downloads/03WilsonFlecker.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. J. Keith Wilson and Michael Flecker, Smithsonian, pp. 35–37, opening and Absolute and Relative Dates. No voyage records, partly legible inscription near the foot, earliest possible date and arguments for later sailing."
    },
    {
      "id": "source.wh62.ref6",
      "title": "A Ninth-Century Arab Shipwreck in Indonesia: The First Archaeological Evidence of Direct Trade with China",
      "publisher": "A Ninth-Century Arab Shipwreck in Indonesia: The First Archaeological Evidence of Direct Trade with China",
      "url": "https://archive.asia.si.edu/Shipwrecked/downloads/07Flecker.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Michael Flecker, Smithsonian, pp. 101–103, Hull Planks and Frames. Fig. 80 and p. 110 on bowl impressions, stacks and spiral packing in jars. Pp. 114–119 on construction traditions, fibers, destination and possible crew."
    },
    {
      "id": "source.wh62.ref7",
      "title": "Rare and Strange Goods: International Trade in Ninth-Century Asia",
      "publisher": "Rare and Strange Goods: International Trade in Ninth-Century Asia",
      "url": "https://archive.asia.si.edu/Shipwrecked/downloads/02Guy.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. John Guy, Smithsonian, pp. 19–20 and fig. 12. Srivijaya and the straits, Tang China, the Belitung wreck and tens of thousands of painted bowls from Changsha."
    },
    {
      "id": "source.wh62.ref8",
      "title": "The Navigational Route of the Belitung Wreck and the Late Tang Ceramic Trade",
      "publisher": "The Navigational Route of the Belitung Wreck and the Late Tang Ceramic Trade",
      "url": "https://archive.asia.si.edu/Shipwrecked/downloads/09Hsieh.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Hsieh Ming-liang, Smithsonian, pp. 137–138 on Jia Dan’s route via the Strait of Malacca. P. 142 on Siraf, transfer to smaller ships and Changsha ceramics at Samarra, Abbasid capital from 836 to 892."
    },
    {
      "id": "source.wh62.ref9",
      "title": "Who Was the Fadiyār? Conflating Textual Evidence in Judeo-Arabic and Old Malayalam",
      "publisher": "Who Was the Fadiyār? Conflating Textual Evidence in Judeo-Arabic and Old Malayalam",
      "url": "https://eprints.gla.ac.uk/162278/7/162278.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Ophira Gamliel, University of Glasgow, Revisiting the Kollam Copper Plates, manuscript pp. 3–4. The 849 grant, merchant guilds, witness scripts and uncertainty about the precise nature of the settlement."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh62.read",
      "lessonId": "lesson.indian-ocean.monsoon-network",
      "kind": "supported-selection",
      "required": true,
      "question": "Why might a crew from East Africa spend months in India after selling its cargo?",
      "hint": "Look again at “A wind that turns”.",
      "explanation": "The wind that helped the crew reach India could work against them on the way back.",
      "options": [
        {
          "label": "The ship had to be sewn together after each trip.",
          "feedback": "Look again at “A wind that turns”. Which way did the summer wind blow?",
          "id": "option.wh62.choice3"
        },
        {
          "label": "The wind for the trip home came in another season.",
          "feedback": "The wind that helped the crew reach India could work against them on the way back.",
          "id": "option.wh62.choice1"
        },
        {
          "label": "The bowls had to stay in storage until summer.",
          "feedback": "Look again at “A wind that turns”. Which way did the summer wind blow?",
          "id": "option.wh62.choice2"
        }
      ],
      "bestOptionId": "option.wh62.choice1"
    },
    {
      "id": "prompt.wh62.apply",
      "lessonId": "lesson.indian-ocean.monsoon-network",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you live beside an Indian harbor. What business could you start to serve crews waiting for the winter winds, and why?",
      "hint": "Look again at “A season in port”. Think about something a crew needs every day.",
      "explanation": "A cook could sell meals for months to sailors who had no kitchen ashore."
    }
  ],
  "cards": [
    {
      "id": "card.wh62.story",
      "title": "The Dated Changsha Bowl",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 600,
        "endYear": 1000,
        "display": "c. 600–1000 CE",
        "approximate": true
      },
      "place": "Belitung and the Indian Ocean",
      "significance": "One faint date on a bowl helps narrow down when a whole ship could have sunk.",
      "revealTitle": "The Dated Changsha Bowl",
      "revealBody": "Your two crews finished trading on different dates but sailed on the same day. A bowl could wait, too. Even if we knew the exact day the potter made it, we’d still have to ask how long it sat ashore before anyone packed it for sea.",
      "depictionLabel": "Reconstruction · The Dated Changsha Bowl",
      "facts": [
        "Potters made the bowl at Changsha in China’s Hunan province.",
        "The rim measures just under 15 centimeters across.",
        "A landscape fills the inside. The date sits outside near the foot.",
        "The marks seem to name the sixteenth day of the seventh lunar month in 826 CE."
      ],
      "lessonIds": [
        "lesson.indian-ocean.monsoon-network"
      ],
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref4",
        "source.wh62.ref5",
        "source.wh62.ref7",
        "source.wh62.ref6",
        "source.wh62.ref2",
        "source.wh62.ref8",
        "source.wh62.ref3",
        "source.wh62.ref9"
      ],
      "mediaId": "media.wh62.hero",
      "unlockLessonId": "lesson.indian-ocean.monsoon-network",
      "recallPrompt": "If the bowl’s date reads 826, which possible wreck year can you rule out, 820 or 840? Why?"
    }
  ],
  "media": [
    {
      "id": "media.wh62.hero",
      "locator": mediaLocator('media.wh62.hero'),
      "alt": "Sunlight filters through water onto a stack of pale bowls beside the wreck’s wooden planks.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Dated Changsha Bowl",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh62.ref1",
        "source.wh62.ref4",
        "source.wh62.ref5",
        "source.wh62.ref7"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/indian-ocean-monsoon-network.md#image-lifecycle"
    }
  ]
};
