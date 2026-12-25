import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh105Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.russia.land-empire",
      "status": "draft",
      "legacyAliases": [],
      "title": "Russia Becomes a Eurasian Land Empire",
      "masthead": "c. 1550–1800 CE",
      "place": "The Lena River in Siberia",
      "chronology": {
        "startYear": 1550,
        "endYear": 1800,
        "display": "c. 1550–1800 CE",
        "approximate": true
      },
      "significance": "What would a hunter have to do when the tsar demanded furs every year?",
      "learningOutcome": "Russian forces built a chain of river forts across Siberia and used tribute, bargaining and violence to turn hunting grounds into imperial territory.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh105.story1",
          "heading": "The commander's extraordinary list",
          "purpose": "Find the puzzle in a commander’s inventory.",
          "modules": [
            {
              "id": "module.wh105.story1",
              "type": "prose",
              "body": "Petr Beketov counted all the way down to one red fox pup. In a report dated September 6, 1633, the Russian commander told his ruler, the tsar, what his men had collected along Siberia’s Lena River.\n\nThe biggest item on his list was 2,471 sable pelts, the furry skins of small forest animals. Beketov also reported taking people hostage. What did prisoners have to do with a pile of furs?",
              "claimIds": [
                "claim.wh105.story1"
              ],
              "sourceIds": [
                "source.wh105.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh105.story2",
          "heading": "A river into Sakha country",
          "purpose": "Follow the river routes that took Russian soldiers into Sakha territory.",
          "modules": [
            {
              "id": "module.wh105.story2",
              "type": "prose",
              "body": "Wealthy buyers in Europe paid dearly for soft sable fur. In the late 1500s, Russian soldiers pushed east across the Ural Mountains into Siberia. They built wooden forts along the rivers. Boats carried supplies to the forts and brought furs back west.\n\nOn the Lena, Sakha clans already managed their own fishing and hunting grounds. They moved horses and cattle to summer pastures between patches of forest. In the early 1630s, Beketov built a fort there at Yakutsk. From there he sent soldiers to demand that Sakha leaders swear loyalty to the tsar.",
              "claimIds": [
                "claim.wh105.story2"
              ],
              "sourceIds": [
                "source.wh105.ref4",
                "source.wh105.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh105.story3",
          "heading": "A price for peace",
          "purpose": "Distinguish a voluntary bargain from a yearly demand enforced by threats.",
          "modules": [
            {
              "id": "module.wh105.story3",
              "type": "prose",
              "body": "Suppose a trader offers you an iron axe for a bundle of furs. You can ask for more or take your bundle home.\n\nAt a Russian fort you might hand over furs and get an axe too. But the axe could be a gift after you paid [[yasak]], the tribute the tsar demanded every year. You owed the furs even if you had no use for an axe. Commanders sometimes held hunters’ relatives hostage. Refuse to pay and someone in your family could stay locked up.",
              "claimIds": [
                "claim.wh105.story3"
              ],
              "sourceIds": [
                "source.wh105.ref4",
                "source.wh105.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh105.story4",
          "heading": "What it cost to hunt",
          "purpose": "Weigh the competing demands on a hunter’s winter days.",
          "modules": [
            {
              "id": "module.wh105.story4",
              "type": "prose",
              "body": "A sable grows its thickest coat in winter. Imagine following tiny tracks through the snow with just a few hours of daylight left. Do you keep going if your family also needs meat?\n\nAcross northeastern Siberia, some hunters gave up time they usually spent hunting for food to catch enough sables for the tsar. Beketov could count every pelt. His list gives us no way to count the meals a family might have missed.",
              "claimIds": [
                "claim.wh105.story4"
              ],
              "sourceIds": [
                "source.wh105.ref4",
                "source.wh105.ref3"
              ]
            },
            {
              "id": "module.wh105.evidence",
              "type": "knowledge",
              "eyebrow": "What can the count prove?",
              "title": "What can the count prove?",
              "body": "Suppose a trader claims that families willingly sold Beketov 2,471 sable pelts. Check his arithmetic first. Then check his choice of words. What might a family have lost that never enters his tally?",
              "items": [
                {
                  "label": "The bundles",
                  "detail": "Beketov recorded 61 groups of 40 sable skins, plus 31 more. He listed 25 sable coats separately."
                },
                {
                  "label": "The prisoners",
                  "detail": "The same report describes battles with Sakha leaders and hostages taken by the expedition."
                },
                {
                  "label": "The handover",
                  "detail": "At Siberian forts, governors were supposed to show people bringing tribute that the hostages were well before accepting the furs."
                }
              ],
              "sourceIds": [
                "source.wh105.ref4",
                "source.wh105.ref5"
              ],
              "claimIds": [
                "claim.wh105.clue1",
                "claim.wh105.clue2",
                "claim.wh105.clue3",
                "claim.wh105.finding"
              ]
            },
            {
              "id": "module.wh105.finding",
              "type": "prose",
              "body": "Keep the number. The bundles held 2,440 skins, and the extra 31 bring the count to 2,471. Replace “willingly sold” with “paid as tribute.” For Beketov, the tally showed how much he had won for the tsar. A family might count the days a relative spent in captivity. The tally can’t tell us how many.",
              "sourceIds": [
                "source.wh105.ref4",
                "source.wh105.ref5"
              ],
              "claimIds": [
                "claim.wh105.clue1",
                "claim.wh105.clue2",
                "claim.wh105.clue3",
                "claim.wh105.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh105.story5",
          "heading": "An order meets resistance",
          "purpose": "Examine the limits of Russian power through a Sakha leader’s reported reply.",
          "modules": [
            {
              "id": "module.wh105.story5",
              "type": "prose",
              "body": "It took Beketov’s men four days to reach a Sakha leader named Ineno-Oiun. His people fought back. The soldiers captured him and took him to the fort, where Beketov asked why he had opposed the tsar.\n\nAccording to Beketov, Ineno-Oiun replied that his people had never even heard of the tsar. Beketov says he made the captive leader swear loyalty. Ineno-Oiun handed over twenty sable pelts.\n\nRussian forces set out from Yakutsk to collect tribute farther east. By 1650 they had built a fort on the Pacific coast. But remember those twenty skins. They tell us how hard it could be to refuse the tsar and very little about how loyal people felt.",
              "claimIds": [
                "claim.wh105.story5"
              ],
              "sourceIds": [
                "source.wh105.ref4",
                "source.wh105.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh105.think",
          "heading": "Your turn",
          "purpose": "Ask whether the hunter could refuse the deal or had to make a yearly payment under threat.",
          "modules": [
            {
              "id": "module.wh105.think1",
              "type": "prompt",
              "promptId": "prompt.wh105.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh105.think2",
              "type": "prompt",
              "promptId": "prompt.wh105.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh105.word1",
          "label": "yasak",
          "kind": "word",
          "primarySectionId": "section.wh105.story3",
          "definition": "A payment demanded by Russian rulers from Indigenous communities, often collected in furs.",
          "gloss": "tribute owed to the tsar",
          "featured": true,
          "claimIds": [
            "claim.wh105.story3"
          ],
          "sourceIds": [
            "source.wh105.ref4",
            "source.wh105.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh105.story1",
        "section.wh105.story2",
        "section.wh105.story3",
        "section.wh105.story4",
        "section.wh105.story5",
        "section.wh105.think"
      ],
      "claimIds": [
        "claim.wh105.story1",
        "claim.wh105.story2",
        "claim.wh105.story3",
        "claim.wh105.story4",
        "claim.wh105.story5",
        "claim.wh105.clue1",
        "claim.wh105.clue2",
        "claim.wh105.clue3",
        "claim.wh105.finding"
      ],
      "sourceIds": [
        "source.wh105.ref4",
        "source.wh105.ref5",
        "source.wh105.ref3"
      ],
      "mediaIds": [
        "media.wh105.hero"
      ],
      "promptIds": [
        "prompt.wh105.read",
        "prompt.wh105.apply"
      ],
      "heroMediaId": "media.wh105.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined count of sable pelts at a Russian fort on the Lena River in the 1630s."
    }
  ],
  "claims": [
    {
      "id": "claim.wh105.story1",
      "statement": "Petr Beketov’s report of 6 September 1633 counted 2,471 sable pelts among the tribute collected on his Lena expedition.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.story2",
      "statement": "In the early 1630s Russian forces established a fort on the Lena in a region where Sakha clans controlled hunting grounds and pasture.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref4",
        "source.wh105.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.story3",
      "statement": "Russian commanders in Siberia held some family members hostage to enforce payment of annual fur tribute.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref4",
        "source.wh105.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.story4",
      "statement": "In northeastern Siberia some Indigenous hunters shifted time from hunting for food to catching sable for tribute.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref4",
        "source.wh105.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.story5",
      "statement": "Beketov reported that the captured Sakha leader Ineno-Oiun said his people had never heard of the tsar.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref4",
        "source.wh105.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.clue1",
      "statement": "The bundles — Beketov recorded 61 groups of 40 sable skins, plus 31 more. He listed 25 sable coats separately.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref4",
        "source.wh105.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.clue2",
      "statement": "The prisoners — The same report describes battles with Sakha leaders and hostages taken by the expedition.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref4",
        "source.wh105.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.clue3",
      "statement": "The handover — At Siberian forts, governors were supposed to show people bringing tribute that the hostages were well before accepting the furs.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref4",
        "source.wh105.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh105.finding",
      "statement": "Keep the number. The bundles held 2,440 skins, and the extra 31 bring the count to 2,471. Replace “willingly sold” with “paid as tribute.” For Beketov, the tally showed how much he had won for the tsar. A family might count the days a relative spent in captivity. The tally can’t tell us how many.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh105.ref4",
        "source.wh105.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh105.ref3",
      "title": "Evolving Language Contact and Multilingualism in Northeastern Russia",
      "publisher": "Jessica Kantarovich, Russia in Asia",
      "url": "https://www.asc.ohio-state.edu/kantarovich.3/russia_in_asia.pdf#page=1",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Chapter 11, opening two paragraphs, describes Sakha horse husbandry and the shift by some Indigenous hunters from hunting for food to pursuing sable for yasak across northeastern Siberia.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh105.ref4",
      "title": "The World Hunt, chapter 2, “The Hunt for Furs in Siberia”",
      "publisher": "The World Hunt, chapter 2, “The Hunt for Furs in Siberia”",
      "url": "https://content.ucpress.edu/chapters/12780.ch02.pdf#page=11",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Pages 55–56 cover fur markets and barter. Pages 64–66 describe Sakha land use, the Lena expedition, its supplies and duration, the inventory, packing in forties, coats, hostages and Ineno-Oiun’s capture and payment (notes 13–16). Pages 69–70 describe annual tribute, showing hostages, gifts and sales of surplus. Page 73 covers winter hunting."
    },
    {
      "id": "source.wh105.ref5",
      "title": "Explorers, Traders & Immigrants, “The Siberian ‘Soft Gold’ Rush”",
      "publisher": "Explorers, Traders & Immigrants, “The Siberian ‘Soft Gold’ Rush”",
      "url": "https://laits.utexas.edu/cairo/files/ExplorersTradersImmigrantsFull.pdf#page=66",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Section 2, printed page 50, traces eastward expansion from the Urals to the Lena and Okhotsk, explains river transport and describes commanders taking family members hostage to secure tribute."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh105.read",
      "lessonId": "lesson.russia.land-empire",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did Russian commanders hold some hunters' relatives hostage?",
      "hint": "Look again at “A price for peace”.",
      "explanation": "The danger to relatives could force a hunter to deliver furs even without agreeing to a sale.",
      "options": [
        {
          "label": "They needed guides to show buyers the route to Europe.",
          "feedback": "Look again at “A price for peace”. What did a family risk if a hunter refused to pay?",
          "id": "option.wh105.choice2"
        },
        {
          "label": "They offered visiting families a place to store food.",
          "feedback": "Look again at “A price for peace”. What did a family risk if a hunter refused to pay?",
          "id": "option.wh105.choice3"
        },
        {
          "label": "They could pressure hunters to bring furs each year.",
          "feedback": "The danger to relatives could force a hunter to deliver furs even without agreeing to a sale.",
          "id": "option.wh105.choice1"
        }
      ],
      "bestOptionId": "option.wh105.choice1"
    },
    {
      "id": "prompt.wh105.apply",
      "lessonId": "lesson.russia.land-empire",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Two hunters each hand over a sable skin. What would you ask to learn which hunter was paying yasak? Use the story to explain in one or two sentences.",
      "hint": "Look again at “A price for peace”. I would ask whether the hunter…",
      "explanation": "Ask whether the hunter could refuse the deal or had to make a yearly payment under threat."
    }
  ],
  "cards": [
    {
      "id": "card.wh105.story",
      "title": "Beketov’s fur tally",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1550,
        "endYear": 1800,
        "display": "c. 1550–1800 CE",
        "approximate": true
      },
      "place": "The Lena River in Siberia",
      "significance": "One commander’s report links Russia’s expansion across Siberia to the price families paid for a distant ruler’s demand for fur.",
      "revealTitle": "Beketov’s fur tally",
      "revealBody": "Officials sometimes gave out axes after collecting tribute. A hunter could come home with a useful gift and still owe the tsar another payment next year.",
      "depictionLabel": "Reconstruction · Beketov’s fur tally",
      "facts": [
        "Beketov’s expedition set out with a year’s supplies and lasted two and a half years.",
        "Packers often pressed forty pelts between two boards.",
        "A single sable coat could take forty to fifty skins.",
        "Ineno-Oiun’s first tribute payment was twenty sable pelts."
      ],
      "lessonIds": [
        "lesson.russia.land-empire"
      ],
      "sourceIds": [
        "source.wh105.ref4",
        "source.wh105.ref5",
        "source.wh105.ref3"
      ],
      "mediaId": "media.wh105.hero",
      "unlockLessonId": "lesson.russia.land-empire",
      "recallPrompt": "How could an iron axe end up in a hunter’s hands even if the hunter had no choice about handing over furs?"
    }
  ],
  "media": [
    {
      "id": "media.wh105.hero",
      "locator": mediaLocator('media.wh105.hero'),
      "alt": "A bearded clerk in red lifts a dark pelt from a stack as two Sakha men wait across the table. A river is visible beyond the wooden fort.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Beketov’s fur tally",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh105.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/russia-land-empire.md#image-lifecycle"
    }
  ]
};
