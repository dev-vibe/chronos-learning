import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh164Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.rights.civil-rights-and-global-freedom-struggles",
      "status": "draft",
      "legacyAliases": [],
      "title": "Civil Rights and Global Freedom Struggles",
      "masthead": "c. 1945–1975 CE",
      "place": "The United States and Australia",
      "chronology": {
        "startYear": 1945,
        "endYear": 1975,
        "display": "c. 1945–1975 CE",
        "approximate": true
      },
      "significance": "How did a protest about American bus travel end up at an Australian pool gate?",
      "learningOutcome": "Activists borrowed a tactic across oceans. They used it to expose different rules about who could enter an ordinary public place.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh164.story1",
          "heading": "Back at the pool",
          "purpose": "Introduce the puzzle of a child who could swim during school but be turned away afterward.",
          "modules": [
            {
              "id": "module.wh164.story1",
              "type": "prose",
              "body": "In Moree, Australia, the end of the school day could cost you the right to swim. On Wednesday afternoons during swimming season, Aboriginal students from Moree High could use the town pool with their teachers. Once school was out, the pool could turn those same swimmers away.\n\nIn February 1965, a bus carrying university students came back to Moree. They joined local Aboriginal families at the pool. What would it take for children to come here on their own time?",
              "claimIds": [
                "claim.wh164.story1"
              ],
              "sourceIds": [
                "source.wh164.ref3",
                "source.wh164.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh164.story2",
          "heading": "A ride across state lines",
          "purpose": "Show how passengers could test whether a court ruling worked in daily life.",
          "modules": [
            {
              "id": "module.wh164.story2",
              "type": "prose",
              "body": "In May 1961, nearly four years earlier, 13 Black and white passengers boarded two buses in Washington, D.C. They headed south across state lines. They called themselves Freedom Riders.\n\nThe US Supreme Court had ruled against [[segregation]] in facilities serving passengers traveling between states. Yet many Southern bus stations still kept Black and white travelers apart, even while they waited for the same bus.\n\nThe riders had a simple test. Travel together, sit together and try to use the same waiting room. Would anyone stop them?",
              "claimIds": [
                "claim.wh164.story2"
              ],
              "sourceIds": [
                "source.wh164.ref1",
                "source.wh164.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh164.story3",
          "heading": "A risk at every stop",
          "purpose": "Explain why volunteers chose to continue the rides after attacks in Alabama.",
          "modules": [
            {
              "id": "module.wh164.story3",
              "type": "prose",
              "body": "Near Anniston, Alabama, a white mob firebombed one of the buses. The organizers called off the trip. Student activist Diane Nash feared that if the rides ended there, attackers would learn they could stop a protest with violence.\n\nThree days after the firebombing, ten more volunteers boarded a bus in Nashville. Hundreds eventually joined the rides. News of the attacks put pressure on federal officials. That November, new orders took effect requiring interstate bus companies and stations to end segregation.",
              "claimIds": [
                "claim.wh164.story3"
              ],
              "sourceIds": [
                "source.wh164.ref1",
                "source.wh164.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh164.story4",
          "heading": "A different rule in Moree",
          "purpose": "Connect the American tactic to the local campaign and explain why the bus returned.",
          "modules": [
            {
              "id": "module.wh164.story4",
              "type": "prose",
              "body": "The American rides inspired Aboriginal student leader Charles Perkins and other University of Sydney students to take a bus through rural New South Wales. In Moree, the town council itself had passed the rule barring Aboriginal people from the pool.\n\nOn the riders’ first visit, the mayor let a group of Aboriginal children in. That evening, local Aboriginal resident Neville Kelly asked a public meeting to back scrapping the rule. The vote went his way.\n\nThen local supporter Bob Brown phoned the riders. Another group of children had just been turned away. The riders headed back to help families win access that would last.",
              "claimIds": [
                "claim.wh164.story4"
              ],
              "sourceIds": [
                "source.wh164.ref2",
                "source.wh164.ref3",
                "source.wh164.ref4"
              ]
            },
            {
              "id": "module.wh164.evidence",
              "type": "knowledge",
              "eyebrow": "Which order would open the gate?",
              "title": "Which order would open the gate?",
              "body": "You have two instructions to deliver. One says “Enforce the ruling. Make people follow it.” The other says “Repeal the rule. Get rid of it.” Send one to the US officials responsible for interstate buses and one to Moree’s council. Which goes where? Use the Wednesday swim to check your choice.",
              "items": [
                {
                  "label": "US Supreme Court, 1960",
                  "detail": "The Court ruled that Bruce Boynton, a Black passenger traveling between states, had the right to stay in the white section of a bus station restaurant."
                },
                {
                  "label": "Southern bus stations, 1961",
                  "detail": "Travelers still faced separate waiting areas and lunch counters based on race."
                },
                {
                  "label": "Moree council, 1955",
                  "detail": "The council barred Aboriginal people from its baths."
                },
                {
                  "label": "Moree High School, 1961",
                  "detail": "The council approved supervised Wednesday swims for Aboriginal pupils during the swimming season. The ban still applied after school."
                }
              ],
              "sourceIds": [
                "source.wh164.ref1",
                "source.wh164.ref2",
                "source.wh164.ref4",
                "source.wh164.ref6",
                "source.wh164.ref7"
              ],
              "claimIds": [
                "claim.wh164.clue1",
                "claim.wh164.clue2",
                "claim.wh164.clue3",
                "claim.wh164.clue4",
                "claim.wh164.finding"
              ]
            },
            {
              "id": "module.wh164.finding",
              "type": "prose",
              "body": "Send “Enforce” to US officials. The court had already ruled against segregation. Send “Repeal” to Moree. The Wednesday swim was an exception. Enforcing the council’s rule after school would keep children out.",
              "sourceIds": [
                "source.wh164.ref1",
                "source.wh164.ref2",
                "source.wh164.ref4",
                "source.wh164.ref6",
                "source.wh164.ref7"
              ],
              "claimIds": [
                "claim.wh164.clue1",
                "claim.wh164.clue2",
                "claim.wh164.clue3",
                "claim.wh164.clue4",
                "claim.wh164.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh164.story5",
          "heading": "Changing the town rule",
          "purpose": "Distinguish the mayor’s pledge from the council’s decision and consider what it meant for families.",
          "modules": [
            {
              "id": "module.wh164.story5",
              "type": "prose",
              "body": "At the pool, student Ann Curthoys counted nine children who had been refused entry. In her diary she describes how the riders lined up behind them. People in the crowd hurled eggs and tomatoes. For three hours the protesters kept asking to enter.\n\nWhile students outside sang freedom songs, the mayor met with the ride’s leaders. He agreed to ask the council to scrap the ban. The council eventually did. The pool staff could no longer point to that rule to turn a child away after school.",
              "claimIds": [
                "claim.wh164.story5"
              ],
              "sourceIds": [
                "source.wh164.ref2",
                "source.wh164.ref3",
                "source.wh164.ref4",
                "source.wh164.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh164.think",
          "heading": "Your turn",
          "purpose": "The US riders tested whether staff would obey a ruling by traveling and sitting together.",
          "modules": [
            {
              "id": "module.wh164.think1",
              "type": "prompt",
              "promptId": "prompt.wh164.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh164.think2",
              "type": "prompt",
              "promptId": "prompt.wh164.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh164.word1",
          "label": "segregation",
          "kind": "word",
          "primarySectionId": "section.wh164.story2",
          "definition": "Here it meant making people use different spaces because of their race.",
          "gloss": "forcing people into separate groups",
          "featured": true,
          "claimIds": [
            "claim.wh164.story2"
          ],
          "sourceIds": [
            "source.wh164.ref1",
            "source.wh164.ref6"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh164.story1",
        "section.wh164.story2",
        "section.wh164.story3",
        "section.wh164.story4",
        "section.wh164.story5",
        "section.wh164.think"
      ],
      "claimIds": [
        "claim.wh164.story1",
        "claim.wh164.story2",
        "claim.wh164.story3",
        "claim.wh164.story4",
        "claim.wh164.story5",
        "claim.wh164.clue1",
        "claim.wh164.clue2",
        "claim.wh164.clue3",
        "claim.wh164.clue4",
        "claim.wh164.finding"
      ],
      "sourceIds": [
        "source.wh164.ref3",
        "source.wh164.ref4",
        "source.wh164.ref1",
        "source.wh164.ref6",
        "source.wh164.ref2",
        "source.wh164.ref5",
        "source.wh164.ref7"
      ],
      "mediaIds": [
        "media.wh164.hero"
      ],
      "promptIds": [
        "prompt.wh164.read",
        "prompt.wh164.apply"
      ],
      "heroMediaId": "media.wh164.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An artist’s reconstruction of Aboriginal families and Freedom Riders at Moree Baths, New South Wales, in February 1965."
    }
  ],
  "claims": [
    {
      "id": "claim.wh164.story1",
      "statement": "From 1961, Moree’s council allowed Aboriginal pupils from Moree High School to swim under school supervision on Wednesday afternoons during swimming season.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref3",
        "source.wh164.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.story2",
      "statement": "In May 1961, Black and white Freedom Riders traveled south from Washington, D.C., to test compliance with a US Supreme Court ruling on interstate travel.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref1",
        "source.wh164.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.story3",
      "statement": "On May 17, 1961, ten volunteers left Nashville to resume the Freedom Rides after attacks in Alabama.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref1",
        "source.wh164.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.story4",
      "statement": "After the Freedom Riders left Moree, Bob Brown reported that the pool had again refused entry to Aboriginal children.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref2",
        "source.wh164.ref3",
        "source.wh164.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.story5",
      "statement": "During the return protest at Moree Baths, the mayor agreed to propose repeal of the council’s 1955 rule.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref2",
        "source.wh164.ref3",
        "source.wh164.ref4",
        "source.wh164.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.clue1",
      "statement": "US Supreme Court, 1960 — The Court ruled that Bruce Boynton, a Black passenger traveling between states, had the right to stay in the white section of a bus station restaurant.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref1",
        "source.wh164.ref2",
        "source.wh164.ref4",
        "source.wh164.ref6",
        "source.wh164.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.clue2",
      "statement": "Southern bus stations, 1961 — Travelers still faced separate waiting areas and lunch counters based on race.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref1",
        "source.wh164.ref2",
        "source.wh164.ref4",
        "source.wh164.ref6",
        "source.wh164.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.clue3",
      "statement": "Moree council, 1955 — The council barred Aboriginal people from its baths.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref1",
        "source.wh164.ref2",
        "source.wh164.ref4",
        "source.wh164.ref6",
        "source.wh164.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.clue4",
      "statement": "Moree High School, 1961 — The council approved supervised Wednesday swims for Aboriginal pupils during the swimming season. The ban still applied after school.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref1",
        "source.wh164.ref2",
        "source.wh164.ref4",
        "source.wh164.ref6",
        "source.wh164.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh164.finding",
      "statement": "Send “Enforce” to US officials. The court had already ruled against segregation. Send “Repeal” to Moree. The Wednesday swim was an exception. Enforcing the council’s rule after school would keep children out.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh164.ref1",
        "source.wh164.ref2",
        "source.wh164.ref4",
        "source.wh164.ref6",
        "source.wh164.ref7"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh164.ref1",
      "title": "Freedom Rides | The Martin Luther King, Jr. Research and Education Institute",
      "publisher": "kinginstitute.stanford.edu",
      "url": "https://kinginstitute.stanford.edu/freedom-rides",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Paragraphs on Morgan and Boynton and the May 4 departure explain the rulings and the test. The May 14–17 account describes Nash’s argument and the Nashville volunteers. The May 29 paragraph gives the November 1 effective date.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh164.ref2",
      "title": "Moree Baths and Swimming Pool Complex - DCCEEW",
      "publisher": "dcceew.gov.au",
      "url": "https://www.dcceew.gov.au/parks-heritage/heritage/places/national/moree-baths",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. ‘Freedom Ride’ identifies the American inspiration, Charles Perkins and the Sydney students. ‘Moree Baths and Swimming Pool Complex’ describes the council’s ban, the hours of protest, press coverage and repeal.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh164.ref3",
      "title": "1965 Freedom Ride Blue Plaque Trail | Blue Plaques | Environment and Heritage",
      "publisher": "environment.nsw.gov.au",
      "url": "https://www.environment.nsw.gov.au/topics/heritage/blue-plaques/1965-freedom-ride",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. ‘Moree – Kamilaroi Country’, Moree War Memorial Hall, records Neville Kelly’s motion at the public meeting, the return with children, local families’ participation and the mayor’s agreement.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh164.ref4",
      "title": "Moree Baths and Swimming Pool",
      "publisher": "Moree Baths and Swimming Pool",
      "url": "https://www.dcceew.gov.au/sites/default/files/documents/moree-baths.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Australian heritage assessment, pp. 4–5, reproduces the ordinance and gives the specific Wednesday school exception and first admission. The longer account on pp. 11–12 describes Bob Brown’s phone call, the new refusal and the mayor’s proposal."
    },
    {
      "id": "source.wh164.ref5",
      "title": "Ann Curthoys’ diaries | AIATSIS",
      "publisher": "AIATSIS",
      "url": "https://aiatsis.gov.au/collection/featured-collections/ann-curthoys-diaries?page=1",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. 1965 diary, pages 18–21. Curthoys counts nine children, describes lining up behind them, eggs and tomatoes, singing during negotiations and the proposed motion to rescind the ban."
    },
    {
      "id": "source.wh164.ref6",
      "title": "History & Culture – Freedom Riders National Monument | US National Park Service",
      "publisher": "US National Park Service",
      "url": "https://www.nps.gov/frri/learn/historyculture.htm",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening three paragraphs identify segregated waiting areas and lunch counters, the attack outside Anniston, growth from 13 riders to over 400 and the federal requirement for November 1."
    },
    {
      "id": "source.wh164.ref7",
      "title": "Boynton v. Virginia, 364 U.S. 454 (1960)",
      "publisher": "Boynton v. Virginia, 364 U.S. 454 (1960)",
      "url": "https://supreme.justia.com/cases/federal/us/364/454/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. US Supreme Court syllabus, holding 2 and 2(a), identifies the passenger’s federal right to remain in the restaurant under the Interstate Commerce Act and the conditions covering terminal services."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh164.read",
      "lessonId": "lesson.rights.civil-rights-and-global-freedom-struggles",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did the Australian riders return to Moree?",
      "hint": "Look again at “A different rule in Moree”.",
      "explanation": "A lasting change meant removing the rule that could keep the children out again.",
      "options": [
        {
          "label": "They wanted a separate waiting room at the local bus station.",
          "feedback": "Look again at “A different rule in Moree”. Think about what might happen after a single visit.",
          "id": "option.wh164.choice2"
        },
        {
          "label": "They wanted the town to pay for a new pool.",
          "feedback": "Look again at “A different rule in Moree”. Think about what might happen after a single visit.",
          "id": "option.wh164.choice3"
        },
        {
          "label": "They wanted the children to have lasting access to the pool.",
          "feedback": "A lasting change meant removing the rule that could keep the children out again.",
          "id": "option.wh164.choice1"
        }
      ],
      "bestOptionId": "option.wh164.choice1"
    },
    {
      "id": "prompt.wh164.apply",
      "lessonId": "lesson.rights.civil-rights-and-global-freedom-struggles",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "A court opens a waiting room to everyone. Staff keep turning people away. Which ride would help you plan a protest, and why?",
      "hint": "Look again at “A ride across state lines”. Look for the place where the law had already changed.",
      "explanation": "The US riders tested whether staff would obey a ruling by traveling and sitting together."
    }
  ],
  "cards": [
    {
      "id": "card.wh164.story",
      "title": "The Wednesday swim at Moree Baths",
      "category": "place",
      "cardClass": "witness",
      "date": {
        "startYear": 1945,
        "endYear": 1975,
        "display": "c. 1945–1975 CE",
        "approximate": true
      },
      "place": "The United States and Australia",
      "significance": "Moree’s swimming pool became a national example of how a town council could enforce racial discrimination.",
      "revealTitle": "The Wednesday swim at Moree Baths",
      "revealBody": "The council made an exception for supervised Wednesday swims. Local families and Freedom Riders pushed for the council to remove the ban that still applied when school ended.",
      "depictionLabel": "Reconstruction · The Wednesday swim at Moree Baths",
      "facts": [
        "Moree’s pool rule dated to 1955.",
        "Neville Kelly asked a public meeting to support repeal.",
        "Ann Curthoys recorded nine children refused entry on the return visit.",
        "The mayor agreed to propose repeal while students sang outside."
      ],
      "lessonIds": [
        "lesson.rights.civil-rights-and-global-freedom-struggles"
      ],
      "sourceIds": [
        "source.wh164.ref3",
        "source.wh164.ref4",
        "source.wh164.ref1",
        "source.wh164.ref6",
        "source.wh164.ref2",
        "source.wh164.ref5",
        "source.wh164.ref7"
      ],
      "mediaId": "media.wh164.hero",
      "unlockLessonId": "lesson.rights.civil-rights-and-global-freedom-struggles",
      "recallPrompt": "How could an Aboriginal student at Moree High be allowed in the water one hour and barred the next?"
    }
  ],
  "media": [
    {
      "id": "media.wh164.hero",
      "locator": mediaLocator('media.wh164.hero'),
      "alt": "Two Aboriginal children hold striped towels beside a woman at the pool entrance. Students line up behind them, with blue water visible beyond the rail.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "The Wednesday swim at Moree Baths",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh164.ref3",
        "source.wh164.ref4"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/rights-civil-rights-and-global-freedom-struggles.md#image-lifecycle"
    }
  ]
};
