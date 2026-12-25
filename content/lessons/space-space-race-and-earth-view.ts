import type { AuthoredContentModule } from '../assemble';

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
          "purpose": "Bill Anders was photographing the Moon when his spacecraft began to roll.",
          "modules": [
            {
              "id": "module.wh172.story1",
              "type": "prose",
              "body": "Bill Anders was photographing the Moon when his spacecraft began to roll. Over the gray horizon came something blue, streaked with white. It was Earth. Anders reached for color film. On December 24, 1968, three people in Apollo 8 could see their entire home planet at once.",
              "claimIds": [
                "claim.wh172.story1"
              ],
              "sourceIds": [
                "source.wh172.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh172.story2",
          "heading": "The sound of Sputnik",
          "purpose": "Eleven years earlier, the Soviet Union had sent a small satellite called Sputnik around Earth.",
          "modules": [
            {
              "id": "module.wh172.story2",
              "type": "prose",
              "body": "Eleven years earlier, the Soviet Union had sent a small [[satellite]] called Sputnik around Earth. Its radio signal could be heard far beyond Soviet borders. In the United States, officials wondered what else a rocket that powerful could carry. A rocket capable of lifting a satellite might also be able to deliver a weapon across an ocean.",
              "claimIds": [
                "claim.wh172.story2"
              ],
              "sourceIds": [
                "source.wh172.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh172.story3",
          "heading": "A puzzling silence",
          "purpose": "The first successful American satellite, Explorer 1, carried an instrument to count fast particles in space.",
          "modules": [
            {
              "id": "module.wh172.story3",
              "type": "prose",
              "body": "The first successful American satellite, Explorer 1, carried an instrument to count fast particles in space. Sometimes it sent back a count of zero. Could there really be stretches of space with nothing to count? The scientists had another idea. Perhaps there were so many particles that the instrument couldn’t keep up.",
              "claimIds": [
                "claim.wh172.story3"
              ],
              "sourceIds": [
                "source.wh172.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh172.story4",
          "heading": "An invisible belt around Earth",
          "purpose": "Another satellite helped confirm the surprising answer.",
          "modules": [
            {
              "id": "module.wh172.story4",
              "type": "prose",
              "body": "Another satellite helped confirm the surprising answer. Earth is surrounded by regions where its magnetic field traps charged particles. These regions became known as the Van Allen radiation belts. Future crews traveling beyond Earth would have to pass through them.",
              "claimIds": [
                "claim.wh172.story4"
              ],
              "sourceIds": [
                "source.wh172.ref2"
              ]
            }
          ]
        },
        {
          "id": "section.wh172.story5",
          "heading": "Rebuilding the moment",
          "purpose": "Years after Apollo 8, people wanted to know exactly how Earth had come into view.",
          "modules": [
            {
              "id": "module.wh172.story5",
              "type": "prose",
              "body": "Years after Apollo 8, people wanted to know exactly how Earth had come into view. A second camera had automatically photographed the Moon every twenty seconds. By matching those pictures to a detailed map, investigators worked out where the spacecraft was and which way it turned. The crew had traveled all that way to study the Moon. One of the pictures people remembered most was of home.",
              "claimIds": [
                "claim.wh172.story5"
              ],
              "sourceIds": [
                "source.wh172.ref3"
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
            "source.wh172.ref1"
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
        "claim.wh172.story5"
      ],
      "sourceIds": [
        "source.wh172.ref1",
        "source.wh172.ref2",
        "source.wh172.ref3"
      ],
      "mediaIds": [],
      "promptIds": [
        "prompt.wh172.read",
        "prompt.wh172.apply"
      ]
    }
  ],
  "claims": [
    {
      "id": "claim.wh172.story1",
      "statement": "Bill Anders was photographing the Moon when his spacecraft began to roll.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.story2",
      "statement": "Eleven years earlier, the Soviet Union had sent a small satellite called Sputnik around Earth.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.story3",
      "statement": "The first successful American satellite, Explorer 1, carried an instrument to count fast particles in space.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.story4",
      "statement": "Another satellite helped confirm the surprising answer.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref2"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh172.story5",
      "statement": "Years after Apollo 8, people wanted to know exactly how Earth had come into view.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh172.ref3"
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
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. US response to Sputnik, Senate inquiry. Documents US military concern, not proof of a missile advantage.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh172.ref2",
      "title": "Explorer 1 - Earth Missions - NASA Jet Propulsion Laboratory | NASA Jet Propulsion Laboratory (JPL)",
      "publisher": "jpl.nasa.gov",
      "url": "https://www.jpl.nasa.gov/missions/explorer-1/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Explorer 1 science and later confirmation. Instrument discovery and corroborating satellite.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh172.ref3",
      "title": "Earthrise Revisited - NASA Science",
      "publisher": "science.nasa.gov",
      "url": "https://science.nasa.gov/earth/earth-observatory/earthrise-revisited-82693/",
      "accessedOn": "2026-12-24",
      "licenseOrUse": "Research and paraphrase only. Fourth orbit and automatic photographs. NASA reconstruction, supported by timed images and terrain data.",
      "reviewStatus": "review-required"
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh172.read",
      "lessonId": "lesson.space.space-race-and-earth-view",
      "kind": "supported-selection",
      "required": true,
      "question": "Why did scientists take a second look at the zero counts?",
      "hint": "Look again at “A puzzling silence”. Think about what the instrument was trying to count.",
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
  ]
};
