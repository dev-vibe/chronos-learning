import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh85Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.ottomans.frontier-to-empire",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Ottoman Rise",
      "masthead": "c. 1299–1453 CE",
      "place": "Northwestern Anatolia, the Balkans and Constantinople",
      "chronology": {
        "startYear": 1299,
        "endYear": 1453,
        "display": "c. 1299–1453 CE",
        "approximate": true
      },
      "significance": "How did a small frontier ruling family gain the means to besiege such a well-defended city?",
      "learningOutcome": "Ottoman rulers gained bases on both sides of the straits, drew troops from conquered lands and combined ships, engineering and artillery to take Constantinople.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh85.story1",
          "heading": "Ships on a hillside",
          "purpose": "Introduce the siege through the puzzle of an enemy fleet inside a guarded harbor.",
          "modules": [
            {
              "id": "module.wh85.story1",
              "type": "prose",
              "body": "Imagine standing guard at the entrance to Constantinople’s harbor on the morning of April 22, 1453. A heavy chain stretches across the water. Just days ago, the ships guarding that chain beat back an Ottoman attack.\n\nNow turn around. Ottoman ships are floating in the Golden Horn, the harbor behind you.\n\nSultan Mehmed II had sent ships over a hill to get around the chain. How had his family gained enough power to send a fleet over dry land?",
              "claimIds": [
                "claim.wh85.story1"
              ],
              "sourceIds": [
                "source.wh85.ref2",
                "source.wh85.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh85.story2",
          "heading": "Crossing into Europe",
          "purpose": "Show how the capture of Gallipoli extended Ottoman power across a vital shipping route.",
          "modules": [
            {
              "id": "module.wh85.story2",
              "type": "prose",
              "body": "Around 1300, a Turkish leader named Osman ruled a small stretch of frontier in northwestern Anatolia, in what is now Türkiye. His followers became known as Ottomans.\n\nIn 1354, Osman’s grandson captured Gallipoli, a fortified town across a narrow strip of water called the Dardanelles. That gave the Ottomans a [[foothold]] in Europe. Soldiers arriving from Asia had a secure place to land. From Gallipoli they could also threaten ships carrying supplies from the Mediterranean toward Constantinople.",
              "claimIds": [
                "claim.wh85.story2"
              ],
              "sourceIds": [
                "source.wh85.ref1",
                "source.wh85.ref4",
                "source.wh85.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh85.story3",
          "heading": "Troops from conquered lands",
          "purpose": "Explain why troops from a defeated kingdom might later fight for the sultan.",
          "modules": [
            {
              "id": "module.wh85.story3",
              "type": "prose",
              "body": "As Ottoman armies pushed into the Balkans in southeastern Europe, some defeated rulers kept their lands at a price. They had to obey the sultan, who could call on them to send soldiers.\n\nIn 1389, a Serbian army fought against the Ottomans at Kosovo. Just seven years later, Serbian troops fought on the Ottoman side at Nicopolis on the Danube River. Together they defeated an army of crusaders on its way to help Constantinople.",
              "claimIds": [
                "claim.wh85.story3"
              ],
              "sourceIds": [
                "source.wh85.ref1",
                "source.wh85.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh85.story4",
          "heading": "The city holds out",
          "purpose": "Contrast an earlier failed siege with the challenge of keeping Constantinople supplied in 1453.",
          "modules": [
            {
              "id": "module.wh85.story4",
              "type": "prose",
              "body": "Even after the victory at Nicopolis, the Ottomans failed to break through Constantinople’s land walls. More than half a century later, the city was still the capital of the eastern Roman Empire.\n\nIn April 1453, Mehmed’s cannon smashed holes in those walls by day. At night, defenders filled gaps with rocks and even barrels. How long could they keep working if their food ran out?\n\nOn April 20, ships broke through the Ottoman fleet offshore. One carried grain. Now the guards at the harbor had a reason to lower their chain.",
              "claimIds": [
                "claim.wh85.story4"
              ],
              "sourceIds": [
                "source.wh85.ref1",
                "source.wh85.ref2",
                "source.wh85.ref3"
              ]
            },
            {
              "id": "module.wh85.evidence",
              "type": "knowledge",
              "eyebrow": "Would a second chain help?",
              "title": "Would a second chain help?",
              "body": "Imagine a second barrier at the mouth of the Golden Horn. Trace both journeys with your right index finger. Which ships would have to cross both chains, and which could avoid them entirely?",
              "items": [
                {
                  "label": "The city",
                  "detail": "Lay your left hand flat, fingers pointing right (east). Your wrist marks the land walls. The Golden Horn runs along the top edge of your hand, by your little finger."
                },
                {
                  "label": "The entrance",
                  "detail": "Near your little fingertip, the chain stretched from the city across the water to Galata. Imagine another chain right beside it."
                },
                {
                  "label": "The grain ship",
                  "detail": "The supply ships approached from open water on your right. That night, the defenders lowered the chain to let them through."
                },
                {
                  "label": "The Ottoman ships",
                  "detail": "Start above your fingertips on the Bosporus. Follow the route over the hills behind Galata, then down to the harbor closer to your wrist."
                }
              ],
              "sourceIds": [
                "source.wh85.ref2",
                "source.wh85.ref3"
              ],
              "claimIds": [
                "claim.wh85.clue1",
                "claim.wh85.clue2",
                "claim.wh85.clue3",
                "claim.wh85.clue4",
                "claim.wh85.finding"
              ]
            },
            {
              "id": "module.wh85.finding",
              "type": "prose",
              "body": "The grain ship would need both chains lowered. The Ottoman crews could pass around the ends of both chains on land and launch inside the harbor. A second chain would give the guards more work each time supplies arrived and still leave the harbor walls exposed.",
              "sourceIds": [
                "source.wh85.ref2",
                "source.wh85.ref3"
              ],
              "claimIds": [
                "claim.wh85.clue1",
                "claim.wh85.clue2",
                "claim.wh85.clue3",
                "claim.wh85.clue4",
                "claim.wh85.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh85.story5",
          "heading": "A second front opens",
          "purpose": "Connect the overland voyage to the defenders’ choice and the conquest of the city.",
          "modules": [
            {
              "id": "module.wh85.story5",
              "type": "prose",
              "body": "Two days later, the guards faced those Ottoman ships inside the harbor. Crews had hauled vessels along a wooden track from the Bosporus, the waterway east of the city. Accounts differ about the exact path over the hills.\n\nThe harbor walls were weaker than the land walls. Every guard sent to defend them meant one fewer pair of hands to patch the gaps under cannon fire.\n\nOn May 29, Ottoman troops broke into Constantinople. The conquerors looted homes and enslaved many residents. Mehmed made the city his capital.",
              "claimIds": [
                "claim.wh85.story5"
              ],
              "sourceIds": [
                "source.wh85.ref2",
                "source.wh85.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh85.think",
          "heading": "Your turn",
          "purpose": "Moving guards to the harbor would leave fewer people to defend the walls under cannon fire.",
          "modules": [
            {
              "id": "module.wh85.think1",
              "type": "prompt",
              "promptId": "prompt.wh85.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh85.think2",
              "type": "prompt",
              "promptId": "prompt.wh85.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh85.word1",
          "label": "foothold",
          "kind": "word",
          "primarySectionId": "section.wh85.story2",
          "definition": "A secure place from which a group can reach farther into a new area.",
          "gloss": "small but useful base",
          "featured": true,
          "claimIds": [
            "claim.wh85.story2"
          ],
          "sourceIds": [
            "source.wh85.ref1",
            "source.wh85.ref4",
            "source.wh85.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh85.story1",
        "section.wh85.story2",
        "section.wh85.story3",
        "section.wh85.story4",
        "section.wh85.story5",
        "section.wh85.think"
      ],
      "claimIds": [
        "claim.wh85.story1",
        "claim.wh85.story2",
        "claim.wh85.story3",
        "claim.wh85.story4",
        "claim.wh85.story5",
        "claim.wh85.clue1",
        "claim.wh85.clue2",
        "claim.wh85.clue3",
        "claim.wh85.clue4",
        "claim.wh85.finding"
      ],
      "sourceIds": [
        "source.wh85.ref2",
        "source.wh85.ref3",
        "source.wh85.ref1",
        "source.wh85.ref4",
        "source.wh85.ref5"
      ],
      "mediaIds": [
        "media.wh85.hero"
      ],
      "promptIds": [
        "prompt.wh85.read",
        "prompt.wh85.apply"
      ],
      "heroMediaId": "media.wh85.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view of Ottoman crews hauling a vessel toward the Golden Horn during the siege of Constantinople, April 1453."
    }
  ],
  "claims": [
    {
      "id": "claim.wh85.story1",
      "statement": "In April 1453, Ottoman crews took ships overland to bypass the chain guarding the Golden Horn.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref2",
        "source.wh85.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.story2",
      "statement": "In 1354 Ottoman forces captured Gallipoli on the European shore of the Dardanelles.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref1",
        "source.wh85.ref4",
        "source.wh85.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.story3",
      "statement": "Serbian troops fought alongside Ottoman forces against crusaders at Nicopolis in 1396.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref1",
        "source.wh85.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.story4",
      "statement": "On April 20, 1453, supply ships broke through the Ottoman blockade of Constantinople.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref1",
        "source.wh85.ref2",
        "source.wh85.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.story5",
      "statement": "The arrival of Ottoman vessels inside the Golden Horn stretched the city’s defenses between the harbor and the land walls.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref2",
        "source.wh85.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.clue1",
      "statement": "The city — Lay your left hand flat, fingers pointing right (east). Your wrist marks the land walls. The Golden Horn runs along the top edge of your hand, by your little finger.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref2",
        "source.wh85.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.clue2",
      "statement": "The entrance — Near your little fingertip, the chain stretched from the city across the water to Galata. Imagine another chain right beside it.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref2",
        "source.wh85.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.clue3",
      "statement": "The grain ship — The supply ships approached from open water on your right. That night, the defenders lowered the chain to let them through.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref2",
        "source.wh85.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.clue4",
      "statement": "The Ottoman ships — Start above your fingertips on the Bosporus. Follow the route over the hills behind Galata, then down to the harbor closer to your wrist.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref2",
        "source.wh85.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh85.finding",
      "statement": "The grain ship would need both chains lowered. The Ottoman crews could pass around the ends of both chains on land and launch inside the harbor. A second chain would give the guards more work each time supplies arrived and still leave the harbor walls exposed.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh85.ref2",
        "source.wh85.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh85.ref1",
      "title": "17.1 The Ottomans and the Mongols",
      "publisher": "OpenStax, World History I",
      "url": "https://openstax.org/books/world-history-volume-1/pages/17-1-the-ottomans-and-the-mongols",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. OpenStax, World History I, paragraphs on Osman and Orhan and text around figures 17.5–17.6. Gallipoli and shipping, Serbia after Kosovo, Serbian forces at Nicopolis and Bayezid’s failed blockade.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh85.ref2",
      "title": "1453: The Fall of Constantinople",
      "publisher": "World History Encyclopedia",
      "url": "https://www.worldhistory.org/article/1180/1453-the-fall-of-constantinople/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Mark Cartwright, World History Encyclopedia. April 6 and 20 siege narrative on repairs, grain and the harbor maneuver, then the May 29 assault, Destruction and Aftermath on enslavement and the Ottoman capital.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh85.ref3",
      "title": "The Golden Horn Chain",
      "publisher": "The Golden Horn Chain",
      "url": "https://www.ancientportsantiques.com/wp-content/uploads/Documents/ETUDESarchivees/Chains/GoldenHornChain-Genc2023.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Uğur Genç, translated by Angela Roome, 2023, pp. 51–57. The First Attack on the Chain and Battle with the Genoese Ships describe tall defending vessels and lowering the chain. Map 14 and the discussion of the overland route locate Galata, the Bosporus and the April 22 arrival, while noting disputed details."
    },
    {
      "id": "source.wh85.ref4",
      "title": "An Economic and Social History of the Ottoman Empire, 1300–1914",
      "publisher": "An Economic and Social History of the Ottoman Empire, 1300–1914",
      "url": "https://assets.cambridge.org/97805213/43152/excerpt/9780521343152_excerpt.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Halil İnalcık, Formation of the Ottoman Empire, pp. 11–12. The 1352 settlement and 1354 seizure of fortified Gallipoli by Orhan’s son, Balkan vassals and the Nicopolis campaign."
    },
    {
      "id": "source.wh85.ref5",
      "title": "Ottoman expansion and military power, 1300–1453",
      "publisher": "Ottoman expansion and military power, 1300–1453",
      "url": "https://www.cambridge.org/core/books/abs/cambridge-history-of-war/ottoman-expansion-and-military-power-13001453/A0310E3C60C10C4FA33FB40370C19A3A",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Gábor Ágoston, The Cambridge History of War, chapter 17, summary, opening paragraph. Osman’s frontier command in northwestern Anatolia around 1300 and the origin of the Ottoman name."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh85.read",
      "lessonId": "lesson.ottomans.frontier-to-empire",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Mehmed send ships over land?",
      "hint": "Look again at “Ships on a hillside”.",
      "explanation": "Going around the barrier opened a new place for Ottoman ships to threaten the city.",
      "options": [
        {
          "label": "To escape the defenders’ ships inside the city.",
          "feedback": "Look again at “Ships on a hillside”. What kept the ships from entering by water?",
          "id": "option.wh85.choice3"
        },
        {
          "label": "To get into the harbor behind its barrier.",
          "feedback": "Going around the barrier opened a new place for Ottoman ships to threaten the city.",
          "id": "option.wh85.choice1"
        },
        {
          "label": "To carry cannon all the way to Gallipoli.",
          "feedback": "Look again at “Ships on a hillside”. What kept the ships from entering by water?",
          "id": "option.wh85.choice2"
        }
      ],
      "bestOptionId": "option.wh85.choice1"
    },
    {
      "id": "prompt.wh85.apply",
      "lessonId": "lesson.ottomans.frontier-to-empire",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you command the city guards when enemy ships appear inside the harbor. Why would moving soldiers there be a difficult choice?",
      "hint": "Look again at “A second front opens”. What was happening at the walls facing land?",
      "explanation": "Moving guards to the harbor would leave fewer people to defend the walls under cannon fire."
    }
  ],
  "cards": [
    {
      "id": "card.wh85.story",
      "title": "The Golden Horn chain",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1299,
        "endYear": 1453,
        "display": "c. 1299–1453 CE",
        "approximate": true
      },
      "place": "Northwestern Anatolia, the Balkans and Constantinople",
      "significance": "The chain could keep a fleet out, but the city depended on ships getting in.",
      "revealTitle": "The Golden Horn chain",
      "revealBody": "A ship carrying grain made it past the Ottoman fleet on April 20. The guards could admit supplies by lowering the barrier. Two mornings later, the defenders saw ships that had bypassed their checkpoint altogether.",
      "depictionLabel": "Reconstruction · The Golden Horn chain",
      "facts": [
        "The chain stretched from Constantinople to Galata.",
        "Tall merchant ships helped defend the barrier.",
        "The Ottomans failed to force their way past it by water.",
        "On April 22, 1453, Ottoman vessels were inside the Golden Horn."
      ],
      "lessonIds": [
        "lesson.ottomans.frontier-to-empire"
      ],
      "sourceIds": [
        "source.wh85.ref2",
        "source.wh85.ref3",
        "source.wh85.ref1",
        "source.wh85.ref4",
        "source.wh85.ref5"
      ],
      "mediaId": "media.wh85.hero",
      "unlockLessonId": "lesson.ottomans.frontier-to-empire",
      "recallPrompt": "Why would a guard protecting Constantinople deliberately lower its harbor chain during a siege?"
    }
  ],
  "media": [
    {
      "id": "media.wh85.hero",
      "locator": mediaLocator('media.wh85.hero'),
      "alt": "Sailors lean into a thick rope, pulling a long wooden ship along timbers on a hillside. Across the water stand city walls and a domed church.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Golden Horn chain",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh85.ref2",
        "source.wh85.ref3"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/ottomans-frontier-to-empire.md#image-lifecycle"
    }
  ]
};
