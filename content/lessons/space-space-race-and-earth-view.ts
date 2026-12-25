import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh172Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.space.space-race-and-earth-view",
      "status": "draft",
      "legacyAliases": [],
      "title": "The Space Race and the View of Earth",
      "masthead": "1957–1975 CE",
      "place": "Earth orbit and the Moon",
      "chronology": {
        "startYear": 1957,
        "endYear": 1975,
        "display": "1957–1975 CE",
        "approximate": false
      },
      "significance": "How did a race to show who had the strongest rockets give us a new view of home?",
      "learningOutcome": "Military rivalry put instruments and people into space. Some of the greatest discoveries came from looking back at Earth.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh172.story1",
          "heading": "A surprise through the window",
          "purpose": "Put the reader beside Bill Anders as the view slips away.",
          "modules": [
            {
              "id": "module.wh172.story1",
              "type": "prose",
              "body": "Bill Anders had the wrong film for the most colorful thing in sight.\n\nOn December 24, 1968, Apollo 8 was circling the Moon for the fourth time. Anders was photographing craters in black and white. As commander Frank Borman rolled the spacecraft, a blue globe streaked with white clouds appeared above the gray horizon. Earth!\n\nAnders asked Jim Lovell for color film and snapped a picture in black and white. Moments later he lost sight of Earth through the side window.",
              "claimIds": [
                "claim.wh172.story1"
              ],
              "sourceIds": [
                "source.wh172.ref3",
                "source.wh172.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh172.story2",
          "heading": "The sound of Sputnik",
          "purpose": "Connect the race to the Moon to Cold War fears about rocket power.",
          "modules": [
            {
              "id": "module.wh172.story2",
              "type": "prose",
              "body": "Eleven years earlier, the race that sent those three Americans to the Moon had begun with a beep. On October 4, 1957, the Soviet Union launched Sputnik 1, the first artificial [[satellite]] to orbit Earth. For 23 days its radio sent out a steady series of beeps.\n\nThe signal told listeners a Soviet rocket had put a machine into orbit. Could a rocket that powerful carry a weapon across an ocean? After a second Soviet launch, US senators held six weeks of hearings to investigate whether their Cold War rival was ahead in missiles.",
              "claimIds": [
                "claim.wh172.story2"
              ],
              "sourceIds": [
                "source.wh172.ref1",
                "source.wh172.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh172.story3",
          "heading": "A puzzling silence",
          "purpose": "Show how a reading of zero could have two opposite meanings.",
          "modules": [
            {
              "id": "module.wh172.story3",
              "type": "prose",
              "body": "On January 31, 1958, the United States put its first satellite, Explorer 1, into orbit. Physicist James Van Allen’s team had fitted it with a counter that registered fast particles hitting it in space.\n\nLow over Earth, the readings were about what the team expected. Higher up, the satellite sometimes reported zero. Had the particles vanished? Or were so many arriving at once that the counter couldn’t keep up?",
              "claimIds": [
                "claim.wh172.story3"
              ],
              "sourceIds": [
                "source.wh172.ref2",
                "source.wh172.ref5"
              ]
            }
          ]
        },
        {
          "id": "section.wh172.story4",
          "heading": "An invisible belt around Earth",
          "purpose": "Use a second flight and a laboratory test to resolve the mystery.",
          "modules": [
            {
              "id": "module.wh172.story4",
              "type": "prose",
              "body": "Explorer 1 had no way to save readings between passes over tracking stations. In March, Explorer 3 went up with a tape recorder. Now the team could follow the count as the satellite climbed. It shot up to the highest number the equipment could report, then dropped to zero.\n\nBack on Earth, scientists made similar counters go silent by flooding them with radiation. The counters needed a tiny pause between hits to reset. The zeros helped reveal a region packed with charged particles trapped by Earth’s magnetic field, part of what we call the Van Allen radiation belts.",
              "claimIds": [
                "claim.wh172.story4"
              ],
              "sourceIds": [
                "source.wh172.ref2",
                "source.wh172.ref5"
              ]
            },
            {
              "id": "module.wh172.evidence",
              "type": "knowledge",
              "eyebrow": "Rewind the Moon",
              "title": "Rewind the Moon",
              "body": "You’re editing a replay that ends with the famous color photo. Should you start three or four camera ticks earlier to catch the first time Anders calls out about Earth? Use the craters to work out how long a tick lasts.",
              "items": [
                {
                  "label": "The automatic camera",
                  "detail": "A camera fixed to Apollo 8 looked down at the Moon. Each new photo marks one tick."
                },
                {
                  "label": "Three crater pictures",
                  "detail": "In frame 2141, crater Meitner C is at the top. In 2142 it’s at the upper right. In 2143 the camera looks across the western rim of the larger crater Meitner. These three frames span 40 seconds."
                },
                {
                  "label": "The cabin recording",
                  "detail": "At 75 hours, 47 minutes and 30 seconds after launch, Anders calls out that Earth is coming up."
                },
                {
                  "label": "The first color photo",
                  "detail": "Anders captures the blue globe above the Moon’s gray horizon at 75 hours, 48 minutes and 39 seconds after launch, according to the flight reconstruction."
                }
              ],
              "sourceIds": [
                "source.wh172.ref3",
                "source.wh172.ref6"
              ],
              "claimIds": [
                "claim.wh172.clue1",
                "claim.wh172.clue2",
                "claim.wh172.clue3",
                "claim.wh172.clue4",
                "claim.wh172.finding"
              ]
            },
            {
              "id": "module.wh172.finding",
              "type": "prose",
              "body": "Rewind four ticks. The three crater pictures have two gaps between them, so each tick lasts 20 seconds. Anders spoke 69 seconds before the color shot. Three ticks take you back only 60 seconds. Four give you 80 seconds, leaving 11 seconds to watch the Moon slide past before Anders calls out.",
              "sourceIds": [
                "source.wh172.ref3",
                "source.wh172.ref6"
              ],
              "claimIds": [
                "claim.wh172.clue1",
                "claim.wh172.clue2",
                "claim.wh172.clue3",
                "claim.wh172.clue4",
                "claim.wh172.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh172.story5",
          "heading": "Rebuilding the moment",
          "purpose": "Explain why the astronauts first saw Earthrise on their fourth trip around the Moon.",
          "modules": [
            {
              "id": "module.wh172.story5",
              "type": "prose",
              "body": "Back aboard Apollo 8, Lovell spotted Earth through the hatch window. Anders found a clearer view through another window and took two color photos. The first became famous as Earthrise.\n\nWhy hadn’t they seen Earthrise on their first three trips around the Moon? A second camera had been photographing the ground automatically every 20 seconds. Decades later, NASA researchers matched craters in those pictures to a detailed map of the Moon. The matches showed where the craft had flown and how it turned.\n\nEach time Apollo 8 rounded the far side, Earth came over the horizon. Only on the fourth pass did the roll turn a window toward home.",
              "claimIds": [
                "claim.wh172.story5"
              ],
              "sourceIds": [
                "source.wh172.ref3",
                "source.wh172.ref6"
              ]
            }
          ]
        },
        {
          "id": "section.wh172.think",
          "heading": "Your turn",
          "purpose": "The timed pictures show parts of the Moon the spacecraft passed. Matching them to a map places the crew along its route.",
          "modules": [
            {
              "id": "module.wh172.think1",
              "type": "prompt",
              "promptId": "prompt.wh172.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh172.think2",
              "type": "prompt",
              "promptId": "prompt.wh172.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh172.word1",
          "label": "satellite",
          "kind": "word",
          "primarySectionId": "section.wh172.story2",
          "definition": "Here it means a machine launched into space to travel around Earth, carrying equipment such as a radio or a detector.",
          "gloss": "object circling a planet",
          "featured": true,
          "claimIds": [
            "claim.wh172.story2"
          ],
          "sourceIds": [
            "source.wh172.ref1",
            "source.wh172.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh172.story1",
        "section.wh172.story2",
        "section.wh172.story3",
        "section.wh172.story4",
        "section.wh172.story5",
        "section.wh172.think"
      ],
      "claimIds": [
        "claim.wh172.story1",
        "claim.wh172.story2",
        "claim.wh172.story3",
        "claim.wh172.story4",
        "claim.wh172.story5",
        "claim.wh172.clue1",
        "claim.wh172.clue2",
        "claim.wh172.clue3",
        "claim.wh172.clue4",
        "claim.wh172.finding"
      ],
      "sourceIds": [
        "source.wh172.ref3",
        "source.wh172.ref6",
        "source.wh172.ref1",
        "source.wh172.ref4",
        "source.wh172.ref2",
        "source.wh172.ref5"
      ],
      "mediaIds": [
        "media.wh172.hero"
      ],
      "promptIds": [
        "prompt.wh172.read",
        "prompt.wh172.apply"
      ],
      "heroMediaId": "media.wh172.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined view from Apollo 8 as Earth came into sight on December 24, 1968."
    }
  ],
  "claims": [
    {
      "id": "claim.wh172.story1",
      "statement": "Bill Anders took his first Earthrise photograph on black-and-white film during Apollo 8’s fourth orbit of the Moon on December 24, 1968.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref3",
        "source.wh172.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.story2",
      "statement": "After two Soviet satellite launches in 1957, a US Senate panel investigated whether the Soviet Union had a lead in missile technology.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref1",
        "source.wh172.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.story3",
      "statement": "Explorer 1’s particle detector sometimes counted nothing on the high parts of its orbit.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref2",
        "source.wh172.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.story4",
      "statement": "Explorer 3 recorded particle counts climbing to the instrument’s reporting limit before dropping to zero at high altitude.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref2",
        "source.wh172.ref5"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.story5",
      "statement": "NASA matched automatic photographs taken 20 seconds apart to a model of the lunar surface to reconstruct Apollo 8’s position and roll.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref3",
        "source.wh172.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.clue1",
      "statement": "The automatic camera — A camera fixed to Apollo 8 looked down at the Moon. Each new photo marks one tick.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref3",
        "source.wh172.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.clue2",
      "statement": "Three crater pictures — In frame 2141, crater Meitner C is at the top. In 2142 it’s at the upper right. In 2143 the camera looks across the western rim of the larger crater Meitner. These three frames span 40 seconds.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref3",
        "source.wh172.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.clue3",
      "statement": "The cabin recording — At 75 hours, 47 minutes and 30 seconds after launch, Anders calls out that Earth is coming up.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref3",
        "source.wh172.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.clue4",
      "statement": "The first color photo — Anders captures the blue globe above the Moon’s gray horizon at 75 hours, 48 minutes and 39 seconds after launch, according to the flight reconstruction.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref3",
        "source.wh172.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.finding",
      "statement": "Rewind four ticks. The three crater pictures have two gaps between them, so each tick lasts 20 seconds. Anders spoke 69 seconds before the color shot. Three ticks take you back only 60 seconds. Four give you 80 seconds, leaving 11 seconds to watch the Moon slide past before Anders calls out.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref3",
        "source.wh172.ref6"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh172.ref1",
      "title": "60 years ago: The U.S. Response to Sputnik - NASA",
      "publisher": "nasa.gov",
      "url": "https://www.nasa.gov/history/60-years-ago-the-u-s-response-to-sputnik/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. John Uri’s opening two paragraphs identify the October and November 1957 Soviet launches and the Senate’s six weeks of hearings into a perceived missile gap. The account documents American fears, without establishing a Soviet missile advantage.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh172.ref2",
      "title": "Explorer 1 - Earth Missions - NASA Jet Propulsion Laboratory | NASA Jet Propulsion Laboratory (JPL)",
      "publisher": "jpl.nasa.gov",
      "url": "https://www.jpl.nasa.gov/missions/explorer-1/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. JPL’s ‘About the mission’ identifies the January 31, 1958 launch as the first successful US satellite, describes Van Allen’s saturation hypothesis, and explains magnetic trapping and subsequent confirmation.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh172.ref3",
      "title": "Earthrise Revisited - NASA Science",
      "publisher": "science.nasa.gov",
      "url": "https://science.nasa.gov/earth/earth-observatory/earthrise-revisited-82693/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The December 24, 1968 account identifies the crew, fourth orbit, roll, side window and film change. The automatic-camera and LRO reconstruction paragraphs explain the 20-second spacing and terrain matching. The final analysis explains the three unseen Earthrises.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh172.ref4",
      "title": "Sputnik: Traveling Companion",
      "publisher": "Sputnik: Traveling Companion",
      "url": "https://science.nasa.gov/image-article/apod-2000-october-07-sputnik-traveling-companion/",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. NASA’s Astronomy Picture of the Day explanation identifies the first artificial Earth satellite, the Soviet launch date, the 23-day beeping signal and the link to the Moon race."
    },
    {
      "id": "source.wh172.ref5",
      "title": "Explorers 1 and 3",
      "publisher": "Explorers 1 and 3",
      "url": "https://pwg.gsfc.nasa.gov/Education/wexp13.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. The paragraphs around the Explorer 3 count trace contrast Explorer 1’s lack of a recorder and its high-altitude zeros with Explorer 3’s March launch and recorded rise to the transmission limit before zero. The laboratory paragraph explains why counters needed time to recover between hits."
    },
    {
      "id": "source.wh172.ref6",
      "title": "Apollo 8 Flight Journal — Day 4: Lunar Orbit 4",
      "publisher": "Apollo 8 Flight Journal — Day 4: Lunar Orbit 4",
      "url": "https://www.apollojournals.org/afj/ap08fj/16day4_orbit4.html",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening camera setup and AS08-12-2141 through 2143 captions identify the lenses, interval, mounting and Meitner sequence. Crew audio and editorial reconstruction at 075:47:30–075:49:09 describe the film request and change of windows. Frames AS08-13-2329, AS08-14-2383 and 2384 are placed at 075:47:44, 075:48:39 and 075:49:09."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh172.read",
      "lessonId": "lesson.space.space-race-and-earth-view",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did scientists take a second look at the zero counts?",
      "hint": "Look again at “A puzzling silence”.",
      "explanation": "A flood of particles could overwhelm the counter. Later observations confirmed a region full of them.",
      "options": [
        {
          "label": "The astronauts might have pointed the camera away from Earth.",
          "feedback": "Look again at “A puzzling silence”. Think about what the instrument was trying to count.",
          "id": "option.wh172.choice2"
        },
        {
          "label": "The satellite might have stopped sending data on every orbit.",
          "feedback": "Look again at “A puzzling silence”. Think about what the instrument was trying to count.",
          "id": "option.wh172.choice3"
        },
        {
          "label": "Too many particles might have overwhelmed the instrument.",
          "feedback": "A flood of particles could overwhelm the counter. Later observations confirmed a region full of them.",
          "id": "option.wh172.choice1"
        }
      ],
      "bestOptionId": "option.wh172.choice1"
    },
    {
      "id": "prompt.wh172.apply",
      "lessonId": "lesson.space.space-race-and-earth-view",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "You want to work out where Apollo 8 was when Earth came into view. How could the second camera help?",
      "hint": "Look again at “Rebuilding the moment”. Think about what you could match to a map.",
      "explanation": "The timed pictures show parts of the Moon the spacecraft passed. Matching them to a map places the crew along its route."
    }
  ],
  "cards": [
    {
      "id": "card.wh172.story",
      "title": "Earthrise",
      "category": "artifact",
      "cardClass": "witness",
      "date": {
        "startYear": 1957,
        "endYear": 1975,
        "display": "1957–1975 CE",
        "approximate": false
      },
      "place": "Earth orbit and the Moon",
      "significance": "A mission to study the Moon gave people a view of their own bright planet against the Moon’s gray surface.",
      "revealTitle": "Earthrise",
      "revealBody": "The first picture caught Earth in black and white. While the crew scrambled for color film, Apollo 8 kept rolling. Lovell saw Earth through the hatch, and Anders found another clear window in time to capture the blue.",
      "depictionLabel": "Reconstruction · Earthrise",
      "facts": [
        "The crew first saw Earthrise on their fourth lunar orbit.",
        "Anders used a long 250 mm lens for the first shot.",
        "Only 55 seconds separated the black-and-white photo from the first color photo.",
        "Anders adjusted the exposure and took a second color shot 30 seconds later."
      ],
      "lessonIds": [
        "lesson.space.space-race-and-earth-view"
      ],
      "sourceIds": [
        "source.wh172.ref3",
        "source.wh172.ref6",
        "source.wh172.ref1",
        "source.wh172.ref4",
        "source.wh172.ref2",
        "source.wh172.ref5"
      ],
      "mediaId": "media.wh172.hero",
      "unlockLessonId": "lesson.space.space-race-and-earth-view",
      "recallPrompt": "How did a change of windows save the blue in Earthrise?"
    }
  ],
  "media": [
    {
      "id": "media.wh172.hero",
      "locator": mediaLocator('media.wh172.hero'),
      "alt": "A white-gloved hand aims a black film camera through a spacecraft window at blue Earth above the Moon’s sloping, cratered horizon.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "Earthrise",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh172.ref3",
        "source.wh172.ref6"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/space-space-race-and-earth-view.md#image-lifecycle"
    }
  ]
};
