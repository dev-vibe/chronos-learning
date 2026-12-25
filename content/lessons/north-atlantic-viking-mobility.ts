import type { AuthoredContentModule } from '../assemble';

export const wh68Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.north-atlantic.viking-mobility",
      "status": "draft",
      "legacyAliases": [],
      "title": "Viking-Age Mobility and Exchange",
      "masthead": "c. 750–1100 CE",
      "place": "Scandinavia, the British Isles and the North Atlantic",
      "chronology": {
        "startYear": 750,
        "endYear": 1100,
        "display": "c. 750–1100 CE",
        "approximate": true
      },
      "significance": "What could a ship carry across the Atlantic besides a crew?",
      "learningOutcome": "Norse seafarers could trade, establish farms, raid and force captives into slavery. Different voyages left very different traces.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh68.story1",
          "heading": "Eight buildings by the sea",
          "purpose": "Near the northern tip of Newfoundland, low ridges in the grass mark the remains of eight buildings.",
          "modules": [
            {
              "id": "module.wh68.story1",
              "type": "prose",
              "body": "Near the northern tip of Newfoundland, low ridges in the grass mark the remains of eight buildings. The people who put them up around the year 1000 used timber and thick pieces of turf. They knew how to make iron here too. Their building methods linked this little stretch of shore in North America to distant Scandinavia.",
              "claimIds": [
                "claim.wh68.story1"
              ],
              "sourceIds": [
                "source.wh68.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh68.story2",
          "heading": "Room for a cargo",
          "purpose": "The Norse people of Scandinavia had ships for very different kinds of journeys.",
          "modules": [
            {
              "id": "module.wh68.story2",
              "type": "prose",
              "body": "The Norse people of Scandinavia had ships for very different kinds of journeys. A broad trading vessel had space for bulky cargo. A long, narrow warship could carry many people ready to row hard when they needed speed. A family moving to start a farm had good reason to choose the broader ship.",
              "claimIds": [
                "claim.wh68.story2"
              ],
              "sourceIds": [
                "source.wh68.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh68.story3",
          "heading": "Crossing the North Atlantic",
          "purpose": "Some Norse sailors traveled west from Scandinavia to islands where they could start new settlements.",
          "modules": [
            {
              "id": "module.wh68.story3",
              "type": "prose",
              "body": "Some Norse sailors traveled west from Scandinavia to islands where they could start new settlements. Families raised livestock on Iceland and later on Greenland. From Greenland, crews could sail on to the shores of North America. The buildings at L’Anse aux Meadows in Newfoundland show they had a place to work and stay there.",
              "claimIds": [
                "claim.wh68.story3"
              ],
              "sourceIds": [
                "source.wh68.ref1",
                "source.wh68.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh68.story4",
          "heading": "A familiar camping place",
          "purpose": "The grassy shore already had a long human history.",
          "modules": [
            {
              "id": "module.wh68.story4",
              "type": "prose",
              "body": "The grassy shore already had a long human history. Indigenous peoples had made camps along this coast for thousands of years before the Norse buildings went up. Later stories about Norse voyages tell of encounters across the ocean. Matching any one scene in a story to this exact beach is much harder.",
              "claimIds": [
                "claim.wh68.story4"
              ],
              "sourceIds": [
                "source.wh68.ref1",
                "source.wh68.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh68.story5",
          "heading": "Travelers taken by force",
          "purpose": "In the British Isles and eastern Europe, some people found themselves aboard ships against their will.",
          "modules": [
            {
              "id": "module.wh68.story5",
              "type": "prose",
              "body": "In the British Isles and eastern Europe, some people found themselves aboard ships against their will. Raiders seized adults and children and sold [[captives]] into slavery far from their families. A voyage that brought profit to a trader could take someone else away from home forever. Few of those captives got to leave their own accounts.",
              "claimIds": [
                "claim.wh68.story5"
              ],
              "sourceIds": [
                "source.wh68.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh68.think",
          "heading": "Your turn",
          "purpose": "Indigenous peoples already knew this coast thousands of years before Norse crews built a base there.",
          "modules": [
            {
              "id": "module.wh68.think1",
              "type": "prompt",
              "promptId": "prompt.wh68.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh68.think2",
              "type": "prompt",
              "promptId": "prompt.wh68.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh68.word1",
          "label": "captives",
          "kind": "word",
          "primarySectionId": "section.wh68.story5",
          "definition": "People seized and kept against their will.",
          "gloss": "people taken by force",
          "featured": true,
          "claimIds": [
            "claim.wh68.story5"
          ],
          "sourceIds": [
            "source.wh68.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh68.story1",
        "section.wh68.story2",
        "section.wh68.story3",
        "section.wh68.story4",
        "section.wh68.story5",
        "section.wh68.think"
      ],
      "claimIds": [
        "claim.wh68.story1",
        "claim.wh68.story2",
        "claim.wh68.story3",
        "claim.wh68.story4",
        "claim.wh68.story5"
      ],
      "sourceIds": [
        "source.wh68.ref1",
        "source.wh68.ref2",
        "source.wh68.ref3",
        "source.wh68.ref4"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh68.read",
        "prompt.wh68.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh68.story1",
      "statement": "Near the northern tip of Newfoundland, low ridges in the grass mark the remains of eight buildings.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh68.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh68.story2",
      "statement": "The Norse people of Scandinavia had ships for very different kinds of journeys.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh68.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh68.story3",
      "statement": "Some Norse sailors traveled west from Scandinavia to islands where they could start new settlements.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh68.ref1",
        "source.wh68.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh68.story4",
      "statement": "The grassy shore already had a long human history.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh68.ref1",
        "source.wh68.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh68.story5",
      "statement": "In the British Isles and eastern Europe, some people found themselves aboard ships against their will.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh68.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh68.ref1",
      "title": "L'Anse aux Meadows National Historic Site",
      "publisher": "Parks Canada",
      "url": "https://parks.canada.ca/culture/spm-whs/sites-canada/sec02a.aspx",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Heritage criterion and excavation account. Eight buildings and artifact finds. Specific saga identifications are interpretations.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh68.ref2",
      "title": "Indigenous Sites - L'Anse aux Meadows National Historic Site",
      "publisher": "Parks Canada",
      "url": "https://parks.canada.ca/lhn-nhs/nl/meadows/culture/sites",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Indigenous Sites, southern shore camps. Documents earlier use by several communities. Overlapping geography alone cannot establish a meeting.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh68.ref3",
      "title": "How did the Vikings travel around in the world?",
      "publisher": "National Museum of Denmark",
      "url": "https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-viking-age/expeditions-and-raids/how-did-the-vikings-travel-around-in-the-world/?force=desktop",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Trade vessels and settlement destinations. Differences in sailing and purposes. General context for the Atlantic voyage.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh68.ref4",
      "title": "Slaves and thralls",
      "publisher": "National Museum of Denmark",
      "url": "https://en.natmus.dk/historical-knowledge/denmark/prehistoric-period-until-1050-ad/the-viking-age/power-and-aristocracy/slaves-and-thralls/?force=desktop",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Slaves and thralls, sources of captives. Regional raiding and sale. Direct testimony from captives is scarce.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh68.read",
      "lessonId": "lesson.north-atlantic.viking-mobility",
      "kind": "supported-selection",
      "required": true,
      "question": "Why would a family starting a farm want a broad trading ship?",
      "hint": "Look again at “Room for a cargo”. What would the family have to take along?",
      "explanation": "The wider hull could carry tools and other bulky supplies.",
      "options": [
        {
          "label": "It had more places for warriors to row quickly.",
          "feedback": "Look again at “Room for a cargo”. What would the family have to take along?",
          "id": "option.wh68.choice2"
        },
        {
          "label": "It could reach the farm faster than a warship.",
          "feedback": "Look again at “Room for a cargo”. What would the family have to take along?",
          "id": "option.wh68.choice3"
        },
        {
          "label": "It had room for supplies to start a new home.",
          "feedback": "The wider hull could carry tools and other bulky supplies.",
          "id": "option.wh68.choice1"
        }
      ],
      "bestOptionId": "option.wh68.choice1"
    },
    {
      "id": "prompt.wh68.apply",
      "lessonId": "lesson.north-atlantic.viking-mobility",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A museum sign says the Norse were the first people to camp on this shore. How would you rewrite it?",
      "hint": "Look again at “A familiar camping place”. Think about the earlier camps along the coast.",
      "explanation": "Indigenous peoples already knew this coast thousands of years before Norse crews built a base there."
    }
  ]
};
