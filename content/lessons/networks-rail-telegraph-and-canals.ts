import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "In 1870 workers brought a cable ashore on a beach in Cornwall, England.",
          "modules": [
            {
              "id": "module.wh132.story1",
              "type": "prose",
              "body": "In 1870 workers brought a cable ashore on a beach in Cornwall, England. Imagine a merchant nearby who has just sent a shipload of cloth to Bombay, now called Mumbai. A buyer changes the order. Could the news reach India before the cloth?",
              "claimIds": [
                "claim.wh132.story1"
              ],
              "sourceIds": [
                "source.wh132.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh132.story2",
          "heading": "Words travel under water",
          "purpose": "A telegraph turned a message into electrical signals.",
          "modules": [
            {
              "id": "module.wh132.story2",
              "type": "prose",
              "body": "A [[telegraph]] turned a message into electrical signals. Operators along the way could receive and pass on those signals. The line from Britain ran by way of Gibraltar and Malta toward Egypt, with a cable crossing the sea from Suez to India. A company map shows how planners drew possible connections before they knew which ones would work.",
              "claimIds": [
                "claim.wh132.story2"
              ],
              "sourceIds": [
                "source.wh132.ref1",
                "source.wh132.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh132.story3",
          "heading": "A shortcut for ships",
          "purpose": "The Suez Canal opened in 1869, connecting the Mediterranean and the Red Sea.",
          "modules": [
            {
              "id": "module.wh132.story3",
              "type": "prose",
              "body": "The cloth had a new route too. In 1869 the Suez Canal opened through Egypt, joining the Mediterranean to the Red Sea. Ships could reach the Indian Ocean without sailing around the southern tip of Africa. There was a catch. Winds in the Red Sea could leave a sailing ship stuck. A steamship could push ahead under its own power.",
              "claimIds": [
                "claim.wh132.story3"
              ],
              "sourceIds": [
                "source.wh132.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh132.story4",
          "heading": "Which route for the mail",
          "purpose": "A letter written on paper still had to make the whole journey.",
          "modules": [
            {
              "id": "module.wh132.story4",
              "type": "prose",
              "body": "A letter written on paper still had to make the whole journey. In 1874 officials and a shipping company were still discussing which loads of mail should go through the canal. Choosing a route meant knowing what you needed to carry and what kind of ship you could get.",
              "claimIds": [
                "claim.wh132.story4"
              ],
              "sourceIds": [
                "source.wh132.ref3",
                "source.wh132.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh132.story5",
          "heading": "The trouble with clocks",
          "purpose": "In North America, railroads ran into another problem with making connections.",
          "modules": [
            {
              "id": "module.wh132.story5",
              "type": "prose",
              "body": "In North America, railroads ran into another problem with making connections. Towns set clocks by their local sun. Noon in one town might be several minutes off in the next. In 1883 railroads began using common time zones. A passenger changing trains and the people running both lines could finally agree on what time a connection was due.",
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
            "source.wh132.ref2"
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
        "claim.wh132.story5"
      ],
      "sourceIds": [
        "source.wh132.ref1",
        "source.wh132.ref2",
        "source.wh132.ref3",
        "source.wh132.ref4",
        "source.wh132.ref5"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh132.read",
        "prompt.wh132.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh132.story1",
      "statement": "In 1870 workers brought a cable ashore on a beach in Cornwall, England.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.story2",
      "statement": "A telegraph turned a message into electrical signals.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref1",
        "source.wh132.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.story3",
      "statement": "The Suez Canal opened in 1869, connecting the Mediterranean and the Red Sea.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh132.story4",
      "statement": "A letter written on paper still had to make the whole journey.",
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
      "statement": "In North America, railroads ran into another problem with making connections.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh132.ref5"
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. June 1870 cable landing and relay points. Operational Britain–India connection. Commemorative history.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh132.ref2",
      "title": "Map showing the existing and proposed lines of the British-Indian Submarine Telegraph Company, Limited, Suez to Bombay",
      "publisher": "Science Museum Group",
      "url": "https://collection.sciencemuseumgroup.org.uk/documents/aa110118238",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Hancock collection, Suez to Bombay sketch map. Corporate route plans include proposed lines.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh132.ref3",
      "title": "Correspondence between the P&O and the GPO relative to the proposed adoption of the Suez Canal as the route for the heavy portion of the India, China and Australian mails, 1874. | Royal Museums Greenwich",
      "publisher": "Royal Museums Greenwich",
      "url": "https://www.rmg.co.uk/collections/objects/rmgc-object-517958",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. P&O Company Records, 1874 heavy mail correspondence. Catalog evidence of debate only.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh132.ref4",
      "title": "The Suez Canal, India and the Netherlands Indies, 1869–82 (Chapter 5) - Maritime Enterprise and Empire",
      "publisher": "Cambridge University Press",
      "url": "https://www.cambridge.org/core/books/abs/maritime-enterprise-and-empire/suez-canal-india-and-the-netherlands-indies-186982/E507EC6940324D936EFFB4908EA35F22",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Chapter 5 opening, towage and Red Sea winds. Published chapter summary explains difference in route economics. Full cost tables pending.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh132.ref5",
      "title": "NMAH | On Time | Synchronizing Time",
      "publisher": "Smithsonian National Museum of American History",
      "url": "https://www.americanhistory.si.edu/ontime/synchronizing/zones.html",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Time Zones, November 18, 1883. US railroad standardization. Separate network.",
      "reviewStatus": "review-required"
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
  ]
};
