import { mediaLocator } from '../shared/media-locator';
import type { AuthoredContentModule } from '../assemble';

export const wh51Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.africa.aksum-red-sea",
      "status": "draft",
      "legacyAliases": [],
      "title": "Aksum and the Red Sea World",
      "masthead": "c. 100-700 CE",
      "place": "Aksum and Adulis in northeast Africa",
      "chronology": {
        "startYear": 100,
        "endYear": 700,
        "display": "c. 100-700 CE",
        "approximate": true
      },
      "significance": "How could a ruler high in the African hills send a message across the Red Sea?",
      "learningOutcome": "Aksum connected its inland court to sea trade through Adulis. Its rulers put both their authority and a change in royal religion into circulation.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh51.story1",
          "heading": "A king changes his coins",
          "purpose": "Find the change in two designs that both carry Ezana’s portrait.",
          "modules": [
            {
              "id": "module.wh51.story1",
              "type": "prose",
              "body": "Two coins tell a story about Ezana, who ruled the kingdom of Aksum in northeast Africa in the fourth century. Both show the king looking to the right. See if you can spot what changed just above his head.",
              "claimIds": [
                "claim.wh51.story1",
                "claim.wh51.silver",
                "claim.wh51.gold"
              ],
              "sourceIds": [
                "source.wh51.ref1",
                "source.wh51.ref4",
                "source.wh51.ref6",
                "source.wh51.ref7",
                "source.wh51.ref8",
                "source.wh51.ref9",
                "source.wh51.ref12"
              ]
            },
            {
              "id": "module.wh51.coins",
              "type": "evidence",
              "title": "Two coins in Ezana’s name",
              "artifactLabel": "Aksumite silver and gold coins",
              "body": "Each photo shows both sides of one coin. Start with the left half of each photo. Find the top of the king’s head and move your eye up to the rim.",
              "mediaId": "media.wh51.ezana-silver",
              "comparison": {
                "mediaId": "media.wh51.ezana-gold",
                "label": "The later gold design",
                "detail": "Follow the ring of letters around the crown. Can you find the same little sign at the top and bottom?",
                "sourceIds": [
                  "source.wh51.ref7",
                  "source.wh51.ref9",
                  "source.wh51.ref12"
                ]
              },
              "lookHere": [
                {
                  "label": "Silver",
                  "detail": "A round disc sits in the curve of a crescent, like a bead in a tiny bowl.",
                  "sourceIds": [
                    "source.wh51.ref6",
                    "source.wh51.ref8",
                    "source.wh51.ref12"
                  ]
                },
                {
                  "label": "Gold",
                  "detail": "A cross takes their place. Another cross sits below the king’s portrait, between the letters.",
                  "sourceIds": [
                    "source.wh51.ref7",
                    "source.wh51.ref9",
                    "source.wh51.ref12"
                  ]
                }
              ],
              "scaleNote": "The coins are enlarged by different amounts. The gold one is only 17 millimeters across.",
              "claimIds": [
                "claim.wh51.silver",
                "claim.wh51.gold"
              ],
              "sourceIds": [
                "source.wh51.ref6",
                "source.wh51.ref7",
                "source.wh51.ref8",
                "source.wh51.ref9",
                "source.wh51.ref12"
              ]
            }
          ]
        },
        {
          "id": "section.wh51.story2",
          "heading": "The road to the sea",
          "purpose": "Distinguish the highland capital from its port and trace the ivory route in reverse.",
          "modules": [
            {
              "id": "module.wh51.story2",
              "type": "prose",
              "body": "Ezana ruled from Aksum, high in the hills of what is now northern Ethiopia. Down by the Red Sea, in present-day Eritrea, lay the [[port]] of Adulis. The town itself stood a little way back from the water.\n\nHow far apart were they? Centuries before Ezana, a guide for merchants counted three days from Adulis to an ivory market called Koloe, then five more to Aksum. Now turn that journey around. That’s the way the guide says ivory traveled, down from Aksum to Adulis.",
              "claimIds": [
                "claim.wh51.story2",
                "claim.wh51.road"
              ],
              "sourceIds": [
                "source.wh51.ref3",
                "source.wh51.ref4",
                "source.wh51.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh51.story3",
          "heading": "Cargo at Adulis",
          "purpose": "Follow a bulky export and two imports through the same port.",
          "modules": [
            {
              "id": "module.wh51.story3",
              "type": "prose",
              "body": "At Adulis, the long overland journey ended. Traders could load the heavy elephant tusks onto ships bound for other Red Sea ports.\n\nWhat came back? The merchants’ guide lists small amounts of wine and olive oil, and plain clothes at modest prices. Sailors linked Adulis to ports in Egypt and, beyond the Red Sea, to the Indian Ocean trade with India.",
              "claimIds": [
                "claim.wh51.road",
                "claim.wh51.story3"
              ],
              "sourceIds": [
                "source.wh51.ref3",
                "source.wh51.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh51.story4",
          "heading": "A message from Aksum",
          "purpose": "Connect the royal portrait, Greek words and Christian crosses to people handling money far from court.",
          "modules": [
            {
              "id": "module.wh51.story4",
              "type": "prose",
              "body": "A trader could carry something much smaller than a tusk. Think of the gold coin. Its Greek letters gave the king’s name. Even someone who couldn’t read them could see the crowned head and the crosses.\n\nEzana became a Christian in the fourth century. The cross on his coins carried news of that change from hand to hand. The gold coin in the photo may even have been made in Ezana’s name after he died.\n\nWhat about the person who spent the coin? We know which faith the king chose. A cross on someone’s money can’t tell us what that person believed.",
              "claimIds": [
                "claim.wh51.gold",
                "claim.wh51.christian",
                "claim.wh51.dating",
                "claim.wh51.story4",
                "claim.wh51.carriers",
                "claim.wh51.belief"
              ],
              "sourceIds": [
                "source.wh51.ref1",
                "source.wh51.ref2",
                "source.wh51.ref4",
                "source.wh51.ref5",
                "source.wh51.ref7",
                "source.wh51.ref9",
                "source.wh51.ref10",
                "source.wh51.ref12"
              ]
            }
          ]
        },
        {
          "id": "section.wh51.story5",
          "heading": "Another ruler in gold",
          "purpose": "Test the idea that coins reached Arabia against a real find and distinguish it from the photographs.",
          "modules": [
            {
              "id": "module.wh51.story5",
              "type": "prose",
              "body": "In the fifth century another king of Aksum, Ebana, put his portrait on gold coins. See what you recognize from Ezana’s gold coin.",
              "claimIds": [
                "claim.wh51.story5"
              ],
              "sourceIds": [
                "source.wh51.ref3",
                "source.wh51.ref11",
                "source.wh51.ref12"
              ]
            },
            {
              "id": "module.wh51.ebana",
              "type": "evidence",
              "title": "Ebana’s gold coin",
              "artifactLabel": "Gold coin of Ebana, fifth century",
              "body": "Look for the two curved stalks of grain framing the king’s face. Ezana’s gold coin has them too. On the other side, shown at right, Ebana wears a headcloth instead of a crown.",
              "mediaId": "media.wh51.ebana-gold",
              "scaleNote": "This photo shows both sides of one coin for comparison. We don’t know where this particular coin was found.",
              "claimIds": [
                "claim.wh51.gold",
                "claim.wh51.story5"
              ],
              "sourceIds": [
                "source.wh51.ref3",
                "source.wh51.ref7",
                "source.wh51.ref9",
                "source.wh51.ref11",
                "source.wh51.ref12"
              ]
            },
            {
              "id": "module.wh51.find",
              "type": "prose",
              "body": "Did money like this really get across the Red Sea? At a place called al-Madhāriba in Yemen, on the Arabian side, people found hundreds of Aksumite gold coins together. Researchers counted 26 in Ezana’s name and more than 500 in Ebana’s.\n\nA merchant sailing from Adulis could have carried coins like these. The find tells us where the money ended up. We still don’t know who took it there.",
              "claimIds": [
                "claim.wh51.carriers",
                "claim.wh51.yemen"
              ],
              "sourceIds": [
                "source.wh51.ref5",
                "source.wh51.ref10",
                "source.wh51.ref12"
              ]
            }
          ]
        },
        {
          "id": "section.wh51.think",
          "heading": "Your turn",
          "purpose": "Identify the change on the coins and explain how a buyer across the sea might recognize a king’s portrait.",
          "modules": [
            {
              "id": "module.wh51.think1",
              "type": "prompt",
              "promptId": "prompt.wh51.read",
              "claimIds": [
                "claim.wh51.silver",
                "claim.wh51.gold",
                "claim.wh51.christian"
              ],
              "sourceIds": [
                "source.wh51.ref1",
                "source.wh51.ref2",
                "source.wh51.ref4",
                "source.wh51.ref6",
                "source.wh51.ref7",
                "source.wh51.ref8",
                "source.wh51.ref9",
                "source.wh51.ref12"
              ]
            },
            {
              "id": "module.wh51.think2",
              "type": "prompt",
              "promptId": "prompt.wh51.apply",
              "claimIds": [
                "claim.wh51.story2",
                "claim.wh51.story3",
                "claim.wh51.story4",
                "claim.wh51.carriers",
                "claim.wh51.yemen"
              ],
              "sourceIds": [
                "source.wh51.ref3",
                "source.wh51.ref4",
                "source.wh51.ref5",
                "source.wh51.ref7",
                "source.wh51.ref10",
                "source.wh51.ref12"
              ]
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh51.word1",
          "label": "port",
          "kind": "word",
          "primarySectionId": "section.wh51.story2",
          "definition": "A place on the coast where ships load and unload people and goods.",
          "gloss": "harbor for trading ships",
          "featured": true,
          "claimIds": [
            "claim.wh51.story2"
          ],
          "sourceIds": [
            "source.wh51.ref3",
            "source.wh51.ref4",
            "source.wh51.ref5"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh51.story1",
        "section.wh51.story2",
        "section.wh51.story3",
        "section.wh51.story4",
        "section.wh51.story5",
        "section.wh51.think"
      ],
      "claimIds": [
        "claim.wh51.story1",
        "claim.wh51.silver",
        "claim.wh51.gold",
        "claim.wh51.christian",
        "claim.wh51.dating",
        "claim.wh51.story2",
        "claim.wh51.road",
        "claim.wh51.story3",
        "claim.wh51.story4",
        "claim.wh51.carriers",
        "claim.wh51.story5",
        "claim.wh51.yemen",
        "claim.wh51.belief"
      ],
      "sourceIds": [
        "source.wh51.ref1",
        "source.wh51.ref2",
        "source.wh51.ref3",
        "source.wh51.ref4",
        "source.wh51.ref5",
        "source.wh51.ref6",
        "source.wh51.ref7",
        "source.wh51.ref8",
        "source.wh51.ref9",
        "source.wh51.ref10",
        "source.wh51.ref11",
        "source.wh51.ref12"
      ],
      "mediaIds": [
        "media.wh51.anchorage",
        "media.wh51.ezana-silver",
        "media.wh51.ezana-gold",
        "media.wh51.ebana-gold"
      ],
      "promptIds": [
        "prompt.wh51.read",
        "prompt.wh51.apply"
      ],
      "heroMediaId": "media.wh51.anchorage",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "Aksumite coins survive. The artist imagined a trader examining one near Adulis and the boats waiting offshore."
    }
  ],
  "claims": [
    {
      "id": "claim.wh51.story1",
      "statement": "Ezana ruled Aksum in northeast Africa in the fourth century CE.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh51.ref1",
        "source.wh51.ref4",
        "source.wh51.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.silver",
      "statement": "On the silver coin a round disc sits in the curve of a crescent above the right-facing head.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh51.ref6",
        "source.wh51.ref8",
        "source.wh51.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.gold",
      "statement": "The 17 mm gold coin in Ezana’s name shows a crowned portrait between two ears of grain and small crosses among the letters.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh51.ref7",
        "source.wh51.ref9",
        "source.wh51.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.christian",
      "statement": "The shift from crescent and disc to crosses on coins in Ezana’s name reflects his adoption of Christianity.",
      "kind": "interpretation",
      "certainty": "high",
      "sourceIds": [
        "source.wh51.ref1",
        "source.wh51.ref2",
        "source.wh51.ref4",
        "source.wh51.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.dating",
      "statement": "The lighter gold type in the comparison may have been made after Ezana died.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh51.ref9",
        "source.wh51.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.story2",
      "statement": "Aksum was the highland capital in present-day northern Ethiopia. Its Red Sea port, Adulis, lay a little inland in present-day Eritrea.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh51.ref3",
        "source.wh51.ref4",
        "source.wh51.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.road",
      "statement": "A first-century merchant guide counts three days from Adulis to Koloe and five more to Aksum, describing ivory moving down to Adulis.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh51.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.story3",
      "statement": "Traders at Adulis exported elephant ivory and imported goods including wine and olive oil through Red Sea and Indian Ocean networks.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh51.ref3",
        "source.wh51.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.story4",
      "statement": "The royal image and Greek writing on gold coins could identify the issuer to people far from court.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh51.ref4",
        "source.wh51.ref7",
        "source.wh51.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.carriers",
      "statement": "Merchants could carry coins on the journey through Adulis to Arabia. No particular crossing or cargo can be assigned to the photographed coins.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh51.ref5",
        "source.wh51.ref10",
        "source.wh51.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.story5",
      "statement": "Ebana was a fifth-century Aksumite ruler. His gold coin shows him crowned between ears of grain on one face and wearing a headcloth on the other.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh51.ref3",
        "source.wh51.ref11",
        "source.wh51.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.yemen",
      "statement": "A group of gold coins found at al-Madhāriba in Yemen included 26 coins in Ezana’s name and more than 500 of Ebana’s.",
      "kind": "observation",
      "certainty": "high",
      "sourceIds": [
        "source.wh51.ref10",
        "source.wh51.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh51.belief",
      "statement": "Royal designs tell us which faith the court presented publicly. They cannot establish the beliefs of everyone handling the money.",
      "kind": "interpretation",
      "certainty": "high",
      "sourceIds": [
        "source.wh51.ref1",
        "source.wh51.ref12"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh51.ref1",
      "title": "Aksum, a late antique empire of faith in Africa",
      "publisher": "Ashmolean Museum",
      "url": "https://www.ashmolean.org/event/aksum-late-antique-empire-faith-africa",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Money Gallery, gold coin caption and final paragraph. The proposed date around 360 is one estimate.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref2",
      "title": "Mike Markowitz, The Coinage of Aksum",
      "publisher": "CoinWeek",
      "url": "https://coinweek.com/the-coinage-of-aksum/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Early Christian Coinage, first two paragraphs. Some coins lack a religious sign. Use the specialist catalogue for individual types.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref3",
      "title": "Silk Roads, exhibition activity cards KS3",
      "publisher": "British Museum",
      "url": "https://www.britishmuseum.org/sites/default/files/2024-09/Silk_Roads_Exhibition_activity_cards_KS3.pdf#page=8",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Aksumites of Northeast Africa, p. 8. Adulis, cargo and fifth-century Ebana. The state religion summary cannot date Ezana’s conversion.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref4",
      "title": "Kristen Windmuller-Luna, Monumental Architecture of the Aksumite Empire",
      "publisher": "The Metropolitan Museum of Art",
      "url": "https://www.metmuseum.org/essays/monumental-architecture-and-stelae-of-the-aksumite-empire",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Opening four paragraphs and the description of the capital’s houses. Greek on gold, port trade and royal conversion, dated here to about 330.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref5",
      "title": "Yonatan Binyam and Verena Krebs, ‘Ethiopia’ and the World, 330–1500 CE",
      "publisher": "Cambridge University Press",
      "url": "https://assets.cambridge.org/97810095/00982/excerpt/9781009500982_excerpt.pdf#page=6",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Section 1, pp. 5–7. The first-century Periplus describes a route and market centuries before Ezana. Cosmas describes Adulis as Aksum’s port in the sixth century.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref6",
      "title": "Ezana.jpg, silver coin in Ezana’s name",
      "publisher": "Classical Numismatic Group via Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Ezana.jpg",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Classical Numismatic Group, Inc. (www.cngcoins.com), CC BY-SA 2.5, https://creativecommons.org/licenses/by-sa/2.5/. Credit the file, link the license, identify changes and share adaptations alike. Both sides. Compare Hahn no. 28. The original lot number matches CNG 72, lot 2280.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref7",
      "title": "AXUM. Ezanas. Circa 330-360.jpg, gold coin in Ezana’s name",
      "publisher": "Classical Numismatic Group via Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:AXUM._Ezanas._Circa_330-360.jpg",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Classical Numismatic Group, Inc. (www.cngcoins.com), CC BY-SA 2.5, https://creativecommons.org/licenses/by-sa/2.5/. Credit the file, link the license, identify changes and share adaptations alike. Both sides, CNG 103 lot 954. The filename’s date does not settle when this coin was struck.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref8",
      "title": "Axum, Ezanas, silver coin, CNG 72 lot 2280",
      "publisher": "Classical Numismatic Group",
      "url": "https://www.cngcoins.com/Coin.aspx?CoinID=86047",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Object 86047, CNG 72 lot 2280. Silver, 11 mm, Munro-Hay type 39, pellet in crescent on both faces.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref9",
      "title": "Axum, Ezanas, gold coin, auction 103 lot 954",
      "publisher": "Classical Numismatic Group",
      "url": "https://www.cngcoins.com/Coin.aspx?CoinID=318621",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Coin 318621, 17 mm, Hahn 21b, Munro-Hay type 49. Object record for the gold photograph.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref10",
      "title": "Stuart Munro-Hay, The al-Madhāriba Hoard of Gold Aksumite and Late Roman Coins",
      "publisher": "The Numismatic Chronicle, Royal Numismatic Society",
      "url": "https://numismatics.org.uk/wp-content/uploads/2017/12/42667572.pdf",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Pages 83–85, 87 and 93. Find report and catalogue by ruler. Several routes and times of arrival remain possible.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref11",
      "title": "Ebana3.png, gold coin of Ebana",
      "publisher": "Classical Numismatic Group via Wikimedia Commons",
      "url": "https://commons.wikimedia.org/wiki/File:Ebana3.png",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Classical Numismatic Group, Inc. (www.cngcoins.com), CC BY-SA 2.5, https://creativecommons.org/licenses/by-sa/2.5/. Credit the file, link the license, identify changes and share adaptations alike. Both sides, Munro-Hay type 71. No findspot for this specimen is stated.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh51.ref12",
      "title": "Wolfgang Hahn with Robert Keck, The Coins of the Aksumite Kings and their History",
      "publisher": "English translation hosted by Vincent West",
      "url": "https://www.vincentwest.org.uk/aksum/hk2020.pdf",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Catalogue nos. 28, 32, 33 and 43. The authors suggest the later gold type in Ezana’s name was struck after his death. Findspots apply to examples of each type.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh51.read",
      "lessonId": "lesson.africa.aksum-red-sea",
      "kind": "supported-selection",
      "required": true,
      "question": "What changed on Ezana’s coins when he became a Christian?",
      "hint": "Look again at “A king changes his coins”.",
      "explanation": "The cross carried news of Ezana’s new faith to people who handled his money.",
      "options": [
        {
          "label": "A cross took the place of the crescent and disc.",
          "feedback": "The cross carried news of Ezana’s new faith to people who handled his money.",
          "id": "option.wh51.choice1"
        },
        {
          "label": "A ship took the place of the king’s portrait.",
          "feedback": "Look again at “A king changes his coins”. Compare the designs on the two coins. Which feature changed?",
          "id": "option.wh51.choice2"
        },
        {
          "label": "Ebana’s name took the place of Ezana’s.",
          "feedback": "Look again at “A king changes his coins”. Compare the designs on the two coins. Which feature changed?",
          "id": "option.wh51.choice3"
        }
      ],
      "bestOptionId": "option.wh51.choice1",
      "evidenceModuleIds": [
        "module.wh51.coins"
      ]
    },
    {
      "id": "prompt.wh51.apply",
      "lessonId": "lesson.africa.aksum-red-sea",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a trader in Adulis wants to send ivory to a buyer across the Red Sea. Why might a buyer there already know the face of a king inland?",
      "hint": "Look again at “A message from Aksum”. Think about what travelers could carry along with the ivory.",
      "explanation": "Merchants could carry coins bearing the king’s face down to the port and onto ships.",
      "evidenceModuleIds": [
        "module.wh51.coins",
        "module.wh51.ebana"
      ]
    }
  ],
  "cards": [
    {
      "id": "card.wh51.ezana-gold",
      "title": "A Gold Coin in Ezana’s Name",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 400,
        "endYear": 400,
        "display": "Around 400 CE",
        "approximate": true
      },
      "place": "Kingdom of Aksum, northeast Africa",
      "significance": "A ruler’s portrait and the sign of his new faith could travel together across the Red Sea.",
      "revealTitle": "A cross among the letters",
      "revealBody": "You found the change on a coin just 17 millimeters across. Other coins of this design turned up in Yemen, across the sea from Aksum’s port at Adulis.",
      "depictionLabel": "Photograph of both sides of a surviving gold coin",
      "facts": [
        "Two ears of grain frame the crowned king.",
        "Crosses took the place of the earlier crescent and disc.",
        "This design may have been made after Ezana died.",
        "The coin tells us about the king’s faith. The person spending it could believe something else."
      ],
      "recallPrompt": "How could a buyer in Arabia recognize a king who lived high in the African hills?",
      "lessonIds": [
        "lesson.africa.aksum-red-sea"
      ],
      "sourceIds": [
        "source.wh51.ref4",
        "source.wh51.ref5",
        "source.wh51.ref7",
        "source.wh51.ref9",
        "source.wh51.ref10",
        "source.wh51.ref12"
      ],
      "mediaId": "media.wh51.ezana-gold",
      "unlockLessonId": "lesson.africa.aksum-red-sea"
    }
  ],
  "media": [
    {
      "id": "media.wh51.anchorage",
      "locator": mediaLocator('media.wh51.anchorage'),
      "alt": "A trader holds a small gold coin edge-on to the light as workers load a boat in shallow water.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "A trader near Adulis",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh51.ref1",
        "source.wh51.ref6",
        "source.wh51.ref7"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/africa-aksum-red-sea.md#image-lifecycle"
    },
    {
      "id": "media.wh51.ezana-silver",
      "locator": mediaLocator('media.wh51.ezana-silver'),
      "alt": "Both faces of a silver coin. Above the head on the left, a round disc sits inside the curve of a crescent.",
      "depictionMode": "evidence",
      "depictionLabel": "Silver coin in Ezana’s name",
      "rightsLabel": "Classical Numismatic Group, Inc. (www.cngcoins.com) · CC BY-SA 2.5 · https://creativecommons.org/licenses/by-sa/2.5/ · resized and compressed",
      "sourceIds": [
        "source.wh51.ref6"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/africa-aksum-red-sea.md#image-lifecycle"
    },
    {
      "id": "media.wh51.ezana-gold",
      "locator": mediaLocator('media.wh51.ezana-gold'),
      "alt": "Both faces show a crowned or headbanded profile. Look among the letters for a small cross at the top or bottom.",
      "depictionMode": "evidence",
      "depictionLabel": "Gold coin in Ezana’s name",
      "rightsLabel": "Classical Numismatic Group, Inc. (www.cngcoins.com) · CC BY-SA 2.5 · https://creativecommons.org/licenses/by-sa/2.5/ · resized and compressed",
      "sourceIds": [
        "source.wh51.ref7"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/africa-aksum-red-sea.md#image-lifecycle"
    },
    {
      "id": "media.wh51.ebana-gold",
      "locator": mediaLocator('media.wh51.ebana-gold'),
      "alt": "Both faces of a gold coin show the ruler in profile. Small crosses appear between groups of letters.",
      "depictionMode": "evidence",
      "depictionLabel": "Gold coin in Ebana’s name",
      "rightsLabel": "Classical Numismatic Group, Inc. (www.cngcoins.com) · CC BY-SA 2.5 · https://creativecommons.org/licenses/by-sa/2.5/ · resized and compressed",
      "sourceIds": [
        "source.wh51.ref11"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/africa-aksum-red-sea.md#image-lifecycle"
    }
  ]
};
