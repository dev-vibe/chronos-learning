import type { AuthoredContentModule } from '../assemble';
import { mediaLocator } from '../shared/media-locator';

export const wh70Content: AuthoredContentModule = {
  "lessons": [
    {
      "id": "lesson.southeast-asia.khmer-water-and-power",
      "status": "draft",
      "legacyAliases": [],
      "title": "Khmer States, Water, and Angkor",
      "masthead": "c. 800–1300 CE",
      "place": "Angkor in present-day Cambodia",
      "chronology": {
        "startYear": 800,
        "endYear": 1300,
        "display": "c. 800–1300 CE",
        "approximate": true
      },
      "significance": "Where did everyone who built and cared for the temples live?",
      "learningOutcome": "Khmer rulers and local communities built an enormous city around shrines, roads, ponds and canals. Managing water helped people cope with the long wait between rainy seasons.",
      "orientationPlacement": "after-opening",
      "sections": [
        {
          "id": "section.wh70.story1",
          "heading": "Five towers on an island",
          "purpose": "A doorway at Prasat Kravan records a ceremony in 921 CE, but where did the temple’s builders go home to eat?",
          "modules": [
            {
              "id": "module.wh70.story1",
              "type": "prose",
              "body": "At Angkor in present-day Cambodia, imagine crossing a narrow causeway over a moat. Five brick towers stand shoulder to shoulder on the other side. Step inside the middle tower and count the arms of the Hindu god Vishnu carved into the brick wall. Eight!\n\nA Khmer court official had this temple, Prasat Kravan, built. Writing on a doorway tells us that a statue of Vishnu was dedicated here in 921 CE. Now try a much harder question. Where did the people who carved those bricks go home to eat?",
              "claimIds": [
                "claim.wh70.story1"
              ],
              "sourceIds": [
                "source.wh70.ref1"
              ]
            }
          ]
        },
        {
          "id": "section.wh70.story2",
          "heading": "Houses beyond the temples",
          "purpose": "The buildings that survived give us an incomplete picture of the Khmer capital.",
          "modules": [
            {
              "id": "module.wh70.story2",
              "type": "prose",
              "body": "For centuries, Khmer kings built temples across their sprawling capital. Many homes were made of materials like wood that rot away. A whole neighborhood could disappear while its shrine still stood.\n\nBut think about what might survive in a kitchen. A wooden spoon could rot. A broken clay pot could lie in the soil for centuries, still black with soot. Where would you start digging?",
              "claimIds": [
                "claim.wh70.story2"
              ],
              "sourceIds": [
                "source.wh70.ref2",
                "source.wh70.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh70.story3",
          "heading": "A map through the trees",
          "purpose": "Airborne lasers helped archaeologists trace small changes in ground height across the forest.",
          "modules": [
            {
              "id": "module.wh70.story3",
              "type": "prose",
              "body": "At another temple, Angkor Wat, built in the 1100s, archaeologists walking the grounds noticed low bumps and hollows. Trees made it hard to see how far the pattern went.\n\nIn 2012 a team flew over Angkor with a laser scanner. Some pulses of light slipped between the leaves and bounced off the ground. By timing their return, researchers could measure the distance to the earth below. They used those measurements to make a map of the land beneath the trees. This technique is called lidar.",
              "claimIds": [
                "claim.wh70.story3"
              ],
              "sourceIds": [
                "source.wh70.ref2",
                "source.wh70.ref3"
              ]
            }
          ]
        },
        {
          "id": "section.wh70.story4",
          "heading": "Neighborhoods built around water",
          "purpose": "Repeated groups of mounds and ponds suggested places to look for homes, and excavations turned up traces of cooking.",
          "modules": [
            {
              "id": "module.wh70.story4",
              "type": "prose",
              "body": "Inside the walls of Angkor Wat, the map showed block after block of low mounds beside shallow hollows. Researchers estimate that these grounds once held around 250 to 300 ponds.\n\nThe mounds offered raised ground for homes. Several families could share a pond during the long dry season. Imagine carrying a heavy jar of water home to cook rice. How far would you want to walk every day?\n\nWhen archaeologists dug into the mounds, they found signs of cooking. Some pieces of pottery still carried soot. We’ve found likely kitchens at Angkor Wat. Where the earlier carvers of Prasat Kravan ate is still a mystery.",
              "claimIds": [
                "claim.wh70.story4"
              ],
              "sourceIds": [
                "source.wh70.ref2",
                "source.wh70.ref3"
              ]
            },
            {
              "id": "module.wh70.evidence",
              "type": "knowledge",
              "eyebrow": "Two high spots, one likely kitchen",
              "title": "Two high spots, one likely kitchen",
              "body": "Give each feature a map symbol. Use a wave for water, a footprint for a crossing and a pot for a likely home. You can use a symbol twice. Which two features rise above water but need different symbols?",
              "items": [
                {
                  "label": "A · Around Prasat Kravan",
                  "detail": "A moat surrounds the terrace that holds the five towers."
                },
                {
                  "label": "B · Inside Angkor Wat",
                  "detail": "Low mounds repeat across several blocks. Most mounds the team tested showed signs of activities like cooking or building a house."
                },
                {
                  "label": "C · West of Prasat Kravan",
                  "detail": "A narrow raised strip runs from the outer bank of the moat to the temple terrace."
                },
                {
                  "label": "D · Beside the mounds",
                  "detail": "At Angkor Wat, hollows appear again and again beside the high spots. Researchers took soil samples to check for signs of standing water."
                }
              ],
              "sourceIds": [
                "source.wh70.ref1",
                "source.wh70.ref2",
                "source.wh70.ref3"
              ],
              "claimIds": [
                "claim.wh70.clue1",
                "claim.wh70.clue2",
                "claim.wh70.clue3",
                "claim.wh70.clue4",
                "claim.wh70.finding"
              ]
            },
            {
              "id": "module.wh70.finding",
              "type": "prose",
              "body": "Waves go on A and D, the moat and likely ponds. B and C both rise above the water. Give C the footprint because it joins two banks. Give B the pot because the cooking traces support the case for homes. Height alone could have sent you digging for a kitchen in the middle of a road!",
              "sourceIds": [
                "source.wh70.ref1",
                "source.wh70.ref2",
                "source.wh70.ref3"
              ],
              "claimIds": [
                "claim.wh70.clue1",
                "claim.wh70.clue2",
                "claim.wh70.clue3",
                "claim.wh70.clue4",
                "claim.wh70.finding"
              ]
            }
          ]
        },
        {
          "id": "section.wh70.story5",
          "heading": "Keeping the city working",
          "purpose": "Generations of people at Angkor shaped the land to cope with heavy monsoon rains and months of dry weather.",
          "modules": [
            {
              "id": "module.wh70.story5",
              "type": "prose",
              "body": "Now picture the first heavy rains of the monsoon. The same family that needed water for cooking might soon have too much water at the door.\n\nBetween about 800 and 1300 CE, generations of workers dug canals and built huge reservoirs across Angkor. They piled earth into banks to steer floodwater away or hold it for the dry months. A single [[embankment]] could even double as a road. If the water broke through, neighbors might have two good reasons to hurry out and mend it.",
              "claimIds": [
                "claim.wh70.story5"
              ],
              "sourceIds": [
                "source.wh70.ref4"
              ]
            }
          ]
        },
        {
          "id": "section.wh70.think",
          "heading": "Your turn",
          "purpose": "A nearby pond would save families from carrying heavy water such a long way.",
          "modules": [
            {
              "id": "module.wh70.think1",
              "type": "prompt",
              "promptId": "prompt.wh70.read",
              "claimIds": [],
              "sourceIds": []
            },
            {
              "id": "module.wh70.think2",
              "type": "prompt",
              "promptId": "prompt.wh70.apply",
              "claimIds": [],
              "sourceIds": []
            }
          ]
        }
      ],
      "terms": [
        {
          "id": "term.wh70.word1",
          "label": "embankment",
          "kind": "word",
          "primarySectionId": "section.wh70.story5",
          "definition": "A ridge made by piling up soil, often to hold back water.",
          "gloss": "raised bank of earth",
          "featured": true,
          "claimIds": [
            "claim.wh70.story5"
          ],
          "sourceIds": [
            "source.wh70.ref4"
          ]
        }
      ],
      "sectionIdsRequired": [
        "section.wh70.story1",
        "section.wh70.story2",
        "section.wh70.story3",
        "section.wh70.story4",
        "section.wh70.story5",
        "section.wh70.think"
      ],
      "claimIds": [
        "claim.wh70.story1",
        "claim.wh70.story2",
        "claim.wh70.story3",
        "claim.wh70.story4",
        "claim.wh70.story5",
        "claim.wh70.clue1",
        "claim.wh70.clue2",
        "claim.wh70.clue3",
        "claim.wh70.clue4",
        "claim.wh70.finding"
      ],
      "sourceIds": [
        "source.wh70.ref1",
        "source.wh70.ref2",
        "source.wh70.ref3",
        "source.wh70.ref4"
      ],
      "mediaIds": [
        "media.wh70.hero"
      ],
      "promptIds": [
        "prompt.wh70.read",
        "prompt.wh70.apply"
      ],
      "heroMediaId": "media.wh70.hero",
      "heroLabel": "Historical reconstruction",
      "heroCaption": "An imagined crossing of the moat at Prasat Kravan in tenth-century Angkor."
    }
  ],
  "claims": [
    {
      "id": "claim.wh70.story1",
      "statement": "A doorway at Prasat Kravan records a ceremony in 921 CE.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref1"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.story2",
      "statement": "The buildings that survived give us an incomplete picture of the Khmer capital.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref2",
        "source.wh70.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.story3",
      "statement": "Airborne lasers helped archaeologists trace small changes in ground height across the forest.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref2",
        "source.wh70.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.story4",
      "statement": "Repeated groups of mounds and ponds suggested places to look for homes, and excavations turned up traces of cooking.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref2",
        "source.wh70.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.story5",
      "statement": "Generations of people at Angkor shaped the land to cope with heavy monsoon rains and months of dry weather.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref4"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.clue1",
      "statement": "A · Around Prasat Kravan — A moat surrounds the terrace that holds the five towers.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref1",
        "source.wh70.ref2",
        "source.wh70.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.clue2",
      "statement": "B · Inside Angkor Wat — Low mounds repeat across several blocks. Most mounds the team tested showed signs of activities like cooking or building a house.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref1",
        "source.wh70.ref2",
        "source.wh70.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.clue3",
      "statement": "C · West of Prasat Kravan — A narrow raised strip runs from the outer bank of the moat to the temple terrace.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref1",
        "source.wh70.ref2",
        "source.wh70.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.clue4",
      "statement": "D · Beside the mounds — At Angkor Wat, hollows appear again and again beside the high spots. Researchers took soil samples to check for signs of standing water.",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref1",
        "source.wh70.ref2",
        "source.wh70.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    },
    {
      "id": "claim.wh70.finding",
      "statement": "Waves go on A and D, the moat and likely ponds. B and C both rise above the water. Give C the footprint because it joins two banks. Give B the pot because the cooking traces support the case for homes. Height alone could have sent you digging for a kitchen in the middle of a road!",
      "kind": "interpretation",
      "certainty": "moderate",
      "sourceIds": [
        "source.wh70.ref1",
        "source.wh70.ref2",
        "source.wh70.ref3"
      ],
      "reviewStatus": "editorial-review-required"
    }
  ],
  "sources": [
    {
      "id": "source.wh70.ref1",
      "title": "Prasat Kravan - APSARA National Authority",
      "publisher": "APSARA National Authority, Cambodia",
      "url": "https://apsaraauthority.gov.kh/2021/08/12/prasat-kravan/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Opening and History, paragraphs 1–4. A court dignitary commissioned the temple. The door inscription dates the statue dedication to 921. Five brick towers share a terrace, a small causeway crosses the western moat and the central sanctuary has an eight-armed Vishnu relief.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh70.ref2",
      "title": "Uncovering archaeological landscapes at Angkor using lidar",
      "publisher": "PNAS",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3732978/",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Evans et al., PNAS (2013), abstract and figure 2. The survey used airborne laser measurements to map ground elevation beneath vegetation. The paired views at Angkor Wat distinguish the surface with trees from the terrain beneath them.",
      "reviewStatus": "review-required"
    },
    {
      "id": "source.wh70.ref3",
      "title": "Residential patterning at Angkor Wat",
      "publisher": "Residential patterning at Angkor Wat",
      "url": "https://scholarsbank.uoregon.edu/bitstreams/666856db-a0f5-4a3b-90be-7d9c3100fe11/download",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Stark et al., Antiquity (2015), pp. 1444–47, figures 4–5 and Fieldwork and Stratigraphy. Shared dry-season water, estimated pond count, 2010 ground survey, 2012 lidar, 2013 sampling of hollows, soot on pots, water jars and a stove fragment in trench 3. Pages 1450–52 discuss cooking on sampled mounds, perishable houses and uncertain occupants."
    },
    {
      "id": "source.wh70.ref4",
      "title": "The water management network of Angkor, Cambodia",
      "publisher": "The water management network of Angkor, Cambodia",
      "url": "https://angkordatabase.asia/libs/docs/publications/water-management-in-angkor/The_water_management_network_of_Angkor_C.pdf",
      "reviewStatus": "review-required",
      "accessedOn": "2026-12-25",
      "licenseOrUse": "Research and paraphrase only. Fletcher et al., Antiquity (2008), pp. 662–63, Characteristics of the network and The tripartite structure of the network. Centuries of additions, monsoon flow control, water storage, and raised channel banks doubling as roads."
    }
  ],
  "prompts": [
    {
      "id": "prompt.wh70.read",
      "lessonId": "lesson.southeast-asia.khmer-water-and-power",
      "kind": "supported-selection",
      "required": true,
      "question": "How did researchers spot likely neighborhoods beneath the trees?",
      "hint": "Look again at “Neighborhoods built around water”.",
      "explanation": "Small rises in the land grouped around water helped reveal places where houses could stand.",
      "options": [
        {
          "label": "They measured the height of the tallest trees.",
          "feedback": "Look again at “Neighborhoods built around water”. Which shapes keep showing up together on the map?",
          "id": "option.wh70.choice3"
        },
        {
          "label": "They mapped repeated groups of low mounds and ponds.",
          "feedback": "Small rises in the land grouped around water helped reveal places where houses could stand.",
          "id": "option.wh70.choice1"
        },
        {
          "label": "They counted the figures carved inside the towers.",
          "feedback": "Look again at “Neighborhoods built around water”. Which shapes keep showing up together on the map?",
          "id": "option.wh70.choice2"
        }
      ],
      "bestOptionId": "option.wh70.choice1"
    },
    {
      "id": "prompt.wh70.apply",
      "lessonId": "lesson.southeast-asia.khmer-water-and-power",
      "kind": "concise-explanation",
      "required": true,
      "minimumResponseLength": 20,
      "question": "Imagine you can put a new pond near a group of houses or beside an existing pond far away. Why might families prefer the first spot?",
      "hint": "Look again at “Neighborhoods built around water”. Think about a daily job in the dry months.",
      "explanation": "A nearby pond would save families from carrying heavy water such a long way."
    }
  ],
  "cards": [
    {
      "id": "card.wh70.story",
      "title": "A kitchen beneath the trees",
      "category": "place",
      "cardClass": "witness",
      "date": {
        "startYear": 800,
        "endYear": 1300,
        "display": "c. 800–1300 CE",
        "approximate": true
      },
      "place": "Angkor in present-day Cambodia",
      "significance": "How can a piece of a cooking pot help put a vanished neighborhood back on the map?",
      "revealTitle": "A kitchen beneath the trees",
      "revealBody": "At Angkor Wat, a laser survey traced low mounds beside ponds. When archaeologists dug into the mounds, traces of cooking helped explain the pattern. People likely lived within the temple walls, close to water they could carry home.",
      "depictionLabel": "Reconstruction · A kitchen beneath the trees",
      "facts": [
        "At Prasat Kravan, artists carved an eight-armed Vishnu directly into brick.",
        "Angkor Wat’s grounds may once have held 250 to 300 ponds.",
        "In one trench, excavators found part of a clay stove.",
        "A raised bank could guide water and carry foot traffic."
      ],
      "lessonIds": [
        "lesson.southeast-asia.khmer-water-and-power"
      ],
      "sourceIds": [
        "source.wh70.ref1",
        "source.wh70.ref2",
        "source.wh70.ref3",
        "source.wh70.ref4"
      ],
      "mediaId": "media.wh70.hero",
      "unlockLessonId": "lesson.southeast-asia.khmer-water-and-power",
      "recallPrompt": "What would you look for under a mound to tell a home from a pile of earth?"
    }
  ],
  "media": [
    {
      "id": "media.wh70.hero",
      "locator": mediaLocator('media.wh70.hero'),
      "alt": "People cross a narrow causeway toward five brick towers reflected in the water at Prasat Kravan.",
      "depictionMode": "evidence-based-reconstruction",
      "depictionLabel": "A kitchen beneath the trees",
      "rightsLabel": "Chronos · AI-assisted historical reconstruction",
      "sourceIds": [
        "source.wh70.ref1"
      ],
      "reviewStatus": "provenance-review-required",
      "visualBriefRef": "docs/research/southeast-asia-khmer-water-and-power.md#image-lifecycle"
    }
  ]
};
