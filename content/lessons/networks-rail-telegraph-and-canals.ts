import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh132Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.networks.rail-telegraph-and-canals",
      "status": "draft",
      "legacyAliases": [],
      "title": "Railways, Telegraphs, and Canals",
      "masthead": "c. 1840–1914 CE",
      "place": "Cornwall, Egypt, Bombay and North America",
      "chronology": {
        "startYear": 1840,
        "endYear": 1914,
        "display": "c. 1840–1914 CE",
        "approximate": true
      },
      "significance": "How could news outrun a ship when both followed much the same route?",
      "learningOutcome": "Cables sent information ahead while steamships carried goods through a shorter passage. Companies that controlled routes and timetables decided who could use the time saved.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh132.story1",
          "heading": "A cable comes ashore",
          "purpose": "Give the reader an urgent message to send after a departing ship.",
          "modules": [
            {
              "id": "module.wh132.story1",
              "type": "prose",
              "body": "On June 7, 1870, workers brought a heavy cable ashore from the steamship Investigator at Porthcurno, a sandy cove in Cornwall, England. Soon a message sent along that cable could race a ship all the way to India.\n\nImagine you sell cloth in London. A ship has just sailed for Bombay, now Mumbai, carrying your latest order. Then you check your records and realize you switched the price labels on the blue and white cloth. How can you warn your partner before the cloth goes on sale?",
              "claimIds": [
                "claim.wh132.story1"
              ],
              "sourceIds": [
                "source.wh132.ref1",
                "source.wh132.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh132.story2",
          "heading": "Words travel under water",
          "purpose": "Trace a price correction from one operator to the next and weigh the cost of extra words.",
          "modules": [
            {
              "id": "module.wh132.story2",
              "type": "prose",
              "body": "At a [[telegraph]] office, an operator could turn your words into a code of electrical signals. Undersea cables linked stations along a route through Portugal, Gibraltar, Malta and Egypt. An operator in Malta could read the incoming signals and send the message onward. Beyond Egypt the route ran through Aden to Bombay.\n\nIn July 1870 the cable company advertised a price of one pound and seventeen shillings for ten words from London to Bombay. Twenty words cost more. How short could you make your warning?",
              "claimIds": [
                "claim.wh132.story2"
              ],
              "sourceIds": [
                "source.wh132.ref1",
                "source.wh132.ref7",
                "source.wh132.ref8",
                "source.wh132.ref9"
              ]
            }
          ]
        },
        {
          "id": "section.wh132.story3",
          "heading": "A shortcut for ships",
          "purpose": "Explain why the same shortcut offered different advantages to two shipowners.",
          "modules": [
            {
              "id": "module.wh132.story3",
              "type": "prose",
              "body": "Your cloth could take a shortcut through Egypt too. In November 1869 the Suez Canal opened a passage between the Mediterranean and the Red Sea. Ships bound for India from Britain could skip the long voyage around southern Africa.\n\nFor the owner of a sailing ship, that shortcut could mean paying a tugboat to pull the ship through the canal. Beyond it, the Red Sea winds might fail. A steamship could keep going under engine power. Even so, your warning could reach the docks in Bombay while the cloth was still at sea.",
              "claimIds": [
                "claim.wh132.story3"
              ],
              "sourceIds": [
                "source.wh132.ref4",
                "source.wh132.ref6",
                "source.wh132.ref8"
              ]
            }
          ]
        },
        {
          "id": "section.wh132.story4",
          "heading": "Which route for the mail",
          "purpose": "Distinguish a written description from the physical evidence a buyer might need.",
          "modules": [
            {
              "id": "module.wh132.story4",
              "type": "prose",
              "body": "Now suppose your partner wants a sample of a new cloth for the next order. You can describe its pattern by telegraph. To feel the weave, your partner needs a piece of the cloth itself.\n\nWho chose the route for a sack of mail? In 1874, five years after the canal opened, the British General Post Office and the shipping company P&O were still working that out. They exchanged letters about a plan to send heavy mail through the canal to India, China and Australia.",
              "claimIds": [
                "claim.wh132.story4"
              ],
              "sourceIds": [
                "source.wh132.ref3",
                "source.wh132.ref4"
              ]
            },
            {
              "id": "module.wh132.evidence",
              "type": "knowledge",
              "eyebrow": "Ten words and a piece of cloth",
              "title": "Ten words and a piece of cloth",
              "body": "You have two jobs. Write the price warning in ten words or fewer. Then choose how to send a parcel of cloth samples. Can you promise the parcel will pass through Suez?",
              "items": [
                {
                  "label": "Company map, 1869",
                  "detail": "The catalog describes a sketch of telegraph lines from Suez to Bombay. It includes lines already in place and others the company hoped to build."
                },
                {
                  "label": "Cable advertisement, 1870",
                  "detail": "The company now offers to send telegrams to Bombay through Egypt and Aden. It lists separate prices for ten and twenty words."
                },
                {
                  "label": "Mail records, 1874",
                  "detail": "A museum lists three items about a proposal to carry heavy mail through the canal. The shipping company and the post office were discussing the route."
                }
              ],
              "sourceIds": [
                "source.wh132.ref2",
                "source.wh132.ref3",
                "source.wh132.ref9"
              ],
              "claimIds": [
                "claim.wh132.clue1",
                "claim.wh132.clue2",
                "claim.wh132.clue3",
                "claim.wh132.finding"
              ]
            },
            {
              "id": "module.wh132.finding",
              "type": "prose",
              "body": "“Swap price labels on blue and white cloth immediately” gets the warning across in nine words. The map includes plans, but the ad offers a working cable service. The parcel needs a ship. You can’t promise a route through Suez because the mail records describe a proposal. A ship’s log could tell you where it actually went.",
              "sourceIds": [
                "source.wh132.ref2",
                "source.wh132.ref3",
                "source.wh132.ref9"
              ],
              "claimIds": [
                "claim.wh132.clue1",
                "claim.wh132.clue2",
                "claim.wh132.clue3",
                "claim.wh132.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh132.story5",
          "heading": "The trouble with clocks",
          "purpose": "Let readers work out how two accurate clocks could cause a missed connection.",
          "modules": [
            {
              "id": "module.wh132.story5",
              "type": "prose",
              "body": "Getting there in time could be tricky even on land. In North America, towns used the sun to set their clocks. Noon came earlier in towns farther east.\n\nImagine you ride east and arrive right on schedule. Your watch, still set to your hometown’s time, reads five minutes to noon. Your next train leaves at noon. You look up at the station clock. It reads five past noon.\n\nOn November 18, 1883, U.S. railroads switched to standard time zones. Within each zone, railway companies agreed on the same time. Towns gradually followed their lead.",
              "claimIds": [
                "claim.wh132.story5"
              ],
              "sourceIds": [
                "source.wh132.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh132.think",
          "heading": "Your turn",
          "purpose": "The traveler’s watch could show time left to spare after the other town’s train had already gone.",
          "modules": [
            {
              "id": "module.wh132.think1",
              "type": "prompt",
              "promptId": "prompt.wh132.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh132.think2",
              "type": "prompt",
              "promptId": "prompt.wh132.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh132.word1",
          "label": "telegraph",
          "kind": "word",
          "primarySectionId": "section.wh132.story2",
          "definition": "Operators used electrical signals to send words along wires and cables over long distances.",
          "gloss": "device for sending messages electrically",
          "featured": true,
          "claimIds": [
            "claim.wh132.story2"
          ],
          "sourceIds": [
            "source.wh132.ref1",
            "source.wh132.ref7",
            "source.wh132.ref8",
            "source.wh132.ref9"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh132.story1",
        "section.wh132.story2",
        "section.wh132.story3",
        "section.wh132.story4",
        "section.wh132.story5",
        "section.wh132.think"
      ],
      "claimIds": [
        "claim.wh132.story1",
        "claim.wh132.story2",
        "claim.wh132.story3",
        "claim.wh132.story4",
        "claim.wh132.story5",
        "claim.wh132.clue1",
        "claim.wh132.clue2",
        "claim.wh132.clue3",
        "claim.wh132.finding"
      ],
      "sourceIds": [
        "source.wh132.ref1",
        "source.wh132.ref6",
        "source.wh132.ref7",
        "source.wh132.ref8",
        "source.wh132.ref9",
        "source.wh132.ref4",
        "source.wh132.ref3",
        "source.wh132.ref5",
        "source.wh132.ref2"
      ],
      "mediaIds": [
        "media.wh132.hero"
      ],
      "promptIds": [
        "prompt.wh132.read",
        "prompt.wh132.apply"
      ],
      "heroMediaId": "media.wh132.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view of workers landing the telegraph cable at Porthcurno, Cornwall, in June 1870."
    }
  ],
  "claims": [
    {
      "id": "claim.wh132.story1",
      "statement": "On June 7, 1870, the steamship Investigator laid the shore end of a telegraph cable at Porthcurno in Cornwall.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref1",
        "source.wh132.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.story2",
      "statement": "Malta was one of the stations where operators relayed messages on the telegraph route between Britain and Bombay.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref1",
        "source.wh132.ref7",
        "source.wh132.ref8",
        "source.wh132.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.story3",
      "statement": "Towing costs in the Suez Canal and unreliable Red Sea winds favored steamships over sailing ships on the new route.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref4",
        "source.wh132.ref6",
        "source.wh132.ref8"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.story4",
      "statement": "In 1874 the shipping company P&O and the General Post Office discussed a proposal to send heavy mail through the Suez Canal.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref3",
        "source.wh132.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.story5",
      "statement": "On November 18, 1883, U.S. railroads adopted standard time zones to replace a patchwork of regional times.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.clue1",
      "statement": "Company map, 1869 — The catalog describes a sketch of telegraph lines from Suez to Bombay. It includes lines already in place and others the company hoped to build.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref2",
        "source.wh132.ref3",
        "source.wh132.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.clue2",
      "statement": "Cable advertisement, 1870 — The company now offers to send telegrams to Bombay through Egypt and Aden. It lists separate prices for ten and twenty words.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref2",
        "source.wh132.ref3",
        "source.wh132.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.clue3",
      "statement": "Mail records, 1874 — A museum lists three items about a proposal to carry heavy mail through the canal. The shipping company and the post office were discussing the route.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref2",
        "source.wh132.ref3",
        "source.wh132.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.finding",
      "statement": "“Swap price labels on blue and white cloth immediately” gets the warning across in nine words. The map includes plans, but the ad offers a working cable service. The parcel needs a ship. You can’t promise a route through Suez because the mail records describe a proposal. A ship’s log could tell you where it actually went.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref2",
        "source.wh132.ref3",
        "source.wh132.ref9"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh132.ref1",
      "title": "PK 150+1 | PK Porthcurno",
      "publisher": "PK Porthcurno, Museum of Global Communications",
      "url": "https://pkporthcurno.com/pk-150/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The section on Porthcurno 150+1 names the June 1870 landing and the connections in Portugal, Gibraltar, Malta and Egypt. The Cable King exhibit identifies Investigator.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh132.ref2",
      "title": "Map showing the existing and proposed lines of the British-Indian Submarine Telegraph Company, Limited, Suez to Bombay",
      "publisher": "Science Museum Group",
      "url": "https://collection.sciencemuseumgroup.org.uk/documents/aa110118238",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Science Museum Group, Hancock Family Collection HANC/2/6/5. The title and description date Frank James’s sketch to 1869 and distinguish existing lines from proposals on the company map.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh132.ref3",
      "title": "Correspondence between the P&O and the GPO relative to the proposed adoption of the Suez Canal as the route for the heavy portion of the India, China and Australian mails, 1874. | Royal Museums Greenwich",
      "publisher": "Royal Museums Greenwich",
      "url": "https://www.rmg.co.uk/collections/objects/rmgc-object-517958",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Royal Museums Greenwich, P&O/17/4. The title and object details describe three items from 1874 concerning a proposed canal route for the heavier mail serving India, China and Australia. The catalog gives no outcome.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh132.ref4",
      "title": "The Suez Canal, India and the Netherlands Indies, 1869–82 (Chapter 5) - Maritime Enterprise and Empire",
      "publisher": "Cambridge University Press",
      "url": "https://www.cambridge.org/core/books/abs/maritime-enterprise-and-empire/suez-canal-india-and-the-netherlands-indies-186982/E507EC6940324D936EFFB4908EA35F22",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Chapter 5, summary, paragraphs 1–3. The November 1869 opening shortened Europe–Asia routes. Towage charges and variable winds in the Red Sea favored steam over sail compared with the route around the Cape of Good Hope.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh132.ref5",
      "title": "NMAH | On Time | Synchronizing Time",
      "publisher": "Smithsonian National Museum of American History",
      "url": "https://www.americanhistory.si.edu/ontime/synchronizing/zones.html",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Smithsonian, On Time, sections Time Zones, Local Time and Standard Time. Local solar times, regional railroad times, the change on November 18, 1883, and gradual public adoption.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh132.ref6",
      "title": "Our History | PK Porthcurno",
      "publisher": "PK Porthcurno",
      "url": "https://pkporthcurno.com/collections/our-history/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The introduction compares telegraph and earlier message speeds. In the Beginning identifies John Pender’s switch from Falmouth to Porthcurno and the steamer Investigator’s June 7, 1870 landing."
    },
    {
      "id": "source.wh132.ref7",
      "title": "Morse Code in Cornish STEAM activity | PK Porthcurno",
      "publisher": "PK Porthcurno",
      "url": "https://pkporthcurno.com/news/speak-cornish-steam-activity/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The sections on cable code and Morse code explain how letters can be conveyed by coded electrical pulses."
    },
    {
      "id": "source.wh132.ref8",
      "title": "On Submarine Telegraph Service (1878)",
      "publisher": "On Submarine Telegraph Service (1878)",
      "url": "https://www.victorianvoices.net/ARTICLES/CFM/CFM1878/CFM1878-TelegraphService.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The account describes the duties of operators on p. 93. The later passage on retransmission lists Malta, Suez and Aden among the stations handling a message between Bombay and London."
    },
    {
      "id": "source.wh132.ref9",
      "title": "Falmouth, Gibraltar, & Malta Telegraph Company, Opening of New Cable, The Economist, July 9, 1870",
      "publisher": "Falmouth, Gibraltar, & Malta Telegraph Company, Opening of New Cable, The Economist, July 9, 1870",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e6/The_Economist_1870-07-09-_Vol_28_Iss_1402_%28IA_sim_economist_1870-07-09_28_1402%29.pdf#page=31",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The notice dated June 14 describes service through Egypt and Aden to Bombay. The Bombay row lists £1 17s for ten words and a higher twenty-word charge. The final direction makes “Via Falmouth” a free routing instruction."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh132.read",
      "lessonId": "lesson.networks.rail-telegraph-and-canals",
      "kind": "supported-selection",
      "required": true,
      "question": "Why could news of an order reach Bombay before the cloth?",
      "hint": "Look again at “Words travel under water”.",
      "explanation": "The message could travel electrically while the cloth still needed a ship.",
      "options": [
        {
          "label": "Sailing ships carrying news could count on steady winds.",
          "feedback": "Look again at “Words travel under water”. What did an operator in Malta receive and pass along?",
          "id": "option.wh132.choice3"
        },
        {
          "label": "Operators could pass electrical signals along cables.",
          "feedback": "The message could travel electrically while the cloth still needed a ship.",
          "id": "option.wh132.choice1"
        },
        {
          "label": "The canal gave the letter a shorter sea route than the cloth.",
          "feedback": "Look again at “Words travel under water”. What did an operator in Malta receive and pass along?",
          "id": "option.wh132.choice2"
        }
      ],
      "bestOptionId": "option.wh132.choice1"
    },
    {
      "id": "prompt.wh132.apply",
      "lessonId": "lesson.networks.rail-telegraph-and-canals",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine a railway uses a different local clock at every stop. How could that make a traveler miss a train even if the first train arrived on time?",
      "hint": "Look again at “The trouble with clocks”. Think about the time on a watch set in the first town.",
      "explanation": "The traveler’s watch could show time left to spare after the other town’s train had already gone."
    }
  ],
  "cards": [
    {
      "id": "card.wh132.story",
      "title": "Two free words",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1840,
        "endYear": 1914,
        "display": "c. 1840–1914 CE",
        "approximate": true
      },
      "place": "Cornwall, Egypt, Bombay and North America",
      "significance": "A cable company’s price list preserves the name of a landing place that changed at the last minute.",
      "revealTitle": "Two free words",
      "revealBody": "Falmouth was the company’s original choice of port. John Pender moved the landing to Porthcurno, yet the company still told customers to ask for the Falmouth route. The two words helped clerks pick the right line.",
      "depictionLabel": "Reconstruction · Two free words",
      "facts": [
        "Falmouth appeared in the telegraph company’s name.",
        "The steamer Investigator landed the cable at Porthcurno on June 7, 1870.",
        "A company notice dated June 14 advertised a route to Bombay through Aden.",
        "The postal authorities passed along the instruction “Via Falmouth” at no extra charge."
      ],
      "lessonIds": [
        "lesson.networks.rail-telegraph-and-canals"
      ],
      "sourceIds": [
        "source.wh132.ref1",
        "source.wh132.ref6",
        "source.wh132.ref7",
        "source.wh132.ref8",
        "source.wh132.ref9",
        "source.wh132.ref4",
        "source.wh132.ref3",
        "source.wh132.ref5",
        "source.wh132.ref2"
      ],
      "mediaId": "media.wh132.hero",
      "unlockLessonId": "lesson.networks.rail-telegraph-and-canals",
      "recallPrompt": "Why might a London clerk write “Via Falmouth” on a telegram that would leave England at Porthcurno?"
    }
  ],
  "media": [
    {
      "id": "media.wh132.hero",
      "locator": mediaLocator('media.wh132.hero'),
      "alt": "Five workers brace their feet in the surf and pull a dripping black cable up a sandy beach. A steamship lies offshore.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Two free words",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh132.ref1",
        "source.wh132.ref6"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/networks-rail-telegraph-and-canals.md#image-lifecycle"
    }
  ]
};
