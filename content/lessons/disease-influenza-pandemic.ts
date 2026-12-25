import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh147Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.disease.influenza-pandemic",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Influenza Pandemic",
      "masthead": "1918–1920 CE",
      "place": "Western Samoa and American Samoa",
      "chronology": {
        "startYear": 1918,
        "endYear": 1920,
        "display": "1918–1920 CE",
        "approximate": false
      },
      "significance": "Why did neighboring islands suffer such different losses in the same pandemic?",
      "learningOutcome": "Wartime travel helped influenza spread. Decisions at ports could buy time, while shortages of food and care made a deadly outbreak worse.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh147.story1",
          "heading": "A ship reaches Apia",
          "purpose": "Follow a ship from Fiji to Western Samoa and spot a gap in its records.",
          "modules": [
            {
              "id": "module.wh147.story1",
              "type": "prose",
              "body": "At 9:35 on the morning of November 7, 1918, the steamship Talune dropped anchor at Apia in Western Samoa. At least six passengers had influenza. Anyone reading the ship’s official log, the daily record of the voyage, would have found no mention of sickness.\n\nAt Suva in Fiji, officials had restricted who could go ashore while workers unloaded cargo. Some travelers wondered if they would have to wait again. In Apia, the port doctor watched people file past as someone checked off their names. He cleared the ship. Even sick passengers went ashore.",
              "claimIds": [
                "claim.wh147.story1"
              ],
              "sourceIds": [
                "source.wh147.ref2",
                "source.wh147.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh147.story2",
          "heading": "A world on the move",
          "purpose": "Connect a Pacific passenger voyage to the movement of people during the First World War.",
          "modules": [
            {
              "id": "module.wh147.story2",
              "type": "prose",
              "body": "The Talune sailed in the final weeks of the First World War. As early as May 1918, hundreds of thousands of soldiers crossed the Atlantic each month. Crowded camps and troop movements helped influenza spread.\n\nBy November, the world faced a pandemic, an outbreak across many countries. In the South Pacific, the Talune brought the disease to Apia on a voyage carrying passengers and cargo from Auckland, New Zealand.",
              "claimIds": [
                "claim.wh147.story2"
              ],
              "sourceIds": [
                "source.wh147.ref1",
                "source.wh147.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh147.story3",
          "heading": "A community overwhelmed",
          "purpose": "Discover what happened when people who usually cared for others fell ill together.",
          "modules": [
            {
              "id": "module.wh147.story3",
              "type": "prose",
              "body": "Ten days after the Talune arrived, thirty girls were walking outside at Papauta School. To Robert Logan, the official in charge of Western Samoa for New Zealand, they looked well enough to help care for others.\n\nAll thirty were still recovering. Another seventy of the school’s 104 girls were sick that day. The principal had just managed to get out of bed herself.\n\nAcross Western Samoa, food and medical help ran short. Women walked miles carrying meals from house to house. There were too few people well enough to care for everyone who needed help. Roughly one person in five died.",
              "claimIds": [
                "claim.wh147.story3"
              ],
              "sourceIds": [
                "source.wh147.ref2",
                "source.wh147.ref3",
                "source.wh147.ref4",
                "source.wh147.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh147.story4",
          "heading": "A different decision nearby",
          "purpose": "Compare who could leave a ship and who watched the coast in American Samoa.",
          "modules": [
            {
              "id": "module.wh147.story4",
              "type": "prose",
              "body": "A steamer could reach Pago Pago in American Samoa from Apia in ten hours. Some people fleeing Western Samoa even tried to make the crossing by canoe.\n\nThere, officials sharply restricted arrivals by sea. They imposed a five-day [[quarantine]], keeping passengers and crews apart from people ashore. The US Navy guarded the port while islanders watched the coast.\n\nThose restrictions helped American Samoa escape the deadly wave of 1918. Influenza reached the islands later. Researchers disagree about exactly when.",
              "claimIds": [
                "claim.wh147.story4"
              ],
              "sourceIds": [
                "source.wh147.ref4",
                "source.wh147.ref5",
                "source.wh147.ref6"
              ]
            },
            {
              "id": "module.wh147.evidence",
              "type": "knowledge",
              "eyebrow": "A blank log and a zero",
              "title": "A blank log and a zero",
              "body": "A classmate writes that everyone aboard the Talune was healthy and nobody in American Samoa ever caught influenza. Use the records to correct both claims. Which numbers tell you when something happened, and which count deaths?",
              "items": [
                {
                  "label": "Ship’s record, checked in 1919",
                  "detail": "The Talune’s log listed no illness on the way to Apia. Investigators found that at least six passengers had influenza when the ship arrived on November 7, 1918."
                },
                {
                  "label": "Western Samoa in the 2008 study",
                  "detail": "The researchers put the outbreak in 1918. Their chart estimates 220 influenza deaths for every 1,000 people."
                },
                {
                  "label": "American Samoa in the same study",
                  "detail": "The researchers date the arrival of influenza here to 1920. They found zero recorded deaths from influenza in that outbreak."
                }
              ],
              "sourceIds": [
                "source.wh147.ref4",
                "source.wh147.ref5",
                "source.wh147.ref6"
              ],
              "claimIds": [
                "claim.wh147.clue1",
                "claim.wh147.clue2",
                "claim.wh147.clue3",
                "claim.wh147.finding"
              ]
            },
            {
              "id": "module.wh147.finding",
              "type": "prose",
              "body": "The log left out people who were sick. The study’s zero counts recorded deaths. People could fall ill and recover. Even researchers who date the later outbreak differently agree that American Samoa escaped the 1918 wave. The figures alone can’t tell us how much of the difference in deaths came from the delay.",
              "sourceIds": [
                "source.wh147.ref4",
                "source.wh147.ref5",
                "source.wh147.ref6"
              ],
              "claimIds": [
                "claim.wh147.clue1",
                "claim.wh147.clue2",
                "claim.wh147.clue3",
                "claim.wh147.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh147.story5",
          "heading": "Survivors demand answers",
          "purpose": "See how Samoan survivors challenged the decisions of New Zealand’s administration.",
          "modules": [
            {
              "id": "module.wh147.story5",
              "type": "prose",
              "body": "New Zealand had occupied Western Samoa during the war. Samoan survivors wanted its officials to explain why sick passengers had landed and why Logan had failed to take up an offer of help from American Samoa.\n\nIn 1919 an inquiry examined the radio message that carried the offer. Logan said he thought it concerned just one sick woman. The investigators agreed the wording was unclear. With doctors only ten hours away by sea, the investigators concluded that Logan should have asked for help anyway.",
              "claimIds": [
                "claim.wh147.story5"
              ],
              "sourceIds": [
                "source.wh147.ref2",
                "source.wh147.ref3",
                "source.wh147.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh147.think",
          "heading": "Your turn",
          "purpose": "At one stop passengers might meet people ashore while at another they might stay apart.",
          "modules": [
            {
              "id": "module.wh147.think1",
              "type": "prompt",
              "promptId": "prompt.wh147.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh147.think2",
              "type": "prompt",
              "promptId": "prompt.wh147.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh147.word1",
          "label": "quarantine",
          "kind": "word",
          "primarySectionId": "section.wh147.story4",
          "definition": "Travelers or ships are kept separate from other people to reduce the chance of spreading illness.",
          "gloss": "keeping arrivals apart temporarily",
          "featured": true,
          "claimIds": [
            "claim.wh147.story4"
          ],
          "sourceIds": [
            "source.wh147.ref4",
            "source.wh147.ref5",
            "source.wh147.ref6"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh147.story1",
        "section.wh147.story2",
        "section.wh147.story3",
        "section.wh147.story4",
        "section.wh147.story5",
        "section.wh147.think"
      ],
      "claimIds": [
        "claim.wh147.story1",
        "claim.wh147.story2",
        "claim.wh147.story3",
        "claim.wh147.story4",
        "claim.wh147.story5",
        "claim.wh147.clue1",
        "claim.wh147.clue2",
        "claim.wh147.clue3",
        "claim.wh147.finding"
      ],
      "sourceIds": [
        "source.wh147.ref2",
        "source.wh147.ref5",
        "source.wh147.ref1",
        "source.wh147.ref3",
        "source.wh147.ref4",
        "source.wh147.ref6"
      ],
      "mediaIds": [
        "media.wh147.hero"
      ],
      "promptIds": [
        "prompt.wh147.read",
        "prompt.wh147.apply"
      ],
      "heroMediaId": "media.wh147.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view of the Talune entering Apia harbor on November 7, 1918. A small boat waits offshore."
    }
  ],
  "claims": [
    {
      "id": "claim.wh147.story1",
      "statement": "On November 7, 1918, the Talune reached Apia with at least six passengers ill with influenza.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh147.ref2",
        "source.wh147.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh147.story2",
      "statement": "By May 1918 hundreds of thousands of soldiers were crossing the Atlantic each month.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh147.ref1",
        "source.wh147.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh147.story3",
      "statement": "On November 17, 1918, seventy of the 104 girls at Papauta School were ill and thirty more were recovering.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh147.ref2",
        "source.wh147.ref3",
        "source.wh147.ref4",
        "source.wh147.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh147.story4",
      "statement": "American Samoa imposed a five-day quarantine on arrivals by sea during the 1918 pandemic.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh147.ref4",
        "source.wh147.ref5",
        "source.wh147.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh147.story5",
      "statement": "The 1919 commission concluded that Logan should have requested help from Pago Pago.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh147.ref2",
        "source.wh147.ref3",
        "source.wh147.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh147.clue1",
      "statement": "Ship’s record, checked in 1919 — The Talune’s log listed no illness on the way to Apia. Investigators found that at least six passengers had influenza when the ship arrived on November 7, 1918.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh147.ref4",
        "source.wh147.ref5",
        "source.wh147.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh147.clue2",
      "statement": "Western Samoa in the 2008 study — The researchers put the outbreak in 1918. Their chart estimates 220 influenza deaths for every 1,000 people.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh147.ref4",
        "source.wh147.ref5",
        "source.wh147.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh147.clue3",
      "statement": "American Samoa in the same study — The researchers date the arrival of influenza here to 1920. They found zero recorded deaths from influenza in that outbreak.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh147.ref4",
        "source.wh147.ref5",
        "source.wh147.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh147.finding",
      "statement": "The log left out people who were sick. The study’s zero counts recorded deaths. People could fall ill and recover. Even researchers who date the later outbreak differently agree that American Samoa escaped the 1918 wave. The figures alone can’t tell us how much of the difference in deaths came from the delay.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh147.ref4",
        "source.wh147.ref5",
        "source.wh147.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh147.ref1",
      "title": "1918 Pandemic Influenza Historic Timeline | Pandemic Influenza (Flu) | CDC",
      "publisher": "US Centers for Disease Control and Prevention",
      "url": "https://archive.cdc.gov/www_cdc_gov/flu/pandemic-resources/1918-commemoration/pandemic-timeline-1918.htm",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Introduction and May 1918 entry connect crowded conditions and wartime travel to the spread of influenza, and give the monthly scale of Atlantic troop movements.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh147.ref2",
      "title": "Influenza in Samoa | NZ History",
      "publisher": "NZ History, Manatū Taonga",
      "url": "https://nzhistory.govt.nz/page/influenza-samoa",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Page 10, opening, death estimate and survivor criticism. Dates the arrival at Apia to November 7, reports sick passengers landing, estimates 22% lost and describes objections to Logan’s conduct.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh147.ref3",
      "title": "Influenza hits Samoa | NZ History",
      "publisher": "NZ History, Manatū Taonga",
      "url": "https://nzhistory.govt.nz/media/photo/influenza-hits-samoa",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Paragraphs on New Zealand’s occupation and the governor’s offer of help. The date in this photo caption conflicts with the inquiry, so it is excluded from the chronology.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh147.ref4",
      "title": "Protective Effect of Maritime Quarantine in South Pacific Jurisdictions, 1918–19 Influenza Pandemic - Volume 14, Number 3—March 2008 - Emerging Infectious Diseases journal - CDC",
      "publisher": "Emerging Infectious Diseases",
      "url": "https://wwwnc.cdc.gov/eid/article/14/3/07-0927_article",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The Study, figure caption and paragraphs on American Samoa and Western Samoa. The figure compares 220 and 0 deaths per 1,000. The text describes five days of quarantine, gives 1920 for later arrival, estimates western losses at 19–22% and notes shortages of food and care. The concluding paragraphs caution against attributing all differences to timing.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh147.ref5",
      "title": "Samoan Epidemic Commission (Report of), New Zealand Parliamentary Papers, 1919, H–31c",
      "publisher": "Samoan Epidemic Commission (Report of), New Zealand Parliamentary Papers, 1919, H–31c",
      "url": "https://paperspast.natlib.govt.nz/parliamentary/AJHR1919-I.2.2.4.46",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Question 2, pp. 5–6, gives Suva landing exceptions, 9:35 a.m. on November 7 in Apia, sickness absent from the log, inspection and clearance. Pages 9–11 cover the radio offer, travel time to Pago Pago, Logan’s interpretation and duty to seek aid, Papauta School on November 17, women carrying food and chiefs’ complaints over distribution."
    },
    {
      "id": "source.wh147.ref6",
      "title": "Pacific islands which escaped the 1918–1919 influenza pandemic and their subsequent mortality experiences",
      "publisher": "Pacific islands which escaped the 1918–1919 influenza pandemic and their subsequent mortality experiences",
      "url": "https://www.cambridge.org/core/journals/epidemiology-and-infection/article/pacific-islands-which-escaped-the-19181919-influenza-pandemic-and-their-subsequent-mortality-experiences/392A0BE5AD01AE942060570E8B88CB83",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. American Samoa section describes the US Navy at Pago Pago, residents watching coastal areas, travel by canoe, and no reported influenza deaths in the pandemic period. It dates later arrival to 1926, differing from the 2008 paper."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh147.read",
      "lessonId": "lesson.disease.influenza-pandemic",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did nearby American Samoa escape the worst outbreak in 1918?",
      "hint": "Look again at “A different decision nearby”.",
      "explanation": "Limiting contact with arrivals helped keep the infection out during that wave.",
      "options": [
        {
          "label": "Its people had already recovered from the same outbreak.",
          "feedback": "Look again at “A different decision nearby”. Compare the rules in American Samoa with what happened in the opening at Apia.",
          "id": "option.wh147.choice2"
        },
        {
          "label": "Its officials sent all arriving passengers to Fiji.",
          "feedback": "Look again at “A different decision nearby”. Compare the rules in American Samoa with what happened in the opening at Apia.",
          "id": "option.wh147.choice3"
        },
        {
          "label": "Its officials sharply restricted arrivals by sea.",
          "feedback": "Limiting contact with arrivals helped keep the infection out during that wave.",
          "id": "option.wh147.choice1"
        }
      ],
      "bestOptionId": "option.wh147.choice1"
    },
    {
      "id": "prompt.wh147.apply",
      "lessonId": "lesson.disease.influenza-pandemic",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A ship visits three islands with different rules. Why might its route alone be a poor guide to where illness spread?",
      "hint": "Look again at “A ship reaches Apia”. Compare what passengers could do in Fiji and Apia.",
      "explanation": "At one stop passengers might meet people ashore while at another they might stay apart."
    }
  ],
  "cards": [
    {
      "id": "card.wh147.story",
      "title": "The radio message from Pago Pago",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1918,
        "endYear": 1920,
        "display": "1918–1920 CE",
        "approximate": false
      },
      "place": "Western Samoa and American Samoa",
      "significance": "Survivors pressed New Zealand’s officials to explain what they had done when help was within reach.",
      "revealTitle": "The radio message from Pago Pago",
      "revealBody": "The governor’s message mentioned a sick woman and also offered help. Logan thought the offer concerned her alone. The inquiry found the wording unclear, yet concluded that the need in Western Samoa was reason enough to ask for doctors.",
      "depictionLabel": "Reconstruction · The radio message from Pago Pago",
      "facts": [
        "The message reached Apia on November 20, 1918.",
        "The governor sent it to the American consul in Apia.",
        "Pago Pago was within ten hours of Apia by steamer.",
        "At least three naval doctors were stationed there."
      ],
      "lessonIds": [
        "lesson.disease.influenza-pandemic"
      ],
      "sourceIds": [
        "source.wh147.ref2",
        "source.wh147.ref5",
        "source.wh147.ref1",
        "source.wh147.ref3",
        "source.wh147.ref4",
        "source.wh147.ref6"
      ],
      "mediaId": "media.wh147.hero",
      "unlockLessonId": "lesson.disease.influenza-pandemic",
      "recallPrompt": "Why did investigators say Logan should have asked for help even if he misunderstood the message?"
    }
  ],
  "media": [
    {
      "id": "media.wh147.hero",
      "locator": mediaLocator('media.wh147.hero'),
      "alt": "Two people in a wooden boat watch a black steamship approach a palm-lined waterfront beneath steep green hills.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The radio message from Pago Pago",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh147.ref2",
        "source.wh147.ref5"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/disease-influenza-pandemic.md#image-lifecycle"
    }
  ]
};
