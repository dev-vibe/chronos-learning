import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh79Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.mediterranean.crusades-and-contact",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Crusades and Mediterranean Contact",
      "masthead": "1095–1291 CE",
      "place": "Jerusalem, Fustat in Egypt and Acre",
      "chronology": {
        "startYear": 1095,
        "endYear": 1291,
        "display": "1095–1291 CE",
        "approximate": false
      },
      "significance": "How could people cross the battle lines to bargain while armies were still fighting?",
      "learningOutcome": "Crusading armies seized cities in the name of religion and brought death and captivity to their inhabitants. Survivors, merchants and officials still found reasons to negotiate across the lines.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh79.story1",
          "heading": "A child in a letter",
          "purpose": "Put the reader in the position of someone asked to help a child far away.",
          "modules": [
            {
              "id": "module.wh79.story1",
              "type": "prose",
              "body": "Imagine unfolding a letter in Fustat, a city in Egypt, in the summer of 1100. Your Jewish community has already sent money to help free people taken prisoner in Jerusalem. Now the writers need more.\n\nOne name stands out. Abu Sa’d was a boy of about eight or ten. The writers had already spent a large sum trying to free him. His captors still held him.\n\nHow much more could you spare? The people who had made it out needed help, too.",
              "claimIds": [
                "claim.wh79.story1"
              ],
              "sourceIds": [
                "source.wh79.ref2",
                "source.wh79.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh79.story2",
          "heading": "The capture of Jerusalem",
          "purpose": "Trace the boy’s captivity back to the religious campaign that brought an army to Jerusalem.",
          "modules": [
            {
              "id": "module.wh79.story2",
              "type": "prose",
              "body": "In 1095, Pope Urban II had called on Christians in western Europe to march east and fight for holy places under Muslim rule. Those who joined this armed pilgrimage, now called a [[crusade]], were promised forgiveness for their sins.\n\nFor five weeks in 1099, the army surrounded Jerusalem. An attack with ladders failed. Builders put together a tower that fighters could move up to the city wall. On July 15, crusaders broke in. They killed many Muslim and Jewish residents and took others prisoner.",
              "claimIds": [
                "claim.wh79.story2"
              ],
              "sourceIds": [
                "source.wh79.ref1",
                "source.wh79.ref2",
                "source.wh79.ref3",
                "source.wh79.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh79.story3",
          "heading": "Different news of the conquest",
          "purpose": "Compare what mattered to a writer celebrating victory with what mattered to people trying to free prisoners.",
          "modules": [
            {
              "id": "module.wh79.story3",
              "type": "prose",
              "body": "In his history of the campaign, the Christian writer Fulcher of Chartres tells how the attackers turned two beams from the city’s defenses into a bridge from their tower to the wall. He saw God’s help in that lucky break. He also described the killing that followed as people fled through narrow streets.\n\nThe writers of the letter to Fustat had other questions. Who had survived? Who held the prisoners? What would the captors accept as ransom, the payment they demanded to set someone free?",
              "claimIds": [
                "claim.wh79.story3"
              ],
              "sourceIds": [
                "source.wh79.ref1",
                "source.wh79.ref2",
                "source.wh79.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh79.story4",
          "heading": "Merchants arrive at Acre",
          "purpose": "Show how merchants and officials could do business across religious and political boundaries during wartime.",
          "modules": [
            {
              "id": "module.wh79.story4",
              "type": "prose",
              "body": "In 1184, a Muslim traveler named Ibn Jubayr arrived in Acre, a port on the eastern Mediterranean under Christian rule. Ships met caravans there. The streets were so crowded, he wrote, that it was hard to find room for a foot.\n\nAt the customs house, merchants put down their goods and lodged upstairs. Ibn Jubayr saw Christian clerks at the door who spoke and wrote Arabic. They could ask Arabic-speaking traders what they carried and record the answers. Taxes on trade gave rulers on both sides a reason to let merchants through.",
              "claimIds": [
                "claim.wh79.story4"
              ],
              "sourceIds": [
                "source.wh79.ref3",
                "source.wh79.ref4"
              ]
            },
            {
              "id": "module.wh79.evidence",
              "type": "knowledge",
              "eyebrow": "Two payments, one mixed-up label",
              "title": "Two payments, one mixed-up label",
              "body": "Imagine you’re checking this draft museum label, “When crusaders entered Jerusalem, people fled through the streets, paid a tax and traveled safely to Acre.” Use the three records to find where the label goes wrong. What kind of payment belongs in the story of Jerusalem?",
              "items": [
                {
                  "label": "Fulcher’s history · Jerusalem, 1099",
                  "detail": "When a crusader banner appeared on the wall, people ran through the city. Armed men pursued them."
                },
                {
                  "label": "Appeal to Fustat · 1100",
                  "detail": "The writers reported that a few captives escaped. Most of the freed prisoners they described had someone pay for their release."
                },
                {
                  "label": "Ibn Jubayr’s travels · 1184",
                  "detail": "Muslim merchants traveled from Damascus to Acre. Ibn Jubayr described travelers paying a tax to cross Christian territory in safety."
                }
              ],
              "sourceIds": [
                "source.wh79.ref1",
                "source.wh79.ref2",
                "source.wh79.ref3"
              ],
              "claimIds": [
                "claim.wh79.clue1",
                "claim.wh79.clue2",
                "claim.wh79.clue3",
                "claim.wh79.finding"
              ]
            },
            {
              "id": "module.wh79.finding",
              "type": "prose",
              "body": "Stop the label after “streets.” The tax comes from a merchant route out of Damascus 85 years later. For Jerusalem, the letter gives us a different ending. Some survivors were taken captive, and helpers paid ransom to get them out. The records give us no reason to put those survivors on the road to Acre.",
              "sourceIds": [
                "source.wh79.ref1",
                "source.wh79.ref2",
                "source.wh79.ref3"
              ],
              "claimIds": [
                "claim.wh79.clue1",
                "claim.wh79.clue2",
                "claim.wh79.clue3",
                "claim.wh79.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh79.story5",
          "heading": "Different reasons to negotiate",
          "purpose": "Distinguish a merchant’s freedom to travel from the risks facing a captive and those trying to help.",
          "modules": [
            {
              "id": "module.wh79.story5",
              "type": "prose",
              "body": "Fighting continued long after Ibn Jubayr’s visit. In 1291 the crusaders lost Acre, one of their last major ports on the mainland.\n\nA merchant could weigh a tax against the profit from a trip. The people helping Abu Sa’d faced a harder choice. Every coin spent on ransom was one less for food or medicine for those already free. The letter leaves us wondering whether the boy ever joined them.",
              "claimIds": [
                "claim.wh79.story5"
              ],
              "sourceIds": [
                "source.wh79.ref2",
                "source.wh79.ref3",
                "source.wh79.ref4",
                "source.wh79.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh79.think",
          "heading": "Your turn",
          "purpose": "A clerk could discuss cargo with Arabic-speaking traders and write down what they brought.",
          "modules": [
            {
              "id": "module.wh79.think1",
              "type": "prompt",
              "promptId": "prompt.wh79.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh79.think2",
              "type": "prompt",
              "promptId": "prompt.wh79.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh79.word1",
          "label": "crusade",
          "kind": "word",
          "primarySectionId": "section.wh79.story2",
          "definition": "A campaign called for by the pope that participants undertook as a religious duty.",
          "gloss": "armed religious expedition",
          "featured": true,
          "claimIds": [
            "claim.wh79.story2"
          ],
          "sourceIds": [
            "source.wh79.ref1",
            "source.wh79.ref2",
            "source.wh79.ref3",
            "source.wh79.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh79.story1",
        "section.wh79.story2",
        "section.wh79.story3",
        "section.wh79.story4",
        "section.wh79.story5",
        "section.wh79.think"
      ],
      "claimIds": [
        "claim.wh79.story1",
        "claim.wh79.story2",
        "claim.wh79.story3",
        "claim.wh79.story4",
        "claim.wh79.story5",
        "claim.wh79.clue1",
        "claim.wh79.clue2",
        "claim.wh79.clue3",
        "claim.wh79.finding"
      ],
      "sourceIds": [
        "source.wh79.ref2",
        "source.wh79.ref5",
        "source.wh79.ref1",
        "source.wh79.ref3",
        "source.wh79.ref4"
      ],
      "mediaIds": [
        "media.wh79.hero"
      ],
      "promptIds": [
        "prompt.wh79.read",
        "prompt.wh79.apply"
      ],
      "heroMediaId": "media.wh79.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined reader in Fustat, Egypt, unfolds the appeal of 1100 for help freeing captives from Jerusalem."
    }
  ],
  "claims": [
    {
      "id": "claim.wh79.story1",
      "statement": "A letter to the Jews of Fustat in 1100 named Abu Sa’d among those still in captivity after the conquest of Jerusalem.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh79.ref2",
        "source.wh79.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh79.story2",
      "statement": "Crusaders captured Jerusalem on July 15, 1099, after a siege lasting five weeks.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh79.ref1",
        "source.wh79.ref2",
        "source.wh79.ref3",
        "source.wh79.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh79.story3",
      "statement": "Fulcher of Chartres celebrated the crusaders’ entry into Jerusalem in the same account in which he described the killing of people fleeing the attackers.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh79.ref1",
        "source.wh79.ref2",
        "source.wh79.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh79.story4",
      "statement": "In 1184 Ibn Jubayr reported that Christian customs clerks at Acre spoke and wrote Arabic.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh79.ref3",
        "source.wh79.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh79.story5",
      "statement": "Crusaders lost control of Acre in 1291.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh79.ref2",
        "source.wh79.ref3",
        "source.wh79.ref4",
        "source.wh79.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh79.clue1",
      "statement": "Fulcher’s history · Jerusalem, 1099 — When a crusader banner appeared on the wall, people ran through the city. Armed men pursued them.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh79.ref1",
        "source.wh79.ref2",
        "source.wh79.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh79.clue2",
      "statement": "Appeal to Fustat · 1100 — The writers reported that a few captives escaped. Most of the freed prisoners they described had someone pay for their release.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh79.ref1",
        "source.wh79.ref2",
        "source.wh79.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh79.clue3",
      "statement": "Ibn Jubayr’s travels · 1184 — Muslim merchants traveled from Damascus to Acre. Ibn Jubayr described travelers paying a tax to cross Christian territory in safety.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh79.ref1",
        "source.wh79.ref2",
        "source.wh79.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh79.finding",
      "statement": "Stop the label after “streets.” The tax comes from a merchant route out of Damascus 85 years later. For Jerusalem, the letter gives us a different ending. Some survivors were taken captive, and helpers paid ransom to get them out. The records give us no reason to put those survivors on the road to Acre.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh79.ref1",
        "source.wh79.ref2",
        "source.wh79.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh79.ref1",
      "title": "The Capture of Jerusalem, 1099",
      "publisher": "Fordham Medieval Sourcebook",
      "url": "https://sourcebooks.fordham.edu/source/fulk2.asp",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Chapter 27, from the failed ladder attack to the pursuit through the streets. Fulcher credits divine aid, describes the siege tower and bridge, and celebrates the attackers while reporting the killing of civilians. His account supplies a perspective on the battle, without establishing his presence there.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh79.ref2",
      "title": "Letter on the Capture of Jerusalem | Posen Library",
      "publisher": "Posen Library",
      "url": "https://www.posenlibrary.com/entry/letter-capture-jerusalem",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Introduction and passage on Abu Sa’d in the translation by Amir Ashur and Benjamin Outhwaite. The appeal to Fustat gives an approximate age, reports an exchange secondhand and says money had already been spent. The final paragraphs list costs for transport, provisions, guards and care, and give a customary ransom for three prisoners.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh79.ref3",
      "title": "Ibn Jubayr, Le commerce dans les États latins d’Orient",
      "publisher": "Nathan, French translation",
      "url": "https://lequintrec.nathan.fr/9782091728278/download/ch02_73_textes_1.pdf#page=15",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Document 5, textbook p. 85, PDF p. 15. Ibn Jubayr describes Muslim traders on the Damascus–Acre route, taxes on both sides, Arabic-speaking Christian clerks and upstairs lodging at the customs house in 1184. The lesson on textbook pp. 78–79 explains the armed pilgrimage and promise of forgiveness.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh79.ref4",
      "title": "The Crusades (1095–1291)",
      "publisher": "Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/the-crusades-1095-1291",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. ‘The First Crusade’ places Urban II’s call in 1095 and dates the fall of Jerusalem after five weeks of siege. ‘Second and Third Crusade’ discusses Ibn Jubayr’s account of travel during hostilities. ‘Later Crusades’ records the loss of Acre in 1291.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh79.ref5",
      "title": "Princeton Geniza Project, Letter T-S 10J5.6 + T-S 20.113",
      "publisher": "Princeton Geniza Project, Letter T-S 10J5.6 + T-S 20.113",
      "url": "https://geniza.princeton.edu/en/documents/1560/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Document 1560, description and first lines of the recto. The writers acknowledge an earlier donation from Fustat and seek further help. The catalogue dates the appeal to summer 1100 and describes the cost of caring for people after release."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh79.read",
      "lessonId": "lesson.mediterranean.crusades-and-contact",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did the writers of the letter ask people in Egypt for money?",
      "hint": "Look again at “Different news of the conquest”.",
      "explanation": "The captors wanted payment before they would release people.",
      "options": [
        {
          "label": "They hoped to buy the freedom of people held captive.",
          "feedback": "The captors wanted payment before they would release people.",
          "id": "option.wh79.choice1"
        },
        {
          "label": "They wanted to unload goods at the port of Acre.",
          "feedback": "Look again at “Different news of the conquest”. What did the helpers have to learn about the people still being held?",
          "id": "option.wh79.choice2"
        },
        {
          "label": "They needed to pay soldiers to attack Jerusalem.",
          "feedback": "Look again at “Different news of the conquest”. What did the helpers have to learn about the people still being held?",
          "id": "option.wh79.choice3"
        }
      ],
      "bestOptionId": "option.wh79.choice1"
    },
    {
      "id": "prompt.wh79.apply",
      "lessonId": "lesson.mediterranean.crusades-and-contact",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a merchant in Acre wants to hire someone who can speak and write Arabic. Why could that help even under Christian rule?",
      "hint": "Look again at “Merchants arrive at Acre”. Think about the people arriving with goods.",
      "explanation": "A clerk could discuss cargo with Arabic-speaking traders and write down what they brought."
    }
  ],
  "cards": [
    {
      "id": "card.wh79.story",
      "title": "The letter to Fustat",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1095,
        "endYear": 1291,
        "display": "1095–1291 CE",
        "approximate": false
      },
      "place": "Jerusalem, Fustat in Egypt and Acre",
      "significance": "A list of expenses shows what it took to help a person reach safety even after a captor agreed to let them go.",
      "revealTitle": "The letter to Fustat",
      "revealBody": "A man helping a group of freed prisoners borrowed money in his own name. He needed to pay camel drivers, feed the travelers and hire guards for the road.",
      "depictionLabel": "Reconstruction · The letter to Fustat",
      "facts": [
        "In 1100 the writers appealed to the Jewish community of Fustat in Egypt.",
        "The writers acknowledged money that donors had already sent.",
        "They put the usual ransom for three Jewish prisoners at 100 dinars.",
        "They also had to find medicine and clothing for survivors."
      ],
      "lessonIds": [
        "lesson.mediterranean.crusades-and-contact"
      ],
      "sourceIds": [
        "source.wh79.ref2",
        "source.wh79.ref5",
        "source.wh79.ref1",
        "source.wh79.ref3",
        "source.wh79.ref4"
      ],
      "mediaId": "media.wh79.hero",
      "unlockLessonId": "lesson.mediterranean.crusades-and-contact",
      "recallPrompt": "Why would a letter about freeing prisoners mention the cost of hiring camel drivers?"
    }
  ],
  "media": [
    {
      "id": "media.wh79.hero",
      "locator": mediaLocator('media.wh79.hero'),
      "alt": "A man in a white turban and blue robe smooths a creased letter beside three coins and an open purse. Sunlight falls across the page.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The letter to Fustat",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh79.ref2",
        "source.wh79.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/mediterranean-crusades-and-contact.md#image-lifecycle"
    }
  ]
};
