import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh140Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.asia.empire-and-resistance",
      "status": "draft",
      "legacyAliases": [],
      "title": "Asian Empires, Reform, and Resistance",
      "masthead": "c. 1880–1914 CE",
      "place": "Manila, northern China and Bengal",
      "chronology": {
        "startYear": 1880,
        "endYear": 1914,
        "display": "c. 1880–1914 CE",
        "approximate": true
      },
      "significance": "When an empire held the power, what could people do besides ask it to change?",
      "learningOutcome": "Imperial pressure could push people toward very different strategies. Some organized for independence, some used their buying power and some tried to change the state from inside.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh140.story1",
          "heading": "An arrest in Manila",
          "purpose": "Introduce the risk of organizing in the Philippines under Spanish rule.",
          "modules": [
            {
              "id": "module.wh140.story1",
              "type": "prose",
              "body": "Imagine carrying a bundle of newspapers down a crowded street in Manila in March 1896. You want strangers to read them. How do you keep the Spanish authorities from tracing them back to the printers?\n\nNearly four years earlier, Andrés Bonifacio had seen how quickly the authorities could stop an organizer. On July 3, 1892, José Rizal founded La Liga Filipina to defend Filipinos against injustice and improve education. Bonifacio was among the first to join. On July 6, the Spanish arrested Rizal.",
              "claimIds": [
                "claim.wh140.story1"
              ],
              "sourceIds": [
                "source.wh140.ref1",
                "source.wh140.ref4",
                "source.wh140.ref5",
                "source.wh140.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh140.story2",
          "heading": "A society in secret",
          "purpose": "Explore why people seeking independence needed both secrecy and publicity.",
          "modules": [
            {
              "id": "module.wh140.story2",
              "type": "prose",
              "body": "That July, Bonifacio helped found the Katipunan, a secret society ready to fight for Philippine independence. It welcomed farmers as well as members of the middle class. But how could a secret society spread the word?\n\nIn March 1896, readers began passing around its newspaper, Kalayaan. Anyone checking where it came from would find the name of a city in Japan, Yokohama. The printers had set a false trail. Their press was in Manila. Spanish authorities eventually seized the second issue while it was still in preparation.",
              "claimIds": [
                "claim.wh140.story2"
              ],
              "sourceIds": [
                "source.wh140.ref1",
                "source.wh140.ref6",
                "source.wh140.ref7"
              ]
            }
          ]
        },
        {
          "id": "section.wh140.story3",
          "heading": "An emperor orders change",
          "purpose": "Show how the Qing court used its authority to seek reforms under foreign pressure.",
          "modules": [
            {
              "id": "module.wh140.story3",
              "type": "prose",
              "body": "In northern China, foreign armies occupied Beijing in 1900 during the Boxer uprising against foreign influence. The Qing court fled the capital but still ruled an empire of its own.\n\nIn January 1901, a call for change came from the court itself. Empress Dowager Cixi had pushed reformers out of power just three years earlier. Now she backed an imperial order asking officials to compare Chinese and Western ways of running schools, testing candidates for government jobs and organizing armies. To persuade officials who valued tradition, the order began with a lesson from ancient books.",
              "claimIds": [
                "claim.wh140.story3"
              ],
              "sourceIds": [
                "source.wh140.ref2",
                "source.wh140.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh140.story4",
          "heading": "A purchase becomes a protest",
          "purpose": "Explain how a shared choice at the cloth counter could put pressure on British interests.",
          "modules": [
            {
              "id": "module.wh140.story4",
              "type": "prose",
              "body": "In British India, officials announced plans in 1905 to divide the province of Bengal. Opponents feared that separating Bengali speakers would weaken their political voice.\n\nAt a meeting in Calcutta that August, protesters agreed to a [[boycott]] until the British withdrew the plan. Imagine a shopkeeper unrolling two lengths of cotton. You could turn down the cloth from Britain and buy cloth woven locally. If enough shoppers did the same, British sellers would lose customers and have a reason to press their government to change course.",
              "claimIds": [
                "claim.wh140.story4"
              ],
              "sourceIds": [
                "source.wh140.ref3"
              ]
            },
            {
              "id": "module.wh140.evidence",
              "type": "knowledge",
              "eyebrow": "The missing names",
              "title": "The missing names",
              "body": "Suppose no one could tell who sent each message. Match the three clues to three results. One order loses its authority. One group gains protection. One pledge still works if enough people keep it. Which is which?",
              "items": [
                {
                  "label": "A · Qing edict, opening and instructions retold",
                  "detail": "Some ideas of right and wrong last forever. Ways of governing change. The ancient books tell us that even early rulers dropped some rules and added others. The order then asks governors to examine how other countries run their schools."
                },
                {
                  "label": "B · The Manila newspaper",
                  "detail": "The Katipunan had a press and wanted new supporters. Its newspaper gave readers a place of publication far across the sea."
                },
                {
                  "label": "C · The Calcutta pledge",
                  "detail": "People at the meeting agreed to stop buying British goods until the government withdrew its decision to divide Bengal."
                }
              ],
              "sourceIds": [
                "source.wh140.ref1",
                "source.wh140.ref2",
                "source.wh140.ref3",
                "source.wh140.ref6",
                "source.wh140.ref7"
              ],
              "claimIds": [
                "claim.wh140.clue1",
                "claim.wh140.clue2",
                "claim.wh140.clue3",
                "claim.wh140.finding"
              ]
            },
            {
              "id": "module.wh140.finding",
              "type": "prose",
              "body": "A loses authority. Ancient books could persuade a governor that reform respected tradition, but only the court could issue this imperial order. B gains protection. Readers could pass on the paper without knowing who printed it. C could still work. Shoppers could agree on what to leave on the shelf without knowing who first proposed the pledge.",
              "sourceIds": [
                "source.wh140.ref1",
                "source.wh140.ref2",
                "source.wh140.ref3",
                "source.wh140.ref6",
                "source.wh140.ref7"
              ],
              "claimIds": [
                "claim.wh140.clue1",
                "claim.wh140.clue2",
                "claim.wh140.clue3",
                "claim.wh140.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh140.story5",
          "heading": "Neighbors who disagreed",
          "purpose": "Test what a successful protest might cost someone who welcomed the new province.",
          "modules": [
            {
              "id": "module.wh140.story5",
              "type": "prose",
              "body": "The division went ahead in October. Dhaka became the capital of the new province of Eastern Bengal and Assam. Some people in the east had long felt overlooked by officials in Calcutta. Now government offices would be closer to home.\n\nThe debate split one Muslim family in Dhaka. Khwaja Salimullah welcomed the division. His brother Khwaja Atiqullah led meetings against it.\n\nGo back to the cloth shop. Suppose someone in your family hopes for a job in a new office. Would you join a protest that might make that office disappear?",
              "claimIds": [
                "claim.wh140.story5"
              ],
              "sourceIds": [
                "source.wh140.ref3",
                "source.wh140.ref9"
              ]
            }
          ]
        },
        {
          "id": "section.wh140.think",
          "heading": "Your turn",
          "purpose": "A successful boycott might reverse the division that I hoped would help my town.",
          "modules": [
            {
              "id": "module.wh140.think1",
              "type": "prompt",
              "promptId": "prompt.wh140.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh140.think2",
              "type": "prompt",
              "promptId": "prompt.wh140.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh140.word1",
          "label": "boycott",
          "kind": "word",
          "primarySectionId": "section.wh140.story4",
          "definition": "People agree to stop buying certain goods to put pressure on those who sell them or make decisions.",
          "gloss": "organized refusal to buy",
          "featured": true,
          "claimIds": [
            "claim.wh140.story4"
          ],
          "sourceIds": [
            "source.wh140.ref3"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh140.story1",
        "section.wh140.story2",
        "section.wh140.story3",
        "section.wh140.story4",
        "section.wh140.story5",
        "section.wh140.think"
      ],
      "claimIds": [
        "claim.wh140.story1",
        "claim.wh140.story2",
        "claim.wh140.story3",
        "claim.wh140.story4",
        "claim.wh140.story5",
        "claim.wh140.clue1",
        "claim.wh140.clue2",
        "claim.wh140.clue3",
        "claim.wh140.finding"
      ],
      "sourceIds": [
        "source.wh140.ref1",
        "source.wh140.ref4",
        "source.wh140.ref5",
        "source.wh140.ref6",
        "source.wh140.ref7",
        "source.wh140.ref2",
        "source.wh140.ref8",
        "source.wh140.ref3",
        "source.wh140.ref9"
      ],
      "mediaIds": [
        "media.wh140.hero"
      ],
      "promptIds": [
        "prompt.wh140.read",
        "prompt.wh140.apply"
      ],
      "heroMediaId": "media.wh140.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined organizer carries copies of Kalayaan through Spanish-ruled Manila in March 1896."
    }
  ],
  "claims": [
    {
      "id": "claim.wh140.story1",
      "statement": "Spanish authorities arrested José Rizal three days after he founded La Liga Filipina in Manila in July 1892.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref1",
        "source.wh140.ref4",
        "source.wh140.ref5",
        "source.wh140.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.story2",
      "statement": "The Katipunan’s newspaper named Yokohama as its place of publication even though printers produced it in Manila.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref1",
        "source.wh140.ref6",
        "source.wh140.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.story3",
      "statement": "The Qing reform edict of January 1901 called on officials to compare Chinese and Western ways of governing.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref2",
        "source.wh140.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.story4",
      "statement": "A meeting in Calcutta on August 7, 1905, endorsed a boycott of British goods to oppose the partition of Bengal.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.story5",
      "statement": "In Dhaka, Khwaja Salimullah supported the 1905 partition while Khwaja Atiqullah led meetings against it.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref3",
        "source.wh140.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.clue1",
      "statement": "A · Qing edict, opening and instructions retold — Some ideas of right and wrong last forever. Ways of governing change. The ancient books tell us that even early rulers dropped some rules and added others. The order then asks governors to examine how other countries run their schools.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref1",
        "source.wh140.ref2",
        "source.wh140.ref3",
        "source.wh140.ref6",
        "source.wh140.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.clue2",
      "statement": "B · The Manila newspaper — The Katipunan had a press and wanted new supporters. Its newspaper gave readers a place of publication far across the sea.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref1",
        "source.wh140.ref2",
        "source.wh140.ref3",
        "source.wh140.ref6",
        "source.wh140.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.clue3",
      "statement": "C · The Calcutta pledge — People at the meeting agreed to stop buying British goods until the government withdrew its decision to divide Bengal.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref1",
        "source.wh140.ref2",
        "source.wh140.ref3",
        "source.wh140.ref6",
        "source.wh140.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh140.finding",
      "statement": "A loses authority. Ancient books could persuade a governor that reform respected tradition, but only the court could issue this imperial order. B gains protection. Readers could pass on the paper without knowing who printed it. C could still work. Shoppers could agree on what to leave on the shelf without knowing who first proposed the pledge.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh140.ref1",
        "source.wh140.ref2",
        "source.wh140.ref3",
        "source.wh140.ref6",
        "source.wh140.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh140.ref1",
      "title": "Andrés Bonifacio, World of 1898",
      "publisher": "Library of Congress",
      "url": "https://guides.loc.gov/world-of-1898/andres-bonifacio",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Library of Congress, first two biographical paragraphs. Bonifacio joined the Liga early, then helped form the Katipunan in July 1892. Its members crossed class lines and sought independence through revolution.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh140.ref2",
      "title": "Reform Edict of the Qing Imperial Government (January 29, 1901)",
      "publisher": "Columbia University, Asia for Educators",
      "url": "https://afe.easia.columbia.edu/main_pop/ps/ps_china-qing-reform-edict-1901.htm",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Columbia University, Asia for Educators. Introduction on Cixi’s 1898 and 1901 decisions. Longer Selection, opening paragraph on moral principles and the classics, then the call to governors and ministries to compare schools, examinations and military systems.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh140.ref3",
      "title": "Partition of Bengal, 1905 - Banglapedia",
      "publisher": "Banglapedia, Asiatic Society of Bangladesh",
      "url": "https://en.banglapedia.org/index.php?title=Partition_of_Bengal%2C_1905",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Banglapedia, opening account of eastern districts and Dhaka’s new role, July announcement and October partition, August 7 Calcutta resolution, Swadeshi cottons and the divergent responses among Bengali Muslims.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh140.ref4",
      "title": "La Liga Filipina",
      "publisher": "La Liga Filipina",
      "url": "https://philhistoricsites.nhcp.gov.ph/registry_database/la-liga-filipina/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. National Historical Commission of the Philippines, 2015 Tondo marker, first paragraph. Rizal founded the league in Manila on July 3, 1892. Its aims included education and protection against injustice."
    },
    {
      "id": "source.wh140.ref5",
      "title": "Jose Protacio Rizal (1861–1896)",
      "publisher": "Jose Protacio Rizal (1861–1896)",
      "url": "https://philhistoricsites.nhcp.gov.ph/registry_database/jose-protacio-rizal-1861-1896/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. National Historical Commission of the Philippines registry, 2000 biographical marker. Dates Rizal’s arrest to July 6, 1892, and identifies the Liga’s defense of Filipino rights."
    },
    {
      "id": "source.wh140.ref6",
      "title": "Where “Ang Kalayaan” Was Printed",
      "publisher": "Where “Ang Kalayaan” Was Printed",
      "url": "https://philhistoricsites.nhcp.gov.ph/registry_database/where-ang-kalayaan-was-printed/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Philippines Historical Committee, San Nicolas marker (1941), location and inscription. Names the two Manila printers, explains the Yokohama misdirection, distinguishes the January issue date from March circulation and records seizure of the unfinished second issue."
    },
    {
      "id": "source.wh140.ref7",
      "title": "Candido Iban (1863–1897)",
      "publisher": "Candido Iban (1863–1897)",
      "url": "https://philhistoricsites.nhcp.gov.ph/registry_database/candido-iban-1863-1897/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. National Historical Commission of the Philippines, 2013 Malinao marker. The passage naming Francisco del Castillo identifies Kalayaan as the Katipunan’s newspaper and credits the two men with helping fund the press."
    },
    {
      "id": "source.wh140.ref8",
      "title": "The Boxer Rebellion",
      "publisher": "The Boxer Rebellion",
      "url": "https://www.nam.ac.uk/explore/boxer-rebellion",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. National Army Museum, opening account of foreign influence in northern China and sections “Forbidden City” and “Spoils” on the Qing court’s flight and the foreign occupation of Beijing in 1900."
    },
    {
      "id": "source.wh140.ref9",
      "title": "Atiqullah, Khwaja",
      "publisher": "Atiqullah, Khwaja",
      "url": "https://en.banglapedia.org/index.php/Atiqullah,_Khwaja",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Sufia Ahmed, Banglapedia, paragraphs on the Indian National Congress and 1906 meetings. Records Salimullah’s support for partition and Atiqullah’s opposition in Dhaka. The later discussion of education shows that opinions could change."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh140.read",
      "lessonId": "lesson.asia.empire-and-resistance",
      "kind": "supported-selection",
      "required": true,
      "question": "How could a shopper join the campaign against dividing Bengal?",
      "hint": "Look again at “A purchase becomes a protest”.",
      "explanation": "By refusing imports, buyers could put pressure on businesses that sold British goods.",
      "options": [
        {
          "label": "Choose locally made cloth instead of British imports.",
          "feedback": "By refusing imports, buyers could put pressure on businesses that sold British goods.",
          "id": "option.wh140.choice1"
        },
        {
          "label": "Buy imported cloth from a different British shop.",
          "feedback": "Look again at “A purchase becomes a protest”. Which customers did British sellers stand to lose?",
          "id": "option.wh140.choice2"
        },
        {
          "label": "Move to a town inside the new eastern province.",
          "feedback": "Look again at “A purchase becomes a protest”. Which customers did British sellers stand to lose?",
          "id": "option.wh140.choice3"
        }
      ],
      "bestOptionId": "option.wh140.choice1"
    },
    {
      "id": "prompt.wh140.apply",
      "lessonId": "lesson.asia.empire-and-resistance",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you welcome the new province because government jobs might come to your town. Why might a neighbor struggle to get you to join the boycott?",
      "hint": "Look again at “Neighbors who disagreed”. Think about the change the boycott was meant to undo.",
      "explanation": "A successful boycott might reverse the division that I hoped would help my town."
    }
  ],
  "cards": [
    {
      "id": "card.wh140.story",
      "title": "Kalayaan",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1880,
        "endYear": 1914,
        "display": "c. 1880–1914 CE",
        "approximate": true
      },
      "place": "Manila, northern China and Bengal",
      "significance": "The Katipunan needed its ideas to travel farther than the clues to its printers.",
      "revealTitle": "Kalayaan",
      "revealBody": "Yokohama was a decoy. The Katipunan could reach potential supporters while making its Manila press harder for Spanish officials to trace.",
      "depictionLabel": "Reconstruction · Kalayaan",
      "facts": [
        "Candido Iban and Francisco del Castillo helped pay for the press.",
        "Ulpiano Fernandez and Faustino Duque printed the paper in Manila’s San Nicolas district.",
        "The first issue carried a January 1896 date but began circulating in March.",
        "Spanish authorities seized the second issue before the printers could finish it."
      ],
      "lessonIds": [
        "lesson.asia.empire-and-resistance"
      ],
      "sourceIds": [
        "source.wh140.ref1",
        "source.wh140.ref4",
        "source.wh140.ref5",
        "source.wh140.ref6",
        "source.wh140.ref7",
        "source.wh140.ref2",
        "source.wh140.ref8",
        "source.wh140.ref3",
        "source.wh140.ref9"
      ],
      "mediaId": "media.wh140.hero",
      "unlockLessonId": "lesson.asia.empire-and-resistance",
      "recallPrompt": "Why would a newspaper printed in Manila point readers across the sea to Japan?"
    }
  ],
  "media": [
    {
      "id": "media.wh140.hero",
      "locator": mediaLocator('media.wh140.hero'),
      "alt": "A young man looks over his shoulder, clutching folded papers as he slips past a fruit seller and a horse-drawn carriage.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Kalayaan",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh140.ref1",
        "source.wh140.ref4",
        "source.wh140.ref5",
        "source.wh140.ref6"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/asia-empire-and-resistance.md#image-lifecycle"
    }
  ]
};
